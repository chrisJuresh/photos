const O = ["/", "/bundle.js", "/bundle.css", "/cards.js"], M = (t) => `answers-${t}`, N = (t) => `lists-${t}`, _ = "X-Keep", Q = "X-Stay", Z = "X-Who", m = (t) => `shell-${t}`;
const B = (t) => t === 1 / 0 ? "full" : String(t), X = (t) => t === "full" ? 1 / 0 : Number(t);
function tt(t) {
  const a = /* @__PURE__ */ Object.create(null);
  for (const { name: e, ids: n, sizes: s } of t) {
    let i = 0;
    n.forEach((o, c) => a[o] = [e, i, i += s[c]]);
  }
  return a;
}
const at = (t, a) => t === 1 / 0 ? [] : [...a.filter((e) => e > t).sort((e, n) => e - n), ...a.filter((e) => e < t).sort((e, n) => n - e)], P = 12, et = (t) => crypto.subtle.importKey("raw", Uint8Array.from(t.match(/../g) ?? [], (a) => parseInt(a, 16)), "AES-GCM", !1, ["encrypt", "decrypt"]), nt = (t, a, e) => ({ name: "AES-GCM", iv: t, additionalData: new TextEncoder().encode(`${a}/${e}`) }), st = (t, a, e, n) => crypto.subtle.decrypt(nt(new Uint8Array(n, 0, P), a, e), t, new Uint8Array(n, P)), it = "index.json", ot = /^(sealed|pictures)-(\d+|full)$/, S = () => navigator.storage.getDirectory(), T = (t, a) => `${a ? "pictures" : "sealed"}-${B(t)}`;
async function $(t) {
  const a = /* @__PURE__ */ new Set();
  for await (
    const e of
    /** @type {any} */
    (await S()).keys()
  ) {
    const [, n, s] = ot.exec(e) ?? [];
    t.includes(n) && a.add(X(s));
  }
  return [...a];
}
const G = () => $(["sealed", "pictures"]), K = () => $(["pictures"]);
async function ct(t, { create: a = !1, plain: e = !1 } = {}) {
  const n = await (await S()).getDirectoryHandle(T(t, e), { create: a });
  let s = [];
  try {
    s = JSON.parse(await (await (await n.getFileHandle(it)).getFile()).text());
  } catch {
  }
  return { folder: n, packs: s };
}
async function V(t) {
  (await K()).includes(t) && await (await S()).removeEntry(T(t, !0), { recursive: !0 });
}
async function rt(t) {
  await V(t), (await $(["sealed"])).includes(t) && await (await S()).removeEntry(T(t, !1), { recursive: !0 });
}
const lt = /^\/p\/(\d+|full)\/([0-9a-f]{16})$/, ft = /^\/cards\/([0-9a-f,]+)$/, ut = ["/api/photos", "/api/facets", "/api/day"], wt = ["/api/take-out", "/api/people", "/api/people/photos"], A = ["/", "/people", "/accounts"], dt = 200, E = "notes", u = (
  /** @type {any} */
  self
);
let ht = null, b = null, k = null, R = null, f = 0, L = 0, d = { changed: !1, released: !1 };
const r = () => ht ??= (async () => {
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
const q = () => b ??= G().then(
  (t) => new Map(t.map((a) => [a, null])),
  () => /* @__PURE__ */ new Map()
);
async function pt(t) {
  const a = [];
  for (const e of [!1, !0])
    try {
      const { folder: n, packs: s } = await ct(t, { plain: e });
      a.push({ plain: e, folder: n, at: tt(s), files: /* @__PURE__ */ new Map() });
    } catch {
    }
  return a;
}
async function U() {
  const { key: t, locked: a } = await r();
  return a || !t ? k = null : (k?.hex !== t && (k = { hex: t, key: et(t) }), k.key);
}
async function W(t, a) {
  const e = await q();
  if (!e.has(t) || (await r()).locked) return null;
  e.get(t) || e.set(t, pt(t));
  for (const { plain: n, folder: s, at: i, files: o } of await e.get(t)) {
    if (!i[a]) continue;
    const [c, l, p] = i[a];
    try {
      o.has(c) || o.set(c, s.getFileHandle(c).then((Y) => Y.getFile()));
      const g = await (await o.get(c)).slice(l, p).arrayBuffer(), y = n ? null : await U();
      if (n || y) return new Blob([n ? g : await st(y, B(t), a, g)], { type: "image/avif" });
    } catch {
    }
  }
  return null;
}
async function z(t, a = "") {
  for (const e of await u.clients.matchAll({ type: "window" }))
    e.id !== a && e.postMessage(t);
}
async function h(t, a) {
  for (const e of await caches.keys())
    e.startsWith(t) && !a.includes(e) && await caches.delete(e);
}
async function I() {
  await w({ locked: !0, key: null, mark: null, before: null }), k = null;
  for (const t of ["answers-", "lists-"]) await h(t, []);
}
async function j(t = "") {
  f++, (await r()).locked || await I(), await z({ signedOut: !0 }, t);
}
async function yt(t, a) {
  f++, L++;
  try {
    await I();
    const e = await fetch(t);
    if (e.ok) {
      await j(a);
      for (const n of await K()) await V(n);
      b = null;
    }
    return e;
  } finally {
    f++, L--;
  }
}
async function kt(t) {
  f++, await I(), await w({ build: null }), await h("shell-", []);
  for (const a of await G()) await rt(a);
  b = null, await w({ who: t });
}
async function v(t) {
  const a = await fetch(t);
  return a.status === 401 && await j(), a;
}
async function gt(t, a) {
  const e = A.includes(a) ? "/" : a, { build: n, locked: s } = await r();
  return n && !(s && e === "/") && await caches.match(e, { cacheName: m(n), ignoreVary: !0 }) || fetch(t);
}
const mt = (t) => (t.headers.get("ETag") ?? "").replace(/^W\//, "").replaceAll('"', "");
async function Et(t) {
  const a = await Promise.all(O.map((e) => fetch(e, { cache: "no-cache" })));
  if (a.some((e) => !e.ok || e.redirected || mt(e) !== t)) return !1;
  try {
    const e = await caches.open(m(t));
    return await Promise.all(O.map((n, s) => e.put(n, a[s]))), !0;
  } catch {
    return await caches.delete(m(t)), !1;
  }
}
async function St(t) {
  const { mark: a, before: e, who: n } = await r();
  if (t === a) return;
  const s = n ? null : a ?? e;
  await w({ mark: t, before: s });
  const i = [t, s].filter(Boolean);
  await h("answers-", i.map(M)), await h("lists-", i.map(N));
}
async function D(t, a) {
  for (const e of [N(t), M(t)]) {
    const n = await caches.match(a, { cacheName: e, ignoreVary: !0 });
    if (n) return n;
  }
  return null;
}
async function C(t, a, e, n, s) {
  if ((await r()).locked && await F(), (await r()).locked || s !== f) return;
  const i = n ? N(t) : M(t), o = await caches.open(i);
  if (await o.put(a, e), (await r()).locked) return void await caches.delete(i);
  if (n) return;
  const c = await o.keys();
  for (const l of c.slice(0, Math.max(0, c.length - dt))) await o.delete(l);
}
async function bt(t, a) {
  const e = f, { mark: n, before: s, locked: i } = await r(), o = t.request.headers.has(_), c = !i && n && await D(n, a);
  if (c)
    return o && t.waitUntil(C(n, a, c.clone(), !0, e)), c;
  let l;
  try {
    l = await v(t.request);
  } catch (g) {
    const y = !(await r()).locked && s && await D(s, a);
    if (y) return y;
    throw g;
  }
  const p = l.headers.get("X-Mark");
  return l.ok && p && (t.waitUntil(C(p, a, l.clone(), o, e)), p !== n && t.waitUntil(J())), l;
}
const F = () => R ??= x().finally(() => R = null);
async function x() {
  const t = f, a = await fetch("/api/mark", { cache: "no-store", headers: { [Z]: "1" } });
  if (a.status === 401)
    return await j(), { signedOut: !0 };
  if (a.status === 404) {
    for (const l of ["shell-", "answers-", "lists-"]) await h(l, []);
    return await caches.delete(E), await u.registration.unregister(), {};
  }
  if (!a.ok) return {};
  const { mark: e, build: n, who: s = "" } = await a.json();
  if (t !== f) return x();
  if (s !== ((await r()).who ?? ""))
    return await kt(s), x();
  const { mark: i, build: o, locked: c } = await r();
  return c && L ? {} : (c && await w({ locked: !1 }), !c && i !== null && i !== e && (d.changed = !0), await St(e), n !== o && await Et(n) && (await w({ build: n }), await h("shell-", [m(n)]), o !== null && (d.released = !0)), { mark: e, who: s });
}
async function Ot() {
  const { key: t, locked: a, who: e = "" } = await r();
  if (t || a) return U();
  const n = f, s = await fetch("/api/key", { cache: "no-store" });
  if (!s.ok) throw new Error(`/api/key ${s.status}`);
  const i = await s.json();
  if (n !== f || i.who !== e) throw new Error("somebody else has signed in");
  return await w({ key: i.key }), U();
}
async function J() {
  try {
    await F();
  } catch {
    return;
  }
  (d.changed || d.released) && (await u.clients.matchAll({ type: "window" })).length && await z({ news: !0 });
}
async function At(t) {
  const a = await v(t);
  if (a.ok) {
    f++;
    const { mark: e, before: n } = await r();
    await w({ mark: null, before: e ?? n });
  }
  return a;
}
const H = (t) => new Response(t, { headers: { "X-Content-Type-Options": "nosniff" } });
async function Lt(t, a, e) {
  const n = await W(a, e);
  if (n) return H(n);
  try {
    return await fetch(t);
  } catch (s) {
    if (!t.signal.aborted)
      for (const i of at(a, [...(await q()).keys()])) {
        const o = await W(i, e);
        if (o) return H(o);
      }
    throw s;
  }
}
async function Ut(t, a) {
  const e = await Promise.all(a.map((n) => W(160, n)));
  return e.every(Boolean) ? new Response(
    new Blob(
      e.flatMap((n) => {
        const s = new DataView(new ArrayBuffer(4));
        return s.setUint32(0, n.size), [s.buffer, n];
      })
    )
  ) : fetch(t);
}
u.addEventListener("install", () => u.skipWaiting());
u.addEventListener("activate", (t) => t.waitUntil(u.clients.claim()));
u.addEventListener("fetch", (t) => {
  const { request: a } = t, { origin: e, pathname: n, search: s } = new URL(a.url);
  if (e !== u.location.origin || (a.method === "POST" && wt.includes(n) && t.respondWith(At(a)), a.method === "POST" && a.headers.has(Q) && t.respondWith(yt(a, t.clientId)), a.method !== "GET")) return;
  const i = lt.exec(n), o = ft.exec(n);
  i ? t.respondWith(Lt(a, X(i[1]), i[2])) : o ? t.respondWith(Ut(a, o[1].split(","))) : ut.includes(n) ? t.respondWith(bt(t, n + s)) : (O.includes(n) || A.includes(n)) && t.respondWith(gt(a, n)), a.mode === "navigate" && A.includes(n) && t.waitUntil(J());
});
u.addEventListener("message", (t) => {
  if (t.data.kept && (b = null), t.data.ask !== "check") return;
  const [a] = t.ports, e = async () => {
    const n = await F();
    return t.data.key && n.mark ? { ...n, key: await Ot() } : n;
  };
  t.waitUntil(
    e().then(
      (n) => {
        a.postMessage({ ...n, ...d });
        const s = d;
        if (d = { changed: !1, released: !1 }, s.changed || s.released) return z(s, t.source?.id);
      },
      () => a.postMessage({ offline: !0 })
    )
  );
});
