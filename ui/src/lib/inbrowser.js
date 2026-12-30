// The pictures kept in the browser's own storage: `packs.js` writes them and `sw.js` shows them. One of the two
// stores of `keeper.js`, which says what a store is; `inapp.js` is the other. They are fetched only
// while the page is open.

import { apart } from "./apart.js";
import { atOnce, batches, nameOf, owed } from "./kept.js";
import { dropSize, openSize, packsIn, remove, sizesKept, writeIndex, writePack } from "./packs.js";

const KEY = "photos.keep";
const REQUESTS = 4;
const NOTED = 3000; // ms between writing down what has come; what comes in between is fetched again
const LONG = 30e6; // bytes worth keeping the screen on for

const level = () => Math.max(0, Number(localStorage.getItem(KEY)) || 0);

/** Has `sw.js` look again at which sizes there are. */
const resized = () => navigator.serviceWorker.controller?.postMessage({ kept: true });

async function write({ folder, packs }) {
  await writeIndex(folder, packs);
  resized();
}

let packed = 0;

async function bring({ edge, size, list }, signal) {
  const answer = await fetch(`/many/${nameOf(edge)}/${list.join(",")}`, { signal });
  if (!answer.ok) throw new Error(`/many ${answer.status}`);
  const body = new Uint8Array(await answer.arrayBuffer());
  const found = apart(body);
  // One cut short would be taken for photographs that are not there.
  if (found.length !== list.length) throw new Error("/many was cut short");
  // One that is not to be had is asked for again next time: the next backup may bring it.
  const here = found.flatMap((at, i) => (at ? [{ s: list[i], bytes: body.subarray(...at) }] : []));
  if (!here.length || signal.aborted) return;
  const name = `${Date.now().toString(36)}-${packed++}`;
  await writePack(size.folder, name, new Blob(here.map(({ bytes }) => bytes)));
  size.packs.push({ name, ids: here.map(({ s }) => s), sizes: here.map(({ bytes }) => bytes.length) });
}

async function stayOn() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null; // the battery is low
  }
}

/** @type {import("./keeper.js").Store} */
export const inBrowser = {
  goesOn: false,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level,
  app: () => (/Android/.test(navigator.userAgent) ? 0 : Infinity),

  choose(edge) {
    localStorage.setItem(KEY, String(edge));
    if (edge) navigator.storage?.persist?.(); // or a phone short of room may clear it
  },

  async settle({ signal, read, show, again, wifi }) {
    const most = level();
    for (const edge of await sizesKept()) if (edge > most) await dropSize(edge);
    resized();
    if (!most) {
      show({ state: "", done: 0, total: 0 });
      return null;
    }
    const all = await read(signal);
    const work = [];
    let done = 0;
    let total = 0;
    for (const { edge, bytes, photos } of all) {
      if (edge > most || !photos.length) continue;
      const { folder, packs } = await openSize(edge, { create: true });
      const there = await packsIn(folder);
      const { good, missing } = owed(photos, packs.filter(({ name }) => there.has(name)));
      for (const { name } of good) there.delete(name);
      // Dropped, or never written down by a page that was closed. Before the index, which a full phone
      // has no room for until they are gone.
      await remove(folder, there);
      if (good.length < packs.length) await writeIndex(folder, good);
      const size = { folder, packs: good };
      const each = bytes / photos.length;
      total += bytes;
      done += each * (photos.length - missing.length);
      for (const list of batches(missing, atOnce(edge))) work.push({ size, edge, list, each });
    }
    resized();
    if (signal.aborted) return null;
    show({ done, total, state: work.length ? "working" : "kept" });
    if (!work.length) return null;

    // Not asked first whether it fits: Chrome's `estimate()` says 10 GiB are left on any phone, so that
    // nobody is told apart by it. A write that does not fit says so.
    return async (first) => {
      const sizes = new Set(work.map(({ size }) => size));
      const lock = total - done > LONG ? await stayOn() : null; // which a screen that went off meanwhile refuses
      try {
        await first();
        let noted = performance.now();
        const halted = new AbortController();
        const until = AbortSignal.any([signal, halted.signal]);
        const next = async () => {
          for (let job; !until.aborted && (job = work.shift()); ) {
            wifi();
            if (level() !== most) return void again(); // chosen in another tab, which goes first
            await bring(job, until);
            done += job.each * job.list.length;
            if (!until.aborted) show({ done });
            if (performance.now() - noted < NOTED) continue;
            noted = performance.now();
            await write(job.size);
          }
        };
        // When one fails the others stop, and are waited for: they may be in the middle of a pack.
        let failed = null;
        const stop = (error) => {
          failed ??= error;
          halted.abort();
        };
        await Promise.all(Array.from({ length: REQUESTS }, () => next().catch(stop)));
        for (const size of sizes) await write(size).catch(() => {}); // signed out, or no room
        if (failed) throw failed;
      } finally {
        lock?.release().catch(() => {});
      }
      if (!signal.aborted) show({ state: "kept", done: total });
    };
  },
};
