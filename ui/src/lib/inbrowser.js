// The pictures kept in the browser's own storage: `packs.js` writes them, encrypted, and `sw.js` shows them. One of the two
// stores of `keeper.js`, which says what a store is; `inapp.js` is the other. They are fetched only
// while the page is open.

import { apart } from "./apart.js";
import { atOnce, batches, nameOf, owed } from "./kept.js";
import {
  NoRoom, dropPlain, dropSize, openSize, opens, packsIn, readPlain, remove, sizesKept, sizesPlain, writeIndex, writePack,
} from "./packs.js";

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

async function bring({ edge, size, list }, key, signal) {
  const answer = await fetch(`/many/${nameOf(edge)}/${list.join(",")}`, { signal });
  if (!answer.ok) throw new Error(`/many ${answer.status}`);
  const body = new Uint8Array(await answer.arrayBuffer());
  const found = apart(body);
  // One cut short would be taken for photographs that are not there.
  if (found.length !== list.length) throw new Error("/many was cut short");
  // One that is not to be had is asked for again next time: the next backup may bring it.
  const here = found.flatMap((at, i) => (at ? [{ s: list[i], bytes: body.subarray(...at) }] : []));
  if (!here.length || signal.aborted) return;
  size.packs.push(await writePack(size.folder, key, edge, here));
}

const add = (numbers) => numbers.reduce((sum, one) => sum + one, 0);

/** Several at once, and when one fails the others stop, and are waited for: they may be in the middle of a pack. */
async function together(signal, work) {
  const halted = new AbortController();
  const until = AbortSignal.any([signal, halted.signal]);
  let failed = null;
  const stop = (error) => {
    failed ??= error;
    halted.abort();
  };
  await Promise.all(Array.from({ length: REQUESTS }, () => work(until).catch(stop)));
  return failed;
}

/** Encrypt, where they are, those that were kept before they were encrypted. It goes on from where it stopped. */
async function sealOver(key, signal, show) {
  const old = [];
  for (const edge of await sizesPlain()) {
    const { folder, packs } = await openSize(edge, { plain: true });
    const there = await packsIn(folder);
    old.push({ edge, folder, packs: packs.filter(({ name }) => there.has(name)) });
  }
  if (!old.length) return;
  const total = add(old.flatMap(({ packs }) => packs.flatMap(({ sizes }) => sizes)));
  let done = 0;
  show({ state: "sealing", done, total });
  const lock = total > LONG ? await stayOn() : null;
  try {
    for (const { edge, folder, packs } of old) {
      const size = await openSize(edge, { create: true });
      // What the index does not name was left by a page that was closed.
      const there = await packsIn(size.folder);
      size.packs = size.packs.filter(({ name }) => there.delete(name));
      await remove(size.folder, there);
      const here = new Set(size.packs.flatMap(({ ids }) => ids));
      const over = []; // `{pack, sealed}`, the first of which is still to be removed
      let noted = performance.now();
      /** Removes those, once the index says that they are in the other place. How many it was. */
      const noteNow = async () => {
        for (let gaveUp = false; ; gaveUp = true) {
          const gone = over.splice(0);
          try {
            await write(size);
            await remove(folder, gone.map(({ pack }) => pack.name));
          } catch (error) {
            const last = gone.pop();
            if (!(error instanceof NoRoom) || !last) throw error;
            // The phone is full to the last byte: one of them makes room for the index.
            over.unshift(...gone);
            packs.push(last.pack);
            done -= add(last.pack.sizes);
            if (!last.sealed) continue;
            size.packs.splice(size.packs.indexOf(last.sealed), 1);
            await remove(size.folder, [last.sealed.name]);
            continue;
          }
          if (gaveUp && !gone.length) throw new NoRoom("no room for a pack and the index"); // or it would be tried for ever
          return gone.length;
        }
      };
      // One at a time, or an index from before another could come to stand in its place.
      let noting = Promise.resolve(0);
      const note = () => {
        noted = performance.now();
        return (noting = noting.catch(() => 0).then(noteNow));
      };
      for (;;) {
        const failed = await together(signal, async (until) => {
          for (let pack; !until.aborted && (pack = packs.shift()); ) {
            try {
              const pictures = pack.ids.every((s) => here.has(s)) ? null : await readPlain(folder, pack);
              const sealed = pictures && (await writePack(size.folder, key, edge, pictures));
              if (sealed) size.packs.push(sealed);
              over.push({ pack, sealed });
            } catch (error) {
              packs.push(pack);
              throw error;
            }
            done += add(pack.sizes);
            show({ done });
            if (performance.now() - noted > NOTED) await note();
          }
        });
        const freed = await note();
        if (signal.aborted) return;
        if (!failed && !packs.length) break;
        // A phone that is nearly full has room again for each that was removed.
        if (failed && !(failed instanceof NoRoom)) throw failed;
        if (!freed) throw failed ?? new NoRoom("no room for the index");
      }
      await dropPlain(edge);
    }
  } finally {
    lock?.release().catch(() => {});
  }
  resized();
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
  needsKey: true,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level,
  app: () => (/Android/.test(navigator.userAgent) ? 0 : Infinity),

  choose(edge) {
    localStorage.setItem(KEY, String(edge));
    if (edge) navigator.storage?.persist?.(); // or a phone short of room may clear it
  },

  async settle({ signal, key, read, show, again, wifi }) {
    const most = level();
    for (const edge of await sizesKept()) if (edge > most) await dropSize(edge);
    resized();
    if (!most) {
      show({ state: "", done: 0, total: 0 });
      return null;
    }
    if (!key) throw new Error("no key"); // a `sw.js` from before there was one, which is being replaced
    await sealOver(key, signal, show);
    if (signal.aborted) return null;
    const all = await read(signal);
    const work = [];
    let done = 0;
    let total = 0;
    for (const { edge, bytes, photos } of all) {
      if (edge > most || !photos.length) continue;
      const { folder, packs } = await openSize(edge, { create: true });
      const there = await packsIn(folder);
      let mine = packs.filter(({ name }) => there.has(name));
      if (!(await opens(folder, key, edge, mine))) mine = []; // another library's: it is all fetched again
      const { good, missing } = owed(photos, mine);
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
        const failed = await together(signal, async (until) => {
          for (let job; !until.aborted && (job = work.shift()); ) {
            wifi();
            if (level() !== most) return void again(); // chosen in another tab, which goes first
            await bring(job, key, until);
            done += job.each * job.list.length;
            if (!until.aborted) show({ done });
            if (performance.now() - noted < NOTED) continue;
            noted = performance.now();
            await write(job.size);
          }
        });
        for (const size of sizes) await write(size).catch(() => {}); // signed out, or no room
        if (failed) throw failed;
      } finally {
        lock?.release().catch(() => {});
      }
      if (!signal.aborted) show({ state: "kept", done: total });
    };
  },
};
