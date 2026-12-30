// Keeps the photographs on a phone, as many of them as were asked for, and starts `sw.js`, which
// shows them from there.
//
// What is asked for is a size in pixels, or `FULL`: every photograph at that size and at every smaller one,
// or 0 for none. It is never brought in over mobile data, and it goes on from where it stopped.
// Afterwards what is new is fetched and what has left the gallery dropped.
//
// Where they are kept is all that differs between a browser and the Android app: `inbrowser.js` and
// `inapp.js` are the two stores. All the rest is here, for both.

import { inApp } from "./inapp.js";
import { inBrowser } from "./inbrowser.js";
import { LISTED, listsIn, offers, sizesOf } from "./kept.js";
import { native } from "./native.js";
import { NoRoom } from "./packs.js";

/** Where the pictures are kept.
 * @typedef {object} Store
 * @property {boolean} goesOn whether it goes on when the page is closed
 * @property {boolean} [needsKey] whether it is for the page to encrypt them, with the key `sw.js` has. The app has its own
 * @property {() => boolean} can whether it can keep any
 * @property {() => number} level the largest size to keep, or 0
 * @property {(edge: number) => void} choose
 * @property {() => number} app which version of the Android app this is: 0 for a browser that could have it, and Infinity
 *   where it is of no use
 * @property {() => boolean | null} [updates] whether a later version of the app installs itself: not until the owner has let
 *   it, and null is that this one cannot
 * @property {() => void} [allow] has the owner asked to let it
 * @property {() => void} [update] installs the later version of the app that there is, if it is one that can
 * @property {() => boolean} [byItself] whether it can, and does not leave it to the phone's browser
 * @property {(show: (change: object) => void) => void} [follow] has it say itself how far it is. Else that is said
 *   here, and by `settle`
 * @property {() => void} [lock] somebody signs out. In a browser `sw.js` sees to it
 * @property {(who: string) => void} [signedIn] whose session it is, "" being the owner's. In a browser `sw.js` sees
 *   to that too
 * @property {(with_: {signal: AbortSignal, key: CryptoKey | null, read: (signal?: AbortSignal) => Promise<any[]>,
 *   show: (change: object) => void, again: () => void, wifi: () => void}) => Promise<((first: () => Promise<void>) => Promise<void>) | null>} settle
 *   drops what is not to be kept any more, and gives what does `first` and fetches the rest, if that is for the page to do.
 *   `wifi` throws where there is only mobile data */

/** @type {Store} */
const store = native ? inApp : inBrowser;

const VIEWS_KEY = "photos.keep.views";
const ASKED_KEY = "photos.app.asked"; // that the owner was asked to let the app update itself
const AGAIN = 30_000; // ms before another try, once the connection has failed
const STALE = 5 * 60_000; // ms after which coming back to the page asks the server again

/** Whether anything can be kept here: not on http, nor in some private windows. */
export const canKeep = () => "serviceWorker" in navigator && "caches" in window && store.can();

class Halted extends Error {}

/**
 * `onState` is told what to show: `{level, offers, app, updates, state, done, total}`, `app` being the version of the Android
 * app there is to get if this is not it, `latest` the version this is if there is none, `updates` as the store's, `updating` being
 * "working" | "failed" | "" of `update`, `byItself` as the store's, `state` being "" |
 * "working" | "wifi" | "offline" | "full" | "kept", `closed` that it goes on when this is closed, and
 * `sealed` that they are encrypted, which the first two versions of the app do not do, and `asks` that the
 * owner is to be asked to let the app update itself, as Android has it from nobody else.
 * `onSaid` is told what `sw.js` found: `{changed, released, signedOut}`.
 * `views` gives the requests whose answers are kept too, as lists that lead to one another.
 */
