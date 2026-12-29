// The pictures kept on a phone, as files of the browser's own for this site. Those of one request
// are one file, a pack: one by one they would be a hundred thousand, which takes a phone far longer
// to write than to download, and which a browser's cache refuses to list.
//
// Each size has a folder and in it an index, which says what each pack holds, in order:
// `[{name, ids, sizes}]`. It is written after the packs it names. One it names that has been removed
// since counts as not kept.

import { edgeOf, nameOf } from "./kept.js";

const INDEX = "index.json";
const FOLDER = /^pictures-(\d+|full)$/;

const folders = () => navigator.storage.getDirectory();

/** The sizes that are kept, whole or not. @returns {Promise<number[]>} */
export async function sizesKept() {
  const found = [];
  for await (const name of /** @type {any} */ (await folders()).keys()) {
    const size = FOLDER.exec(name)?.[1];
    if (size) found.push(edgeOf(size));
  }
  return found;
}

/** One size's folder and what is in it.
 * @param {number} edge @param {{create?: boolean}} [options] */
export async function openSize(edge, { create = false } = {}) {
  const folder = await (await folders()).getDirectoryHandle(`pictures-${nameOf(edge)}`, { create });
  let packs = [];
  try {
    packs = JSON.parse(await (await (await folder.getFileHandle(INDEX)).getFile()).text());
  } catch {
    // Nothing yet.
  }
  return { folder, packs };
}

/** @param {number} edge */
export const dropSize = async (edge) => (await folders()).removeEntry(`pictures-${nameOf(edge)}`, { recursive: true });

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

export const writePack = write;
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
