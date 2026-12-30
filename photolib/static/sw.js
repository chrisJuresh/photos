const g = ["/", "/bundle.js", "/bundle.css", "/cards.js"], E = (t) => `answers-${t}`, L = (t) => `lists-${t}`, X = "X-Keep", H = "X-Stay", B = "X-Who", p = (t) => `shell-${t}`;
const j = (t) => t === 1 / 0 ? "full" : String(t), z = (t) => t === "full" ? 1 / 0 : Number(t);
function C(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const { name: a, ids: n, sizes: s } of t) {
    let i = 0;
    n.forEach((c, o) => e[c] = [a, i, i += s[o]]);
  }
  return e;
}
const V = (t, e) => t === 1 / 0 ? [] : [...e.filter((a) => a > t).sort((a, n) => a - n), ...e.filter((a) => a < t).sort((a, n) => n - a)], q = "index.json", K = /^pictures-(\d+|full)$/, O = () => navigator.storage.getDirectory();
async function I() {
  const t = [];
  for await (
    const e of
    /** @type {any} */
    (await O()).keys()
  ) {
    const a = K.exec(e)?.[1];
    a && t.push(z(a));
  }
  return t;
}
async function G(t, { create: e = !1 } = {}) {
  const a = await (await O()).getDirectoryHandle(`pictures-${j(t)}`, { create: e });
  let n = [];
  try {
    n = JSON.parse(await (await (await a.getFileHandle(q)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: n };
}
const J = async (t) => (await O()).removeEntry(`pictures-${j(t)}`, { recursive: !0 }), Y = /^\/p\/(\d+|full)\/([0-9a-f]{16})$/, _ = /^\/cards\/([0-9a-f,]+)$/, Q = ["/api/photos", "/api/facets", "/api/day"], Z = 200, y = "notes", r = (
  /** @type {any} */
  self
);
let v = null, U = null, M = null, d = 0, m = 0, w = { changed: !1, released: !1 };
const l = () => v ??= (async () => {
  const t = await (await caches.open(y)).match("/known");
  return { mark: null, before: null, build: null, locked: !t, ...t ? await t.json() : {} };
})();
async function f(t) {
  const e = Object.assign(await l(), t);
  try {
    await (await caches.open(y)).put("/known", Response.json(e));
  } catch (a) {
    if (!t.locked) throw a;
    await caches.delete(y);
  }
}
const N = () => U ??= I().then(
  (t) => new Map(t.map((e) => [e, null])),
  () => /* @__PURE__ */ new Map()
);
async function tt(t) {
  const { folder: e, packs: a } = await G(t);
  return { folder: e, at: C(a), files: /* @__PURE__ */ new Map() };
}
async function S(t, e) {
  const a = await N();
  if (!a.has(t) || (await l()).locked) return null;
  a.get(t) || a.set(t, tt(t));
  try {
    const { folder: n, at: s, files: i } = await a.get(t);
    if (!s[e]) return null;
    const [c, o, u] = s[e];
    return i.has(c) || i.set(c, n.getFileHandle(c).then((k) => k.getFile())), (await i.get(c)).slice(o, u, "image/avif");
  } catch {
    return null;
  }
}
async function W(t, e = "") {
  for (const a of await r.clients.matchAll({ type: "window" }))
    a.id !== e && a.postMessage(t);
}
async function h(t, e) {
  for (const a of await caches.keys())
    a.startsWith(t) && !e.includes(a) && await caches.delete(a);
}
async function T(t = "") {
  d++, (await l()).locked || await f({ locked: !0 }), await W({ signedOut: !0 }, t);
}
async function et(t, e) {
  d++, m++;
  try {
    await f({ locked: !0 });
    const a = await fetch(t);
    return a.ok && await T(e), a;
  } finally {
    d++, m--;
  }
}
async function at(t) {
  d++, await f({ locked: !0, mark: null, before: null, build: null });
  for (const e of ["shell-", "answers-", "lists-"]) await h(e, []);
  for (const e of await I()) await J(e);
  U = null, await f({ who: t });
}
async function $(t) {
  const e = await fetch(t);
  return e.status === 401 && await T(), e;
}
async function nt(t, e) {
  const { build: a, locked: n } = await l();
  return a && !(n && e === "/") && await caches.match(e, { cacheName: p(a), ignoreVary: !0 }) || fetch(t);
}
const st = (t) => (t.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");
async function it(t) {
  const e = await Promise.all(g.map((a) => fetch(a, { cache: "no-cache" })));
  if (e.some((a) => !a.ok || a.redirected || st(a) !== t)) return !1;
  try {
    const a = await caches.open(p(t));
    return await Promise.all(g.map((n, s) => a.put(n, e[s]))), !0;
  } catch {
    return await caches.delete(p(t)), !1;
  }
}
async function ct(t) {
  const { mark: e, before: a } = await l();
  if (t === e) return;
  const n = e ?? a;
  await f({ mark: t, before: n });
  const s = [t, n].filter(Boolean);
  await h("answers-", s.map(E)), await h("lists-", s.map(L));
}
async function x(t, e) {
  for (const a of [L(t), E(t)]) {
    const n = await caches.match(e, { cacheName: a, ignoreVary: !0 });
    if (n) return n;
  }
  return null;
}
async function F(t, e, a, n) {
  if (n) return (await caches.open(L(t))).put(e, a);
  const s = await caches.open(E(t));
  await s.put(e, a);
  const i = await s.keys();
  for (const c of i.slice(0, Math.max(0, i.length - Z))) await s.delete(c);
}
async function ot(t, e) {
  const { mark: a, before: n, locked: s } = await l(), i = t.request.headers.has(X), c = !s && a && await x(a, e);
  if (c)
    return i && t.waitUntil(F(a, e, c.clone(), !0)), c;
  let o;
  try {
    o = await $(t.request);
  } catch (k) {
    const A = !(await l()).locked && n && await x(n, e);
    if (A) return A;
    throw k;
  }
  const u = o.headers.get("X-Mark");
  return o.ok && u && (t.waitUntil(F(u, e, o.clone(), i)), u !== a && t.waitUntil(P())), o;
}
const D = () => M ??= b().finally(() => M = null);
async function b() {
  const t = d, e = await fetch("/api/mark", { cache: "no-store", headers: { [B]: "1" } });
  if (e.status === 401)
    return await T(), { signedOut: !0 };
  if (e.status === 404) {
    for (const u of ["shell-", "answers-", "lists-"]) await h(u, []);
    return await caches.delete(y), await r.registration.unregister(), {};
  }
  if (!e.ok) return {};
  const { mark: a, build: n, who: s = "" } = await e.json();
  if (t !== d) return b();
  if (s !== ((await l()).who ?? ""))
    return await at(s), b();
  const { mark: i, build: c, locked: o } = await l();
  return o && m ? {} : (o && await f({ locked: !1 }), !o && i !== null && i !== a && (w.changed = !0), await ct(a), n !== c && await it(n) && (await f({ build: n }), await h("shell-", [p(n)]), c !== null && (w.released = !0)), { mark: a, who: s });
}
async function P() {
  try {
    await D();
  } catch {
    return;
  }
  (w.changed || w.released) && (await r.clients.matchAll({ type: "window" })).length && await W({ news: !0 });
}
async function rt(t) {
  const e = await $(t);
  if (e.ok) {
    d++;
    const { mark: a, before: n } = await l();
    await f({ mark: null, before: a ?? n });
  }
  return e;
}
const R = (t) => new Response(t, { headers: { "X-Content-Type-Options": "nosniff" } });
async function lt(t, e, a) {
  const n = await S(e, a);
  if (n) return R(n);
  try {
    return await fetch(t);
  } catch (s) {
    if (!t.signal.aborted)
      for (const i of V(e, [...(await N()).keys()])) {
        const c = await S(i, a);
        if (c) return R(c);
      }
    throw s;
  }
}
async function ft(t, e) {
  const a = await Promise.all(e.map((n) => S(160, n)));
  return a.every(Boolean) ? new Response(
    new Blob(
      a.flatMap((n) => {
        const s = new DataView(new ArrayBuffer(4));
        return s.setUint32(0, n.size), [s.buffer, n];
      })
    )
  ) : fetch(t);
}
r.addEventListener("install", () => r.skipWaiting());
r.addEventListener("activate", (t) => t.waitUntil(r.clients.claim()));
r.addEventListener("fetch", (t) => {
  const { request: e } = t, { origin: a, pathname: n, search: s } = new URL(e.url);
  if (a !== r.location.origin || (e.method === "POST" && n === "/api/take-out" && t.respondWith(rt(e)), e.method === "POST" && e.headers.has(H) && t.respondWith(et(e, t.clientId)), e.method !== "GET")) return;
  const i = Y.exec(n), c = _.exec(n);
  i ? t.respondWith(lt(e, z(i[1]), i[2])) : c ? t.respondWith(ft(e, c[1].split(","))) : Q.includes(n) ? t.respondWith(ot(t, n + s)) : g.includes(n) && t.respondWith(nt(e, n)), e.mode === "navigate" && n === "/" && t.waitUntil(P());
});
r.addEventListener("message", (t) => {
  if (t.data.kept && (U = null), t.data.ask !== "check") return;
  const [e] = t.ports;
  t.waitUntil(
    D().then(
      (a) => {
        e.postMessage({ ...a, ...w });
        const n = w;
        if (w = { changed: !1, released: !1 }, n.changed || n.released) return W(n, t.source?.id);
      },
      () => e.postMessage({ offline: !0 })
    )
  );
});