export function createKeeper({ onState, onSaid, views }) {
  const state = { level: store.level(), offers: null, app: 0, latest: 0, updates: null, updating: "", byItself: false, asks: false, state: "", done: 0, total: 0, closed: store.goesOn, sealed: !store.goesOn || store.app() > 2 };
  let halt = new AbortController();
  let running = Promise.resolve();
  let key = null;
  let checked = 0;
  let timer = 0;
  let waiting = false;
  let made = 0; // the version of the app that the server has for whoever is signed in

  const show = (change) => {
    Object.assign(state, change);
    onState({ ...state });
  };
  /** How far it is, unless the store says that. */
  const far = store.follow ? () => {} : show;

  const metered = () => /** @type {any} */ (navigator).connection?.type === "cellular";
  const wifi = () => {
    if (metered()) throw new Halted();
  };
  const worker = () => navigator.serviceWorker.controller;

  function ask() {
    return new Promise((done) => {
      const { port1, port2 } = new MessageChannel();
      port1.onmessage = ({ data }) => done(data);
      worker().postMessage({ ask: "check", key: Boolean(store.needsKey && store.level()) }, [port2]);
    });
  }

  async function check() {
    if (!worker()) return;
    checked = Date.now();
    const said = await ask();
    onSaid(said);
    if (said.signedOut) return;
    store.signedIn?.(said.who);
    if (!said.offline) {
      if (said.who === "" && store.updates?.() === false && !localStorage.getItem(ASKED_KEY)) show({ asks: true });
      key = said.key ?? null;
      return sync(said.mark);
    }
    checked = 0; // nothing was learnt
    if (store.level() && state.state !== "kept") far({ state: "offline" });
  }

  async function read(signal) {
    const answer = await fetch("/api/pictures", { signal });
    if (!answer.ok) throw new Error(`/api/pictures ${answer.status}`);
    const told = await answer.json();
    const sizes = sizesOf(told);
    made = told.app?.version ?? 0;
    show({ offers: offers(sizes) });
    showApp();
    return sizes;
  }

  /** The owner has said yes or no to `asks`, which is asked once: the panel has it from then on. */
  function answered() {
    localStorage.setItem(ASKED_KEY, "1");
    show({ asks: false });
  }

  function showApp() {
    if (!made) return;
    const newer = made > store.app();
    show({
      app: newer ? made : 0,
      latest: newer || !store.update ? 0 : store.app(),
      updates: store.updates?.() ?? null,
      byItself: store.byItself?.() ?? false,
    });
  }

  /** There may be a later version of the app since the sizes were asked for, which are too much to ask for again. */
  async function askApp() {
    showApp();
    const answer = await fetch("/api/mark", { cache: "no-store" });
    if (!answer.ok) return;
    made = (await answer.json()).app ?? made;
    showApp();
  }

  /** Bring what is kept in step with the server. One at a time: a later one replaces it. */
  function sync(mark = null) {
    halt.abort();
    halt = new AbortController();
    clearTimeout(timer);
    const { signal } = halt;
    waiting = false;
    // The app and a tab can both be open, and would throw out each other's packs.
    const alone = () => navigator.locks.request("keep", { signal }, () => run(signal, mark));
    running = running.then(alone).catch((error) => {
      if (signal.aborted) return;
      const full = error instanceof NoRoom;
      waiting = error instanceof Halted;
      far({ state: full ? "full" : waiting ? "wifi" : "offline" });
      if (!full && !waiting) timer = setTimeout(() => sync(mark), AGAIN);
    });
    return running;
  }

  async function run(signal, mark) {
    if (signal.aborted) return;
    const level = store.level();
    show({ level });
    const bring = await store.settle({ signal, key, read, show: far, again: () => sync(), wifi });
    if (!level || signal.aborted) return;
    if (metered()) {
      if (bring) throw new Halted();
      waiting = await listsOwed(mark); // for Wi-Fi, though there is nothing to say about it
      return;
    }
    const lists = () => listAll(signal, mark);
    await (bring ? bring(lists) : lists());
  }

  const listsFor = (mark) => `${mark} ${JSON.stringify(views().map((page) => page(null)))}`;
  /** `sw.js` drops them when somebody else signs in, whatever was noted here. */
  const listsOwed = async (mark) =>
    Boolean(mark) && (localStorage.getItem(VIEWS_KEY) !== listsFor(mark) || !(await caches.has(listsIn(mark))));

  /** Have the lists of photographs too, or there is nothing to show the pictures by. `sw.js` keeps
   * what goes through it. */
  async function listAll(signal, mark) {
    if (!(await listsOwed(mark))) return;
    localStorage.removeItem(VIEWS_KEY); // or some of them would pass for all
    const which = listsFor(mark);
    for (const page of views()) {
      for (let cursor = null; ; ) {
        wifi();
        const answer = await fetch(page(cursor), { signal, priority: "low", headers: { [LISTED]: "1" } });
        if (!answer.ok) throw new Error(`the lists ${answer.status}`);
        cursor = (await answer.json()).next;
        if (!cursor) break;
      }
    }
    localStorage.setItem(VIEWS_KEY, which);
  }

  const goOn = () => {
    if (document.hidden) return;
    showApp(); // it may have been let update itself meanwhile
    if (!navigator.onLine) return;
    if (waiting || state.state === "offline" || state.state === "wifi" || Date.now() - checked > STALE) check();
  };

  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(install) {
      if (store.follow) store.follow(show);
      else show({});
      navigator.serviceWorker.addEventListener("message", ({ data }) => (data.news ? check() : onSaid(data)));
      document.addEventListener("visibilitychange", goOn);
      window.addEventListener("online", goOn);
      /** @type {any} */ (navigator).connection?.addEventListener?.("change", goOn);
      navigator.serviceWorker.addEventListener("controllerchange", () => checked && check()); // a later one, with the key
      if (install) await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
      await navigator.serviceWorker.ready;
      if (!worker()) {
        await new Promise((done) => navigator.serviceWorker.addEventListener("controllerchange", done, { once: true }));
      }
      await check();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => (state.offers ? askApp() : read()).catch(() => {}),
    allow() {
      answered();
      store.allow?.();
    },
    notNow: answered,
    /** Gets the app there is, or a later one. The browser is given a link that needs no sign-in, as it may leave the
     * download to something that has none. The app opens it outside, where it is of another address than the page. */
    async update() {
      show({ updating: "working" });
      if (store.byItself?.()) return store.update();
      try {
        const answer = await fetch("/api/app", { cache: "no-store" });
        if (!answer.ok) throw new Error(`/api/app ${answer.status}`);
        const { path, outside } = await answer.json();
        location.assign(`${store.goesOn ? outside : ""}${path}`);
        show({ updating: "" });
      } catch {
        show({ updating: "failed" });
      }
    },
    /** It may not have been read, so it is asked again. */
    away: () => show({ asks: false }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(level) {
      store.choose(level);
      localStorage.removeItem(VIEWS_KEY);
      show({ level });
      far({ state: level ? "working" : "" });
      return worker() && level ? check() : sync();
    },
    /** After a sign-out that did not go through. */
    resume: check,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      halt.abort();
      key = null;
      if (navigator.onLine) store.lock?.(); // without a connection nobody is signed out
      return store.level() > 0 && Boolean(worker());
    },
  };
}
