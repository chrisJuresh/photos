const g = ["/", "/bundle.js", "/bundle.css", "/cards.js"], L = (t) => `answers-${t}`, b = (t) => `lists-${t}`, $ = "X-Keep", H = "X-Stay", h = (t) => `shell-${t}`;
const X = (t) => t === 1 / 0 ? "full" : String(t), N = (t) => t === "full" ? 1 / 0 : Number(t);
function B(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const { name: a, ids: n, sizes: s } of t) {
    let i = 0;
    n.forEach((c, o) => e[c] = [a, i, i += s[o]]);
  }
  return e;
}
const C = (t, e) => t === 1 / 0 ? [] : [...e.filter((a) => a > t).sort((a, n) => a - n), ...e.filter((a) => a < t).sort((a, n) => n - a)], G = "index.json", V = /^pictures-(\d+|full)$/, R = () => navigator.storage.getDirectory();
async function q() {
  const t = [];
  for await (
    const e of
    /** @type {any} */
    (await R()).keys()
  ) {
    const a = V.exec(e)?.[1];
    a && t.push(N(a));
  }
  return t;
}
async function K(t, { create: e = !1 } = {}) {
  const a = await (await R()).getDirectoryHandle(`pictures-${X(t)}`, { create: e });
  let n = [];
  try {
    n = JSON.parse(await (await (await a.getFileHandle(G)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: n };
}
const J = /^\/p\/(\d+|full)\/([0-9a-f]{16})$/, Y = /^\/cards\/([0-9a-f,]+)$/, _ = ["/api/photos", "/api/facets", "/api/day"], Q = ["/api/take-out", "/api/people", "/api/people/photos"], m = ["/", "/people"], Z = 200, p = "notes", r = (
  /** @type {any} */
  self
);
let v = null, j = null, T = null, u = 0, S = 0, f = { changed: !1, released: !1 };
const l = () => v ??= (async () => {
  const t = await (await caches.open(p)).match("/known");
  return { mark: null, before: null, build: null, locked: !t, ...t ? await t.json() : {} };
})();
async function w(t) {
  const e = Object.assign(await l(), t);
  try {
    await (await caches.open(p)).put("/known", Response.json(e));
  } catch (a) {
    if (!t.locked) throw a;
    await caches.delete(p);
  }
}
const x = () => j ??= q().then(
  (t) => new Map(t.map((e) => [e, null])),
  () => /* @__PURE__ */ new Map()
);
async function tt(t) {
  const { folder: e, packs: a } = await K(t);
  return { folder: e, at: B(a), files: /* @__PURE__ */ new Map() };
}
async function E(t, e) {
  const a = await x();
  if (!a.has(t) || (await l()).locked) return null;
  a.get(t) || a.set(t, tt(t));
  try {
    const { folder: n, at: s, files: i } = await a.get(t);
    if (!s[e]) return null;
    const [c, o, d] = s[e];
    return i.has(c) || i.set(c, n.getFileHandle(c).then((k) => k.getFile())), (await i.get(c)).slice(o, d, "image/avif");
  } catch {
    return null;
  }
}
async function O(t, e = "") {
  for (const a of await r.clients.matchAll({ type: "window" }))
    a.id !== e && a.postMessage(t);
}
async function y(t, e) {
  for (const a of await caches.keys())
    a.startsWith(t) && !e.includes(a) && await caches.delete(a);
}
async function U(t = "") {
  u++, (await l()).locked || await w({ locked: !0 }), await O({ signedOut: !0 }, t);
}
async function et(t, e) {
  u++, S++;
  try {
    await w({ locked: !0 });
    const a = await fetch(t);
    return a.ok && await U(e), a;
  } finally {
    u++, S--;
  }
}
async function I(t) {
  const e = await fetch(t);
  return e.status === 401 && await U(), e;
}
async function at(t, e) {
  const a = m.includes(e) ? "/" : e, { build: n, locked: s } = await l();
  return n && !(s && a === "/") && await caches.match(a, { cacheName: h(n), ignoreVary: !0 }) || fetch(t);
}
const nt = (t) => (t.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");
async function st(t) {
  const e = await Promise.all(g.map((a) => fetch(a, { cache: "no-cache" })));
  if (e.some((a) => !a.ok || a.redirected || nt(a) !== t)) return !1;
  try {
    const a = await caches.open(h(t));
    return await Promise.all(g.map((n, s) => a.put(n, e[s]))), !0;
  } catch {
    return await caches.delete(h(t)), !1;
  }
}
async function it(t) {
  const { mark: e, before: a } = await l();
  if (t === e) return;
  const n = e ?? a;
  await w({ mark: t, before: n });
  const s = [t, n].filter(Boolean);
  await y("answers-", s.map(L)), await y("lists-", s.map(b));
}
async function W(t, e) {
  for (const a of [b(t), L(t)]) {
    const n = await caches.match(e, { cacheName: a, ignoreVary: !0 });
    if (n) return n;
  }
  return null;
}
async function M(t, e, a, n) {
  if (n) return (await caches.open(b(t))).put(e, a);
  const s = await caches.open(L(t));
  await s.put(e, a);
  const i = await s.keys();
  for (const c of i.slice(0, Math.max(0, i.length - Z))) await s.delete(c);
}
async function ct(t, e) {
  const { mark: a, before: n, locked: s } = await l(), i = t.request.headers.has($), c = !s && a && await W(a, e);
  if (c)
    return i && t.waitUntil(M(a, e, c.clone(), !0)), c;
  let o;
  try {
    o = await I(t.request);
  } catch (k) {
    const A = !(await l()).locked && n && await W(n, e);
    if (A) return A;
    throw k;
  }
  const d = o.headers.get("X-Mark");
  return o.ok && d && (t.waitUntil(M(d, e, o.clone(), i)), d !== a && t.waitUntil(P())), o;
}
const z = () => T ??= D().finally(() => T = null);
async function D() {
  const t = u, e = await fetch("/api/mark", { cache: "no-store" });
  if (e.status === 401)
    return await U(), { signedOut: !0 };
  if (e.status === 404) {
    for (const o of ["shell-", "answers-", "lists-"]) await y(o, []);
    return await caches.delete(p), await r.registration.unregister(), {};
  }
  if (!e.ok) return {};
  const { mark: a, build: n } = await e.json();
  if (t !== u) return D();
  const { mark: s, build: i, locked: c } = await l();
  return c && S ? {} : (c && await w({ locked: !1 }), !c && s !== null && s !== a && (f.changed = !0), await it(a), n !== i && await st(n) && (await w({ build: n }), await y("shell-", [h(n)]), i !== null && (f.released = !0)), { mark: a });
}
async function P() {
  try {
    await z();
  } catch {
    return;
  }
  (f.changed || f.released) && (await r.clients.matchAll({ type: "window" })).length && await O({ news: !0 });
}
async function ot(t) {
  const e = await I(t);
  if (e.ok) {
    u++;
    const { mark: a, before: n } = await l();
    await w({ mark: null, before: a ?? n });
  }
  return e;
}
const F = (t) => new Response(t, { headers: { "X-Content-Type-Options": "nosniff" } });
async function rt(t, e, a) {
  const n = await E(e, a);
  if (n) return F(n);
  try {
    return await fetch(t);
  } catch (s) {
    if (!t.signal.aborted)
      for (const i of C(e, [...(await x()).keys()])) {
        const c = await E(i, a);
        if (c) return F(c);
      }
    throw s;
  }
}
async function lt(t, e) {
  const a = await Promise.all(e.map((n) => E(160, n)));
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
  if (a !== r.location.origin || (e.method === "POST" && Q.includes(n) && t.respondWith(ot(e)), e.method === "POST" && e.headers.has(H) && t.respondWith(et(e, t.clientId)), e.method !== "GET")) return;
  const i = J.exec(n), c = Y.exec(n);
  i ? t.respondWith(rt(e, N(i[1]), i[2])) : c ? t.respondWith(lt(e, c[1].split(","))) : _.includes(n) ? t.respondWith(ct(t, n + s)) : (g.includes(n) || m.includes(n)) && t.respondWith(at(e, n)), e.mode === "navigate" && m.includes(n) && t.waitUntil(P());
});
r.addEventListener("message", (t) => {
  if (t.data.kept && (j = null), t.data.ask !== "check") return;
  const [e] = t.ports;
  t.waitUntil(
    z().then(
      (a) => {
        e.postMessage({ ...a, ...f });
        const n = f;
        if (f = { changed: !1, released: !1 }, n.changed || n.released) return O(n, t.source?.id);
      },
      () => e.postMessage({ offline: !0 })
    )
  );
});
