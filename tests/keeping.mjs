// A phone with the site open on it, for `test_keeping.py`: the page's own `keeper.js` and `sw.js`, with only
// as much of a browser under them as they use. The server is the real one.
//
//   node tests/keeping.mjs browser ORIGIN COOKIE
//   node tests/keeping.mjs app ORIGIN COOKIE JAVA CLASSES FOLDER
//   node tests/keeping.mjs app-1 ORIGIN COOKIE JAVA CLASSES FOLDER
//
// In the last two the page is in the Android app, as it is now and in its first version: its Java keeps the pictures
// and answers for them, and what is Android's own in `App.java` is played here. A line of JSON is asked and one is answered.

import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import http from "node:http";
import { createInterface } from "node:readline";

const [way, origin, session, java, classes, folder] = process.argv.slice(2);
const SITE = "https://gallery.test";
const LIB = new URL("../ui/src/", import.meta.url);

const net = { online: true, wifi: true, cookie: session, full: false, room: Infinity, many: Infinity }; // how many /many until Wi-Fi goes
const last = {}; // what the page was told
let signedOut = false;

const has = (name, value) => Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
const nap = (ms) => new Promise((done) => setTimeout(done, ms));

// --- the network -------------------------------------------------------------

/** The server's answer, by nothing but the network. */
function server(request) {
  if (!net.online || net.lost?.includes(new URL(request.url).pathname)) throw new TypeError("Failed to fetch");
  const { pathname, search } = new URL(request.url);
  if (pathname.startsWith("/many/") && --net.many <= 0) net.wifi = false;
  const headers = { ...Object.fromEntries(request.headers), Host: "gallery.test", Origin: SITE };
  if (net.cookie) headers.Cookie = `__Host-photos=${net.cookie}`;
  return new Promise((done, failed) => {
    const asked = http.request(origin + pathname + search, { method: request.method, headers }, async (answer) => {
      const parts = [];
      for await (const part of answer) parts.push(part);
      if (pathname === "/logout" && answer.statusCode < 400) net.cookie = "";
      const body = [204, 304].includes(answer.statusCode) ? null : Buffer.concat(parts);
      const { "content-type": type, etag, "x-mark": mark } = answer.headers;
      done(new Response(body, {
        status: answer.statusCode === 303 ? 200 : answer.statusCode, // the page after it is of no account here
        headers: Object.entries({ "Content-Type": type, ETag: etag, "X-Mark": mark }).filter(([, value]) => value),
      }));
    });
    asked.on("error", failed);
    asked.end();
  });
}

const asRequest = (what, options) => (what instanceof Request ? what : new Request(new URL(what, SITE), options));

/** As the app's `shouldInterceptRequest`, which is asked before the network is. */
async function outside(what, options) {
  const request = asRequest(what, options);
  const { pathname } = new URL(request.url);
  if (way !== "browser" && request.method === "GET" && app.open()) {
    const here = await app.ask(`answer ${pathname} ${!net.online}`);
    if (here !== "none") return new Response(Buffer.from(here, "hex"));
  }
  return server(request);
}

// --- the browser -------------------------------------------------------------

class Folder {
  constructor() {
    this.all = new Map();
  }
  async getDirectoryHandle(name, { create = false } = {}) {
    if (!this.all.has(name) && !create) throw new DOMException(`no ${name}`, "NotFoundError");
    if (!this.all.has(name)) this.all.set(name, new Folder());
    return this.all.get(name);
  }
  async getFileHandle(name, { create = false } = {}) {
    if (net.unread && name === "index.json") throw new DOMException("it could not be read", "NotReadableError");
    if (!this.all.has(name) && !create) throw new DOMException(`no ${name}`, "NotFoundError");
    if (!this.all.has(name)) this.all.set(name, new Blob([]));
    const { all } = this;
    return {
      getFile: async () => all.get(name),
      createWritable: async () => {
        if (net.full) throw new Error("the phone is full");
        const parts = [];
        const close = async () => {
          const file = new Blob(parts);
          if (held() + file.size > net.room) throw new Error("the phone is full"); // the old one is there until the new one is
          all.set(name, file);
        };
        return { write: async (part) => parts.push(part), close };
      },
    };
  }
  async removeEntry(name) {
    if (net.stuck && name.startsWith("pictures-")) throw new Error("the app was closed");
    if (!this.all.delete(name)) throw new Error(`no ${name}`);
  }
  async *keys() {
    yield* [...this.all.keys()];
  }
}

/** How many bytes there are in all of them. */
const held = (folder = root) =>
  [...folder.all.values()].reduce((sum, one) => sum + (one instanceof Folder ? held(one) : one.size), 0);

