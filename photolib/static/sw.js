const g = ["/", "/bundle.js", "/bundle.css", "/cards.js"], L = (t) => `answers-${t}`, O = (t) => `lists-${t}`, X = "X-Keep", B = "X-Stay", C = "X-Who", p = (t) => `shell-${t}`;
const j = (t) => t === 1 / 0 ? "full" : String(t), z = (t) => t === "full" ? 1 / 0 : Number(t);
function G(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const { name: a, ids: n, sizes: s } of t) {
    let i = 0;
    n.forEach((c, o) => e[c] = [a, i, i += s[o]]);
  }
  return e;
}
const V = (t, e) => t === 1 / 0 ? [] : [...e.filter((a) => a > t).sort((a, n) => a - n), ...e.filter((a) => a < t).sort((a, n) => n - a)], q = "index.json", K = /^pictures-(\d+|full)$/, U = () => navigator.storage.getDirectory();
async function I() {
  const t = [];
  for await (
    const e of
    /** @type {any} */
    (await U()).keys()
  ) {
    const a = K.exec(e)?.[1];
    a && t.push(z(a));
  }
  return t;
}
async function J(t, { create: e = !1 } = {}) {
  const a = await (await U()).getDirectoryHandle(`pictures-${j(t)}`, { create: e });
  let n = [];
  try {
    n = JSON.parse(await (await (await a.getFileHandle(q)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: n };
}
const Y = async (t) => (await U()).removeEntry(`pictures-${j(t)}`, { recursive: !0 }), _ = /^\/p\/(\d+|full)\/([0-9a-f]{16})$/, Q = /^\/cards\/([0-9a-f,]+)$/, Z = ["/api/photos", "/api/facets", "/api/day"], v = ["/api/take-out", "/api/people", "/api/people/photos"], m = ["/", "/people", "/accounts"], tt = 200, y = "notes", r = (
  /** @type {any} */
  self
);
let et = null, W = null, x = null, d = 0, S = 0, w = { changed: !1, released: !1 };
const l = () => et ??= (async () => {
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
const $ = () => W ??= I().then(
  (t) => new Map(t.map((e) => [e, null])),
  () => /* @__PURE__ */ new Map()
);
async function at(t) {
  const { folder: e, packs: a } = await J(t);
  return { folder: e, at: G(a), files: /* @__PURE__ */ new Map() };
}
async function E(t, e) {
  const a = await $();
  if (!a.has(t) || (await l()).locked) return null;
  a.get(t) || a.set(t, at(t));
  try {
    const { folder: n, at: s, files: i } = await a.get(t);
    if (!s[e]) return null;
    const [c, o, u] = s[e];
    return i.has(c) || i.set(c, n.getFileHandle(c).then((k) => k.getFile())), (await i.get(c)).slice(o, u, "image/avif");
  } catch {
    return null;
  }
}
async function A(t, e = "") {
  for (const a of await r.clients.matchAll({ type: "window" }))
    a.id !== e && a.postMessage(t);
}
async function h(t, e) {
  for (const a of await caches.keys())
    a.startsWith(t) && !e.includes(a) && await caches.delete(a);
}
async function T(t = "") {
  d++, (await l()).locked || await f({ locked: !0 }), await A({ signedOut: !0 }, t);
}
async function nt(t, e) {
  d++, S++;
  try {
    await f({ locked: !0 });
    const a = await fetch(t);
    return a.ok && await T(e), a;
  } finally {
    d++, S--;
  }
}
async function st(t) {
  d++, await f({ locked: !0, mark: null, before: null, build: null });
  for (const e of ["shell-", "answers-", "lists-"]) await h(e, []);
  for (const e of await I()) await Y(e);
  W = null, await f({ who: t });
}
async function D(t) {
  const e = await fetch(t);
  return e.status === 401 && await T(), e;
}
async function it(t, e) {
  const a = m.includes(e) ? "/" : e, { build: n, locked: s } = await l();
  return n && !(s && a === "/") && await caches.match(a, { cacheName: p(n), ignoreVary: !0 }) || fetch(t);
}
const ct = (t) => (t.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");
async function ot(t) {
  const e = await Promise.all(g.map((a) => fetch(a, { cache: "no-cache" })));
  if (e.some((a) => !a.ok || a.redirected || ct(a) !== t)) return !1;
  try {
    const a = await caches.open(p(t));
    return await Promise.all(g.map((n, s) => a.put(n, e[s]))), !0;
  } catch {
    return await caches.delete(p(t)), !1;
  }
}
async function rt(t) {
  const { mark: e, before: a, who: n } = await l();
  if (t === e) return;
  const s = n ? null : e ?? a;
  await f({ mark: t, before: s });
  const i = [t, s].filter(Boolean);
  await h("answers-", i.map(L)), await h("lists-", i.map(O));
}
async function F(t, e) {
  for (const a of [O(t), L(t)]) {
    const n = await caches.match(e, { cacheName: a, ignoreVary: !0 });
    if (n) return n;
  }
  return null;
}
async function N(t, e, a, n) {
  if (n) return (await caches.open(O(t))).put(e, a);
  const s = await caches.open(L(t));
  await s.put(e, a);
  const i = await s.keys();
  for (const c of i.slice(0, Math.max(0, i.length - tt))) await s.delete(c);
}
async function lt(t, e) {
  const { mark: a, before: n, locked: s } = await l(), i = t.request.headers.has(X), c = !s && a && await F(a, e);
  if (c)
    return i && t.waitUntil(N(a, e, c.clone(), !0)), c;
  let o;
  try {
    o = await D(t.request);
  } catch (k) {
    const M = !(await l()).locked && n && await F(n, e);
    if (M) return M;
    throw k;
  }
  const u = o.headers.get("X-Mark");
  return o.ok && u && (t.waitUntil(N(u, e, o.clone(), i)), u !== a && t.waitUntil(H())), o;
}
const P = () => x ??= b().finally(() => x = null);
async function b() {
  const t = d, e = await fetch("/api/mark", { cache: "no-store", headers: { [C]: "1" } });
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
    return await st(s), b();
  const { mark: i, build: c, locked: o } = await l();
  return o && S ? {} : (o && await f({ locked: !1 }), !o && i !== null && i !== a && (w.changed = !0), await rt(a), n !== c && await ot(n) && (await f({ build: n }), await h("shell-", [p(n)]), c !== null && (w.released = !0)), { mark: a, who: s });
}
async function H() {
  try {
    await P();
  } catch {
    return;
  }
  (w.changed || w.released) && (await r.clients.matchAll({ type: "window" })).length && await A({ news: !0 });
}
async function ft(t) {
  const e = await D(t);
  if (e.ok) {
    d++;
    const { mark: a, before: n } = await l();
    await f({ mark: null, before: a ?? n });
  }
  return e;
}
const R = (t) => new Response(t, { headers: { "X-Content-Type-Options": "nosniff" } });
async function ut(t, e, a) {
  const n = await E(e, a);
  if (n) return R(n);
  try {
    return await fetch(t);
  } catch (s) {
    if (!t.signal.aborted)
      for (const i of V(e, [...(await $()).keys()])) {
        const c = await E(i, a);
        if (c) return R(c);
      }
    throw s;
  }
}
async function wt(t, e) {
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
  if (a !== r.location.origin || (e.method === "POST" && v.includes(n) && t.respondWith(ft(e)), e.method === "POST" && e.headers.has(B) && t.respondWith(nt(e, t.clientId)), e.method !== "GET")) return;
  const i = _.exec(n), c = Q.exec(n);
  i ? t.respondWith(ut(e, z(i[1]), i[2])) : c ? t.respondWith(wt(e, c[1].split(","))) : Z.includes(n) ? t.respondWith(lt(t, n + s)) : (g.includes(n) || m.includes(n)) && t.respondWith(it(e, n)), e.mode === "navigate" && m.includes(n) && t.waitUntil(H());
});
r.addEventListener("message", (t) => {
  if (t.data.kept && (W = null), t.data.ask !== "check") return;
  const [e] = t.ports;
  t.waitUntil(
    P().then(
      (a) => {
        e.postMessage({ ...a, ...w });
        const n = w;
        if (w = { changed: !1, released: !1 }, n.changed || n.released) return A(n, t.source?.id);
      },
      () => e.postMessage({ offline: !0 })
    )
  );
});
