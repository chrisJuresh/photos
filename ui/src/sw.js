// The hosted site as an app on a phone. This stands between the page and the server, and answers
// from the phone whatever is kept there. It builds to `photolib/static/sw.js`; `lib/keeper.js`
// starts it and does the downloading.
//
//   the page itself   from the phone. A new release is fetched beside it and used from the next start.
//   /api/ answers     from the phone while the server's catalogue is the one they came from, which
//                     `/api/mark` alone says; the last ones known where there is no connection.
//   pictures          from the phone if they are kept, else from the server.
//
// It answers nothing but what a signed-in page was given. Signing out has the browser drop all of
// it (`Clear-Site-Data`), this included. Where pictures are kept those stay instead, locked: they are encrypted
// (`lib/sealed.js`), and the key is deleted, as is all the server said. Everything is the server's to answer
// until it says that somebody is signed in, and then it gives the key again.
//
// What the owner looks at as an account does (`lib/viewing.js`) is the server's to answer, and none of it is kept.

import { LISTED, SHELL, STAY, WHO, answersIn, edgeOf, instead, listsIn, nameOf, places, shellIn } from "./lib/kept.js";
import { dropPlain, dropSize, openSize, sizesKept, sizesPlain } from "./lib/packs.js";
import { keyOf, unseal } from "./lib/sealed.js";
import { rootOf } from "./lib/viewing.js";

const PICTURE = /^\/p\/(\d+|full)\/([0-9a-f]{16})$/;
const CARDS = /^\/cards\/([0-9a-f,]+)$/;
const ANSWERS = ["/api/photos", "/api/facets", "/api/day"];
const CHANGES = ["/api/take-out", "/api/people", "/api/people/photos"];
const PAGES = ["/", "/people", "/accounts"]; // one page, which looks at its address
const MOST_ANSWERS = 200; // every setting of a Style slider is another one
const NOTES = "notes"; // the cache that remembers `known` between one start of this and the next

const sw = /** @type {any} */ (self);

/** @type {Promise<{mark: string | null, before: string | null, build: string | null, key: string | null, locked: boolean, who?: string, drop?: boolean}> | null} */
let reading = null;
/** @type {Promise<Map<number, any>> | null} the sizes that are kept, each read when it is first of use */
let opening = null;
/** @type {{hex: string, key: Promise<CryptoKey>} | null} the last key there was */
let using = null;
/** @type {Promise<any> | null} the check that is going on */
let checking = null;
let changes = 0; // photographs taken out and sign-outs, before which the server said something else
let leaving = 0; // sign-outs that have not been answered
let news = { changed: false, released: false }; // found by a check and not yet told to a page

const known = () =>
  (reading ??= (async () => {
    const kept = await (await caches.open(NOTES)).match("/known");
    // With no notes it is locked, until the server says otherwise.
    return { mark: null, before: null, build: null, key: null, locked: !kept, ...(kept ? await kept.json() : {}) };
  })());

async function note(change) {
  const now = Object.assign(await known(), change);
  try {
    await (await caches.open(NOTES)).put("/known", Response.json(now));
  } catch (error) {
    if (!change.locked) throw error;
    await caches.delete(NOTES); // no room to say it is locked, which it is when nothing is said
  }
}

const sizes = () =>
  (opening ??= sizesKept().then(
    (edges) => new Map(edges.map((edge) => [edge, null])),
    () => new Map(),
  ));

/** As they are encrypted, and then as they were before that. */
async function read(edge) {
  const found = [];
  for (const plain of [false, true]) {
    try {
      const { folder, packs } = await openSize(edge, { plain });
      found.push({ plain, folder, at: places(packs), files: new Map() });
    } catch {
      // None of those.
    }
  }
  return found;
}

/** The key of what is kept, or null. */
async function keyHere() {
  const { key: hex, locked } = await known();
  if (locked || !hex) return (using = null);
  if (using?.hex !== hex) using = { hex, key: keyOf(hex) };
  return using.key;
}