class Store {
  constructor() {
    this.all = new Map();
  }
  key = (what) => new URL(what.url ?? what, SITE).href;
  put = async (what, answer) => {
    if (net.unsaid && this.key(what).endsWith("/known")) throw new Error("the phone is full");
    this.all.set(this.key(what), answer);
  };
  match = async (what) => this.all.get(this.key(what))?.clone();
  keys = async () => [...this.all.keys()].map((url) => new Request(url));
  delete = async (what) => this.all.delete(this.key(what));
}

const stores = new Map();
const caches = {
  open: async (name) => stores.get(name) ?? stores.set(name, new Store()).get(name),
  keys: async () => [...stores.keys()],
  has: async (name) => stores.has(name),
  delete: async (name) => stores.delete(name),
  match: async (what, { cacheName }) => stores.get(cacheName)?.match(what),
};

const clock = performance.now.bind(performance);
let ahead = 0;
performance.now = () => clock() + (ahead += net.slow ?? 0); // `slow`: so many ms go by each time it is looked at

const root = new Folder();
const storage = { getDirectory: async () => root };

// --- sw.js, by itself --------------------------------------------------------

let heard = {}; // what it listens to
const toPage = new EventTarget();
const page = { id: "page", postMessage: (data) => toPage.dispatchEvent(Object.assign(new Event("message"), { data })) };

/** Its source and that of what it imports, as one script: it has a `fetch` and a `self` of its own. */
function worker() {
  const read = (name) => readFileSync(new URL(name, LIB), "utf8");
  const names = (list) => list.split(",").map((one) => one.trim()).filter(Boolean).join(", ");
  const inline = (source) =>
    source
      .replace(/^import \{([^}]*)\} from "\.\/(?:lib\/)?(\w+)\.js";$/gm, (_, list, name) => `const {${names(list)}} = its_${name};`)
      .replace(/^export (?=const|class|function|async)/gm, "");
  const module = (name) => {
    const source = read(`lib/${name}.js`);
    const given = [...source.matchAll(/^export (?:async )?(?:const|class|function) (\w+)/gm)].map(([, one]) => one);
    return `const its_${name} = (() => {${inline(source)}\nreturn { ${given.join(", ")} };})();`;
  };
  const self = {
    location: { origin: SITE },
    clients: { matchAll: async () => [page], claim: async () => {} },
    skipWaiting: async () => {},
    registration: { unregister: async () => {} },
    addEventListener: (type, answer) => (heard[type] = answer),
  };
  heard = {};
  const script = `${module("kept")}\n${module("sealed")}\n${module("packs")}\n${module("viewing")}\n${inline(read("sw.js"))}`;
  new Function("self", "fetch", "caches", "navigator", script)(self, outside, caches, { storage });
}

/** What the page asks for, which `sw.js` stands before. */
async function inside(what, options) {
  const request = asRequest(what, options);
  let answer = null;
  heard.fetch({ request, clientId: page.id, respondWith: (one) => (answer = one), waitUntil: (one) => one.catch(() => {}) });
  return answer ?? outside(request);
}

// --- the app -----------------------------------------------------------------

const first = way === "app-1";
const app = {
  level: "0",
  busy: Promise.resolve(),
  whose: "",
  minded: "", // the session the server said whose it is
  locked: "", // the first version's: the session that was signed out of
  allowed: false, // to install a later version of itself
  open: () => Boolean(net.cookie) && (first ? net.cookie !== app.locked : net.cookie === app.minded),
};

