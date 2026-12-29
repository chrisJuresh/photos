function B(e) {
  const t = [];
  for (let n = 0; n + 4 <= e.length; ) {
    const o = e[n] * 16777216 + e[n + 1] * 65536 + e[n + 2] * 256 + e[n + 3];
    n += 4, t.push(o && n + o <= e.length ? [n, n + o] : null), n += o;
  }
  return t;
}
const C = 6e3, M = 8, b = 6, k = !new URLSearchParams(self.location.search).has("home"), a = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set();
let h = [], g = [], y = !1, d = 0, u = [];
function S(e, t) {
  l.delete(e), u.length || setTimeout(q), u.push([e, t]);
}
function q() {
  const e = u;
  u = [], self.postMessage(e, { transfer: e.flatMap(([, t]) => t ?? []) });
}
async function m(e) {
  f.add(e);
  let t = null;
  try {
    t = await createImageBitmap(new Blob([a.get(e)], { type: k ? "image/avif" : "image/webp" }));
  } catch {
  }
  f.delete(e), S(e, t), p();
}
async function v(e, t, n) {
  if (!k)
    return Promise.all(e.map(async (s) => {
      const r = await fetch(`/t/${s}.webp`, { priority: n, signal: t });
      return r.ok ? new Uint8Array(await r.arrayBuffer()) : null;
    }));
  const o = await fetch("/cards/" + e.join(","), { priority: n, signal: t });
  if (!o.ok) return [];
  const c = new Uint8Array(await o.arrayBuffer());
  return B(c).map((s) => s && c.subarray(...s));
}
async function A(e, t) {
  const n = new AbortController(), o = { list: e, halt: n };
  for (const s of e) i.has(s) || i.set(s, o);
  d++;
  let c = [];
  try {
    c = await v(e, n.signal, t);
  } catch {
  }
  d--;
  for (const s of e) i.get(s) === o && i.delete(s);
  n.signal.aborted || e.forEach((s, r) => z(s, c[r])), p();
}
function z(e, t) {
  t ? (w.delete(e), a.set(e, t), a.size > C && a.delete(a.keys().next().value)) : (w.add(e), l.has(e) && S(e, null));
}
const E = (e) => !a.has(e) && !i.has(e);
function p() {
  for (const e of l) a.has(e) && !f.has(e) && m(e);
  for (let e = 0; e < h.length && f.size < b; e++) {
    const t = h[e];
    !a.has(t) || f.has(t) || (h.splice(e--, 1), m(t));
  }
  for (; g.length && d < M; ) {
    const e = g.shift();
    e.some((t) => E(t) && !w.has(t)) && A(e, y ? "high" : "low");
  }
}
self.onmessage = ({ data: e }) => {
  if (e.need) {
    for (const t of e.need) l.add(t);
    e.need.some(E) && A(e.list, "high");
  } else {
    const t = new Set(e.lists.flat());
    for (const n of new Set(i.values()))
      if (!n.list.some((o) => t.has(o) || l.has(o))) {
        for (const o of n.list) i.get(o) === n && i.delete(o);
        n.halt.abort();
      }
    g = e.lists, h = e.needs, y = e.first;
  }
  p();
};
