const g = ["/", "/bundle.js", "/bundle.css", "/cards.js"], S = (t) => `answers-${t}`, E = (t) => `lists-${t}`, $ = "X-Keep", P = "X-Stay", h = (t) => `shell-${t}`;
const X = (t) => t === 1 / 0 ? "full" : String(t), F = (t) => t === "full" ? 1 / 0 : Number(t);
function B(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const { name: a, ids: n, sizes: s } of t) {
    let c = 0;
    n.forEach((i, o) => e[i] = [a, c, c += s[o]]);
  }
  return e;
}
const H = (t, e) => t === 1 / 0 ? [] : [...e.filter((a) => a > t).sort((a, n) => a - n), ...e.filter((a) => a < t).sort((a, n) => n - a)], C = "index.json", V = /^pictures-(\d+|full)$/, R = () => navigator.storage.getDirectory();
async function q() {
  const t = [];
  for await (
    const e of
    /** @type {any} */
    (await R()).keys()
  ) {
    const a = V.exec(e)?.[1];
    a && t.push(F(a));
  }
  return t;
}
async function K(t, { create: e = !1 } = {}) {
  const a = await (await R()).getDirectoryHandle(`pictures-${X(t)}`, { create: e });
  let n = [];
  try {
    n = JSON.parse(await (await (await a.getFileHandle(C)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: n };
}
const G = /^\/p\/(\d+|full)\/([0-9a-f]{16})$/, J = /^\/cards\/([0-9a-f,]+)$/, Y = ["/api/photos", "/api/facets", "/api/day"], _ = 200, p = "notes", r = (
  /** @type {any} */
  self
);
let Q = null, j = null, T = null, u = 0, m = 0, f = { changed: !1, released: !1 };
const l = () => Q ??= (async () => {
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
async function Z(t) {
  const { folder: e, packs: a } = await K(t);
  return { folder: e, at: B(a), files: /* @__PURE__ */ new Map() };
}
async function L(t, e) {
  const a = await x();
  if (!a.has(t) || (await l()).locked) return null;
  a.get(t) || a.set(t, Z(t));
  try {
    const { folder: n, at: s, files: c } = await a.get(t);
    if (!s[e]) return null;
    const [i, o, d] = s[e];
    return c.has(i) || c.set(i, n.getFileHandle(i).then((k) => k.getFile())), (await c.get(i)).slice(o, d, "image/avif");
  } catch {
    return null;
  }
}
async function b(t, e = "") {
  for (const a of await r.clients.matchAll({ type: "window" }))
    a.id !== e && a.postMessage(t);
}
async function y(t, e) {
  for (const a of await caches.keys())
    a.startsWith(t) && !e.includes(a) && await caches.delete(a);
}
async function O(t = "") {
  u++, (await l()).locked || await w({ locked: !0 }), await b({ signedOut: !0 }, t);
}
async function v(t, e) {
  u++, m++;
  try {
    await w({ locked: !0 });
    const a = await fetch(t);
    return a.ok && await O(e), a;
  } finally {
    u++, m--;
  }
}
async function I(t) {
  const e = await fetch(t);
  return e.status === 401 && await O(), e;
}
async function tt(t, e) {
  const { build: a, locked: n } = await l();
  return a && !(n && e === "/") && await caches.match(e, { cacheName: h(a), ignoreVary: !0 }) || fetch(t);
}
const et = (t) => (t.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");
async function at(t) {
  const e = await Promise.all(g.map((a) => fetch(a, { cache: "no-cache" })));
  if (e.some((a) => !a.ok || a.redirected || et(a) !== t)) return !1;
  try {
    const a = await caches.open(h(t));
    return await Promise.all(g.map((n, s) => a.put(n, e[s]))), !0;
  } catch {
    return await caches.delete(h(t)), !1;
  }
}
async function nt(t) {
  const { mark: e, before: a } = await l();
  if (t === e) return;
  const n = e ?? a;
  await w({ mark: t, before: n });
  const s = [t, n].filter(Boolean);
  await y("answers-", s.map(S)), await y("lists-", s.map(E));
}
async function W(t, e) {
  for (const a of [E(t), S(t)]) {
    const n = await caches.match(e, { cacheName: a, ignoreVary: !0 });
    if (n) return n;
  }
  return null;
}
async function A(t, e, a, n) {
  if (n) return (await caches.open(E(t))).put(e, a);
  const s = await caches.open(S(t));
  await s.put(e, a);
  const c = await s.keys();
  for (const i of c.slice(0, Math.max(0, c.length - _))) await s.delete(i);
}
async function st(t, e) {
  const { mark: a, before: n, locked: s } = await l(), c = t.request.headers.has($), i = !s && a && await W(a, e);
  if (i)
    return c && t.waitUntil(A(a, e, i.clone(), !0)), i;
  let o;
  try {
    o = await I(t.request);
  } catch (k) {
    const U = !(await l()).locked && n && await W(n, e);
    if (U) return U;
    throw k;
  }
  const d = o.headers.get("X-Mark");
  return o.ok && d && (t.waitUntil(A(d, e, o.clone(), c)), d !== a && t.waitUntil(D())), o;
}
const N = () => T ??= z().finally(() => T = null);
async function z() {
  const t = u, e = await fetch("/api/mark", { cache: "no-store" });
  if (e.status === 401)
    return await O(), { signedOut: !0 };
  if (e.status === 404) {
    for (const o of ["shell-", "answers-", "lists-"]) await y(o, []);
    return await caches.delete(p), await r.registration.unregister(), {};
  }
  if (!e.ok) return {};
  const { mark: a, build: n } = await e.json();
  if (t !== u) return z();
  const { mark: s, build: c, locked: i } = await l();
  return i && m ? {} : (i && await w({ locked: !1 }), !i && s !== null && s !== a && (f.changed = !0), await nt(a), n !== c && await at(n) && (await w({ build: n }), await y("shell-", [h(n)]), c !== null && (f.released = !0)), { mark: a });
}
async function D() {
  try {
    await N();
  } catch {
    return;
  }
  (f.changed || f.released) && (await r.clients.matchAll({ type: "window" })).length && await b({ news: !0 });
}
async function it(t) {
  const e = await I(t);
  if (e.ok) {
    u++;
    const { mark: a, before: n } = await l();
    await w({ mark: null, before: a ?? n });
  }
  return e;
}
const M = (t) => new Response(t, { headers: { "X-Content-Type-Options": "nosniff" } });
async function ct(t, e, a) {
  const n = await L(e, a);
  if (n) return M(n);
  try {
    return await fetch(t);
  } catch (s) {
    if (!t.signal.aborted)
      for (const c of H(e, [...(await x()).keys()])) {
        const i = await L(c, a);
        if (i) return M(i);
      }
    throw s;
  }
}
async function ot(t, e) {
  const a = await Promise.all(e.map((n) => L(160, n)));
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
  if (a !== r.location.origin || (e.method === "POST" && n === "/api/take-out" && t.respondWith(it(e)), e.method === "POST" && e.headers.has(P) && t.respondWith(v(e, t.clientId)), e.method !== "GET")) return;
  const c = G.exec(n), i = J.exec(n);
  c ? t.respondWith(ct(e, F(c[1]), c[2])) : i ? t.respondWith(ot(e, i[1].split(","))) : Y.includes(n) ? t.respondWith(st(t, n + s)) : g.includes(n) && t.respondWith(tt(e, n)), e.mode === "navigate" && n === "/" && t.waitUntil(D());
});
r.addEventListener("message", (t) => {
  if (t.data.kept && (j = null), t.data.ask !== "check") return;
  const [e] = t.ports;
  t.waitUntil(
    N().then(
      (a) => {
        e.postMessage({ ...a, ...f });
        const n = f;
        if (f = { changed: !1, released: !1 }, n.changed || n.released) return b(n, t.source?.id);
      },
      () => e.postMessage({ offline: !0 })
    )
  );
});