/** `App.java`, but for the jobs. Its `look` is this `sync`. */
function startApp() {
  const kept = spawn(java, ["-Dsun.net.http.allowRestrictedHeaders=true", "-cp", classes, "uk.chrisj.photos.Try", folder], {
    stdio: ["pipe", "pipe", "inherit"],
  });
  const waiting = [];
  createInterface({ input: kept.stdout }).on("line", (line) => waiting.shift()(line.slice(2)));
  kept.on("exit", () => process.exit(1)); // or its answer would be waited for for ever
  app.ask = (line) => new Promise((done) => (waiting.push(done), kept.stdin.write(`${line}\n`)));

  let told = { state: "", done: 0, total: 0 };
  const show = (state, done = told.done, total = told.total) => {
    told = { state, done: Number(done), total: Number(total) };
    dispatchEvent(Object.assign(new Event("photosapp"), { detail: told }));
  };
  const mind = async () => {
    const { cookie } = net;
    if (!cookie || !net.online) return;
    const answer = await server(asRequest("/api/mark", { headers: first ? {} : { "X-Who": "1" } }));
    if (!answer.ok) return;
    if (first) return void (app.locked = "");
    const { who = "" } = await answer.json();
    if (who !== app.whose) {
      await app.ask("drop 0");
      if ((await app.ask("empty")) !== "true") return;
      app.whose = who;
      show("", 0, 0);
    }
    const given = await (await server(asRequest("/api/key"))).json();
    if (given.who !== who) return;
    await app.ask(`key ${given.key}`);
    app.minded = cookie;
  };
  const look = async () => {
    if (!app.open()) await mind();
    if (app.level === "0") return show("", 0, 0);
    if (!app.open()) return;
    if (!first) {
      await app.ask("seal");
      app.drop = false;
    }
    show("working");
    const requests = net.online && net.wifi ? Math.min(net.many + 1, 1e6) : 0; // one is for what there is
    const cookie = net.cookie && `__Host-photos=${net.cookie}`;
    const spare = net.full ? 2 ** 60 : 0;
    const [end, done, total] = (await app.ask(`run ${app.level} ${2 ** 40} ${spare} ${requests} ${origin} ${cookie}`)).split(" ");
    if (end === "WIFI") net.wifi = false;
    if (total === "0") show(end.toLowerCase()); // it came to nothing, and as far as it was it still is
    else show(end.toLowerCase(), done, total);
  };
  const next = (work) => (app.busy = app.busy.then(work));
  // A page that asks an older app for more than it has fails here.
  has("photosApp", Object.freeze({
    told: () => JSON.stringify(told),
    level: () => app.level,
    keep: (level) => {
      app.level = level;
      show(level === "0" ? "" : "working", 0, 0);
      next(() => app.ask(`drop ${level}`)).then(() => next(look));
    },
    sync: () => next(look),
    lock: () => {
      Object.assign(app, { locked: net.cookie, minded: "" });
      app.drop = true;
      if (!first) next(() => app.ask("key "));
    },
    over: () => {},
    ...(first ? {} : { version: () => 3, updates: () => app.allowed, allow: () => void (app.allowed = true),
      update: () => next(() => dispatchEvent(Object.assign(new Event("photosapp"), { detail: { updating: "failed" } }))), }),
  }));
  root.all.set("pictures-160", new Folder()); // kept by the page before it knew of the app
}

// --- the page ----------------------------------------------------------------

const events = new EventTarget();
for (const name of ["addEventListener", "removeEventListener", "dispatchEvent"]) has(name, events[name].bind(events));
has("window", globalThis);
has("document", { hidden: false, addEventListener: () => {} });
has("fetch", inside);
has("caches", caches);
has("FileSystemFileHandle", class {
  createWritable() {}
});
const settings = new Map();
has("localStorage", {
  getItem: (name) => settings.get(name) ?? null,
  setItem: (name, value) => settings.set(name, String(value)),
  removeItem: (name) => settings.delete(name),
});
const newWorker = () =>
  Object.assign(new EventTarget(), {
    controller: {
      postMessage: (data, ports = []) => heard.message({ data, ports, source: page, waitUntil: (one) => one.catch(() => {}) }),
    },
    ready: Promise.resolve(),
  });
let serviceWorker = newWorker();
toPage.addEventListener("message", ({ data }) => serviceWorker.dispatchEvent(Object.assign(new Event("message"), { data })));
has("navigator", {
  storage,
  userAgent: "Mozilla/5.0 (Linux; Android 16) Chrome",
  get serviceWorker() { return serviceWorker; },
  locks: { request: (_, options, work) => work() },
  connection: { get type() { return net.wifi ? "wifi" : "cellular"; } },
  get onLine() { return net.online; },
});

if (way !== "browser") startApp();
if (way === "app") app.ask("key ");
const { canKeep, createKeeper } = await import(new URL("lib/keeper.js", LIB));
const { STAY, edgeOf } = await import(new URL("lib/kept.js", LIB));
if (!canKeep()) throw new Error("nothing can be kept");

let keeper;
/** The page is opened, for the first time or again: it and `sw.js` know nothing but what they wrote down. */
function open() {
  worker();
  serviceWorker = newWorker();
  const mine = (keeper = createKeeper({
    onState: (state) => mine === keeper && Object.assign(last, state),
    onSaid: (said) => mine === keeper && (signedOut = Boolean(said.signedOut)),
    views: () => [(cursor) => `/api/photos${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ""}`],
  }));
  return keeper.start(false);
}

