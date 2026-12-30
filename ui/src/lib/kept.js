// What the hosted site keeps on a phone: the names it goes by, and the sums. `sw.js` answers from
// it and `keeper.js` fills it, so neither can call a thing something else.

/** The page and all it runs on. They belong to one release and are kept and replaced together. */
export const SHELL = ["/", "/bundle.js", "/bundle.css", "/cards.js"];

/** What the server said about one catalogue, by its mark. @param {string} mark */
export const answersIn = (mark) => `answers-${mark}`;
/** The same for the lists to be had with no connection. Apart, or the other answers, of which only
 * so many are kept, would push them out. @param {string} mark */
export const listsIn = (mark) => `lists-${mark}`;
/** On the request of one of those. */
export const LISTED = "X-Keep";
/** On signing out of a phone that keeps pictures, which then stay on it. */
export const STAY = "X-Stay";
/** On asking whether what is kept still holds: that whose it is will be minded too. */
export const WHO = "X-Who";
/** One release's page. @param {string} build */
export const shellIn = (build) => `shell-${build}`;

/** A photograph at its own size, which goes above every size in pixels, so that sizes compare. */
export const FULL = Infinity;
/** What the server's addresses and the folders call a size. @param {number} edge */
export const nameOf = (edge) => (edge === FULL ? "full" : String(edge));
/** @param {string} name */
export const edgeOf = (name) => (name === "full" ? FULL : Number(name));

/** How many pictures to ask for at once: what the server allows, and a few MB at the most.
 * @param {number} edge */
export const atOnce = (edge) => (edge <= 384 ? 64 : edge <= 768 ? 32 : edge <= 1536 ? 12 : 4);

/** @template T @param {T[]} list @param {number} size @returns {T[][]} */
export function batches(list, size) {
  const out = [];
  for (let at = 0; at < list.length; at += size) out.push(list.slice(at, at + size));
  return out;
}

/** @typedef {{name: string, ids: string[], sizes: number[]}} Pack */

/** Which packs hold, and what to fetch, in the gallery's order. A pack with a photograph that has
 * left the gallery goes whole, and the rest of it is fetched again: nothing of that one stays.
 * @param {string[]} gallery @param {Pack[]} packs */
export function owed(gallery, packs) {
  const wanted = new Set(gallery);
  const good = packs.filter(({ ids }) => ids.every((s) => wanted.has(s)));
  const here = new Set(good.flatMap(({ ids }) => ids));
  return { good, missing: gallery.filter((s) => !here.has(s)) };
}

/** Where each picture is: `[pack, from, to]` by its id. @param {Pack[]} packs
 * @returns {Record<string, [string, number, number]>} */
export function places(packs) {
  const out = Object.create(null);
  for (const { name, ids, sizes } of packs) {
    let at = 0;
    ids.forEach((s, i) => (out[s] = [name, at, (at += sizes[i])]));
  }
  return out;
}

/** Each size there is, smallest first, with the photographs that have it.
 * @param {{photos: string[], bytes: Record<string, number>, full?: {bytes: number, without: string[]}}} told
 * @returns {{edge: number, bytes: number, photos: string[]}[]} */
export function sizesOf({ photos, bytes, full }) {
  const sizes = Object.keys(bytes)
    .map((name) => ({ edge: Number(name), bytes: bytes[name], photos }))
    .sort((a, b) => a.edge - b.edge);
  if (!full) return sizes;
  const none = new Set(full.without);
  return [...sizes, { edge: FULL, bytes: full.bytes, photos: photos.filter((s) => !none.has(s)) }];
}

/** What can be kept, each with everything smaller than it: `{edge, bytes}`. The slivers behind the
 * stacks are nothing by themselves.
 * @param {{edge: number, bytes: number}[]} sizes @returns {{edge: number, bytes: number}[]} */
export function offers(sizes) {
  let sum = 0;
  return sizes.map(({ edge, bytes }) => ({ edge, bytes: (sum += bytes) })).slice(1);
}

/** Which other size to show where the one asked for cannot be had: the next larger, or else the
 * largest there is. Nothing does for a photograph at its own size: the page has the next one under it.
 * @param {number} edge @param {number[]} kept @returns {number[]} */
export const instead = (edge, kept) =>
  edge === FULL
    ? []
    : [...kept.filter((one) => one > edge).sort((a, b) => a - b), ...kept.filter((one) => one < edge).sort((a, b) => b - a)];
