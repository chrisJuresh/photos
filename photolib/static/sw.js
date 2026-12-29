const p = ["/", "/bundle.js", "/bundle.css", "/cards.js"], m = (t) => `answers-${t}`, k = (t) => `lists-${t}`, j = "X-Keep", w = (t) => `shell-${t}`;
function x(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const { name: a, ids: n, sizes: s } of t) {
    let i = 0;
    n.forEach((c, r) => e[c] = [a, i, i += s[r]]);
  }
  return e;
}
const D = (t, e) => [
  ...e.filter((a) => a > t).sort((a, n) => a - n),
  ...e.filter((a) => a < t).sort((a, n) => n - a)
], $ = "index.json", z = /^pictures-(\d+)$/, A = () => navigator.storage.getDirectory();
async function I() {
  const t = [];
  for await (
    const e of
    /** @type {any} */
    (await A()).keys()
  ) {
    const a = Number(z.exec(e)?.[1]);
    a && t.push(a);
  }
  return t;
}
async function F(t, { create: e = !1 } = {}) {
  const a = await (await A()).getDirectoryHandle(`pictures-${t}`, { create: e });
  let n = [];
  try {
    n = JSON.parse(await (await (await a.getFileHandle($)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: n };
}
const P = /^\/p\/(\d+)\/([0-9a-f]{16})$/, B = /^\/cards\/([0-9a-f,]+)$/, H = ["/api/photos", "/api/facets", "/api/day"], X = 200, b = "notes", o = (
  /** @type {any} */
  self
);
let C = null, L = null, S = null, g = 0, l = { changed: !1, released: !1 };
const f = () => C ??= (async () => {
  const t = await (await caches.open(b)).match("/known");
  return { mark: null, before: null, build: null, ...t ? await t.json() : {} };
})();
async function E(t) {
  const e = Object.assign(await f(), t);
  await (await caches.open(b)).put("/known", Response.json(e));
}
const N = () => L ??= I().then(
  (t) => new Map(t.map((e) => [e, null])),
  () => /* @__PURE__ */ new Map()
);
async function V(t) {
  const { folder: e, packs: a } = await F(t);
  return { folder: e, at: x(a), files: /* @__PURE__ */ new Map() };
}
async function y(t, e) {
  const a = await N();
  if (!a.has(t)) return null;
  a.get(t) || a.set(t, V(t));
  try {
    const { folder: n, at: s, files: i } = await a.get(t);
    if (!s[e]) return null;
    const [c, r, d] = s[e];
    return i.has(c) || i.set(c, n.getFileHandle(c).then((u) => u.getFile())), (await i.get(c)).slice(r, d, "image/avif");
  } catch {
    return null;
  }
}
async function q(t) {
  for (const e of await o.clients.matchAll({ type: "window" })) e.postMessage(t);
}
async function h(t, e) {
  for (const a of await caches.keys())
    a.startsWith(t) && !e.includes(a) && await caches.delete(a);
}
async function K(t, e) {
  const { build: a } = await f();
  return a && await caches.match(e, { cacheName: w(a), ignoreVary: !0 }) || fetch(t);
}
const G = (t) => (t.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");
async function J(t) {
  const e = await Promise.all(p.map((a) => fetch(a, { cache: "no-cache" })));
  if (e.some((a) => !a.ok || a.redirected || G(a) !== t)) return !1;
  try {
    const a = await caches.open(w(t));
    return await Promise.all(p.map((n, s) => a.put(n, e[s]))), !0;
  } catch {
    return await caches.delete(w(t)), !1;
  }
}
async function _(t) {
  const { mark: e, before: a } = await f();
  if (t === e) return;
  const n = e ?? a;
  await E({ mark: t, before: n });
  const s = [t, n].filter(Boolean);
  await h("answers-", s.map(m)), await h("lists-", s.map(k));
}
async function M(t, e) {
  for (const a of [k(t), m(t)]) {
    const n = await caches.match(e, { cacheName: a, ignoreVary: !0 });
    if (n) return n;
  }
  return null;
}
async function O(t, e, a, n) {
  if (n) return (await caches.open(k(t))).put(e, a);
  const s = await caches.open(m(t));
  await s.put(e, a);
  const i = await s.keys();
  for (const c of i.slice(0, Math.max(0, i.length - X))) await s.delete(c);
}
async function Q(t, e) {
  const { mark: a, before: n } = await f(), s = t.request.headers.has(j), i = a && await M(a, e);
  if (i)
    return s && t.waitUntil(O(a, e, i.clone(), !0)), i;
  let c;
  try {
    c = await fetch(t.request);
  } catch (d) {
    const u = n && await M(n, e);
    if (u) return u;
    throw d;
  }
  const r = c.headers.get("X-Mark");
  return c.ok && r && (t.waitUntil(O(r, e, c.clone(), s)), r !== a && t.waitUntil(U())), c;
}
const R = () => S ??= T().finally(() => S = null);
async function T() {
  const t = g, e = await fetch("/api/mark", { cache: "no-store" });
  if (e.status === 401) return { signedOut: !0 };
  if (e.status === 404) {
    for (const c of ["shell-", "answers-", "lists-"]) await h(c, []);
    return await caches.delete(b), await o.registration.unregister(), {};
  }
  if (!e.ok) return {};
  const { mark: a, build: n } = await e.json();
  if (t !== g) return T();
  const { mark: s, build: i } = await f();
  return s !== null && s !== a && (l.changed = !0), await _(a), n !== i && await J(n) && (await E({ build: n }), await h("shell-", [w(n)]), i !== null && (l.released = !0)), { mark: a };
}
async function U() {
  try {
    await R();
  } catch {
    return;
  }
  (l.changed || l.released) && (await o.clients.matchAll({ type: "window" })).length && await q({ news: !0 });
}
async function Y(t) {
  const e = await fetch(t);
  if (e.ok) {
    g++;
    const { mark: a, before: n } = await f();
    await E({ mark: null, before: a ?? n });
  }
  return e;
}
const W = (t) => new Response(t, { headers: { "X-Content-Type-Options": "nosniff" } });
async function Z(t, e, a) {
  const n = await y(e, a);
  if (n) return W(n);
  try {
    return await fetch(t);
  } catch (s) {
    if (!t.signal.aborted)
      for (const i of D(e, [...(await N()).keys()])) {
        const c = await y(i, a);
        if (c) return W(c);
      }
    throw s;
  }
}
async function v(t, e) {
  const a = await Promise.all(e.map((n) => y(160, n)));
  return a.every(Boolean) ? new Response(
    new Blob(
      a.flatMap((n) => {
        const s = new DataView(new ArrayBuffer(4));
        return s.setUint32(0, n.size), [s.buffer, n];
      })
    )
  ) : fetch(t);
}
o.addEventListener("install", () => o.skipWaiting());
o.addEventListener("activate", (t) => t.waitUntil(o.clients.claim()));
o.addEventListener("fetch", (t) => {
  const { request: e } = t, { origin: a, pathname: n, search: s } = new URL(e.url);
  if (a !== o.location.origin || (e.method === "POST" && n === "/api/take-out" && t.respondWith(Y(e)), e.method !== "GET")) return;
  const i = P.exec(n), c = B.exec(n);
  i ? t.respondWith(Z(e, Number(i[1]), i[2])) : c ? t.respondWith(v(e, c[1].split(","))) : H.includes(n) ? t.respondWith(Q(t, n + s)) : p.includes(n) && t.respondWith(K(e, n)), e.mode === "navigate" && n === "/" && t.waitUntil(U());
});
o.addEventListener("message", (t) => {
  if (t.data.kept && (L = null), t.data.ask !== "check") return;
  const [e] = t.ports;
  t.waitUntil(
    R().then(
      (a) => {
        e.postMessage({ ...a, ...l }), l = { changed: !1, released: !1 };
      },
      () => e.postMessage({ offline: !0 })
    )
  );
});