/** Once there is no more to do, or nothing that can be done. */
async function settled() {
  const since = Date.now();
  for (let still = 0; still < 3; ) {
    if (Date.now() - since > 60_000) throw new Error(`still ${JSON.stringify(last)}`);
    await nap(15);
    await app.busy;
    still = ["working", "sealing"].includes(last.state) ? 0 : still + 1;
  }
}

/** All there is in the browser's own storage, but for the page itself. */
async function written() {
  const parts = [...settings.values()];
  for (const folder of root.all.values()) for (const file of folder.all.values()) parts.push(Buffer.from(await file.arrayBuffer()));
  for (const [name, { all }] of stores) {
    if (name.startsWith("shell-")) continue;
    for (const answer of all.values()) parts.push(Buffer.from(await answer.clone().arrayBuffer()));
  }
  return parts.map((one) => one.toString("latin1")).join("\n");
}

const doing = {
  open,
  written,
  /** Kept by a page, or an app, from before any were encrypted. */
  async old({ edge, pictures }) {
    const packs = Object.entries(pictures).map(([id, text], i) => ({ name: `p-${i}`, ids: [id], sizes: [text.length], text }));
    if (way !== "browser") {
      const at = `${folder}/${edge}`;
      mkdirSync(at);
      for (const { name, text } of packs) writeFileSync(`${at}/${name}`, text);
      writeFileSync(`${at}/index`, packs.map(({ name, ids, sizes }) => `${name} ${ids[0]}:${sizes[0]}\n`).join(""));
      return void (await app.ask("reopen"));
    }
    const size = await root.getDirectoryHandle(`pictures-${edge}`, { create: true });
    for (const { name, text } of packs) size.all.set(name, new Blob([text]));
    size.all.set("index.json", new Blob([JSON.stringify(packs.map(({ text, ...pack }) => pack))]));
  },
  keep: ({ level }) => keeper.keep(edgeOf(level)),
  /** The page is come back to. */
  look: () => keeper.resume(),
  /** The panel is opened. */
  offers: () => keeper.look(),
  notNow: () => keeper.notNow(),
  away: () => keeper.away(),
  /** Where it leads outside the app, if it does. */
  update() {
    let to = null;
    has("location", { origin: SITE, assign: (url) => (to = url) });
    keeper.update();
    return to;
  },
  allow: () => (keeper.allow(), keeper.look()), // which the page does too when Android's own is closed
  net: (change) => void Object.assign(net, change),
  signIn: ({ cookie }) => void (net.cookie = cookie),
  /** As `App.svelte` and `api.js` do. */
  async signOut() {
    const stay = keeper.halt();
    if (!net.online) return keeper.resume();
    try {
      await inside("/logout", { method: "POST", headers: stay ? { [STAY]: "1" } : {} });
    } catch {
      return keeper.resume();
    }
    doing.login();
  },
  /** The page is at the password, where `Shell.java` minds that. */
  login() {
    if (way !== "app" || !app.drop || net.stuck) return;
    app.drop = false;
    app.busy = app.busy.then(() => app.ask("plain"));
  },
  /** Another page of the site is opened, whatever the one before it did. */
  async navigate({ path }) {
    const waited = [];
    const request = { url: `${SITE}${path}`, method: "GET", mode: "navigate", headers: new Headers() };
    heard.fetch({ request, clientId: "", respondWith: (one) => waited.push(one), waitUntil: (one) => waited.push(one) });
    await Promise.allSettled(waited);
  },
  /** All that is kept at a size is there and holds nothing. */
  async empty({ edge }) {
    const { all } = await root.getDirectoryHandle(`sealed-${edge}`);
    for (const name of all.keys()) if (name !== "index.json") all.set(name, new Blob([]));
  },
  /** How many bytes there are in the browser's own storage. */
  held: () => held(),
  async get({ path }) {
    try {
      const answer = await inside(path);
      return answer.ok ? Buffer.from(await answer.arrayBuffer()).toString("latin1") : answer.status;
    } catch {
      return null;
    }
  },
};

for await (const line of createInterface({ input: process.stdin })) {
  const { op, ...how } = JSON.parse(line);
  const got = await doing[op](how);
  if (!["get", "net", "old", "written", "held", "empty"].includes(op)) await settled();
  const { offers, level, ...state } = last;
  const inPage = [...root.all.keys()].sort(); // in the browser's own storage
  const said = { inPage, got: ["get", "written", "held", "update"].includes(op) ? got : undefined, signedOut, ...state };
  said.level = level === Infinity ? "full" : level;
  said.offers = offers?.map(({ edge, bytes }) => [edge === Infinity ? "full" : edge, bytes]);
  console.log(JSON.stringify(said));
}
process.exit(0);
