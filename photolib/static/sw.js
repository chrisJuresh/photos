const p = ["/", "/bundle.js", "/bundle.css", "/cards.js"], m = (t) => `answers-${t}`, k = (t) => `lists-${t}`, N = "X-Keep", w = (t) => `shell-${t}`;
const z = (t) => t === 1 / 0 ? "full" : String(t), M = (t) => t === "full" ? 1 / 0 : Number(t);
function D(t) {
  const a = /* @__PURE__ */ Object.create(null);
  for (const { name: e, ids: n, sizes: s } of t) {
    let i = 0;
    n.forEach((c, r) => a[c] = [e, i, i += s[r]]);
  }
  return a;
}
const I = (t, a) => t === 1 / 0 ? [] : [...a.filter((e) => e > t).sort((e, n) => e - n), ...a.filter((e) => e < t).sort((e, n) => n - e)], $ = "index.json", P = /^pictures-(\d+|full)$/, W = () => navigator.storage.getDirectory();
async function B() {
  const t = [];
  for await (
    const a of
    /** @type {any} */
    (await W()).keys()
  ) {
    const e = P.exec(a)?.[1];
    e && t.push(M(e));
  }
  return t;
}
async function H(t, { create: a = !1 } = {}) {
  const e = await (await W()).getDirectoryHandle(`pictures-${z(t)}`, { create: a });
  let n = [];
  try {
    n = JSON.parse(await (await (await e.getFileHandle($)).getFile()).text());
  } catch {
  }
  return { folder: e, packs: n };
}
const X = /^\/p\/(\d+|full)\/([0-9a-f]{16})$/, C = /^\/cards\/([0-9a-f,]+)$/, V = ["/api/photos", "/api/facets", "/api/day"], q = 200, L = "notes", o = (
  /** @type {any} */
  self
);
let K = null, A = null, b = null, g = 0, l = { changed: !1, released: !1 };
const f = () => K ??= (async () => {
  const t = await (await caches.open(L)).match("/known");
  return { mark: null, before: null, build: null, ...t ? await t.json() : {} };
})();
async function E(t) {
  const a = Object.assign(await f(), t);
  await (await caches.open(L)).put("/known", Response.json(a));
}
const F = () => A ??= B().then(
  (t) => new Map(t.map((a) => [a, null])),
  () => /* @__PURE__ */ new Map()
);
async function G(t) {
  const { folder: a, packs: e } = await H(t);
  return { folder: a, at: D(e), files: /* @__PURE__ */ new Map() };
}
async function y(t, a) {
  const e = await F();
  if (!e.has(t)) return null;
  e.get(t) || e.set(t, G(t));
  try {
    const { folder: n, at: s, files: i } = await e.get(t);
    if (!s[a]) return null;
    const [c, r, d] = s[a];
    return i.has(c) || i.set(c, n.getFileHandle(c).then((u) => u.getFile())), (await i.get(c)).slice(r, d, "image/avif");
  } catch {
    return null;
  }
}
async function R(t, a = "") {
  for (const e of await o.clients.matchAll({ type: "window" }))
    e.id !== a && e.postMessage(t);
}
async function h(t, a) {
  for (const e of await caches.keys())
    e.startsWith(t) && !a.includes(e) && await caches.delete(e);
}
async function J(t, a) {
  const { build: e } = await f();
  return e && await caches.match(a, { cacheName: w(e), ignoreVary: !0 }) || fetch(t);
}
const _ = (t) => (t.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");
async function Q(t) {
  const a = await Promise.all(p.map((e) => fetch(e, { cache: "no-cache" })));
  if (a.some((e) => !e.ok || e.redirected || _(e) !== t)) return !1;
  try {
    const e = await caches.open(w(t));
    return await Promise.all(p.map((n, s) => e.put(n, a[s]))), !0;
  } catch {
    return await caches.delete(w(t)), !1;
  }
}
async function Y(t) {
  const { mark: a, before: e } = await f();
  if (t === a) return;
  const n = a ?? e;
  await E({ mark: t, before: n });
  const s = [t, n].filter(Boolean);
  await h("answers-", s.map(m)), await h("lists-", s.map(k));
}
async function S(t, a) {
  for (const e of [k(t), m(t)]) {
    const n = await caches.match(a, { cacheName: e, ignoreVary: !0 });
    if (n) return n;
  }
  return null;
}
async function U(t, a, e, n) {
  if (n) return (await caches.open(k(t))).put(a, e);
  const s = await caches.open(m(t));
  await s.put(a, e);
  const i = await s.keys();
  for (const c of i.slice(0, Math.max(0, i.length - q))) await s.delete(c);
}
async function Z(t, a) {
  const { mark: e, before: n } = await f(), s = t.request.headers.has(N), i = e && await S(e, a);
  if (i)
    return s && t.waitUntil(U(e, a, i.clone(), !0)), i;
  let c;
  try {
    c = await fetch(t.request);
  } catch (d) {
    const u = n && await S(n, a);
    if (u) return u;
    throw d;
  }
  const r = c.headers.get("X-Mark");
  return c.ok && r && (t.waitUntil(U(r, a, c.clone(), s)), r !== e && t.waitUntil(x())), c;
}
const T = () => b ??= j().finally(() => b = null);
async function j() {
  const t = g, a = await fetch("/api/mark", { cache: "no-store" });
  if (a.status === 401) return { signedOut: !0 };
  if (a.status === 404) {
    for (const c of ["shell-", "answers-", "lists-"]) await h(c, []);
    return await caches.delete(L), await o.registration.unregister(), {};
  }
  if (!a.ok) return {};
  const { mark: e, build: n } = await a.json();
  if (t !== g) return j();
  const { mark: s, build: i } = await f();
  return s !== null && s !== e && (l.changed = !0), await Y(e), n !== i && await Q(n) && (await E({ build: n }), await h("shell-", [w(n)]), i !== null && (l.released = !0)), { mark: e };
}
async function x() {
  try {
    await T();
  } catch {
    return;
  }
  (l.changed || l.released) && (await o.clients.matchAll({ type: "window" })).length && await R({ news: !0 });
}
async function v(t) {
  const a = await fetch(t);
  if (a.ok) {
    g++;
    const { mark: e, before: n } = await f();
    await E({ mark: null, before: e ?? n });
  }
  return a;
}
const O = (t) => new Response(t, { headers: { "X-Content-Type-Options": "nosniff" } });
async function tt(t, a, e) {
  const n = await y(a, e);
  if (n) return O(n);
  try {
    return await fetch(t);
  } catch (s) {
    if (!t.signal.aborted)
      for (const i of I(a, [...(await F()).keys()])) {
        const c = await y(i, e);
        if (c) return O(c);
      }
    throw s;
  }
}
async function et(t, a) {
  const e = await Promise.all(a.map((n) => y(160, n)));
  return e.every(Boolean) ? new Response(
    new Blob(
      e.flatMap((n) => {
        const s = new DataView(new ArrayBuffer(4));
        return s.setUint32(0, n.size), [s.buffer, n];
      })
    )
  ) : fetch(t);
}
o.addEventListener("install", () => o.skipWaiting());
o.addEventListener("activate", (t) => t.waitUntil(o.clients.claim()));
o.addEventListener("fetch", (t) => {
  const { request: a } = t, { origin: e, pathname: n, search: s } = new URL(a.url);
  if (e !== o.location.origin || (a.method === "POST" && n === "/api/take-out" && t.respondWith(v(a)), a.method !== "GET")) return;
  const i = X.exec(n), c = C.exec(n);
  i ? t.respondWith(tt(a, M(i[1]), i[2])) : c ? t.respondWith(et(a, c[1].split(","))) : V.includes(n) ? t.respondWith(Z(t, n + s)) : p.includes(n) && t.respondWith(J(a, n)), a.mode === "navigate" && n === "/" && t.waitUntil(x());
});
o.addEventListener("message", (t) => {
  if (t.data.kept && (A = null), t.data.ask !== "check") return;
  const [a] = t.ports;
  t.waitUntil(
    T().then(
      (e) => {
        a.postMessage({ ...e, ...l });
        const n = l;
        if (l = { changed: !1, released: !1 }, n.changed || n.released) return R(n, t.source?.id);
      },
      () => a.postMessage({ offline: !0 })
    )
  );
});
