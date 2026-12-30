// The pictures kept on a phone, as files of the browser's own for this site. Those of one request
// are one file, a pack: one by one they would be a hundred thousand, which takes a phone far longer
// to write than to download, and which a browser's cache refuses to list. Each is encrypted by `sealed.js`.
//
// Each size has a folder, `sealed-<size>`, and in it an index, which says what each pack holds, in order:
// `[{name, ids, sizes}]`. It is written after the packs it names. One it names that has been removed
// since counts as not kept. In `pictures-<size>` is what was kept before it was encrypted, until
// `inbrowser.js` has seen to it.

import { edgeOf, nameOf } from "./kept.js";
import { seal, unseal } from "./sealed.js";

const INDEX = "index.json";
const FOLDER = /^(sealed|pictures)-(\d+|full)$/;

const folders = () => navigator.storage.getDirectory();
const folderOf = (edge, plain) => `${plain ? "pictures" : "sealed"}-${nameOf(edge)}`;

async function sizesIn(kinds) {
  const found = new Set();
  for await (const name of /** @type {any} */ (await folders()).keys()) {
    const [, kind, size] = FOLDER.exec(name) ?? [];
    if (kinds.includes(kind)) found.add(edgeOf(size));
  }
  return [...found];
}

/** The sizes that are kept, whole or not. @returns {Promise<number[]>} */
export const sizesKept = () => sizesIn(["sealed", "pictures"]);
/** Those of which some may not be encrypted. @returns {Promise<number[]>} */
export const sizesPlain = () => sizesIn(["pictures"]);

/** One size's folder and what is in it.
 * @param {number} edge @param {{create?: boolean, plain?: boolean}} [options] */
export async function openSize(edge, { create = false, plain = false } = {}) {
  const folder = await (await folders()).getDirectoryHandle(folderOf(edge, plain), { create });
  let packs = [];
  try {
    packs = JSON.parse(await (await (await folder.getFileHandle(INDEX)).getFile()).text());
  } catch (error) {
    // Nothing yet, or half written. Any other is not to pass for nothing, or all of it would be fetched again.
    if (error.name !== "NotFoundError" && !(error instanceof SyntaxError)) throw error;
  }
  return { folder, packs };
}

/** @param {number} edge */
export async function dropPlain(edge) {
  if ((await sizesPlain()).includes(edge)) await (await folders()).removeEntry(folderOf(edge, true), { recursive: true });
}

/** @param {number} edge */
export async function dropSize(edge) {
  await dropPlain(edge);
  if ((await sizesIn(["sealed"])).includes(edge)) await (await folders()).removeEntry(folderOf(edge, false), { recursive: true });
}

/** The phone is full. */
export class NoRoom extends Error {}

async function write(folder, name, data) {
  try {
    const file = await (await folder.getFileHandle(name, { create: true })).createWritable();
    await file.write(data);
    await file.close();
  } catch (cause) {
    // Only some of the ways a full disk fails are called QuotaExceededError.
    throw new NoRoom("could not be written", { cause });
  }
}

let packed = 0;

/** These pictures as a new pack, encrypted. What the index is to say of it.
 * @param {CryptoKey} key @param {number} edge @param {{s: string, bytes: Uint8Array<ArrayBuffer>}[]} pictures
 * @returns {Promise<import("./kept.js").Pack>} */
export async function writePack(folder, key, edge, pictures) {
  const bodies = await Promise.all(pictures.map(({ s, bytes }) => seal(key, nameOf(edge), s, bytes)));
  const name = `${Date.now().toString(36)}-${packed++}`;
  try {
    await write(folder, name, new Blob(bodies));
  } catch (error) {
    await folder.removeEntry(name).catch(() => {}); // or what there is of it takes room
    throw error;
  }
  return { name, ids: pictures.map(({ s }) => s), sizes: bodies.map((body) => body.length) };
}

/** The pictures of a pack that is not encrypted, or null if it is not whole. */
export async function readPlain(folder, { name, ids, sizes }) {
  const all = new Uint8Array(await (await (await folder.getFileHandle(name)).getFile()).arrayBuffer());
  let at = 0;
  const pictures = ids.map((s, i) => ({ s, bytes: all.subarray(at, (at += sizes[i])) }));
  return at === all.length ? pictures : null;
}

/** Whether this key is the one these were encrypted with. One that is only damaged does not tell.
 * @param {CryptoKey} key @param {number} edge @param {import("./kept.js").Pack[]} packs */
export async function opens(folder, key, edge, packs) {
  const some = packs.length > 1 ? [packs[0], packs[packs.length - 1]] : packs;
  for (const { name, ids, sizes } of some) {
    const body = await (await (await folder.getFileHandle(name)).getFile()).slice(0, sizes[0]).arrayBuffer();
    if (await unseal(key, nameOf(edge), ids[0], body).then(() => true, () => false)) return true;
  }
  return !some.length;
}

export const writeIndex = (folder, packs) => write(folder, INDEX, JSON.stringify(packs));

/** The names of the packs that are there, whatever the index says. @returns {Promise<Set<string>>} */
export async function packsIn(folder) {
  const names = new Set();
  for await (const name of folder.keys()) if (name !== INDEX) names.add(name);
  return names;
}

/** Remove these. */
export async function remove(folder, names) {
  for (const name of names) await folder.removeEntry(name);
}
