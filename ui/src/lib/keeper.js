// Keeps the photographs on a phone, as many of them as were asked for, and starts `sw.js`, which
// shows them from there.
//
// What is asked for is a size in pixels, or `FULL`: every photograph at that size and at every smaller one,
// or 0 for none. It is brought in only while the page is open and never over mobile data, and it
// goes on from where it stopped. Afterwards each start fetches what is new and drops what has left
// the gallery. In the Android app the photographs are the app's to keep, open or not, and only the lists
// of them are fetched here: see `native.js`.

import { apart } from "./apart.js";
import { LISTED, atOnce, batches, edgeOf, nameOf, offers, owed, sizesOf } from "./kept.js";
import { native } from "./native.js";
import { NoRoom, dropSize, openSize, packsIn, remove, sizesKept, writeIndex, writePack } from "./packs.js";

const KEY = "photos.keep";
const VIEWS_KEY = "photos.keep.views";
const REQUESTS = 4;
const AGAIN = 30_000; // ms before another try, once the connection has failed
const STALE = 5 * 60_000; // ms after which coming back to the page asks the server again
const NOTED = 3000; // ms between writing down what has come; what comes in between is fetched again
const LONG = 30e6; // bytes worth keeping the screen on for

const wanted = () => (native ? edgeOf(native.level()) : Math.max(0, Number(localStorage.getItem(KEY)) || 0));

