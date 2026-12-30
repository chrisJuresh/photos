const O = ["/", "/bundle.js", "/bundle.css", "/cards.js"], W = (t) => `answers-${t}`, M = (t) => `lists-${t}`, Q = "X-Keep", Z = "X-Stay", tt = "X-Who", m = (t) => `shell-${t}`;
const X = (t) => t === 1 / 0 ? "full" : String(t), G = (t) => t === "full" ? 1 / 0 : Number(t);
function at(t) {
  const a = /* @__PURE__ */ Object.create(null);
  for (const { name: e, ids: n, sizes: i } of t) {
    let s = 0;
    n.forEach((o, c) => a[o] = [e, s, s += i[c]]);
  }
  return a;
}
const et = (t, a) => t === 1 / 0 ? [] : [...a.filter((e) => e > t).sort((e, n) => e - n), ...a.filter((e) => e < t).sort((e, n) => n - e)], R = 12, nt = (t) => crypto.subtle.importKey("raw", Uint8Array.from(t.match(/../g) ?? [], (a) => parseInt(a, 16)), "AES-GCM", !1, ["encrypt", "decrypt"]), it = (t, a, e) => ({ name: "AES-GCM", iv: t, additionalData: new TextEncoder().encode(`${a}/${e}`) });
async function st(t, a, e, n) {
  return crypto.subtle.decrypt(it(new Uint8Array(n, 0, R), a, e), t, new Uint8Array(n, R));
}
const ot = "index.json", ct = /^(sealed|pictures)-(\d+|full)$/, S = () => navigator.storage.getDirectory(), T = (t, a) => `${a ? "pictures" : "sealed"}-${X(t)}`;
async function $(t) {
  const a = /* @__PURE__ */ new Set();
  for await (
    const e of
    /** @type {any} */
    (await S()).keys()
  ) {
    const [, n, i] = ct.exec(e) ?? [];
    t.includes(n) && a.add(G(i));
  }
  return [...a];
}
const K = () => $(["sealed", "pictures"]), z = () => $(["pictures"]);
async function rt(t, { create: a = !1, plain: e = !1 } = {}) {
  const n = await (await S()).getDirectoryHandle(T(t, e), { create: a });
  let i = [];
  try {
    i = JSON.parse(await (await (await n.getFileHandle(ot)).getFile()).text());
  } catch (s) {
    if (s.name !== "NotFoundError" && !(s instanceof SyntaxError)) throw s;
  }
  return { folder: n, packs: i };
}
async function V(t) {
  (await z()).includes(t) && await (await S()).removeEntry(T(t, !0), { recursive: !0 });
}
async function lt(t) {
  await V(t), (await $(["sealed"])).includes(t) && await (await S()).removeEntry(T(t, !1), { recursive: !0 });
}
const ft = /^\/p\/(\d+|full)\/([0-9a-f]{16})$/, ut = /^\/cards\/([0-9a-f,]+)$/, wt = ["/api/photos", "/api/facets", "/api/day"], dt = ["/api/take-out", "/api/people", "/api/people/photos"], A = ["/", "/people", "/accounts"], ht = 200, E = "notes", u = (
  /** @type {any} */
  self
);
let pt = null, b = null, k = null, D = null, f = 0, L = 0, d = { changed: !1, released: !1 };
const r = () => pt ??= (async () => {
  const t = await (await caches.open(E)).match("/known");
  return { mark: null, before: null, build: null, key: null, locked: !t, ...t ? await t.json() : {} };
})();
async function w(t) {
  const a = Object.assign(await r(), t);
  try {
    await (await caches.open(E)).put("/known", Response.json(a));
  } catch (e) {
    if (!t.locked) throw e;
    await caches.delete(E);
  }
}
const q = () => b ??= K().then(
  (t) => new Map(t.map((a) => [a, null])),
  () => /* @__PURE__ */ new Map()
);
async function yt(t) {
  const a = [];
  for (const e of [!1, !0])
    try {
      const { folder: n, packs: i } = await rt(t, { plain: e });
      a.push({ plain: e, folder: n, at: at(i), files: /* @__PURE__ */ new Map() });
    } catch {
    }
  return a;
}
async function U() {
  const { key: t, locked: a } = await r();
  return a || !t ? k = null : (k?.hex !== t && (k = { hex: t, key: nt(t) }), k.key);
}
async function x(t, a) {
  const e = await q();
  if (!e.has(t) || (await r()).locked) return null;
  e.get(t) || e.set(t, yt(t));
  for (const { plain: n, folder: i, at: s, files: o } of await e.get(t)) {
    if (!s[a]) continue;
    const [c, l, p] = s[a];
    try {
      o.has(c) || o.set(c, i.getFileHandle(c).then((_) => _.getFile()));
      const g = await (await o.get(c)).slice(l, p).arrayBuffer(), y = n ? null : await U();
      if (n || y) return new Blob([n ? g : await st(y, X(t), a, g)], { type: "image/avif" });
    } catch {
    }
  }
  return null;
}
async function F(t, a = "") {
  for (const e of await u.clients.matchAll({ type: "window" }))
    e.id !== a && e.postMessage(t);
}
async function h(t, a) {
  for (const e of await caches.keys())
    e.startsWith(t) && !a.includes(e) && await caches.delete(e);
}
async function I() {
  await w({ locked: !0, key: null, mark: null, before: null }), k = null, await v();
}
async function v() {
  for (const t of ["answers-", "lists-"]) await h(t, []);
}
async function j(t = "") {
  f++, (await r()).locked ? await v() : await I(), (await r()).drop && await kt(), await F({ signedOut: !0 }, t);
}
async function kt() {
  try {
    for (const t of await z()) await V(t);
    b = null, await w({ drop: !1 });
  } catch {
  }
}
async function gt(t, a) {
  f++, L++;
  try {
    await I(), (await z()).length && await w({ locked: !0, drop: !0 });
    const e = await fetch(t);
    return e.ok && await j(a), e;
  } finally {
    f++, L--;
  }
}
async function mt(t) {
  f++, await I(), await w({ build: null }), await h("shell-", []);
  for (const a of await K()) await lt(a);
  b = null, await w({ who: t });
}
async function J(t) {
  const a = await fetch(t);
  return a.status === 401 && await j(), a;
}
async function Et(t, a) {
  const e = A.includes(a) ? "/" : a, { build: n, locked: i } = await r();
  return n && !(i && e === "/") && await caches.match(e, { cacheName: m(n), ignoreVary: !0 }) || fetch(t);
}
const St = (t) => (t.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");
async function bt(t) {
  const a = await Promise.all(O.map((e) => fetch(e, { cache: "no-cache" })));
  if (a.some((e) => !e.ok || e.redirected || St(e) !== t)) return !1;
  try {
    const e = await caches.open(m(t));
    return await Promise.all(O.map((n, i) => e.put(n, a[i]))), !0;
  } catch {
    return await caches.delete(m(t)), !1;
  }
}
async function Ot(t) {
  const { mark: a, before: e, who: n } = await r();
  if (t === a) return;
  const i = n ? null : a ?? e;
  await w({ mark: t, before: i });
  const s = [t, i].filter(Boolean);
  await h("answers-", s.map(W)), await h("lists-", s.map(M));
}
async function C(t, a) {
  for (const e of [M(t), W(t)]) {
    const n = await caches.match(a, { cacheName: e, ignoreVary: !0 });
    if (n) return n;
  }
  return null;
}
async function H(t, a, e, n, i) {
  if ((await r()).locked && await P(), (await r()).locked || i !== f) return;
  const s = n ? M(t) : W(t), o = await caches.open(s);
  if (await o.put(a, e), (await r()).locked) return void await caches.delete(s);
  if (n) return;
  const c = await o.keys();
  for (const l of c.slice(0, Math.max(0, c.length - ht))) await o.delete(l);
}
async function At(t, a) {
  const e = f, { mark: n, before: i, locked: s } = await r(), o = t.request.headers.has(Q), c = !s && n && await C(n, a);
  if (c)
    return o && t.waitUntil(H(n, a, c.clone(), !0, e)), c;
  let l;
  try {
    l = await J(t.request);
  } catch (g) {
    const y = !(await r()).locked && i && await C(i, a);
    if (y) return y;
    throw g;
  }
  const p = l.headers.get("X-Mark");
  return l.ok && p && (t.waitUntil(H(p, a, l.clone(), o, e)), p !== n && t.waitUntil(Y())), l;
}
const P = () => D ??= N().finally(() => D = null);
async function N() {
  const t = f, a = await fetch("/api/mark", { cache: "no-store", headers: { [tt]: "1" } });
  if (a.status === 401)
    return await j(), { signedOut: !0 };
  if (a.status === 404) {
    for (const l of ["shell-", "answers-", "lists-"]) await h(l, []);
    return await caches.delete(E), await u.registration.unregister(), {};
  }
  if (!a.ok) return {};
  const { mark: e, build: n, who: i = "" } = await a.json();
  if (t !== f) return N();
  if (i !== ((await r()).who ?? ""))
    return await mt(i), N();
  const { mark: s, build: o, locked: c } = await r();
  return c && L ? {} : (c && await w({ locked: !1, drop: !1 }), !c && s !== null && s !== e && (d.changed = !0), await Ot(e), n !== o && await bt(n) && (await w({ build: n }), await h("shell-", [m(n)]), o !== null && (d.released = !0)), { mark: e, who: i });
}
async function Lt() {
  const { key: t, locked: a, who: e = "" } = await r();
  if (t || a) return U();
  const n = f, i = await fetch("/api/key", { cache: "no-store" });
  if (!i.ok) throw new Error(`/api/key ${i.status}`);
  const s = await i.json();
  if (n !== f || s.who !== e) throw new Error("somebody else has signed in");
  return await w({ key: s.key }), U();
}
async function Y() {
  try {
    await P();
  } catch {
    return;
  }
  (d.changed || d.released) && (await u.clients.matchAll({ type: "window" })).length && await F({ news: !0 });
}
async function Ut(t) {
  const a = await J(t);
  if (a.ok) {
    f++;
    const { mark: e, before: n } = await r();
    await w({ mark: null, before: e ?? n });
  }
  return a;
}
const B = (t) => new Response(t, { headers: { "X-Content-Type-Options": "nosniff" } });
async function xt(t, a, e) {
  const n = await x(a, e);
  if (n) return B(n);
  try {
    return await fetch(t);
  } catch (i) {
    if (!t.signal.aborted)
      for (const s of et(a, [...(await q()).keys()])) {
        const o = await x(s, e);
        if (o) return B(o);
      }
    throw i;
  }
}
async function Nt(t, a) {
  const e = await Promise.all(a.map((n) => x(160, n)));
  return e.every(Boolean) ? new Response(
    new Blob(
      e.flatMap((n) => {
        const i = new DataView(new ArrayBuffer(4));
        return i.setUint32(0, n.size), [i.buffer, n];
      })
    )
  ) : fetch(t);
}
u.addEventListener("install", () => u.skipWaiting());
u.addEventListener("activate", (t) => t.waitUntil(u.clients.claim()));
u.addEventListener("fetch", (t) => {
  const { request: a } = t, { origin: e, pathname: n, search: i } = new URL(a.url);
  if (e !== u.location.origin || (a.method === "POST" && dt.includes(n) && t.respondWith(Ut(a)), a.method === "POST" && a.headers.has(Z) && t.respondWith(gt(a, t.clientId)), a.method !== "GET")) return;
  const s = ft.exec(n), o = ut.exec(n);
  s ? t.respondWith(xt(a, G(s[1]), s[2])) : o ? t.respondWith(Nt(a, o[1].split(","))) : wt.includes(n) ? t.respondWith(At(t, n + i)) : (O.includes(n) || A.includes(n)) && t.respondWith(Et(a, n)), a.mode === "navigate" && [...A, "/login"].includes(n) && t.waitUntil(Y());
});
u.addEventListener("message", (t) => {
  if (t.data.kept && (b = null), t.data.ask !== "check") return;
  const [a] = t.ports, e = async () => {
    const n = await P();
    return t.data.key && n.mark ? { ...n, key: await Lt() } : n;
  };
  t.waitUntil(
    e().then(
      (n) => {
        a.postMessage({ ...n, ...d });
        const i = d;
        if (d = { changed: !1, released: !1 }, i.changed || i.released) return F(i, t.source?.id);
      },
      () => a.postMessage({ offline: !0 })
    )
  );
});
