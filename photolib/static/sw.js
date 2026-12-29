const h = ["/", "/bundle.js", "/bundle.css", "/cards.js"], d = (t) => `answers-${t}`, m = (t) => `shell-${t}`;
function O(t) {
  const a = /* @__PURE__ */ Object.create(null);
  for (const { name: e, ids: n, sizes: s } of t) {
    let i = 0;
    n.forEach((c, r) => a[c] = [e, i, i += s[r]]);
  }
  return a;
}
const W = (t, a) => [
  ...a.filter((e) => e > t).sort((e, n) => e - n),
  ...a.filter((e) => e < t).sort((e, n) => n - e)
], N = "index.json", R = /^pictures-(\d+)$/, b = () => navigator.storage.getDirectory();
async function j() {
  const t = [];
  for await (
    const a of
    /** @type {any} */
    (await b()).keys()
  ) {
    const e = Number(R.exec(a)?.[1]);
    e && t.push(e);
  }
  return t;
}
async function L(t, { create: a = !1 } = {}) {
  const e = await (await b()).getDirectoryHandle(`pictures-${t}`, { create: a });
  let n = [];
  try {
    n = JSON.parse(await (await (await e.getFileHandle(N)).getFile()).text());
  } catch {
  }
  return { folder: e, packs: n };
}
const x = /^\/p\/(\d+)\/([0-9a-f]{16})$/, A = /^\/cards\/([0-9a-f,]+)$/, T = ["/api/photos", "/api/facets", "/api/day"], z = 200, y = "notes", o = (
  /** @type {any} */
  self
);
let D = null, E = null;
const u = () => D ??= (async () => {
  const t = await (await caches.open(y)).match("/known");
  return { mark: null, before: null, build: null, ...t ? await t.json() : {} };
})();
async function g(t) {
  const a = Object.assign(await u(), t);
  await (await caches.open(y)).put("/known", Response.json(a));
}
const S = () => E ??= j().then(
  (t) => new Map(t.map((a) => [a, null])),
  () => /* @__PURE__ */ new Map()
);
async function U(t) {
  const { folder: a, packs: e } = await L(t);
  return { folder: a, at: O(e), files: /* @__PURE__ */ new Map() };
}
async function p(t, a) {
  const e = await S();
  if (!e.has(t)) return null;
  e.get(t) || e.set(t, U(t));
  try {
    const { folder: n, at: s, files: i } = await e.get(t);
    if (!s[a]) return null;
    const [c, r, l] = s[a];
    return i.has(c) || i.set(c, n.getFileHandle(c).then((f) => f.getFile())), (await i.get(c)).slice(r, l, "image/avif");
  } catch {
    return null;
  }
}
async function $(t) {
  for (const a of await o.clients.matchAll({ type: "window" })) a.postMessage(t);
}
async function w(t, a) {
  for (const e of await caches.keys())
    e.startsWith(t) && !a.includes(e) && await caches.delete(e);
}
async function F(t, a) {
  const { build: e } = await u();
  return e && await caches.match(a, { cacheName: m(e), ignoreVary: !0 }) || fetch(t);
}
const P = (t) => (t.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");
async function B(t) {
  const a = await Promise.all(h.map((n) => fetch(n, { cache: "no-cache" })));
  if (a.some((n) => !n.ok || n.redirected || P(n) !== t)) return !1;
  const e = await caches.open(m(t));
  return await Promise.all(h.map((n, s) => e.put(n, a[s]))), !0;
}
async function M(t) {
  const { mark: a, before: e } = await u();
  if (t === a) return;
  const n = a ?? e;
  await g({ mark: t, before: n }), await w("answers-", [t, n].filter(Boolean).map(d));
}
async function H(t, a, e) {
  const n = await caches.open(d(t));
  await n.put(a, e);
  const s = await n.keys();
  for (const i of s.slice(0, Math.max(0, s.length - z))) await n.delete(i);
}
async function I(t, a) {
  const { mark: e, before: n } = await u(), s = (l) => caches.match(a, { cacheName: d(l), ignoreVary: !0 }), i = e && await s(e);
  if (i) return i;
  let c;
  try {
    c = await fetch(t.request);
  } catch (l) {
    const f = n && await s(n);
    if (f) return f;
    throw l;
  }
  const r = c.headers.get("X-Mark");
  if (c.ok && r) {
    const l = c.clone();
    t.waitUntil(
      (async () => {
        const { mark: f } = await u();
        await M(r), await H(r, a, l), f && f !== r && await $({ changed: !0 });
      })()
    );
  }
  return c;
}
async function C() {
  const t = await fetch("/api/mark", { cache: "no-store" });
  if (t.status === 401) return { signedOut: !0 };
  if (t.status === 404)
    return await w("shell-", []), await w("answers-", []), await caches.delete(y), await o.registration.unregister(), {};
  if (!t.ok) return {};
  const { mark: a, build: e } = await t.json(), { mark: n, build: s } = await u();
  let i = !1;
  return e !== s && await B(e) && (await g({ build: e }), await w("shell-", [m(e)]), i = s !== null), await M(a), { mark: a, changed: n !== null && n !== a, released: i };
}
async function V(t) {
  const a = await fetch(t);
  if (a.ok) {
    const { mark: e, before: n } = await u();
    await g({ mark: null, before: e ?? n });
  }
  return a;
}
const k = (t) => new Response(t, { headers: { "X-Content-Type-Options": "nosniff" } });
async function X(t, a, e) {
  const n = await p(a, e);
  if (n) return k(n);
  try {
    return await fetch(t);
  } catch (s) {
    if (!t.signal.aborted)
      for (const i of W(a, [...(await S()).keys()])) {
        const c = await p(i, e);
        if (c) return k(c);
      }
    throw s;
  }
}
async function q(t, a) {
  const e = await Promise.all(a.map((n) => p(160, n)));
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
  if (e !== o.location.origin || (a.method === "POST" && n === "/api/take-out" && t.respondWith(V(a)), a.method !== "GET")) return;
  const i = x.exec(n), c = A.exec(n);
  i ? t.respondWith(X(a, Number(i[1]), i[2])) : c ? t.respondWith(q(a, c[1].split(","))) : T.includes(n) ? t.respondWith(I(t, n + s)) : h.includes(n) && t.respondWith(F(a, n));
});
o.addEventListener("message", (t) => {
  if (t.data.kept && (E = null), t.data.ask !== "check") return;
  const [a] = t.ports;
  t.waitUntil(C().then((e) => a.postMessage(e), () => a.postMessage({ offline: !0 })));
});