/** A picture from the phone, or null. Only the part of its pack that it is gets read. */
async function kept(edge, s) {
  const all = await sizes();
  if (!all.has(edge) || (await known()).locked) return null;
  if (!all.get(edge)) all.set(edge, read(edge));
  for (const { plain, folder, at, files } of await all.get(edge)) {
    if (!at[s]) continue;
    const [name, from, to] = at[s];
    try {
      if (!files.has(name)) files.set(name, folder.getFileHandle(name).then((file) => file.getFile()));
      const body = await (await files.get(name)).slice(from, to).arrayBuffer();
      const key = plain ? null : await keyHere();
      if (plain || key) return new Blob([plain ? body : await unseal(key, nameOf(edge), s, body)], { type: "image/avif" });
    } catch {
      // Dropped a moment ago, or damaged.
    }
  }
  return null;
}

async function tell(message, but = "") {
  for (const client of await sw.clients.matchAll({ type: "window" })) {
    if (client.id !== but) client.postMessage(message);
  }
}

async function dropExcept(prefix, names) {
  for (const name of await caches.keys()) {
    if (name.startsWith(prefix) && !names.includes(name)) await caches.delete(name);
  }
}

// --- signing out -------------------------------------------------------------

/** Nothing that is kept can be read any more, by whoever has the phone: the key goes, and what the server said. */
async function shut() {
  await note({ locked: true, key: null, mark: null, before: null });
  using = null;
  await dropSaid();
}

async function dropSaid() {
  for (const prefix of ["answers-", "lists-"]) await dropExcept(prefix, []);
}

/** Nobody is signed in: nothing is shown from here, and every page goes to the password. */
async function lock(but = "") {
  changes++;
  if (!(await known()).locked) await shut();
  else await dropSaid(); // one may have been written by a `sw.js` that was ended before it looked again
  if ((await known()).drop) await dropUnlocked();
  await tell({ signedOut: true }, but);
}

/** What was kept before it was encrypted goes when somebody signs out, as there is no locking it. If it will
 * not, or the app is closed first, it does when the server next says that nobody is signed in. */
async function dropUnlocked() {
  try {
    for (const edge of await sizesPlain()) await dropPlain(edge);
    opening = null;
    await note({ drop: false });
  } catch {
    // Next time.
  }
}

/** Locked before it is asked for, as the app may be closed before the answer. Unless told otherwise
 * it stays so, since the session may be over: the next check says. */
async function leave(request, but) {
  changes++;
  leaving++;
  try {
    await shut();
    if ((await sizesPlain()).length) await note({ locked: true, drop: true }); // `locked`, as a full phone is not to stop it
    const got = await fetch(request);
    if (got.ok) await lock(but);
    return got;
  } finally {
    changes++; // a check that asked meanwhile has to ask again
    leaving--;
  }
}

/** Somebody else has signed in, who may not be allowed what the last one was: nothing of theirs stays.
 * It is still locked, so none of it has been shown. */
async function handOver(who) {
  changes++;
  await shut();
  await note({ build: null });
  await dropExcept("shell-", []);
  for (const edge of await sizesKept()) await dropSize(edge); // or it stays locked, and is tried again
  opening = null;
  await note({ who });
}

/** From the server, which may say that the session has ended. */
async function ask(request) {
  const got = await fetch(request);
  if (got.status === 401) await lock();
  return got;
}

// --- the page ----------------------------------------------------------------

async function shell(request, pathname) {
  const path = PAGES.includes(pathname) ? "/" : pathname;
  const { build, locked } = await known();
  // The rest of it says nothing of the library, and a page that has begun needs it to find the password.
  const kept = build && !(locked && path === "/") && (await caches.match(path, { cacheName: shellIn(build), ignoreVary: true }));
  return kept || fetch(request);
}

