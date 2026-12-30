// Where a photograph's pictures are, by how large it is about to be drawn.
//
// At home there are three sizes. On the owner's server (`photolib.hosted`) there are four, a
// phone is probably paying for them, and only what is looked at is fetched. Both have the
// photograph at its own size as well, for zooming into.

import { root } from "./viewing.js";

const EDGES = [768, 1536];
const SOFT = 0.9; // as in layout.js: drawn at less than 1 / this of its size, one is not seen to be soft

/** Whether this is the site on the server, which only shows photographs. */
export const hosted = globalThis.document?.documentElement.dataset.hosted !== undefined;

/** Whether photographs can be taken out there. */
export const canTakeOut = globalThis.document?.documentElement.dataset.hosted === "out";

/** The photographs hidden from Claude, of those a page was told of. The server sends no picture of
 * one, and an address of their own keeps the browser from drawing what it kept from before. */
const hidden = new Set();

/** @param {string[]} [shas] */
export function holdBack(shas = []) {
  for (const s of shas) hidden.add(s);
}

/** @param {string} path @param {string} s */
const home = (path, s) => `/${path}/${s}.webp${hidden.has(s) ? "?hidden" : ""}`;

/** The small picture a tile has first.
 * @param {string} s */
export const thumb = (s, online = hosted) => (online ? `${root}/p/384/${s}` : home("t", s));

/** One behind a stack's cover, of which a few pixels show.
 * @param {string} s */
export const sliver = (s, online = hosted) => (online ? `${root}/p/160/${s}` : home("t", s));

/** How large a picture one drawn `px` device pixels along its longer side needs.
 * @param {number} px */
export const edgeFor = (px) => EDGES.find((edge) => px * SOFT <= edge) ?? EDGES[EDGES.length - 1];

/** The picture that goes over the small one.
 * @param {string} s
 * @param {number} px */
export const large = (s, px = Infinity, online = hosted) =>
  online ? `${root}/p/${edgeFor(px)}/${s}` : home(edgeFor(px) === EDGES[0] ? "m" : "d", s);

/** The longer side of the largest of those. */
export const LARGEST = EDGES[EDGES.length - 1];

/** Whether one drawn that large would show more than the largest of those does.
 * @param {number} px */
export const wantsFull = (px) => px * SOFT > LARGEST;

/** The photograph at its own size. There may be none: it is made after the others.
 * @param {string} s */
export const full = (s, online = hosted) => (online ? `${root}/p/full/${s}` : `/x/${s}.avif${hidden.has(s) ? "?hidden" : ""}`);
