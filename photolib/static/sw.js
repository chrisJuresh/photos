const O = ["/", "/bundle.js", "/bundle.css", "/cards.js"], N = (t) => `answers-${t}`, W = (t) => `lists-${t}`, Z = "X-Keep", tt = "X-Stay", at = "X-Who", m = (t) => `shell-${t}`;
const X = (t) => t === 1 / 0 ? "full" : String(t), G = (t) => t === "full" ? 1 / 0 : Number(t);
function et(t) {
  const a = /* @__PURE__ */ Object.create(null);
  for (const { name: e, ids: n, sizes: i } of t) {
    let s = 0;
    n.forEach((o, c) => a[o] = [e, s, s += i[c]]);
  }
  return a;
}
const nt = (t, a) => t === 1 / 0 ? [] : [...a.filter((e) => e > t).sort((e, n) => e - n), ...a.filter((e) => e < t).sort((e, n) => n - e)], R = 12, it = (t) => crypto.subtle.importKey("raw", Uint8Array.from(t.match(/../g) ?? [], (a) => parseInt(a, 16)), "AES-GCM", !1, ["encrypt", "decrypt"]), st = (t, a, e) => ({ name: "AES-GCM", iv: t, additionalData: new TextEncoder().encode(`${a}/${e}`) });
async function ot(t, a, e, n) {
  return crypto.subtle.decrypt(st(new Uint8Array(n, 0, R), a, e), t, new Uint8Array(n, R));
}
const ct = "index.json", rt = /^(sealed|pictures)-(\d+|full)$/, S = () => navigator.storage.getDirectory(), M = (t, a) => `${a ? "pictures" : "sealed"}-${X(t)}`;
async function $(t) {
  const a = /* @__PURE__ */ new Set();
  for await (
    const e of
    /** @type {any} */
    (await S()).keys()
  ) {
    const [, n, i] = rt.exec(e) ?? [];
    t.includes(n) && a.add(G(i));
  }
  return [...a];
}
const K = () => $(["sealed", "pictures"]), z = () => $(["pictures"]);
async function lt(t, { create: a = !1, plain: e = !1 } = {}) {
  const n = await (await S()).getDirectoryHandle(M(t, e), { create: a });
  let i = [];
  try {
    i = JSON.parse(await (await (await n.getFileHandle(ct)).getFile()).text());
  } catch (s) {
    if (s.name !== "NotFoundError" && !(s instanceof SyntaxError)) throw s;
  }
  return { folder: n, packs: i };
}
async function V(t) {
  (await z()).includes(t) && await (await S()).removeEntry(M(t, !0), { recursive: !0 });
}
async function ft(t) {
  await V(t), (await $(["sealed"])).includes(t) && await (await S()).removeEntry(M(t, !1), { recursive: !0 });
}
const q = (t = "") => /^\/as\/[0-9a-f]{16}(?=\/)/.exec(t)?.[0] ?? "";
q(globalThis.location?.pathname);
globalThis.document?.documentElement?.dataset.as;
const ut = /^\/p\/(\d+|full)\/([0-9a-f]{16})$/, wt = /^\/cards\/([0-9a-f,]+)$/, dt = ["/api/photos", "/api/facets", "/api/day"], ht = ["/api/take-out", "/api/people", "/api/people/photos"], A = ["/", "/people", "/accounts"], pt = 200, E = "notes", u = (
  /** @type {any} */
  self
);
let yt = null, b = null, k = null, D = null, f = 0, L = 0, h = { changed: !1, released: !1 };
const r = () => yt ??= (async () => {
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
const v = () => b ??= K().then(
  (t) => new Map(t.map((a) => [a, null])),
  () => /* @__PURE__ */ new Map()
);
async function kt(t) {
  const a = [];
  for (const e of [!1, !0])
    try {
      const { folder: n, packs: i } = await lt(t, { plain: e });
      a.push({ plain: e, folder: n, at: et(i), files: /* @__PURE__ */ new Map() });
    } catch {
    }
  return a;
}
async function U() {
  const { key: t, locked: a } = await r();
  return a || !t ? k = null : (k?.hex !== t && (k = { hex: t, key: it(t) }), k.key);
}
async function x(t, a) {
  const e = await v();
  if (!e.has(t) || (await r()).locked) return null;
  e.get(t) || e.set(t, kt(t));
  for (const { plain: n, folder: i, at: s, files: o } of await e.get(t)) {
    if (!s[a]) continue;
    const [c, l, d] = s[a];
    try {
      o.has(c) || o.set(c, i.getFileHandle(c).then((Q) => Q.getFile()));
      const g = await (await o.get(c)).slice(l, d).arrayBuffer(), y = n ? null : await U();
      if (n || y) return new Blob([n ? g : await ot(y, X(t), a, g)], { type: "image/avif" });
    } catch {
    }
  }
  return null;
}
async function F(t, a = "") {
  for (const e of await u.clients.matchAll({ type: "window" }))
    e.id !== a && e.postMessage(t);
}
async function p(t, a) {
  for (const e of await caches.keys())
    e.startsWith(t) && !a.includes(e) && await caches.delete(e);
}
async function I() {
  await w({ locked: !0, key: null, mark: null, before: null }), k = null, await J();
}
async function J() {
  for (const t of ["answers-", "lists-"]) await p(t, []);
}
async function j(t = "") {
  f++, (await r()).locked ? await J() : await I(), (await r()).drop && await gt(), await F({ signedOut: !0 }, t);
}
async function gt() {
  try {
    for (const t of await z()) await V(t);
    b = null, await w({ drop: !1 });
  } catch {
  }
}
async function mt(t, a) {
  f++, L++;
  try {
    await I(), (await z()).length && await w({ locked: !0, drop: !0 });
    const e = await fetch(t);
    return e.ok && await j(a), e;
  } finally {
    f++, L--;
  }
}
async function Et(t) {
  f++, await I(), await w({ build: null }), await p("shell-", []);
  for (const a of await K()) await ft(a);
  b = null, await w({ who: t });
}
async function Y(t) {
  const a = await fetch(t);
  return a.status === 401 && await j(), a;
}
async function St(t, a) {
  const e = A.includes(a) ? "/" : a, { build: n, locked: i } = await r();
  return n && !(i && e === "/") && await caches.match(e, { cacheName: m(n), ignoreVary: !0 }) || fetch(t);
}
const bt = (t) => (t.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");
async function Ot(t) {
  const a = await Promise.all(O.map((e) => fetch(e, { cache: "no-cache" })));
  if (a.some((e) => !e.ok || e.redirected || bt(e) !== t)) return !1;
  try {
    const e = await caches.open(m(t));
    return await Promise.all(O.map((n, i) => e.put(n, a[i]))), !0;
  } catch {
    return await caches.delete(m(t)), !1;
  }
}
async function At(t) {
  const { mark: a, before: e, who: n } = await r();
  if (t === a) return;
  const i = n ? null : a ?? e;
  await w({ mark: t, before: i });
  const s = [t, i].filter(Boolean);
  await p("answers-", s.map(N)), await p("lists-", s.map(W));
}
async function C(t, a) {
  for (const e of [W(t), N(t)]) {
    const n = await caches.match(a, { cacheName: e, ignoreVary: !0 });
    if (n) return n;
  }
  return null;
}
async function H(t, a, e, n, i) {
  if ((await r()).locked && await P(), (await r()).locked || i !== f) return;
  const s = n ? W(t) : N(t), o = await caches.open(s);
  if (await o.put(a, e), (await r()).locked) return void await caches.delete(s);
  if (n) return;
  const c = await o.keys();
  for (const l of c.slice(0, Math.max(0, c.length - pt))) await o.delete(l);
}
async function Lt(t, a) {
  const e = f, { mark: n, before: i, locked: s } = await r(), o = t.request.headers.has(Z), c = !s && n && await C(n, a);
  if (c)
    return o && t.waitUntil(H(n, a, c.clone(), !0, e)), c;
  let l;
  try {
    l = await Y(t.request);
  } catch (g) {
    const y = !(await r()).locked && i && await C(i, a);
    if (y) return y;
    throw g;
  }
  const d = l.headers.get("X-Mark");
  return l.ok && d && (t.waitUntil(H(d, a, l.clone(), o, e)), d !== n && t.waitUntil(_())), l;
}
const P = () => D ??= T().finally(() => D = null);
async function T() {
  const t = f, a = await fetch("/api/mark", { cache: "no-store", headers: { [at]: "1" } });
  if (a.status === 401)
    return await j(), { signedOut: !0 };
  if (a.status === 404) {
    for (const d of ["shell-", "answers-", "lists-"]) await p(d, []);
    return await caches.delete(E), await u.registration.unregister(), {};
  }
  if (!a.ok) return {};
  const { mark: e, build: n, who: i = "", app: s } = await a.json();
  if (t !== f) return T();
  if (i !== ((await r()).who ?? ""))
    return await Et(i), T();
  const { mark: o, build: c, locked: l } = await r();
  return l && L ? {} : (l && await w({ locked: !1, drop: !1 }), !l && o !== null && o !== e && (h.changed = !0), await At(e), n !== c && await Ot(n) && (await w({ build: n }), await p("shell-", [m(n)]), c !== null && (h.released = !0)), { mark: e, who: i, app: s });
}
async function Ut() {
  const { key: t, locked: a, who: e = "" } = await r();
  if (t || a) return U();
  const n = f, i = await fetch("/api/key", { cache: "no-store" });
  if (!i.ok) throw new Error(`/api/key ${i.status}`);
  const s = await i.json();
  if (n !== f || s.who !== e) throw new Error("somebody else has signed in");
  return await w({ key: s.key }), U();
}
async function _() {
  try {
    await P();
  } catch {
    return;
  }
  (h.changed || h.released) && (await u.clients.matchAll({ type: "window" })).length && await F({ news: !0 });
}
async function xt(t) {
  const a = await Y(t);
  if (a.ok) {
    f++;
    const { mark: e, before: n } = await r();
    await w({ mark: null, before: e ?? n });
  }
  return a;
}
const B = (t) => new Response(t, { headers: { "X-Content-Type-Options": "nosniff" } });
async function Tt(t, a, e) {
  const n = await x(a, e);
  if (n) return B(n);
  try {
    return await fetch(t);
  } catch (i) {
    if (!t.signal.aborted)
      for (const s of nt(a, [...(await v()).keys()])) {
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
  if (e !== u.location.origin || (a.method === "POST" && ht.includes(n) && t.respondWith(xt(a)), a.method === "POST" && a.headers.has(tt) && t.respondWith(mt(a, t.clientId)), a.method !== "GET")) return;
  const s = ut.exec(n), o = wt.exec(n);
  s ? t.respondWith(Tt(a, G(s[1]), s[2])) : o ? t.respondWith(Nt(a, o[1].split(","))) : dt.includes(n) ? t.respondWith(Lt(t, n + i)) : (O.includes(n) || A.includes(n)) && t.respondWith(St(a, n)), a.mode === "navigate" && ([...A, "/login"].includes(n) || q(n)) && t.waitUntil(_());
});
u.addEventListener("message", (t) => {
  if (t.data.kept && (b = null), t.data.ask !== "check") return;
  const [a] = t.ports, e = async () => {
    const n = await P();
    return t.data.key && n.mark ? { ...n, key: await Ut() } : n;
  };
  t.waitUntil(
    e().then(
      (n) => {
        a.postMessage({ ...n, ...h });
        const i = h;
        if (h = { changed: !1, released: !1 }, i.changed || i.released) return F(i, t.source?.id);
      },
      () => a.postMessage({ offline: !0 })
    )
  );
});
