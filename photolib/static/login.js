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
}, U = /* @__PURE__ */ new Set();
let E = { ...tt };
function et(t) {
  return U.add(t), () => U.delete(t);
}
function S({ r: t, g: e, b: a, a: n }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(a)}, ${w(n, 3)})`;
}
function w(t, e = 2) {
  const a = 10 ** e;
  return Math.round(t * a) / a;
}
function W(t, e) {
  const a = 0.4 + P(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - P(e, 0, 100) / 100) };
}
function K(t, e) {
  const a = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, r = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? P(e.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * r * Math.max(e.glareFactor, 0) / 100;
  return P(o ** (0.1 + P(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const at = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function nt(t, e, a) {
  const n = P(a.shapeRoundness, 2, 7), r = t / 2, o = e / 2, l = Math.min(a.shapeRadius, r, o), u = r - l, s = o - l, c = 8, h = [];
  for (let i = 0; i <= c; i++) {
    const f = i / c * (Math.PI / 2);
    h.push([l * Math.cos(f) ** (2 / n), l * Math.sin(f) ** (2 / n)]);
  }
  const d = [], g = (i, f, p, m) => {
    let y = Math.atan2(i, -f);
    y < 0 && (y += Math.PI * 2);
    let M = Math.atan2(m, p);
    M < 0 && (M += Math.PI * 2);
    const x = w(K(M, a), 3);
    d.push(`rgba(255, 255, 255, ${x}) ${w(y / (Math.PI * 2) * 100, 2)}%`);
  };
  g(0, -o, 0, 1);
  for (const [i, f, p] of at)
    for (let m = 0; m <= c; m++) {
      const [y, M] = h[p ? c - m : m];
      g(i * (u + y), f * (s + M), i * y ** (n - 1), -f * M ** (n - 1));
    }
  return d.push(`rgba(255, 255, 255, ${w(K(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${d.join(", ")})`;
}
function rt() {
  const t = E, e = document.documentElement.style, a = W(t.refFresnelRange, t.refFresnelHardness), n = W(t.glareRange, t.glareHardness);
  e.setProperty("--glass-blur", `${w(t.blurRadius)}px`), e.setProperty("--glass-saturate", `${w(Math.max(t.saturation, 0))}%`), e.setProperty("--glass-tint-dark", S(t.tint)), e.setProperty("--glass-tint-light", S(t.tintLight)), e.setProperty("--glass-tint-sheet-dark", S(t.sheet)), e.setProperty("--glass-tint-sheet-light", S(t.sheetLight)), e.setProperty("--glass-ctl-dark", S(t.control)), e.setProperty("--glass-ctl-light", S(t.controlLight)), e.setProperty("--glass-text-dark", S(t.ink)), e.setProperty("--glass-text-light", S(t.inkLight)), e.setProperty("--glass-tint-tally-dark", S(t.tally)), e.setProperty("--glass-tint-tally-light", S(t.tallyLight)), e.setProperty("--glass-text-tally-dark", S(t.tallyInk)), e.setProperty("--glass-text-tally-light", S(t.tallyInkLight)), e.setProperty("--glass-tally-h", `${w(Math.max(t.tallyHeight, 0))}px`), e.setProperty("--header-top", `${w(Math.max(t.headerTop, 0))}px`), e.setProperty("--header-side", `${w(Math.max(t.headerSide, 0))}px`), e.setProperty("--page-top", `${w(Math.max(t.pageTop, 0))}px`), e.setProperty(
    "--glass-shadow-geometry",
    `${w(t.shadowX)}px ${w(-t.shadowY)}px ${w(t.shadowExpand)}px`
  ), e.setProperty(
    "--glass-shadow-alpha",
    String(w(P(t.shadowFactor, 0, 100) / 100, 3))
  ), e.setProperty("--glass-radius", `${w(t.shapeRadius, 1)}px`), e.setProperty("--glass-roundness", String(w(Math.log2(P(t.shapeRoundness, 2, 7)), 3))), e.setProperty("--glass-fresnel-w", `${w(a.width)}px`), e.setProperty("--glass-fresnel-blur", `${w(a.blur)}px`), e.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${w(P(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), e.setProperty("--glass-glare-w", `${w(n.width)}px`), e.setProperty("--glass-glare-blur", `${w(n.blur)}px`);
}
function P(t, e, a) {
  return t < e ? e : t > a ? a : t;
}
function st(t, e, a, n, r, o) {
  const l = Math.abs(t) - a + r, u = Math.abs(e) - n + r, s = Math.max(l, 0), c = Math.max(u, 0), h = o === 2 ? Math.hypot(s, c) : (s ** o + c ** o) ** (1 / o);
  return Math.min(Math.max(l, u), 0) + h - r;
}
const ot = 0.75;
function ct(t, e, a) {
  const n = t / 2, r = e / 2, o = P(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, e) / 2), u = Math.max(1, Math.min(a.refThickness, Math.min(t, e) / 2.5)), s = Math.max(1.0001, a.refFactor), c = (g, i) => st(g - n, i - r, n, r, l, o), h = 256, d = new Float32Array(h + 1);
  for (let g = 0; g <= h; g++) {
    const i = 1 - g / h, f = Math.asin(P(i * i, 0, 1)), p = Math.asin(P(Math.sin(f) / s, 0, 1));
    d[g] = Math.tan(f - p) * u;
  }
  return (g, i) => {
    const f = Math.max(-c(g, i), ot);
    if (f >= u) return null;
    const p = d[Math.round(f / u * h)];
    if (p === 0) return null;
    const m = 0.75, y = c(g + m, i) - c(g - m, i), M = c(g, i + m) - c(g, i - m), x = Math.hypot(y, M);
    if (x === 0) return null;
    const $ = -p / x;
    return { dx: y * $, dy: M * $ };
  };
}
function it(t, e, a, n) {
  const r = Math.round(t * a), o = Math.round(e * a), l = document.createElement("canvas");
  l.width = r, l.height = o;
  const u = l.getContext("2d", { willReadFrequently: !0 }), s = u.createImageData(r, o), c = s.data, h = r * o, d = new Float32Array(h), g = new Float32Array(h);
  let i = 0;
  for (let p = 0; p < o; p++)
    for (let m = 0; m < r; m++) {
      const y = n((m + 0.5) / a, (p + 0.5) / a);
      if (!y) continue;
      const M = p * r + m;
      d[M] = y.dx, g[M] = y.dy;
      const x = Math.hypot(y.dx, y.dy);
      x > i && (i = x);
    }
  const f = i > 0 ? 127 / i : 0;
  for (let p = 0; p < h; p++) {
    const m = p * 4;
    c[m] = 128 + P(Math.round(d[p] * f), -127, 127), c[m + 1] = 128 + P(Math.round(g[p] * f), -127, 127), c[m + 2] = 128, c[m + 3] = 255;
  }
  return u.putImageData(s, 0, 0), { url: l.toDataURL(), scale: i * 2 };
}
const D = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function H(t, e, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${w(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${a}"/>`;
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
  let r = 0, o = 0, l = 1, u = 0, s = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let h = null, d = "";
  const g = !/Chrome\//.test(navigator.userAgent) || !e && matchMedia("(pointer: coarse)").matches;
  function i() {
    t.style.setProperty("--glass-pre", E.blurEdge ? "" : d), t.style.setProperty("--glass-post", E.blurEdge ? d : "");
  }
  function f() {
    const v = getComputedStyle(t), L = v.borderTopLeftRadius, k = Number.parseFloat(v.getPropertyValue("--glass-roundness"));
    return {
      ...E,
      shapeRadius: L.endsWith("px") ? Number.parseFloat(L) : E.shapeRadius,
      shapeRoundness: k ? 2 ** k : E.shapeRoundness
    };
  }
  function p() {
    r < 2 || o < 2 || t.style.setProperty("--glass-glare", nt(r, o, f()));
  }
  function m() {
    if (r < 2 || o < 2) return;
    const v = f(), L = it(r, o, l, ct(r, o, v)), k = v.refDispersion * 2 / 100;
    n.setAttribute("x", "0"), n.setAttribute("y", "0"), n.setAttribute("width", String(r)), n.setAttribute("height", String(o)), n.innerHTML = `<feImage x="0" y="0" width="${r}" height="${o}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + H(L.scale * (1 + k), D[0], "r") + H(L.scale, D[1], "g") + H(L.scale * (1 - k), D[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', n.id = `${a}-${++u}`, d = `url(#${n.id})`, i();
    const G = getComputedStyle(t).backdropFilter.includes("url(");
    G || (d = "", i()), t.classList.toggle("bends", G), h = c.map((Q) => E[Q]).join(" ");
  }
  function y() {
    g || s || (s = requestAnimationFrame(() => {
      s = 0, m();
    }));
  }
  const M = new ResizeObserver(([v]) => {
    const L = v.borderBoxSize?.[0], k = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(v.contentRect.width), h: Math.round(v.contentRect.height) };
    k.w === r && k.h === o || (r = k.w, o = k.h, p(), y());
  });
  M.observe(t);
  let x = null;
  function $() {
    x?.removeEventListener("change", $), l = devicePixelRatio, x = matchMedia(`(resolution: ${l}dppx)`), x.addEventListener("change", $), y();
  }
  $();
  const I = et(() => {
    p(), c.map((v) => E[v]).join(" ") !== h ? y() : i();
  });
  return {
    destroy() {
      s && cancelAnimationFrame(s), I(), M.disconnect(), x.removeEventListener("change", $), n.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
const A = 10;
function gt(t, e, a) {
  const [n, r, o] = [t, e, a].map((d) => (d /= 255) <= 0.04045 ? d / 12.92 : ((d + 0.055) / 1.055) ** 2.4), l = Math.cbrt(0.4122214708 * n + 0.5363325363 * r + 0.0514459929 * o), u = Math.cbrt(0.2119034982 * n + 0.6806995451 * r + 0.1073969566 * o), s = Math.cbrt(0.0883024619 * n + 0.2817188376 * r + 0.6299787005 * o), c = 1.9779984951 * l - 2.428592205 * u + 0.4505937099 * s, h = 0.0259040371 * l + 0.7827717662 * u - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * u - 0.0040720468 * s, Math.hypot(c, h), (Math.atan2(h, c) * 180 / Math.PI + 360) % 360];
}
function pt(t) {
  const e = [], a = new Float64Array(360 / A);
  for (let i = 0; i < t.length; i += 4) {
    const [f, p, m] = gt(t[i], t[i + 1], t[i + 2]);
    if (f < 0.2 || f > 0.97) continue;
    const y = p * p;
    a[Math.floor(m / A) % a.length] += y, e.push([p, m, y]);
  }
  const n = a.map((i, f) => i + a.at(f - 1) + a[(f + 1) % a.length]), r = (n.indexOf(Math.max(...n)) + 0.5) * A;
  let [o, l, u, s] = [0, 0, 0, 0];
  for (const [i, f, p] of e)
    Math.abs((f - r + 540) % 360 - 180) > 1.5 * A || (o += p * Math.cos(f * Math.PI / 180), l += p * Math.sin(f * Math.PI / 180), u += p * i, s += p);
  const c = s ? u / s : 0, h = Math.min(0.13, Math.max(c, Math.min(0.075, c * 2))), d = 0.94 - 0.1 * Math.min(1, h / 0.075), g = (Math.atan2(l, o) * 180 / Math.PI + 360) % 360;
  return `oklch(${d.toFixed(3)} ${h.toFixed(3)} ${g.toFixed(1)})`;
}
const b = 64, ft = 2560;
function mt(t, e) {
  let [a, n, r, o] = [0, 4, 8, 12].map((s) => t[s] | t[s + 1] << 8 | t[s + 2] << 16 | t[s + 3] << 24);
  const l = () => {
    const s = (a + n | 0) + o | 0;
    return o = o + 1 | 0, a = n ^ n >>> 9, n = r + (r << 3) | 0, r = r << 21 | r >>> 11, r = r + s | 0, s >>> 0;
  };
  for (let s = 0; s < 16; s++) l();
  const u = Array.from({ length: e }, (s, c) => c);
  for (let s = e - 1; s > 0; s--) {
    const c = l() % (s + 1);
    [u[s], u[c]] = [u[c], u[s]];
  }
  return { place: u, turn: Array.from({ length: e }, () => l() & 7) };
}
const yt = (t) => Uint8Array.from(atob(t), (e) => e.charCodeAt(0));
async function J(t, e) {
  const a = await fetch(t, { method: "POST", credentials: "omit", body: JSON.stringify(e) });
  if (!a.ok) throw new Error(`${t}: ${a.status}`);
  return a;
}
const wt = (t) => new Promise((e, a) => {
  const n = new Image();
  n.onload = () => e(n), n.onerror = a, n.src = t;
});
function Mt(t, e, a) {
  const n = Math.ceil(t.width / b), r = document.createElement("canvas");
  r.width = n * 2, r.height = Math.ceil(t.height / b) * 2;
  const o = r.getContext("2d", { willReadFrequently: !0 });
  o.imageSmoothingQuality = "high", o.drawImage(t, 0, 0, t.width / (b / 2), t.height / (b / 2));
  const { data: l, width: u } = o.getImageData(0, 0, r.width, r.height);
  return e.forEach((s, c) => {
    if (a[c] & 4)
      for (const h of [0, 1, u, u + 1]) {
        const d = (Math.floor(s / n) * 2 * u + s % n * 2 + h) * 4;
        for (const g of [d, d + 1, d + 2]) l[g] = 255 - l[g];
      }
  }), pt(l);
}
async function bt(t, e, a) {
  const n = new Uint8Array(await t.arrayBuffer()), [r, o] = t.headers.get("x-size").split("x").map(Number), l = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", e), "AES-GCM", !1, ["decrypt"]), u = await crypto.subtle.decrypt({ name: "AES-GCM", iv: n.subarray(0, 12) }, l, n.subarray(12)), s = await createImageBitmap(new Blob([u], { type: "image/jpeg" })), c = document.createElement("canvas");
  c.width = r, c.height = o;
  const h = c.getContext("2d", { alpha: !1 });
  h.drawImage(a, 0, 0), h.imageSmoothingEnabled = !1;
  const d = Math.ceil(r / b), { place: g, turn: i } = mt(e, d * Math.ceil(o / b)), f = new Path2D();
  g.forEach((m, y) => {
    const [M, x] = [y % d * b, Math.floor(y / d) * b], [$, I] = [i[y] & 1, i[y] & 2];
    h.setTransform($ ? -1 : 1, 0, 0, I ? -1 : 1, $ ? M + b : M, I ? x + b : x), h.drawImage(s, m % d * b, Math.floor(m / d) * b, b, b, 0, 0, b, b), i[y] & 4 && f.rect(M, x, b, b);
  }), h.resetTransform(), h.globalCompositeOperation = "difference", h.fillStyle = "#fff", h.fill(f);
  let p = "";
  try {
    p = Mt(s, g, i);
  } catch (m) {
    console.warn("No colour for the button:", m);
  }
  return s.close(), { canvas: c, tint: p };
}
function V(t) {
  const e = document.createElement("div");
  return t.style.cssText = "display:block;width:100%;height:100%;object-fit:cover", e.attachShadow({ mode: "closed" }).append(t), e;
}
function xt(t, e, a, n, r) {
  const o = Math.min(ft, Math.round(Math.max(a, n * t / e)));
  return o > r * 1.04 ? o : null;
}
async function Pt(t, e, a) {
  const n = await J(`${t}/api/photo`, { fill: [e, a] }), { w: r, h: o, colour: l, view: u, seed: s, other: c } = JSON.parse(n.headers.get("x-load")), h = wt(c), d = async (g) => bt(g, yt(s), await h);
  return {
    w: r,
    h: o,
    colour: (
      /** @type {string} */
      l
    ),
    first: () => d(n),
    again: async (g) => d(await J(`${t}/api/photo`, { view: u, width: g }))
  };
}
function St() {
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
const B = document.documentElement, T = (
  /** @type {HTMLElement} */
  document.querySelector(".photos")
), R = document.querySelector("form"), q = (
  /** @type {HTMLElement} */
  R.querySelector(".bar")
), C = (
  /** @type {HTMLInputElement} */
  R.querySelector("[type=password]")
), Y = R.querySelector("button"), j = R.querySelector("[role=alert]"), vt = fetch("/forget").catch(() => {
});
rt();
dt(q, !0);
St();
let X = 0, N = 0;
function _() {
  N = innerWidth === X ? Math.max(N, innerHeight) : innerHeight, X = innerWidth, T.style.setProperty("--high", `${N}px`);
}
_();
addEventListener("resize", _);
async function Lt() {
  const t = Math.min(devicePixelRatio, 2), e = (
    /** @type {[number, number]} */
    [innerWidth * t, N * t]
  ), { w: a, h: n, colour: r, first: o, again: l } = await Pt(T.dataset.from, ...e);
  T.style.setProperty("--colour", r);
  const { canvas: u, tint: s } = await o(), c = V(u);
  c.className = "photo", CSS.supports("color", s) && R.style.setProperty("--tint", s), T.append(c);
  const h = xt(a, n, ...e, u.width);
  if (!h || !matchMedia("(pointer: fine)").matches) return;
  const d = await l(h).catch(() => null);
  if (!d) return;
  const g = V(d.canvas);
  g.className = "photo sharper", c.replaceWith(g);
}
Lt().catch((t) => {
  console.warn("No photograph this time:", t), B.classList.add("alone");
});
function z(t) {
  R.classList.toggle("busy", t), Y.disabled = t, C.readOnly = t;
}
function Rt(t) {
  z(!1), j.textContent = t, C.value = "", C.focus(), q.classList.remove("no"), q.getBoundingClientRect(), q.classList.add("no");
}
R.addEventListener("submit", async (t) => {
  if (t.preventDefault(), Y.disabled) return;
  z(!0), j.textContent = "";
  let e;
  await vt;
  try {
    e = await fetch(R.action, { method: "POST", body: new URLSearchParams(
      /** @type {any} */
      new FormData(R)
    ), redirect: "manual" });
  } catch {
    return R.submit();
  }
  if (e.type === "opaqueredirect")
    return B.classList.add("open"), location.replace("/");
  const a = new DOMParser().parseFromString(await e.text(), "text/html");
  Rt(a.querySelector("[role=alert]")?.textContent.trim() || "That did not work. Try again.");
});
C.addEventListener("input", () => j.textContent = "");
for (const t of ["keydown", "keyup"])
  C.addEventListener(t, (e) => {
    R.querySelector(".caps").hidden = !/** @type {KeyboardEvent} */
    e.getModifierState?.("CapsLock");
  });
addEventListener("pageshow", (t) => {
  t.persisted && (B.classList.remove("open"), C.value = "", z(!1));
});
