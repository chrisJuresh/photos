// The pictures of the cards behind the stacks, fetched and decoded beside the page. It builds to
// `photolib/static/cards.js`, a worker that `lib/deck.js` starts where there is no painter.
//
// A fast scroll on a phone goes past hundreds of these a second. Asked for one by one, or decoded
// where the scrolling is, they come after the covers they stand behind, which is seen.
//
// It is told `{ lists, needs, first }`: what to fetch, each list in one request and the nearest
// first, which of them to decode, and whether they go before the covers. The last one told is all
// that counts. `{ list, need }` is for a deck that is up already. It answers with
// `[[hash, picture]]`, and null for a picture that is not to be had.

import { apart } from "./lib/apart.js";

const PACKED = 6000; // pictures as they came, 1.8 KB each on the hosted site
const AT_ONCE = 8; // requests
const DECODERS = 6;

const online = !new URLSearchParams(self.location.search).has("home");

const packed = new Map(); // hash -> its bytes, the longest here first
const coming = new Map(); // hash -> the request that brings it
const failed = new Set(); // hashes not to ask for again unless a deck is waiting
const waited = new Set(); // hashes that a deck is waiting for
const decoding = new Set();
let owed = []; // hashes to decode, the nearest first
let queue = []; // lists to fetch
let first = false;
let asking = 0;
let out = [];

function answer(s, picture) {
  waited.delete(s);
  if (!out.length) setTimeout(send); // with whatever else is ready by then
  out.push([s, picture]);
}

function send() {
  const pictures = out;
  out = [];
  self.postMessage(pictures, { transfer: pictures.flatMap(([, picture]) => picture ?? []) });
}

async function decode(s) {
  decoding.add(s);
  let picture = null;
  try {
    picture = await createImageBitmap(new Blob([packed.get(s)], { type: online ? "image/avif" : "image/webp" }));
  } catch {
    // The page tries it as an image.
  }
  decoding.delete(s);
  answer(s, picture);
  goOn();
}

/** @returns {Promise<(Uint8Array | null)[]>} */
async function load(list, signal, priority) {
  if (!online) {
    return Promise.all(list.map(async (s) => {
      const got = await fetch(`/t/${s}.webp`, { priority, signal });
      return got.ok ? new Uint8Array(await got.arrayBuffer()) : null;
    }));
  }
  const got = await fetch("/cards/" + list.join(","), { priority, signal });
  if (!got.ok) return [];
  const bytes = new Uint8Array(await got.arrayBuffer());
  return apart(bytes).map((at) => at && bytes.subarray(...at));
}

async function bring(list, priority) {
  const halt = new AbortController();
  const request = { list, halt };
  for (const s of list) if (!coming.has(s)) coming.set(s, request);
  asking++;
  let got = [];
  try {
    got = await load(list, halt.signal, priority);
  } catch {
    // Called off, or not to be had.
  }
  asking--;
  for (const s of list) if (coming.get(s) === request) coming.delete(s);
  if (!halt.signal.aborted) list.forEach((s, i) => take(s, got[i]));
  goOn();
}

function take(s, bytes) {
  if (bytes) {
    failed.delete(s);
    packed.set(s, bytes);
    if (packed.size > PACKED) packed.delete(packed.keys().next().value);
  } else {
    failed.add(s);
    if (waited.has(s)) answer(s, null);
  }
}

const lacks = (s) => !packed.has(s) && !coming.has(s);

function goOn() {
  for (const s of waited) if (packed.has(s) && !decoding.has(s)) decode(s);
  for (let i = 0; i < owed.length && decoding.size < DECODERS; i++) {
    const s = owed[i];
    if (!packed.has(s) || decoding.has(s)) continue;
    owed.splice(i--, 1);
    decode(s);
  }
  while (queue.length && asking < AT_ONCE) {
    const list = queue.shift();
    if (list.some((s) => lacks(s) && !failed.has(s))) bring(list, first ? "high" : "low");
  }
}

self.onmessage = ({ data }) => {
  if (data.need) {
    for (const s of data.need) waited.add(s);
    if (data.need.some(lacks)) bring(data.list, "high");
  } else {
    const near = new Set(data.lists.flat());
    for (const request of new Set(coming.values())) {
      if (request.list.some((s) => near.has(s) || waited.has(s))) continue;
      for (const s of request.list) if (coming.get(s) === request) coming.delete(s);
      request.halt.abort();
    }
    queue = data.lists;
    owed = data.needs;
    first = data.first;
  }
  goOn();
};
