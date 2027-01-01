const D = "http://www.w3.org/2000/svg", _ = {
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
}, Q = {
  ..._,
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
}, G = /* @__PURE__ */ new Set();
let E = { ...Q };
function Z(t) {
  return G.add(t), () => G.delete(t);
}
function S({ r: t, g: e, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(a)}, ${y(r, 3)})`;
}
function y(t, e = 2) {
  const a = 10 ** e;
  return Math.round(t * a) / a;
}
function U(t, e) {
  const a = 0.4 + P(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - P(e, 0, 100) / 100) };
}
function W(t, e) {
  const a = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, n = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? P(e.glareOppositeFactor, 0, 100) / 100 : 1), s = (0.5 + Math.sin(a) * 0.5) * n * Math.max(e.glareFactor, 0) / 100;
  return P(s ** (0.1 + P(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const tt = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function et(t, e, a) {
  const r = P(a.shapeRoundness, 2, 7), n = t / 2, s = e / 2, d = Math.min(a.shapeRadius, n, s), p = n - d, o = s - d, i = 8, h = [];
  for (let c = 0; c <= i; c++) {
    const m = c / i * (Math.PI / 2);
    h.push([d * Math.cos(m) ** (2 / r), d * Math.sin(m) ** (2 / r)]);
  }
  const w = [], f = (c, m, u, l) => {
    let g = Math.atan2(c, -m);
    g < 0 && (g += Math.PI * 2);
    let b = Math.atan2(l, u);
    b < 0 && (b += Math.PI * 2);
    const M = y(W(b, a), 3);
    w.push(`rgba(255, 255, 255, ${M}) ${y(g / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -s, 0, 1);
  for (const [c, m, u] of tt)
    for (let l = 0; l <= i; l++) {
      const [g, b] = h[u ? i - l : l];
      f(c * (p + g), m * (o + b), c * g ** (r - 1), -m * b ** (r - 1));
    }
  return w.push(`rgba(255, 255, 255, ${y(W(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${w.join(", ")})`;
}
function at() {
  const t = E, e = document.documentElement.style, a = U(t.refFresnelRange, t.refFresnelHardness), r = U(t.glareRange, t.glareHardness);
  e.setProperty("--glass-blur", `${y(t.blurRadius)}px`), e.setProperty("--glass-saturate", `${y(Math.max(t.saturation, 0))}%`), e.setProperty("--glass-tint-dark", S(t.tint)), e.setProperty("--glass-tint-light", S(t.tintLight)), e.setProperty("--glass-tint-sheet-dark", S(t.sheet)), e.setProperty("--glass-tint-sheet-light", S(t.sheetLight)), e.setProperty("--glass-ctl-dark", S(t.control)), e.setProperty("--glass-ctl-light", S(t.controlLight)), e.setProperty("--glass-text-dark", S(t.ink)), e.setProperty("--glass-text-light", S(t.inkLight)), e.setProperty("--glass-tint-tally-dark", S(t.tally)), e.setProperty("--glass-tint-tally-light", S(t.tallyLight)), e.setProperty("--glass-text-tally-dark", S(t.tallyInk)), e.setProperty("--glass-text-tally-light", S(t.tallyInkLight)), e.setProperty("--glass-tally-h", `${y(Math.max(t.tallyHeight, 0))}px`), e.setProperty("--header-top", `${y(Math.max(t.headerTop, 0))}px`), e.setProperty("--header-side", `${y(Math.max(t.headerSide, 0))}px`), e.setProperty("--page-top", `${y(Math.max(t.pageTop, 0))}px`), e.setProperty(
    "--glass-shadow-geometry",
    `${y(t.shadowX)}px ${y(-t.shadowY)}px ${y(t.shadowExpand)}px`
  ), e.setProperty(
    "--glass-shadow-alpha",
    String(y(P(t.shadowFactor, 0, 100) / 100, 3))
  ), e.setProperty("--glass-radius", `${y(t.shapeRadius, 1)}px`), e.setProperty("--glass-roundness", String(y(Math.log2(P(t.shapeRoundness, 2, 7)), 3))), e.setProperty("--glass-fresnel-w", `${y(a.width)}px`), e.setProperty("--glass-fresnel-blur", `${y(a.blur)}px`), e.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${y(P(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), e.setProperty("--glass-glare-w", `${y(r.width)}px`), e.setProperty("--glass-glare-blur", `${y(r.blur)}px`);
}
function P(t, e, a) {
  return t < e ? e : t > a ? a : t;
}
function rt(t, e, a, r, n, s) {
  const d = Math.abs(t) - a + n, p = Math.abs(e) - r + n, o = Math.max(d, 0), i = Math.max(p, 0), h = s === 2 ? Math.hypot(o, i) : (o ** s + i ** s) ** (1 / s);
  return Math.min(Math.max(d, p), 0) + h - n;
}
const nt = 0.75;
function st(t, e, a) {
  const r = t / 2, n = e / 2, s = P(a.shapeRoundness, 2, 7), d = Math.min(a.shapeRadius, Math.min(t, e) / 2), p = Math.max(1, Math.min(a.refThickness, Math.min(t, e) / 2.5)), o = Math.max(1.0001, a.refFactor), i = (f, c) => rt(f - r, c - n, r, n, d, s), h = 256, w = new Float32Array(h + 1);
  for (let f = 0; f <= h; f++) {
    const c = 1 - f / h, m = Math.asin(P(c * c, 0, 1)), u = Math.asin(P(Math.sin(m) / o, 0, 1));
    w[f] = Math.tan(m - u) * p;
  }
  return (f, c) => {
    const m = Math.max(-i(f, c), nt);
    if (m >= p) return null;
    const u = w[Math.round(m / p * h)];
    if (u === 0) return null;
    const l = 0.75, g = i(f + l, c) - i(f - l, c), b = i(f, c + l) - i(f, c - l), M = Math.hypot(g, b);
    if (M === 0) return null;
    const R = -u / M;
    return { dx: g * R, dy: b * R };
  };
}
function ot(t, e, a, r) {
  const n = Math.round(t * a), s = Math.round(e * a), d = document.createElement("canvas");
  d.width = n, d.height = s;
  const p = d.getContext("2d", { willReadFrequently: !0 }), o = p.createImageData(n, s), i = o.data, h = n * s, w = new Float32Array(h), f = new Float32Array(h);
  let c = 0;
  for (let u = 0; u < s; u++)
    for (let l = 0; l < n; l++) {
      const g = r((l + 0.5) / a, (u + 0.5) / a);
      if (!g) continue;
      const b = u * n + l;
      w[b] = g.dx, f[b] = g.dy;
      const M = Math.hypot(g.dx, g.dy);
      M > c && (c = M);
    }
  const m = c > 0 ? 127 / c : 0;
  for (let u = 0; u < h; u++) {
    const l = u * 4;
    i[l] = 128 + P(Math.round(w[u] * m), -127, 127), i[l + 1] = 128 + P(Math.round(f[u] * m), -127, 127), i[l + 2] = 128, i[l + 3] = 255;
  }
  return p.putImageData(o, 0, 0), { url: d.toDataURL(), scale: c * 2 };
}
const q = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function H(t, e, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${y(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${a}"/>`;
}
const it = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let F = null, ct = 0;
function lt() {
  if (F) return F;
  const t = document.createElementNS(D, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), F = document.createElementNS(D, "defs"), t.appendChild(F), document.body.appendChild(t), F.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${it}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, F;
}
function ht(t, e = !1) {
  const a = `glass-refract-${++ct}`, r = document.createElementNS(D, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), lt().appendChild(r);
  let n = 0, s = 0, d = 1, p = 0, o = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let h = null, w = "";
  const f = !/Chrome\//.test(navigator.userAgent) || !e && matchMedia("(pointer: coarse)").matches;
  function c() {
    t.style.setProperty("--glass-pre", E.blurEdge ? "" : w), t.style.setProperty("--glass-post", E.blurEdge ? w : "");
  }
  function m() {
    const v = getComputedStyle(t), L = v.borderTopLeftRadius, $ = Number.parseFloat(v.getPropertyValue("--glass-roundness"));
    return {
      ...E,
      shapeRadius: L.endsWith("px") ? Number.parseFloat(L) : E.shapeRadius,
      shapeRoundness: $ ? 2 ** $ : E.shapeRoundness
    };
  }
  function u() {
    n < 2 || s < 2 || t.style.setProperty("--glass-glare", et(n, s, m()));
  }
  function l() {
    if (n < 2 || s < 2) return;
    const v = m(), L = ot(n, s, d, st(n, s, v)), $ = v.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(n)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${n}" height="${s}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + H(L.scale * (1 + $), q[0], "r") + H(L.scale, q[1], "g") + H(L.scale * (1 - $), q[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${a}-${++p}`, w = `url(#${r.id})`, c();
    const B = getComputedStyle(t).backdropFilter.includes("url(");
    B || (w = "", c()), t.classList.toggle("bends", B), h = i.map((J) => E[J]).join(" ");
  }
  function g() {
    f || o || (o = requestAnimationFrame(() => {
      o = 0, l();
    }));
  }
  const b = new ResizeObserver(([v]) => {
    const L = v.borderBoxSize?.[0], $ = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(v.contentRect.width), h: Math.round(v.contentRect.height) };
    $.w === n && $.h === s || (n = $.w, s = $.h, u(), g());
  });
  b.observe(t);
  let M = null;
  function R() {
    M?.removeEventListener("change", R), d = devicePixelRatio, M = matchMedia(`(resolution: ${d}dppx)`), M.addEventListener("change", R), g();
  }
  R();
  const Y = Z(() => {
    u(), i.map((v) => E[v]).join(" ") !== h ? g() : c();
  });
  return {
    destroy() {
      o && cancelAnimationFrame(o), Y(), b.disconnect(), M.removeEventListener("change", R), r.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
const x = 64;
function dt(t, e) {
  let [a, r, n, s] = [0, 4, 8, 12].map((o) => t[o] | t[o + 1] << 8 | t[o + 2] << 16 | t[o + 3] << 24);
  const d = () => {
    const o = (a + r | 0) + s | 0;
    return s = s + 1 | 0, a = r ^ r >>> 9, r = n + (n << 3) | 0, n = n << 21 | n >>> 11, n = n + o | 0, o >>> 0;
  };
  for (let o = 0; o < 16; o++) d();
  const p = Array.from({ length: e }, (o, i) => i);
  for (let o = e - 1; o > 0; o--) {
    const i = d() % (o + 1);
    [p[o], p[i]] = [p[i], p[o]];
  }
  return { place: p, turn: Array.from({ length: e }, () => d() & 7) };
}
const ut = (t) => Uint8Array.from(atob(t), (e) => e.charCodeAt(0));
async function z(t, e) {
  const a = await fetch(t, {
    method: "POST",
    credentials: "omit",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  });
  if (!a.ok) throw new Error(`${t}: ${a.status}`);
  return a;
}
const pt = (t) => new Promise((e, a) => {
  const r = new Image();
  r.onload = () => e(r), r.onerror = a, r.src = t;
});
async function gt(t, e, a) {
  const r = new Uint8Array(await t.arrayBuffer()), [n, s] = t.headers.get("x-size").split("x").map(Number), d = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", e), "AES-GCM", !1, ["decrypt"]), p = await crypto.subtle.decrypt({ name: "AES-GCM", iv: r.subarray(0, 12) }, d, r.subarray(12)), o = await createImageBitmap(new Blob([p], { type: "image/jpeg" })), i = document.createElement("canvas");
  i.width = n, i.height = s;
  const h = i.getContext("2d", { alpha: !1 });
  h.drawImage(a, 0, 0), h.imageSmoothingEnabled = !1;
  const w = Math.ceil(n / x), { place: f, turn: c } = dt(e, w * Math.ceil(s / x)), m = new Path2D();
  return f.forEach((u, l) => {
    const [g, b] = [l % w * x, Math.floor(l / w) * x], [M, R] = [c[l] & 1, c[l] & 2];
    h.setTransform(M ? -1 : 1, 0, 0, R ? -1 : 1, M ? g + x : g, R ? b + x : b), h.drawImage(o, u % w * x, Math.floor(u / w) * x, x, x, 0, 0, x, x), c[l] & 4 && m.rect(g, b, x, x);
  }), h.resetTransform(), h.globalCompositeOperation = "difference", h.fillStyle = "#fff", h.fill(m), o.close(), i;
}
function ft(t) {
  const e = document.createElement("div");
  return t.style.cssText = "display:block;width:100%;height:100%;object-fit:cover", e.attachShadow({ mode: "closed" }).append(t), e;
}
async function mt(t, e) {
  const { seed: a, other: r, photos: n } = await (await z(`${t}/api/views`, { [e]: 1 })).json(), [{ view: s, w: d, h: p, colour: o }] = n, i = pt(r);
  return {
    w: d,
    h: p,
    colour: o,
    draw: async (h) => gt(await z(`${t}/api/photo`, { view: s, width: h }), ut(a), await i)
  };
}
function yt() {
  const t = document.documentElement;
  for (const r of ["contextmenu", "dragstart"])
    document.addEventListener(r, (n) => {
      n.target instanceof Element && n.target.closest("form") || n.preventDefault();
    });
  let e;
  const a = () => {
    t.classList.add("away"), clearTimeout(e), e = setTimeout(() => t.classList.remove("away"), 2500);
  };
  addEventListener("keydown", (r) => {
    const n = r.ctrlKey || r.metaKey;
    (r.metaKey && r.shiftKey || r.key === "PrintScreen") && a(), n && ["s", "p"].includes(r.key.toLowerCase()) && (r.preventDefault(), a());
  }, !0), addEventListener("keyup", (r) => {
    r.key === "PrintScreen" && (a(), navigator.clipboard?.writeText("Photograph © Chris Juresh, chrisj.uk").catch(() => {
    }));
  }, !0);
}
const wt = 2560, N = document.documentElement, A = (
  /** @type {HTMLElement} */
  document.querySelector(".photos")
), k = document.querySelector("form"), I = (
  /** @type {HTMLElement} */
  k.querySelector(".bar")
), C = (
  /** @type {HTMLInputElement} */
  k.querySelector("[type=password]")
), V = k.querySelector("button"), O = k.querySelector("[role=alert]");
at();
ht(I, !0);
yt();
let K = 0, T = 0;
function X() {
  T = innerWidth === K ? Math.max(T, innerHeight) : innerHeight, K = innerWidth, A.style.setProperty("--high", `${T}px`);
}
X();
addEventListener("resize", X);
async function bt() {
  const { w: t, h: e, colour: a, draw: r } = await mt(A.dataset.from, innerWidth > innerHeight ? "wide" : "upright");
  A.style.setProperty("--colour", a);
  const n = Math.max(innerWidth, T * t / e) * Math.min(devicePixelRatio, 2), s = ft(await r(Math.min(wt, Math.round(n))));
  s.className = "photo", A.append(s);
}
bt().catch((t) => {
  console.warn("No photograph this time:", t), N.classList.add("alone");
});
function j(t) {
  k.classList.toggle("busy", t), V.disabled = t, C.readOnly = t;
}
function Mt(t) {
  j(!1), O.textContent = t, C.value = "", C.focus(), I.classList.remove("no"), I.getBoundingClientRect(), I.classList.add("no");
}
k.addEventListener("submit", async (t) => {
  if (t.preventDefault(), V.disabled) return;
  j(!0), O.textContent = "";
  let e;
  try {
    e = await fetch(k.action, { method: "POST", body: new URLSearchParams(
      /** @type {any} */
      new FormData(k)
    ), redirect: "manual" });
  } catch {
    return k.submit();
  }
  if (e.type === "opaqueredirect")
    return N.classList.add("open"), location.replace("/");
  const a = new DOMParser().parseFromString(await e.text(), "text/html");
  Mt(a.querySelector("[role=alert]")?.textContent.trim() || "That did not work. Try again.");
});
C.addEventListener("input", () => O.textContent = "");
for (const t of ["keydown", "keyup"])
  C.addEventListener(t, (e) => {
    k.querySelector(".caps").hidden = !/** @type {KeyboardEvent} */
    e.getModifierState?.("CapsLock");
  });
addEventListener("pageshow", (t) => {
  t.persisted && (N.classList.remove("open"), C.value = "", j(!1));
});