/** Whether this browser can keep anything: not on http, nor in some private windows. */
export const canKeep = () => 
  "serviceWorker" in navigator &&
  "caches" in window &&
  (native !== null || "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}));

class Halted extends Error {}

/**
 * `onState` is told what to show: `{level, offers, state, done, total}`, `state` being "" |
 * "working" | "wifi" | "offline" | "full" | "kept", and `closed` that it goes on when this is closed.
 * `onSaid` is told what `sw.js` found: `{changed, released, signedOut}`.
 * `views` gives the requests whose answers are kept too, as lists that lead to one another.
 */
export function createKeeper({ onState, onSaid, views }) {
  const state = { level: wanted(), offers: null, state: "", done: 0, total: 0, closed: native !== null };
  let halt = new AbortController();
  let running = Promise.resolve();
  let checked = 0;
  let timer = 0;
  let waiting = false;

  const show = (change) => {
    Object.assign(state, change);
    onState({ ...state });
  };

  const metered = () => /** @type {any} */ (navigator).connection?.type === "cellular";
  const worker = () => navigator.serviceWorker.controller;
  const resized = () => worker()?.postMessage({ kept: true });

  function ask() {
    return new Promise((done) => {
      const { port1, port2 } = new MessageChannel();
      port1.onmessage = ({ data }) => done(data);
      worker().postMessage({ ask: "check" }, [port2]);
    });
  }

  async function check() {
    if (!worker()) return;
    checked = Date.now();
    const said = await ask();
    onSaid(said);
    if (said.signedOut) return;
    // The first version of the app shows what it kept for the owner to whoever is signed in.
    if (native && !native.version && said.who && wanted()) native.keep("0");
    if (!said.offline) return sync(said.mark);
    checked = 0; // nothing was learnt
    if (!native && wanted() && state.state !== "kept") show({ state: "offline" });
  }

  async function read(signal) {
    const answer = await fetch("/api/pictures", { signal });
    if (!answer.ok) throw new Error(`/api/pictures ${answer.status}`);
    const sizes = sizesOf(await answer.json());
    show({ offers: offers(sizes) });
    return sizes;
  }

  /** Bring what is kept in step with the server. One at a time: a later one replaces it. */
  function sync(mark = null) {
    halt.abort();
    halt = new AbortController();
    clearTimeout(timer);
    const { signal } = halt;
    waiting = false;
    // The app and a tab can both be open, and would throw out each other's packs.
    const alone = () => navigator.locks.request("keep", { signal }, () => (native ? runNative : run)(signal, mark));
    running = running.then(alone).catch((error) => {
      if (signal.aborted) return;
      if (native) return void (error instanceof Halted ? (waiting = true) : (timer = setTimeout(() => sync(mark), AGAIN)));
      const full = error instanceof NoRoom;
      show({ state: full ? "full" : error instanceof Halted ? "wifi" : "offline" });
      if (!full && !(error instanceof Halted)) timer = setTimeout(() => sync(mark), AGAIN);
    });
    return running;
  }

  async function runNative(signal, mark) {
    if (signal.aborted) return;
    native.sync();
    for (const edge of await sizesKept()) await dropSize(edge); // from before the page knew of the app
    if (wanted()) await listAll(signal, mark);
  }

  async function run(signal, mark) {
    if (signal.aborted) return;
    const level = wanted();
    show({ level });
    for (const edge of await sizesKept()) if (edge > level) await dropSize(edge);
    resized();
    if (!level) return show({ state: "", done: 0, total: 0 });
    const all = await read(signal);
    const work = [];
    let done = 0;
    let total = 0;
    for (const { edge, bytes, photos } of all) {
      if (edge > level || !photos.length) continue;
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
    if (signal.aborted) return;
    const left = total - done;
    const sizes = new Set(work.map(({ size }) => size));
    let noted = performance.now();
    show({ done, total, state: work.length ? "working" : "kept" });
    if (metered()) {
      if (work.length) throw new Halted();
      waiting = listsOwed(mark); // for Wi-Fi, though there is nothing to say about it
      return;
    }
    // Not asked first whether it fits: Chrome's `estimate()` says 10 GiB are left on any phone, so that
    // nobody is told apart by it. A write that does not fit says so.
    const lock = left > LONG ? await stayOn() : null;
    try {
      await listAll(signal, mark);
      const halted = new AbortController();
      const until = AbortSignal.any([signal, halted.signal]);
      const next = async () => {
        for (let job; !until.aborted && (job = work.shift()); ) {
          if (metered()) throw new Halted();
          if (wanted() !== level) return void sync(); // chosen in another tab, which goes first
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
  }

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

  const listsFor = (mark) => `${mark} ${JSON.stringify(views().map((page) => page(null)))}`;
  const listsOwed = (mark) => Boolean(mark) && localStorage.getItem(VIEWS_KEY) !== listsFor(mark);

  /** Have the lists of photographs too, or there is nothing to show the pictures by. `sw.js` keeps
   * what goes through it. */
  async function listAll(signal, mark) {
    if (!listsOwed(mark)) return;
    const which = listsFor(mark);
    for (const page of views()) {
      for (let cursor = null; ; ) {
        if (metered()) throw new Halted();
        const answer = await fetch(page(cursor), { signal, priority: "low", headers: { [LISTED]: "1" } });
        if (!answer.ok) throw new Error(`the lists ${answer.status}`);
        cursor = (await answer.json()).next;
        if (!cursor) break;
      }
    }
    localStorage.setItem(VIEWS_KEY, which);
  }

  async function stayOn() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null; // the battery is low
    }
  }

  const goOn = () => {
    if (document.hidden || !navigator.onLine) return;
    if (waiting || state.state === "offline" || state.state === "wifi" || Date.now() - checked > STALE) check();
  };

  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(install) {
      if (native) window.addEventListener("photosapp", (event) => show(/** @type {CustomEvent} */ (event).detail));
      show(native ? JSON.parse(native.told()) : {});
      navigator.serviceWorker.addEventListener("message", ({ data }) => (data.news ? check() : onSaid(data)));
      document.addEventListener("visibilitychange", goOn);
      window.addEventListener("online", goOn);
      /** @type {any} */ (navigator).connection?.addEventListener?.("change", goOn);
      if (install) await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
      await navigator.serviceWorker.ready;
      if (!worker()) {
        await new Promise((done) => navigator.serviceWorker.addEventListener("controllerchange", done, { once: true }));
      }
      await check();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => (state.offers ? null : read().catch(() => {})),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(level) {
      if (native) native.keep(nameOf(level));
      else localStorage.setItem(KEY, String(level));
      localStorage.removeItem(VIEWS_KEY);
      if (level && !native) navigator.storage?.persist?.(); // or a phone short of room may clear it
      show({ level, ...(!native && { state: level ? "working" : "" }) });
      return worker() && level ? check() : sync();
    },
    /** After a sign-out that did not go through. */
    resume: check,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      halt.abort();
      if (navigator.onLine) native?.lock(); // without a connection nobody is signed out
      return wanted() > 0 && Boolean(worker());
    },
  };
}