const tagOf = (answer) => (answer.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");

/** All of a release or none of it. False if the server moved on meanwhile, signed us out or there
 * is no room. */
async function fetchShell(build) {
  const got = await Promise.all(SHELL.map((path) => fetch(path, { cache: "no-cache" })));
  if (got.some((answer) => !answer.ok || answer.redirected || tagOf(answer) !== build)) return false;
  try {
    const cache = await caches.open(shellIn(build));
    await Promise.all(SHELL.map((path, i) => cache.put(path, got[i])));
    return true;
  } catch {
    await caches.delete(shellIn(build));
    return false;
  }
}

// --- what the server says ----------------------------------------------------

/** The catalogue is another one. The last one's answers stay, for when there is no connection. */
async function turn(mark) {
  const { mark: was, before, who } = await known();
  if (mark === was) return;
  // An account's may be from when it was allowed more.
  const last = who ? null : was ?? before;
  await note({ mark, before: last });
  const both = [mark, last].filter(Boolean);
  await dropExcept("answers-", both.map(answersIn));
  await dropExcept("lists-", both.map(listsIn));
}

/** What was said about one catalogue. */
async function said(mark, path) {
  for (const cacheName of [listsIn(mark), answersIn(mark)]) {
    const found = await caches.match(path, { cacheName, ignoreVary: true });
    if (found) return found;
  }
  return null;
}

/** `at` is what `changes` was when it was asked for. */
async function keepAnswer(mark, path, answer, listed, at) {
  if ((await known()).locked) await check(); // somebody has just signed in
  if ((await known()).locked || at !== changes) return;
  const cacheName = listed ? listsIn(mark) : answersIn(mark);
  const cache = await caches.open(cacheName);
  await cache.put(path, answer);
  if ((await known()).locked) return void (await caches.delete(cacheName)); // signed out meanwhile
  if (listed) return;
  const all = await cache.keys();
  for (const old of all.slice(0, Math.max(0, all.length - MOST_ANSWERS))) await cache.delete(old);
}

async function answer(event, path) {
  const at = changes;
  const { mark, before, locked } = await known();
  const listed = event.request.headers.has(LISTED);
  const here = !locked && mark && (await said(mark, path));
  if (here) {
    if (listed) event.waitUntil(keepAnswer(mark, path, here.clone(), true, at));
    return here;
  }
  let got;
  try {
    got = await ask(event.request);
  } catch (error) {
    const old = !(await known()).locked && before && (await said(before, path));
    if (old) return old;
    throw error;
  }
  // It is filed under the catalogue it is about, which may be one that has just gone. Which one is
  // the server's now is for `check` to say: answers do not arrive in the order they were given.
  const theirs = got.headers.get("X-Mark");
  if (got.ok && theirs) {
    event.waitUntil(keepAnswer(theirs, path, got.clone(), listed, at));
    if (theirs !== mark) event.waitUntil(checkAndTell());
  }
  return got;
}

/** Whether the server has another catalogue or another release. One at a time. */
const check = () => (checking ??= look().finally(() => (checking = null)));

async function look() {
  const at = changes;
  const got = await fetch("/api/mark", { cache: "no-store", headers: { [WHO]: "1" } });
  if (got.status === 401) {
    await lock();
    return { signedOut: true };
  }
  if (got.status === 404) {
    // The server went back to a release that has no app, whose page must not be hidden by ours.
    for (const prefix of ["shell-", "answers-", "lists-"]) await dropExcept(prefix, []);
    await caches.delete(NOTES);
    await sw.registration.unregister();
    return {};
  }
  if (!got.ok) return {};
  const { mark, build, who = "", app } = await got.json();
  if (at !== changes) return look(); // it may be from before
  if (who !== ((await known()).who ?? "")) {
    await handOver(who);
    return look();
  }
  const { mark: was, build: had, locked } = await known();
  if (locked && leaving) return {}; // that will say
  if (locked) await note({ locked: false, drop: false });
  // What is on the screen came from that one, unless it was the server's answer.
  if (!locked && was !== null && was !== mark) news.changed = true;
  await turn(mark);
  if (build !== had && (await fetchShell(build))) {
    await note({ build });
    await dropExcept("shell-", [shellIn(build)]);
    if (had !== null) news.released = true;
  }
  return { mark, who, app };
}

/** The key of what is kept, once the server has given it to whoever is signed in. */
async function fetchKey() {
  const { key, locked, who = "" } = await known();
  if (key || locked) return keyHere();
  const at = changes;
  const got = await fetch("/api/key", { cache: "no-store" });
  if (!got.ok) throw new Error(`/api/key ${got.status}`);
  const given = await got.json();
  if (at !== changes || given.who !== who) throw new Error("somebody else has signed in");
  await note({ key: given.key });
  return keyHere();
}

/** A check that no page asked for. Whichever is open hears of it, or is told when it asks. */
async function checkAndTell() {
  try {
    await check();
  } catch {
    return; // no connection
  }
  if ((news.changed || news.released) && (await sw.clients.matchAll({ type: "window" })).length) await tell({ news: true });
}

/** Take photographs out, or say who is who. Everything the server said before that is out of date once it has. */
async function change(request) {
  const got = await ask(request);
  if (got.ok) {
    changes++;
    const { mark, before } = await known();
    await note({ mark: null, before: mark ?? before });
  }
  return got;
}

// --- pictures ----------------------------------------------------------------

const shown = (blob) => new Response(blob, { headers: { "X-Content-Type-Options": "nosniff" } });

async function picture(request, edge, s) {
  const here = await kept(edge, s);
  if (here) return shown(here);
  try {
    return await fetch(request);
  } catch (error) {
    if (!request.signal.aborted) {
      for (const other of instead(edge, [...(await sizes()).keys()])) {
        const found = await kept(other, s);
        if (found) return shown(found);
      }
    }
    throw error;
  }
}

/** As `_cards` in `photolib/hosted.py` answers it, if every one of them is here. */
async function cards(request, list) {
  const found = await Promise.all(list.map((s) => kept(160, s)));
  if (!found.every(Boolean)) return fetch(request);
  return new Response(
    new Blob(
      found.flatMap((blob) => {
        const size = new DataView(new ArrayBuffer(4));
        size.setUint32(0, blob.size);
        return [size.buffer, blob];
      }),
    ),
  );
}

// --- events ------------------------------------------------------------------

sw.addEventListener("install", () => sw.skipWaiting());
sw.addEventListener("activate", (event) => event.waitUntil(sw.clients.claim()));

sw.addEventListener("fetch", (event) => {
  const { request } = event;
  const { origin, pathname, search } = new URL(request.url);
  if (origin !== sw.location.origin) return;
  if (request.method === "POST" && CHANGES.includes(pathname)) event.respondWith(change(request));
  if (request.method === "POST" && request.headers.has(STAY)) event.respondWith(leave(request, event.clientId));
  if (request.method !== "GET") return;
  const asked = PICTURE.exec(pathname);
  const list = CARDS.exec(pathname);
  if (asked) event.respondWith(picture(request, edgeOf(asked[1]), asked[2]));
  else if (list) event.respondWith(cards(request, list[1].split(",")));
  else if (ANSWERS.includes(pathname)) event.respondWith(answer(event, pathname + search));
  else if (SHELL.includes(pathname) || PAGES.includes(pathname)) event.respondWith(shell(request, pathname));
  // Whatever the page does: one that is kept and does not work would otherwise never be replaced, and one that
  // was told that its session is over may have gone to the password with nothing locked.
  if (request.mode === "navigate" && ([...PAGES, "/login"].includes(pathname) || rootOf(pathname))) event.waitUntil(checkAndTell());
});

// `{ask: "check"}` is answered on the port it came with: `{mark, who, app, changed, released}`, `{signedOut}`
// or `{offline}`, `app` being the version of the Android app that the server has, and with `key: true` it has the `key` too, by which pictures are to be kept. A page is sent `{news: true}` when it had better ask, and
// `{changed, released}` when another one has, and `{signedOut}`. `{kept: true}` is that `keeper.js` has
// begun or dropped a size.
sw.addEventListener("message", (event) => {
  if (event.data.kept) opening = null;
  if (event.data.ask !== "check") return;
  const [port] = event.ports;
  const asked = async () => {
    const found = await check();
    return event.data.key && found.mark ? { ...found, key: await fetchKey() } : found;
  };
  event.waitUntil(
    asked().then(
      (found) => {
        port.postMessage({ ...found, ...news });
        const told = news;
        news = { changed: false, released: false };
        if (told.changed || told.released) return tell(told, event.source?.id); // any other page that is open
      },
      () => port.postMessage({ offline: true }),
    ),
  );
});
