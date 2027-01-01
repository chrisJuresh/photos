const O = "http://www.w3.org/2000/svg", Z = {
  refThickness: 20,
  refFactor: 1.4,
  refDispersion: 7,
  refFresnelRange: 30,
  refFresnelHardness: 20,
  refFresnelFactor: 20,
  glareRange: 30,
  glareHardness: 20,
  glareFactor: 90,
  glareConvergence: 50,
  glareOppositeFactor: 80,
  glareAngle: -45,
  blurRadius: 1,
  blurEdge: !0,
  tint: { r: 255, g: 255, b: 255, a: 0 },
  tintLight: { r: 255, g: 255, b: 255, a: 0 },
  shadowExpand: 25,
  shadowFactor: 15,
  shadowX: 0,
  shadowY: -10,
  shapeRadius: 80,
  shapeRoundness: 5
}, tt = {
  ...Z,
  refFactor: 2,
  refFresnelRange: 0,
  glareRange: 14,
  glareHardness: 0,
  glareFactor: 120,
  glareConvergence: 100,
  blurRadius: 2,
  tintLight: { r: 255, g: 255, b: 255, a: 0.13 },
  sheet: { r: 22, g: 22, b: 26, a: 0.42 },
  sheetLight: { r: 255, g: 255, b: 255, a: 0.6 },
  shadowFactor: 50,
  shapeRoundness: 2,
  saturation: 130,
  control: { r: 255, g: 255, b: 255, a: 0.08 },
  controlLight: { r: 255, g: 255, b: 255, a: 0.81 },
  ink: { r: 237, g: 238, b: 242, a: 1 },
  inkLight: { r: 28, g: 28, b: 28, a: 1 },
  tally: { r: 16, g: 16, b: 21, a: 0.32 },
  tallyLight: { r: 255, g: 255, b: 255, a: 0.82 },
  tallyInk: { r: 237, g: 238, b: 242, a: 1 },
  tallyInkLight: { r: 28, g: 28, b: 28, a: 1 },
  tallyHeight: 44,
  headerTop: 14,
  headerSide: 650,
  pageTop: 14
}, W = /* @__PURE__ */ new Set();
let E = { ...tt };
function et(t) {
  return W.add(t), () => W.delete(t);
}
function S({ r: t, g: e, b: a, a: n }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(a)}, ${M(n, 3)})`;
}
function M(t, e = 2) {
  const a = 10 ** e;
  return Math.round(t * a) / a;
}
function z(t, e) {
  const a = 0.4 + P(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - P(e, 0, 100) / 100) };
}
function K(t, e) {
  const a = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, r = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? P(e.glareOppositeFactor, 0, 100) / 100 : 1), s = (0.5 + Math.sin(a) * 0.5) * r * Math.max(e.glareFactor, 0) / 100;
  return P(s ** (0.1 + P(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const at = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function nt(t, e, a) {
  const n = P(a.shapeRoundness, 2, 7), r = t / 2, s = e / 2, l = Math.min(a.shapeRadius, r, s), u = r - l, o = s - l, c = 8, h = [];
  for (let i = 0; i <= c; i++) {
    const g = i / c * (Math.PI / 2);
    h.push([l * Math.cos(g) ** (2 / n), l * Math.sin(g) ** (2 / n)]);
  }
  const f = [], m = (i, g, d, p) => {
    let y = Math.atan2(i, -g);
    y < 0 && (y += Math.PI * 2);
    let w = Math.atan2(p, d);
    w < 0 && (w += Math.PI * 2);
    const x = M(K(w, a), 3);
    f.push(`rgba(255, 255, 255, ${x}) ${M(y / (Math.PI * 2) * 100, 2)}%`);
  };
  m(0, -s, 0, 1);
  for (const [i, g, d] of at)
    for (let p = 0; p <= c; p++) {
      const [y, w] = h[d ? c - p : p];
      m(i * (u + y), g * (o + w), i * y ** (n - 1), -g * w ** (n - 1));
    }
  return f.push(`rgba(255, 255, 255, ${M(K(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${f.join(", ")})`;
}
function rt() {
  const t = E, e = document.documentElement.style, a = z(t.refFresnelRange, t.refFresnelHardness), n = z(t.glareRange, t.glareHardness);
  e.setProperty("--glass-blur", `${M(t.blurRadius)}px`), e.setProperty("--glass-saturate", `${M(Math.max(t.saturation, 0))}%`), e.setProperty("--glass-tint-dark", S(t.tint)), e.setProperty("--glass-tint-light", S(t.tintLight)), e.setProperty("--glass-tint-sheet-dark", S(t.sheet)), e.setProperty("--glass-tint-sheet-light", S(t.sheetLight)), e.setProperty("--glass-ctl-dark", S(t.control)), e.setProperty("--glass-ctl-light", S(t.controlLight)), e.setProperty("--glass-text-dark", S(t.ink)), e.setProperty("--glass-text-light", S(t.inkLight)), e.setProperty("--glass-tint-tally-dark", S(t.tally)), e.setProperty("--glass-tint-tally-light", S(t.tallyLight)), e.setProperty("--glass-text-tally-dark", S(t.tallyInk)), e.setProperty("--glass-text-tally-light", S(t.tallyInkLight)), e.setProperty("--glass-tally-h", `${M(Math.max(t.tallyHeight, 0))}px`), e.setProperty("--header-top", `${M(Math.max(t.headerTop, 0))}px`), e.setProperty("--header-side", `${M(Math.max(t.headerSide, 0))}px`), e.setProperty("--page-top", `${M(Math.max(t.pageTop, 0))}px`), e.setProperty(
    "--glass-shadow-geometry",
    `${M(t.shadowX)}px ${M(-t.shadowY)}px ${M(t.shadowExpand)}px`
  ), e.setProperty(
    "--glass-shadow-alpha",
    String(M(P(t.shadowFactor, 0, 100) / 100, 3))
  ), e.setProperty("--glass-radius", `${M(t.shapeRadius, 1)}px`), e.setProperty("--glass-roundness", String(M(Math.log2(P(t.shapeRoundness, 2, 7)), 3))), e.setProperty("--glass-fresnel-w", `${M(a.width)}px`), e.setProperty("--glass-fresnel-blur", `${M(a.blur)}px`), e.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${M(P(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), e.setProperty("--glass-glare-w", `${M(n.width)}px`), e.setProperty("--glass-glare-blur", `${M(n.blur)}px`);
}
function P(t, e, a) {
  return t < e ? e : t > a ? a : t;
}
function st(t, e, a, n, r, s) {
  const l = Math.abs(t) - a + r, u = Math.abs(e) - n + r, o = Math.max(l, 0), c = Math.max(u, 0), h = s === 2 ? Math.hypot(o, c) : (o ** s + c ** s) ** (1 / s);
  return Math.min(Math.max(l, u), 0) + h - r;
}
const ot = 0.75;
function ct(t, e, a) {
  const n = t / 2, r = e / 2, s = P(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, e) / 2), u = Math.max(1, Math.min(a.refThickness, Math.min(t, e) / 2.5)), o = Math.max(1.0001, a.refFactor), c = (m, i) => st(m - n, i - r, n, r, l, s), h = 256, f = new Float32Array(h + 1);
  for (let m = 0; m <= h; m++) {
    const i = 1 - m / h, g = Math.asin(P(i * i, 0, 1)), d = Math.asin(P(Math.sin(g) / o, 0, 1));
    f[m] = Math.tan(g - d) * u;
  }
  return (m, i) => {
    const g = Math.max(-c(m, i), ot);
    if (g >= u) return null;
    const d = f[Math.round(g / u * h)];
    if (d === 0) return null;
    const p = 0.75, y = c(m + p, i) - c(m - p, i), w = c(m, i + p) - c(m, i - p), x = Math.hypot(y, w);
    if (x === 0) return null;
    const $ = -d / x;
    return { dx: y * $, dy: w * $ };
  };
}
function it(t, e, a, n) {
  const r = Math.round(t * a), s = Math.round(e * a), l = document.createElement("canvas");
  l.width = r, l.height = s;
  const u = l.getContext("2d", { willReadFrequently: !0 }), o = u.createImageData(r, s), c = o.data, h = r * s, f = new Float32Array(h), m = new Float32Array(h);
  let i = 0;
  for (let d = 0; d < s; d++)
    for (let p = 0; p < r; p++) {
      const y = n((p + 0.5) / a, (d + 0.5) / a);
      if (!y) continue;
      const w = d * r + p;
      f[w] = y.dx, m[w] = y.dy;
      const x = Math.hypot(y.dx, y.dy);
      x > i && (i = x);
    }
  const g = i > 0 ? 127 / i : 0;
  for (let d = 0; d < h; d++) {
    const p = d * 4;
    c[p] = 128 + P(Math.round(f[d] * g), -127, 127), c[p + 1] = 128 + P(Math.round(m[d] * g), -127, 127), c[p + 2] = 128, c[p + 3] = 255;
  }
  return u.putImageData(o, 0, 0), { url: l.toDataURL(), scale: i * 2 };
}
const H = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function N(t, e, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${M(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${a}"/>`;
}
const lt = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let F = null, ht = 0;
function ut() {
  if (F) return F;
  const t = document.createElementNS(O, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), F = document.createElementNS(O, "defs"), t.appendChild(F), document.body.appendChild(t), F.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${lt}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, F;
}
function dt(t, e = !1) {
  const a = `glass-refract-${++ht}`, n = document.createElementNS(O, "filter");
  n.setAttribute("color-interpolation-filters", "sRGB"), n.setAttribute("filterUnits", "userSpaceOnUse"), ut().appendChild(n);
  let r = 0, s = 0, l = 1, u = 0, o = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let h = null, f = "";
  const m = !/Chrome\//.test(navigator.userAgent) || !e && matchMedia("(pointer: coarse)").matches;
  function i() {
    t.style.setProperty("--glass-pre", E.blurEdge ? "" : f), t.style.setProperty("--glass-post", E.blurEdge ? f : "");
  }
  function g() {
    const v = getComputedStyle(t), L = v.borderTopLeftRadius, k = Number.parseFloat(v.getPropertyValue("--glass-roundness"));
    return {
      ...E,
      shapeRadius: L.endsWith("px") ? Number.parseFloat(L) : E.shapeRadius,
      shapeRoundness: k ? 2 ** k : E.shapeRoundness
    };
  }
  function d() {
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", nt(r, s, g()));
  }
  function p() {
    if (r < 2 || s < 2) return;
    const v = g(), L = it(r, s, l, ct(r, s, v)), k = v.refDispersion * 2 / 100;
    n.setAttribute("x", "0"), n.setAttribute("y", "0"), n.setAttribute("width", String(r)), n.setAttribute("height", String(s)), n.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + N(L.scale * (1 + k), H[0], "r") + N(L.scale, H[1], "g") + N(L.scale * (1 - k), H[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', n.id = `${a}-${++u}`, f = `url(#${n.id})`, i();
    const U = getComputedStyle(t).backdropFilter.includes("url(");
    U || (f = "", i()), t.classList.toggle("bends", U), h = c.map((_) => E[_]).join(" ");
  }
  function y() {
    m || o || (o = requestAnimationFrame(() => {
      o = 0, p();
    }));
  }
  const w = new ResizeObserver(([v]) => {
    const L = v.borderBoxSize?.[0], k = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(v.contentRect.width), h: Math.round(v.contentRect.height) };
    k.w === r && k.h === s || (r = k.w, s = k.h, d(), y());
  });
  w.observe(t);
  let x = null;
  function $() {
    x?.removeEventListener("change", $), l = devicePixelRatio, x = matchMedia(`(resolution: ${l}dppx)`), x.addEventListener("change", $), y();
  }
  $();
  const I = et(() => {
    d(), c.map((v) => E[v]).join(" ") !== h ? y() : i();
  });
  return {
    destroy() {
      o && cancelAnimationFrame(o), I(), w.disconnect(), x.removeEventListener("change", $), n.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
const A = 10;
function gt(t, e, a) {
  const [n, r, s] = [t, e, a].map((f) => (f /= 255) <= 0.04045 ? f / 12.92 : ((f + 0.055) / 1.055) ** 2.4), l = Math.cbrt(0.4122214708 * n + 0.5363325363 * r + 0.0514459929 * s), u = Math.cbrt(0.2119034982 * n + 0.6806995451 * r + 0.1073969566 * s), o = Math.cbrt(0.0883024619 * n + 0.2817188376 * r + 0.6299787005 * s), c = 1.9779984951 * l - 2.428592205 * u + 0.4505937099 * o, h = 0.0259040371 * l + 0.7827717662 * u - 0.808675766 * o;
  return [0.2104542553 * l + 0.793617785 * u - 0.0040720468 * o, Math.hypot(c, h), (Math.atan2(h, c) * 180 / Math.PI + 360) % 360];
}
function pt(t) {
  const e = [], a = new Float64Array(360 / A);
  for (let i = 0; i < t.length; i += 4) {
    const [g, d, p] = gt(t[i], t[i + 1], t[i + 2]);
    if (g < 0.2 || g > 0.97) continue;
    const y = d * d;
    a[Math.floor(p / A) % a.length] += y, e.push([d, p, y]);
  }
  const n = a.map((i, g) => i + a.at(g - 1) + a[(g + 1) % a.length]), r = (n.indexOf(Math.max(...n)) + 0.5) * A;
  let [s, l, u, o] = [0, 0, 0, 0];
  for (const [i, g, d] of e)
    Math.abs((g - r + 540) % 360 - 180) > 1.5 * A || (s += d * Math.cos(g * Math.PI / 180), l += d * Math.sin(g * Math.PI / 180), u += d * i, o += d);
  const c = o ? u / o : 0, h = Math.min(0.13, Math.max(c, Math.min(0.075, c * 2))), f = 0.94 - 0.1 * Math.min(1, h / 0.075), m = (Math.atan2(l, s) * 180 / Math.PI + 360) % 360;
  return `oklch(${f.toFixed(3)} ${h.toFixed(3)} ${m.toFixed(1)})`;
}
const b = 64, ft = 1600, mt = 2560;
function yt(t, e) {
  let [a, n, r, s] = [0, 4, 8, 12].map((o) => t[o] | t[o + 1] << 8 | t[o + 2] << 16 | t[o + 3] << 24);
  const l = () => {
    const o = (a + n | 0) + s | 0;
    return s = s + 1 | 0, a = n ^ n >>> 9, n = r + (r << 3) | 0, r = r << 21 | r >>> 11, r = r + o | 0, o >>> 0;
  };
  for (let o = 0; o < 16; o++) l();
  const u = Array.from({ length: e }, (o, c) => c);
  for (let o = e - 1; o > 0; o--) {
    const c = l() % (o + 1);
    [u[o], u[c]] = [u[c], u[o]];
  }
  return { place: u, turn: Array.from({ length: e }, () => l() & 7) };
}
const Mt = (t) => Uint8Array.from(atob(t), (e) => e.charCodeAt(0));
async function V(t, e) {
  const a = await fetch(t, {
    method: "POST",
    credentials: "omit",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  });
  if (!a.ok) throw new Error(`${t}: ${a.status}`);
  return a;
}
const wt = (t) => new Promise((e, a) => {
  const n = new Image();
  n.onload = () => e(n), n.onerror = a, n.src = t;
});
function bt(t, e, a) {
  const n = Math.ceil(t.width / b), r = document.createElement("canvas");
  r.width = n * 2, r.height = Math.ceil(t.height / b) * 2;
  const s = r.getContext("2d", { willReadFrequently: !0 });
  s.imageSmoothingQuality = "high", s.drawImage(t, 0, 0, t.width / (b / 2), t.height / (b / 2));
  const { data: l, width: u } = s.getImageData(0, 0, r.width, r.height);
  return e.forEach((o, c) => {
    if (a[c] & 4)
      for (const h of [0, 1, u, u + 1]) {
        const f = (Math.floor(o / n) * 2 * u + o % n * 2 + h) * 4;
        for (const m of [f, f + 1, f + 2]) l[m] = 255 - l[m];
      }
  }), pt(l);
}
async function xt(t, e, a) {
  const n = new Uint8Array(await t.arrayBuffer()), [r, s] = t.headers.get("x-size").split("x").map(Number), l = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", e), "AES-GCM", !1, ["decrypt"]), u = await crypto.subtle.decrypt({ name: "AES-GCM", iv: n.subarray(0, 12) }, l, n.subarray(12)), o = await createImageBitmap(new Blob([u], { type: "image/jpeg" })), c = document.createElement("canvas");
  c.width = r, c.height = s;
  const h = c.getContext("2d", { alpha: !1 });
  h.drawImage(a, 0, 0), h.imageSmoothingEnabled = !1;
  const f = Math.ceil(r / b), { place: m, turn: i } = yt(e, f * Math.ceil(s / b)), g = new Path2D();
  m.forEach((p, y) => {
    const [w, x] = [y % f * b, Math.floor(y / f) * b], [$, I] = [i[y] & 1, i[y] & 2];
    h.setTransform($ ? -1 : 1, 0, 0, I ? -1 : 1, $ ? w + b : w, I ? x + b : x), h.drawImage(o, p % f * b, Math.floor(p / f) * b, b, b, 0, 0, b, b), i[y] & 4 && g.rect(w, x, b, b);
  }), h.resetTransform(), h.globalCompositeOperation = "difference", h.fillStyle = "#fff", h.fill(g);
  let d = "";
  try {
    d = bt(o, m, i);
  } catch (p) {
    console.warn("No colour for the button:", p);
  }
  return o.close(), { canvas: c, tint: d };
}
function X(t) {
  const e = document.createElement("div");
  return t.style.cssText = "display:block;width:100%;height:100%;object-fit:cover", e.attachShadow({ mode: "closed" }).append(t), e;
}
function Pt(t, e, a, n, r) {
  const s = Math.min(mt, Math.round(Math.max(a, n * t / e) * Math.min(r, 2))), l = Math.floor(ft / Math.max(1, e / t));
  return s > l * 1.04 ? [l, s] : [Math.min(s, l), null];
}
async function St(t, e) {
  const { seed: a, other: n, photos: r } = await (await V(`${t}/api/views`, { [e]: 1 })).json(), [{ view: s, w: l, h: u, colour: o }] = r, c = wt(n);
  return {
    w: l,
    h: u,
    colour: o,
    draw: async (h) => xt(await V(`${t}/api/photo`, { view: s, width: h }), Mt(a), await c)
  };
}
function vt() {
  const t = document.documentElement;
  for (const n of ["contextmenu", "dragstart"])
    document.addEventListener(n, (r) => {
      r.target instanceof Element && r.target.closest("form") || r.preventDefault();
    });
  let e;
  const a = () => {
    t.classList.add("away"), clearTimeout(e), e = setTimeout(() => t.classList.remove("away"), 2500);
  };
  addEventListener("keydown", (n) => {
    const r = n.ctrlKey || n.metaKey;
    (n.metaKey && n.shiftKey || n.key === "PrintScreen") && a(), r && ["s", "p"].includes(n.key.toLowerCase()) && (n.preventDefault(), a());
  }, !0), addEventListener("keyup", (n) => {
    n.key === "PrintScreen" && (a(), navigator.clipboard?.writeText("Photograph © Chris Juresh, chrisj.uk").catch(() => {
    }));
  }, !0);
}
const j = document.documentElement, T = (
  /** @type {HTMLElement} */
  document.querySelector(".photos")
), R = document.querySelector("form"), q = (
  /** @type {HTMLElement} */
  R.querySelector(".bar")
), C = (
  /** @type {HTMLInputElement} */
  R.querySelector("[type=password]")
), J = R.querySelector("button"), B = R.querySelector("[role=alert]");
rt();
dt(q, !0);
vt();
let Y = 0, D = 0;
function Q() {
  D = innerWidth === Y ? Math.max(D, innerHeight) : innerHeight, Y = innerWidth, T.style.setProperty("--high", `${D}px`);
}
Q();
addEventListener("resize", Q);
async function Lt() {
  const { w: t, h: e, colour: a, draw: n } = await St(T.dataset.from, innerWidth > innerHeight ? "wide" : "upright");
  T.style.setProperty("--colour", a);
  const [r, s] = Pt(t, e, innerWidth, D, devicePixelRatio), { canvas: l, tint: u } = await n(r), o = X(l);
  if (o.className = "photo", CSS.supports("color", u) && R.style.setProperty("--tint", u), T.append(o), !s || !matchMedia("(pointer: fine)").matches) return;
  const c = await n(s).catch(() => null);
  if (!c) return;
  const h = X(c.canvas);
  h.className = "photo sharper", o.replaceWith(h);
}
Lt().catch((t) => {
  console.warn("No photograph this time:", t), j.classList.add("alone");
});
function G(t) {
  R.classList.toggle("busy", t), J.disabled = t, C.readOnly = t;
}
function Rt(t) {
  G(!1), B.textContent = t, C.value = "", C.focus(), q.classList.remove("no"), q.getBoundingClientRect(), q.classList.add("no");
}
R.addEventListener("submit", async (t) => {
  if (t.preventDefault(), J.disabled) return;
  G(!0), B.textContent = "";
  let e;
  try {
    e = await fetch(R.action, { method: "POST", body: new URLSearchParams(
      /** @type {any} */
      new FormData(R)
    ), redirect: "manual" });
  } catch {
    return R.submit();
  }
  if (e.type === "opaqueredirect")
    return j.classList.add("open"), location.replace("/");
  const a = new DOMParser().parseFromString(await e.text(), "text/html");
  Rt(a.querySelector("[role=alert]")?.textContent.trim() || "That did not work. Try again.");
});
C.addEventListener("input", () => B.textContent = "");
for (const t of ["keydown", "keyup"])
  C.addEventListener(t, (e) => {
    R.querySelector(".caps").hidden = !/** @type {KeyboardEvent} */
    e.getModifierState?.("CapsLock");
  });
addEventListener("pageshow", (t) => {
  t.persisted && (j.classList.remove("open"), C.value = "", G(!1));
});
