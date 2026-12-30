function A(e) {
  const t = [];
  for (let n = 0; n + 4 <= e.length; ) {
    const o = e[n] * 16777216 + e[n + 1] * 65536 + e[n + 2] * 256 + e[n + 3];
    n += 4, t.push(o && n + o <= e.length ? [n, n + o] : null), n += o;
  }
  return t;
}
const C = 6e3, M = 8, q = 6, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set();
let f = /* @__PURE__ */ new Set();
const l = /* @__PURE__ */ new Set();
let w = /* @__PURE__ */ new Set(), h = [], m = !1, g = 0, r = [];
function S(e, t) {
  f.delete(e), r.length || setTimeout(v), r.push([e, t]);
}
function v() {
  const e = r;
  r = [], self.postMessage(e, { transfer: e.flatMap(([, t]) => t ?? []) });
}
async function p(e) {
  w.delete(e), l.add(e);
  let t = null;
  try {
    t = await createImageBitmap(new Blob([i.get(e)], { type: "image/avif" }));
  } catch {
  }
  l.delete(e), S(e, t), d();
}
async function z(e, t, n) {
  const o = await fetch(`${self.name}/cards/${e.join(",")}`, { priority: n, signal: t });
  if (!o.ok) return [];
  const c = new Uint8Array(await o.arrayBuffer());
  return A(c).map((s) => s && c.subarray(...s));
}
async function k(e, t) {
  const n = new AbortController(), o = { list: e, halt: n };
  for (const s of e) a.has(s) || a.set(s, o);
  g++;
  let c = [];
  try {
    c = await z(e, n.signal, t);
  } catch {
  }
  g--;
  for (const s of e) a.get(s) === o && a.delete(s);
  n.signal.aborted || e.forEach((s, E) => B(s, c[E])), d();
}
function B(e, t) {
  t ? (u.delete(e), i.set(e, t), i.size > C && i.delete(i.keys().next().value)) : (u.add(e), f.has(e) && S(e, null));
}
const y = (e) => !i.has(e) && !a.has(e);
function d() {
  for (const e of f) i.has(e) && !l.has(e) && p(e);
  for (const e of w) {
    if (l.size >= q) break;
    i.has(e) && !l.has(e) && p(e);
  }
  for (; h.length && g < M; ) {
    const e = h.shift();
    e.some((t) => y(t) && !u.has(t)) && k(e, m ? "high" : "low");
  }
}
self.onmessage = ({ data: e }) => {
  if (e.need) {
    for (const t of e.need) f.add(t);
    e.need.some(y) && k(e.list, "high");
  } else {
    f = new Set(e.waiting);
    const t = new Set(e.lists.flat());
    for (const n of new Set(a.values()))
      if (!n.list.some((o) => t.has(o) || f.has(o))) {
        for (const o of n.list) a.get(o) === n && a.delete(o);
        n.halt.abort();
      }
    h = e.lists, w = new Set(e.needs), m = e.first;
  }
  d();
};
