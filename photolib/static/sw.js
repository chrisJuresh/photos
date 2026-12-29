const p = ["/", "/bundle.js", "/bundle.css", "/cards.js"], m = (t) => `answers-${t}`, k = (t) => `lists-${t}`, x = "X-Keep", w = (t) => `shell-${t}`;
function D(t) {
  const a = /* @__PURE__ */ Object.create(null);
  for (const { name: e, ids: n, sizes: s } of t) {
    let i = 0;
    n.forEach((c, r) => a[c] = [e, i, i += s[r]]);
  }
  return a;
}
const $ = (t, a) => [
  ...a.filter((e) => e > t).sort((e, n) => e - n),
  ...a.filter((e) => e < t).sort((e, n) => n - e)
], z = "index.json", I = /^pictures-(\d+)$/, A = () => navigator.storage.getDirectory();
async function F() {
  const t = [];
  for await (
    const a of
    /** @type {any} */
    (await A()).keys()
  ) {
    const e = Number(I.exec(a)?.[1]);
    e && t.push(e);
  }
  return t;
}
async function P(t, { create: a = !1 } = {}) {
  const e = await (await A()).getDirectoryHandle(`pictures-${t}`, { create: a });
  let n = [];
  try {
    n = JSON.parse(await (await (await e.getFileHandle(z)).getFile()).text());
  } catch {
  }
  return { folder: e, packs: n };
}
const B = /^\/p\/(\d+)\/([0-9a-f]{16})$/, H = /^\/cards\/([0-9a-f,]+)$/, X = ["/api/photos", "/api/facets", "/api/day"], C = 200, b = "notes", o = (
  /** @type {any} */
  self
);
let V = null, L = null, S = null, g = 0, l = { changed: !1, released: !1 };
const f = () => V ??= (async () => {
  const t = await (await caches.open(b)).match("/known");
  return { mark: null, before: null, build: null, ...t ? await t.json() : {} };
})();
async function E(t) {
  const a = Object.assign(await f(), t);
  await (await caches.open(b)).put("/known", Response.json(a));
}
const N = () => L ??= F().then(
  (t) => new Map(t.map((a) => [a, null])),
  () => /* @__PURE__ */ new Map()
);
async function q(t) {
  const { folder: a, packs: e } = await P(t);
  return { folder: a, at: D(e), files: /* @__PURE__ */ new Map() };
}
async function y(t, a) {
  const e = await N();
  if (!e.has(t)) return null;
  e.get(t) || e.set(t, q(t));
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
async function K(t, a) {
  const { build: e } = await f();
  return e && await caches.match(a, { cacheName: w(e), ignoreVary: !0 }) || fetch(t);
}
const G = (t) => (t.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");
async function J(t) {
  const a = await Promise.all(p.map((e) => fetch(e, { cache: "no-cache" })));
  if (a.some((e) => !e.ok || e.redirected || G(e) !== t)) return !1;
  try {
    const e = await caches.open(w(t));
    return await Promise.all(p.map((n, s) => e.put(n, a[s]))), !0;
  } catch {
    return await caches.delete(w(t)), !1;
  }
}
async function _(t) {
  const { mark: a, before: e } = await f();
  if (t === a) return;
  const n = a ?? e;
  await E({ mark: t, before: n });
  const s = [t, n].filter(Boolean);
  await h("answers-", s.map(m)), await h("lists-", s.map(k));
}
async function M(t, a) {
  for (const e of [k(t), m(t)]) {
    const n = await caches.match(a, { cacheName: e, ignoreVary: !0 });
    if (n) return n;
  }
  return null;
}
async function O(t, a, e, n) {
  if (n) return (await caches.open(k(t))).put(a, e);
  const s = await caches.open(m(t));
  await s.put(a, e);
  const i = await s.keys();
  for (const c of i.slice(0, Math.max(0, i.length - C))) await s.delete(c);
}
async function Q(t, a) {
  const { mark: e, before: n } = await f(), s = t.request.headers.has(x), i = e && await M(e, a);
  if (i)
    return s && t.waitUntil(O(e, a, i.clone(), !0)), i;
  let c;
  try {
    c = await fetch(t.request);
  } catch (d) {
    const u = n && await M(n, a);
    if (u) return u;
    throw d;
  }
  const r = c.headers.get("X-Mark");
  return c.ok && r && (t.waitUntil(O(r, a, c.clone(), s)), r !== e && t.waitUntil(j())), c;
}
const T = () => S ??= U().finally(() => S = null);
async function U() {
  const t = g, a = await fetch("/api/mark", { cache: "no-store" });
  if (a.status === 401) return { signedOut: !0 };
  if (a.status === 404) {
    for (const c of ["shell-", "answers-", "lists-"]) await h(c, []);
    return await caches.delete(b), await o.registration.unregister(), {};
  }
  if (!a.ok) return {};
  const { mark: e, build: n } = await a.json();
  if (t !== g) return U();
  const { mark: s, build: i } = await f();
  return s !== null && s !== e && (l.changed = !0), await _(e), n !== i && await J(n) && (await E({ build: n }), await h("shell-", [w(n)]), i !== null && (l.released = !0)), { mark: e };
}
async function j() {
  try {
    await T();
  } catch {
    return;
  }
  (l.changed || l.released) && (await o.clients.matchAll({ type: "window" })).length && await R({ news: !0 });
}
async function Y(t) {
  const a = await fetch(t);
  if (a.ok) {
    g++;
    const { mark: e, before: n } = await f();
    await E({ mark: null, before: e ?? n });
  }
  return a;
}
const W = (t) => new Response(t, { headers: { "X-Content-Type-Options": "nosniff" } });
async function Z(t, a, e) {
  const n = await y(a, e);
  if (n) return W(n);
  try {
    return await fetch(t);
  } catch (s) {
    if (!t.signal.aborted)
      for (const i of $(a, [...(await N()).keys()])) {
        const c = await y(i, e);
        if (c) return W(c);
      }
    throw s;
  }
}
async function v(t, a) {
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
  if (e !== o.location.origin || (a.method === "POST" && n === "/api/take-out" && t.respondWith(Y(a)), a.method !== "GET")) return;
  const i = B.exec(n), c = H.exec(n);
  i ? t.respondWith(Z(a, Number(i[1]), i[2])) : c ? t.respondWith(v(a, c[1].split(","))) : X.includes(n) ? t.respondWith(Q(t, n + s)) : p.includes(n) && t.respondWith(K(a, n)), a.mode === "navigate" && n === "/" && t.waitUntil(j());
});
o.addEventListener("message", (t) => {
  if (t.data.kept && (L = null), t.data.ask !== "check") return;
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
