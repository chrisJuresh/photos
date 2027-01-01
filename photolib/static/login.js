const O = "http://www.w3.org/2000/svg", Q = {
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
}, Z = {
  ...Q,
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
let E = { ...Z };
function tt(t) {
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
const et = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function at(t, e, a) {
  const n = P(a.shapeRoundness, 2, 7), r = t / 2, o = e / 2, l = Math.min(a.shapeRadius, r, o), h = r - l, s = o - l, i = 8, u = [];
  for (let c = 0; c <= i; c++) {
    const g = c / i * (Math.PI / 2);
    u.push([l * Math.cos(g) ** (2 / n), l * Math.sin(g) ** (2 / n)]);
  }
  const f = [], m = (c, g, d, p) => {
    let y = Math.atan2(c, -g);
    y < 0 && (y += Math.PI * 2);
    let M = Math.atan2(p, d);
    M < 0 && (M += Math.PI * 2);
    const x = w(K(M, a), 3);
    f.push(`rgba(255, 255, 255, ${x}) ${w(y / (Math.PI * 2) * 100, 2)}%`);
  };
  m(0, -o, 0, 1);
  for (const [c, g, d] of et)
    for (let p = 0; p <= i; p++) {
      const [y, M] = u[d ? i - p : p];
      m(c * (h + y), g * (s + M), c * y ** (n - 1), -g * M ** (n - 1));
    }
  return f.push(`rgba(255, 255, 255, ${w(K(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${f.join(", ")})`;
}
function nt() {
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
function rt(t, e, a, n, r, o) {
  const l = Math.abs(t) - a + r, h = Math.abs(e) - n + r, s = Math.max(l, 0), i = Math.max(h, 0), u = o === 2 ? Math.hypot(s, i) : (s ** o + i ** o) ** (1 / o);
  return Math.min(Math.max(l, h), 0) + u - r;
}
const st = 0.75;
function ot(t, e, a) {
  const n = t / 2, r = e / 2, o = P(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, e) / 2), h = Math.max(1, Math.min(a.refThickness, Math.min(t, e) / 2.5)), s = Math.max(1.0001, a.refFactor), i = (m, c) => rt(m - n, c - r, n, r, l, o), u = 256, f = new Float32Array(u + 1);
  for (let m = 0; m <= u; m++) {
    const c = 1 - m / u, g = Math.asin(P(c * c, 0, 1)), d = Math.asin(P(Math.sin(g) / s, 0, 1));
    f[m] = Math.tan(g - d) * h;
  }
  return (m, c) => {
    const g = Math.max(-i(m, c), st);
    if (g >= h) return null;
    const d = f[Math.round(g / h * u)];
    if (d === 0) return null;
    const p = 0.75, y = i(m + p, c) - i(m - p, c), M = i(m, c + p) - i(m, c - p), x = Math.hypot(y, M);
    if (x === 0) return null;
    const $ = -d / x;
    return { dx: y * $, dy: M * $ };
  };
}
function ct(t, e, a, n) {
  const r = Math.round(t * a), o = Math.round(e * a), l = document.createElement("canvas");
  l.width = r, l.height = o;
  const h = l.getContext("2d", { willReadFrequently: !0 }), s = h.createImageData(r, o), i = s.data, u = r * o, f = new Float32Array(u), m = new Float32Array(u);
  let c = 0;
  for (let d = 0; d < o; d++)
    for (let p = 0; p < r; p++) {
      const y = n((p + 0.5) / a, (d + 0.5) / a);
      if (!y) continue;
      const M = d * r + p;
      f[M] = y.dx, m[M] = y.dy;
      const x = Math.hypot(y.dx, y.dy);
      x > c && (c = x);
    }
  const g = c > 0 ? 127 / c : 0;
  for (let d = 0; d < u; d++) {
    const p = d * 4;
    i[p] = 128 + P(Math.round(f[d] * g), -127, 127), i[p + 1] = 128 + P(Math.round(m[d] * g), -127, 127), i[p + 2] = 128, i[p + 3] = 255;
  }
  return h.putImageData(s, 0, 0), { url: l.toDataURL(), scale: c * 2 };
}
const H = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function N(t, e, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${w(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${a}"/>`;
}
const it = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let F = null, lt = 0;
function ht() {
  if (F) return F;
  const t = document.createElementNS(O, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), F = document.createElementNS(O, "defs"), t.appendChild(F), document.body.appendChild(t), F.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${it}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, F;
}
function ut(t, e = !1) {
  const a = `glass-refract-${++lt}`, n = document.createElementNS(O, "filter");
  n.setAttribute("color-interpolation-filters", "sRGB"), n.setAttribute("filterUnits", "userSpaceOnUse"), ht().appendChild(n);
  let r = 0, o = 0, l = 1, h = 0, s = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, f = "";
  const m = !/Chrome\//.test(navigator.userAgent) || !e && matchMedia("(pointer: coarse)").matches;
  function c() {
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
    r < 2 || o < 2 || t.style.setProperty("--glass-glare", at(r, o, g()));
  }
  function p() {
    if (r < 2 || o < 2) return;
    const v = g(), L = ct(r, o, l, ot(r, o, v)), k = v.refDispersion * 2 / 100;
    n.setAttribute("x", "0"), n.setAttribute("y", "0"), n.setAttribute("width", String(r)), n.setAttribute("height", String(o)), n.innerHTML = `<feImage x="0" y="0" width="${r}" height="${o}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + N(L.scale * (1 + k), H[0], "r") + N(L.scale, H[1], "g") + N(L.scale * (1 - k), H[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', n.id = `${a}-${++h}`, f = `url(#${n.id})`, c();
    const z = getComputedStyle(t).backdropFilter.includes("url(");
    z || (f = "", c()), t.classList.toggle("bends", z), u = i.map((_) => E[_]).join(" ");
  }
  function y() {
    m || s || (s = requestAnimationFrame(() => {
      s = 0, p();
    }));
  }
  const M = new ResizeObserver(([v]) => {
    const L = v.borderBoxSize?.[0], k = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(v.contentRect.width), h: Math.round(v.contentRect.height) };
    k.w === r && k.h === o || (r = k.w, o = k.h, d(), y());
  });
  M.observe(t);
  let x = null;
  function $() {
    x?.removeEventListener("change", $), l = devicePixelRatio, x = matchMedia(`(resolution: ${l}dppx)`), x.addEventListener("change", $), y();
  }
  $();
  const I = tt(() => {
    d(), i.map((v) => E[v]).join(" ") !== u ? y() : c();
  });
  return {
    destroy() {
      s && cancelAnimationFrame(s), I(), M.disconnect(), x.removeEventListener("change", $), n.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
const A = 10;
function dt(t, e, a) {
  const [n, r, o] = [t, e, a].map((f) => (f /= 255) <= 0.04045 ? f / 12.92 : ((f + 0.055) / 1.055) ** 2.4), l = Math.cbrt(0.4122214708 * n + 0.5363325363 * r + 0.0514459929 * o), h = Math.cbrt(0.2119034982 * n + 0.6806995451 * r + 0.1073969566 * o), s = Math.cbrt(0.0883024619 * n + 0.2817188376 * r + 0.6299787005 * o), i = 1.9779984951 * l - 2.428592205 * h + 0.4505937099 * s, u = 0.0259040371 * l + 0.7827717662 * h - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * h - 0.0040720468 * s, Math.hypot(i, u), (Math.atan2(u, i) * 180 / Math.PI + 360) % 360];
}
function gt(t) {
  const e = [], a = new Float64Array(360 / A);
  for (let c = 0; c < t.length; c += 4) {
    const [g, d, p] = dt(t[c], t[c + 1], t[c + 2]);
    if (g < 0.2 || g > 0.97) continue;
    const y = d * d;
    a[Math.floor(p / A) % a.length] += y, e.push([d, p, y]);
  }
  const n = a.map((c, g) => c + a.at(g - 1) + a[(g + 1) % a.length]), r = (n.indexOf(Math.max(...n)) + 0.5) * A;
  let [o, l, h, s] = [0, 0, 0, 0];
  for (const [c, g, d] of e)
    Math.abs((g - r + 540) % 360 - 180) > 1.5 * A || (o += d * Math.cos(g * Math.PI / 180), l += d * Math.sin(g * Math.PI / 180), h += d * c, s += d);
  const i = s ? h / s : 0, u = Math.min(0.13, Math.max(i, Math.min(0.075, i * 2))), f = 0.94 - 0.1 * Math.min(1, u / 0.075), m = (Math.atan2(l, o) * 180 / Math.PI + 360) % 360;
  return `oklch(${f.toFixed(3)} ${u.toFixed(3)} ${m.toFixed(1)})`;
}
const b = 64;
function pt(t, e) {
  let [a, n, r, o] = [0, 4, 8, 12].map((s) => t[s] | t[s + 1] << 8 | t[s + 2] << 16 | t[s + 3] << 24);
  const l = () => {
    const s = (a + n | 0) + o | 0;
    return o = o + 1 | 0, a = n ^ n >>> 9, n = r + (r << 3) | 0, r = r << 21 | r >>> 11, r = r + s | 0, s >>> 0;
  };
  for (let s = 0; s < 16; s++) l();
  const h = Array.from({ length: e }, (s, i) => i);
  for (let s = e - 1; s > 0; s--) {
    const i = l() % (s + 1);
    [h[s], h[i]] = [h[i], h[s]];
  }
  return { place: h, turn: Array.from({ length: e }, () => l() & 7) };
}
const ft = (t) => Uint8Array.from(atob(t), (e) => e.charCodeAt(0));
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
const mt = (t) => new Promise((e, a) => {
  const n = new Image();
  n.onload = () => e(n), n.onerror = a, n.src = t;
});
function yt(t, e, a) {
  const n = Math.ceil(t.width / b), r = document.createElement("canvas");
  r.width = n * 2, r.height = Math.ceil(t.height / b) * 2;
  const o = r.getContext("2d", { willReadFrequently: !0 });
  o.imageSmoothingQuality = "high", o.drawImage(t, 0, 0, t.width / (b / 2), t.height / (b / 2));
  const { data: l, width: h } = o.getImageData(0, 0, r.width, r.height);
  return e.forEach((s, i) => {
    if (a[i] & 4)
      for (const u of [0, 1, h, h + 1]) {
        const f = (Math.floor(s / n) * 2 * h + s % n * 2 + u) * 4;
        for (const m of [f, f + 1, f + 2]) l[m] = 255 - l[m];
      }
  }), gt(l);
}
async function wt(t, e, a) {
  const n = new Uint8Array(await t.arrayBuffer()), [r, o] = t.headers.get("x-size").split("x").map(Number), l = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", e), "AES-GCM", !1, ["decrypt"]), h = await crypto.subtle.decrypt({ name: "AES-GCM", iv: n.subarray(0, 12) }, l, n.subarray(12)), s = await createImageBitmap(new Blob([h], { type: "image/jpeg" })), i = document.createElement("canvas");
  i.width = r, i.height = o;
  const u = i.getContext("2d", { alpha: !1 });
  u.drawImage(a, 0, 0), u.imageSmoothingEnabled = !1;
  const f = Math.ceil(r / b), { place: m, turn: c } = pt(e, f * Math.ceil(o / b)), g = new Path2D();
  m.forEach((p, y) => {
    const [M, x] = [y % f * b, Math.floor(y / f) * b], [$, I] = [c[y] & 1, c[y] & 2];
    u.setTransform($ ? -1 : 1, 0, 0, I ? -1 : 1, $ ? M + b : M, I ? x + b : x), u.drawImage(s, p % f * b, Math.floor(p / f) * b, b, b, 0, 0, b, b), c[y] & 4 && g.rect(M, x, b, b);
  }), u.resetTransform(), u.globalCompositeOperation = "difference", u.fillStyle = "#fff", u.fill(g);
  let d = "";
  try {
    d = yt(s, m, c);
  } catch (p) {
    console.warn("No colour for the button:", p);
  }
  return s.close(), { canvas: i, tint: d };
}
function Mt(t) {
  const e = document.createElement("div");
  return t.style.cssText = "display:block;width:100%;height:100%;object-fit:cover", e.attachShadow({ mode: "closed" }).append(t), e;
}
async function bt(t, e) {
  const { seed: a, other: n, photos: r } = await (await V(`${t}/api/views`, { [e]: 1 })).json(), [{ view: o, w: l, h, colour: s }] = r, i = mt(n);
  return {
    w: l,
    h,
    colour: s,
    draw: async (u) => wt(await V(`${t}/api/photo`, { view: o, width: u }), ft(a), await i)
  };
}
function xt() {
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
const Pt = 2560, j = document.documentElement, T = (
  /** @type {HTMLElement} */
  document.querySelector(".photos")
), R = document.querySelector("form"), q = (
  /** @type {HTMLElement} */
  R.querySelector(".bar")
), C = (
  /** @type {HTMLInputElement} */
  R.querySelector("[type=password]")
), Y = R.querySelector("button"), B = R.querySelector("[role=alert]");
nt();
ut(q, !0);
xt();
let X = 0, D = 0;
function J() {
  D = innerWidth === X ? Math.max(D, innerHeight) : innerHeight, X = innerWidth, T.style.setProperty("--high", `${D}px`);
}
J();
addEventListener("resize", J);
async function St() {
  const { w: t, h: e, colour: a, draw: n } = await bt(T.dataset.from, innerWidth > innerHeight ? "wide" : "upright");
  T.style.setProperty("--colour", a);
  const r = Math.max(innerWidth, D * t / e) * Math.min(devicePixelRatio, 2), { canvas: o, tint: l } = await n(Math.min(Pt, Math.round(r))), h = Mt(o);
  h.className = "photo", CSS.supports("color", l) && R.style.setProperty("--tint", l), T.append(h);
}
St().catch((t) => {
  console.warn("No photograph this time:", t), j.classList.add("alone");
});
function G(t) {
  R.classList.toggle("busy", t), Y.disabled = t, C.readOnly = t;
}
function vt(t) {
  G(!1), B.textContent = t, C.value = "", C.focus(), q.classList.remove("no"), q.getBoundingClientRect(), q.classList.add("no");
}
R.addEventListener("submit", async (t) => {
  if (t.preventDefault(), Y.disabled) return;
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
  vt(a.querySelector("[role=alert]")?.textContent.trim() || "That did not work. Try again.");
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
