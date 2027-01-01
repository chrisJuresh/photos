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
function S({ r: t, g: e, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(a)}, ${y(r, 3)})`;
}
function y(t, e = 2) {
  const a = 10 ** e;
  return Math.round(t * a) / a;
}
function W(t, e) {
  const a = 0.4 + P(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - P(e, 0, 100) / 100) };
}
function z(t, e) {
  const a = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, n = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? P(e.glareOppositeFactor, 0, 100) / 100 : 1), c = (0.5 + Math.sin(a) * 0.5) * n * Math.max(e.glareFactor, 0) / 100;
  return P(c ** (0.1 + P(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const et = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function at(t, e, a) {
  const r = P(a.shapeRoundness, 2, 7), n = t / 2, c = e / 2, u = Math.min(a.shapeRadius, n, c), d = n - u, s = c - u, o = 8, i = [];
  for (let l = 0; l <= o; l++) {
    const f = l / o * (Math.PI / 2);
    i.push([u * Math.cos(f) ** (2 / r), u * Math.sin(f) ** (2 / r)]);
  }
  const w = [], p = (l, f, g, h) => {
    let m = Math.atan2(l, -f);
    m < 0 && (m += Math.PI * 2);
    let b = Math.atan2(h, g);
    b < 0 && (b += Math.PI * 2);
    const M = y(z(b, a), 3);
    w.push(`rgba(255, 255, 255, ${M}) ${y(m / (Math.PI * 2) * 100, 2)}%`);
  };
  p(0, -c, 0, 1);
  for (const [l, f, g] of et)
    for (let h = 0; h <= o; h++) {
      const [m, b] = i[g ? o - h : h];
      p(l * (d + m), f * (s + b), l * m ** (r - 1), -f * b ** (r - 1));
    }
  return w.push(`rgba(255, 255, 255, ${y(z(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${w.join(", ")})`;
}
function rt() {
  const t = E, e = document.documentElement.style, a = W(t.refFresnelRange, t.refFresnelHardness), r = W(t.glareRange, t.glareHardness);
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
function nt(t, e, a, r, n, c) {
  const u = Math.abs(t) - a + n, d = Math.abs(e) - r + n, s = Math.max(u, 0), o = Math.max(d, 0), i = c === 2 ? Math.hypot(s, o) : (s ** c + o ** c) ** (1 / c);
  return Math.min(Math.max(u, d), 0) + i - n;
}
const st = 0.75;
function ot(t, e, a) {
  const r = t / 2, n = e / 2, c = P(a.shapeRoundness, 2, 7), u = Math.min(a.shapeRadius, Math.min(t, e) / 2), d = Math.max(1, Math.min(a.refThickness, Math.min(t, e) / 2.5)), s = Math.max(1.0001, a.refFactor), o = (p, l) => nt(p - r, l - n, r, n, u, c), i = 256, w = new Float32Array(i + 1);
  for (let p = 0; p <= i; p++) {
    const l = 1 - p / i, f = Math.asin(P(l * l, 0, 1)), g = Math.asin(P(Math.sin(f) / s, 0, 1));
    w[p] = Math.tan(f - g) * d;
  }
  return (p, l) => {
    const f = Math.max(-o(p, l), st);
    if (f >= d) return null;
    const g = w[Math.round(f / d * i)];
    if (g === 0) return null;
    const h = 0.75, m = o(p + h, l) - o(p - h, l), b = o(p, l + h) - o(p, l - h), M = Math.hypot(m, b);
    if (M === 0) return null;
    const k = -g / M;
    return { dx: m * k, dy: b * k };
  };
}
function it(t, e, a, r) {
  const n = Math.round(t * a), c = Math.round(e * a), u = document.createElement("canvas");
  u.width = n, u.height = c;
  const d = u.getContext("2d", { willReadFrequently: !0 }), s = d.createImageData(n, c), o = s.data, i = n * c, w = new Float32Array(i), p = new Float32Array(i);
  let l = 0;
  for (let g = 0; g < c; g++)
    for (let h = 0; h < n; h++) {
      const m = r((h + 0.5) / a, (g + 0.5) / a);
      if (!m) continue;
      const b = g * n + h;
      w[b] = m.dx, p[b] = m.dy;
      const M = Math.hypot(m.dx, m.dy);
      M > l && (l = M);
    }
  const f = l > 0 ? 127 / l : 0;
  for (let g = 0; g < i; g++) {
    const h = g * 4;
    o[h] = 128 + P(Math.round(w[g] * f), -127, 127), o[h + 1] = 128 + P(Math.round(p[g] * f), -127, 127), o[h + 2] = 128, o[h + 3] = 255;
  }
  return d.putImageData(s, 0, 0), { url: u.toDataURL(), scale: l * 2 };
}
const H = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function q(t, e, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${y(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${a}"/>`;
}
const ct = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let C = null, lt = 0;
function ht() {
  if (C) return C;
  const t = document.createElementNS(O, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), C = document.createElementNS(O, "defs"), t.appendChild(C), document.body.appendChild(t), C.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${ct}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, C;
}
function dt(t) {
  const e = `glass-refract-${++lt}`, a = document.createElementNS(O, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), ht().appendChild(a);
  let r = 0, n = 0, c = 1, u = 0, d = 0;
  const s = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let o = null, i = "";
  const w = matchMedia("(pointer: coarse)").matches;
  function p() {
    t.style.setProperty("--glass-pre", E.blurEdge ? "" : i), t.style.setProperty("--glass-post", E.blurEdge ? i : "");
  }
  function l() {
    const v = getComputedStyle(t), L = v.borderTopLeftRadius, R = Number.parseFloat(v.getPropertyValue("--glass-roundness"));
    return {
      ...E,
      shapeRadius: L.endsWith("px") ? Number.parseFloat(L) : E.shapeRadius,
      shapeRoundness: R ? 2 ** R : E.shapeRoundness
    };
  }
  function f() {
    r < 2 || n < 2 || t.style.setProperty("--glass-glare", at(r, n, l()));
  }
  function g() {
    if (r < 2 || n < 2) return;
    const v = l(), L = it(r, n, c, ot(r, n, v)), R = v.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(n)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${n}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + q(L.scale * (1 + R), H[0], "r") + q(L.scale, H[1], "g") + q(L.scale * (1 - R), H[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${e}-${++u}`, i = `url(#${a.id})`, p();
    const G = getComputedStyle(t).backdropFilter.includes("url(");
    G || (i = "", p()), t.classList.toggle("bends", G), o = s.map((_) => E[_]).join(" ");
  }
  function h() {
    w || d || (d = requestAnimationFrame(() => {
      d = 0, g();
    }));
  }
  const m = new ResizeObserver(([v]) => {
    const L = v.borderBoxSize?.[0], R = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(v.contentRect.width), h: Math.round(v.contentRect.height) };
    R.w === r && R.h === n || (r = R.w, n = R.h, f(), h());
  });
  m.observe(t);
  let b = null;
  function M() {
    b?.removeEventListener("change", M), c = devicePixelRatio, b = matchMedia(`(resolution: ${c}dppx)`), b.addEventListener("change", M), h();
  }
  M();
  const k = tt(() => {
    f(), s.map((v) => E[v]).join(" ") !== o ? h() : p();
  });
  return {
    destroy() {
      d && cancelAnimationFrame(d), k(), m.disconnect(), b.removeEventListener("change", M), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
const x = 64;
function ut(t, e) {
  let [a, r, n, c] = [0, 4, 8, 12].map((s) => t[s] | t[s + 1] << 8 | t[s + 2] << 16 | t[s + 3] << 24);
  const u = () => {
    const s = (a + r | 0) + c | 0;
    return c = c + 1 | 0, a = r ^ r >>> 9, r = n + (n << 3) | 0, n = n << 21 | n >>> 11, n = n + s | 0, s >>> 0;
  };
  for (let s = 0; s < 16; s++) u();
  const d = Array.from({ length: e }, (s, o) => o);
  for (let s = e - 1; s > 0; s--) {
    const o = u() % (s + 1);
    [d[s], d[o]] = [d[o], d[s]];
  }
  return { place: d, turn: Array.from({ length: e }, () => u() & 7) };
}
const pt = (t) => Uint8Array.from(atob(t), (e) => e.charCodeAt(0));
async function K(t, e) {
  const a = await fetch(t, {
    method: "POST",
    credentials: "omit",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  });
  if (!a.ok) throw new Error(`${t}: ${a.status}`);
  return a;
}
const gt = (t) => new Promise((e, a) => {
  const r = new Image();
  r.onload = () => e(r), r.onerror = a, r.src = t;
});
async function ft(t, e, a) {
  const r = new Uint8Array(await t.arrayBuffer()), [n, c] = t.headers.get("x-size").split("x").map(Number), u = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", e), "AES-GCM", !1, ["decrypt"]), d = await crypto.subtle.decrypt({ name: "AES-GCM", iv: r.subarray(0, 12) }, u, r.subarray(12)), s = await createImageBitmap(new Blob([d], { type: "image/jpeg" })), o = document.createElement("canvas");
  o.width = n, o.height = c;
  const i = o.getContext("2d", { alpha: !1 });
  i.drawImage(a, 0, 0), i.imageSmoothingEnabled = !1;
  const w = Math.ceil(n / x), { place: p, turn: l } = ut(e, w * Math.ceil(c / x)), f = new Path2D();
  return p.forEach((g, h) => {
    const [m, b] = [h % w * x, Math.floor(h / w) * x], [M, k] = [l[h] & 1, l[h] & 2];
    i.setTransform(M ? -1 : 1, 0, 0, k ? -1 : 1, M ? m + x : m, k ? b + x : b), i.drawImage(s, g % w * x, Math.floor(g / w) * x, x, x, 0, 0, x, x), l[h] & 4 && f.rect(m, b, x, x);
  }), i.resetTransform(), i.globalCompositeOperation = "difference", i.fillStyle = "#fff", i.fill(f), s.close(), o;
}
function mt(t) {
  const e = document.createElement("div");
  return t.style.cssText = "display:block;width:100%;height:100%;object-fit:cover", e.attachShadow({ mode: "closed" }).append(t), e;
}
async function yt(t, e, a) {
  const { seed: r, other: n, photos: c } = await (await K(`${t}/api/views`, { [e]: a })).json(), u = pt(r), d = gt(n);
  return c.map(({ view: s, w: o, h: i, colour: w }) => ({
    w: o,
    h: i,
    colour: w,
    draw: async (p) => ft(await K(`${t}/api/photo`, { view: s, width: p }), u, await d)
  }));
}
function wt() {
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
const bt = 1e4, V = 2e3, Mt = 2560, D = document.documentElement, A = (
  /** @type {HTMLElement} */
  document.querySelector(".photos")
), $ = document.querySelector("form"), I = (
  /** @type {HTMLElement} */
  $.querySelector(".bar")
), F = (
  /** @type {HTMLInputElement} */
  $.querySelector("[type=password]")
), Y = $.querySelector("button"), j = $.querySelector("[role=alert]"), N = (t) => new Promise((e) => setTimeout(e, t));
rt();
dt(I);
wt();
let X = 0, T = 0;
function J() {
  T = innerWidth === X ? Math.max(T, innerHeight) : innerHeight, X = innerWidth, A.style.setProperty("--high", `${T}px`);
}
J();
addEventListener("resize", J);
const xt = (t) => [1, 3, 5].reduce((e, a, r) => e + parseInt(t.slice(a, a + 2), 16) * [0.3, 0.59, 0.11][r], 0) / 255;
async function Pt() {
  const { saveData: t = !1, type: e = "" } = (
    /** @type {any} */
    navigator.connection ?? {}
  ), r = t || matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : e === "cellular" ? 3 : 6, n = await yt(A.dataset.from, innerWidth > innerHeight ? "wide" : "upright", r), c = [], u = async (s) => {
    const { w: o, h: i } = n[s], w = Math.max(innerWidth, T * o / i) * Math.min(devicePixelRatio, 2);
    return c[s] ??= await n[s].draw(Math.min(Mt, Math.round(w)));
  };
  A.style.setProperty("--colour", n[0].colour);
  let d;
  for (let s = 0; ; s++) {
    const o = s % n.length, i = mt(await u(o));
    if (i.className = s % 2 ? "photo back" : "photo", A.append(i), i.getBoundingClientRect(), i.classList.add("in"), D.style.setProperty("--light", xt(n[o].colour).toFixed(3)), await N(V), d?.remove(), d = i, n.length < 2) return;
    for (await Promise.all([N(bt - V), u((s + 1) % n.length)]); document.hidden || F.value; ) await N(300);
  }
}
Pt().catch((t) => {
  console.warn("No more photographs this time:", t), D.classList.toggle("alone", !A.firstChild);
});
function B(t) {
  $.classList.toggle("busy", t), Y.disabled = t, F.readOnly = t;
}
function St(t) {
  B(!1), j.textContent = t, F.value = "", F.focus(), I.classList.remove("no"), I.getBoundingClientRect(), I.classList.add("no");
}
$.addEventListener("submit", async (t) => {
  if (t.preventDefault(), Y.disabled) return;
  B(!0), j.textContent = "";
  let e;
  try {
    e = await fetch($.action, { method: "POST", body: new URLSearchParams(
      /** @type {any} */
      new FormData($)
    ), redirect: "manual" });
  } catch {
    return $.submit();
  }
  if (e.type === "opaqueredirect")
    return D.classList.add("open"), location.replace("/");
  const a = new DOMParser().parseFromString(await e.text(), "text/html");
  St(a.querySelector("[role=alert]")?.textContent.trim() || "That did not work. Try again.");
});
F.addEventListener("input", () => j.textContent = "");
for (const t of ["keydown", "keyup"])
  F.addEventListener(t, (e) => {
    $.querySelector(".caps").hidden = !/** @type {KeyboardEvent} */
    e.getModifierState?.("CapsLock");
  });
addEventListener("pageshow", (t) => {
  t.persisted && (D.classList.remove("open"), F.value = "", B(!1));
});
