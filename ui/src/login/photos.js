// The photograph behind the sign-in form, from the owner's landing page, whose checks decide which
// may be seen without a password and whose server makes every copy for one page load: marked,
// scrambled and encrypted. Nothing of them is on this site. What is done here is what its own page
// does with one: put it together on a canvas that no script can read back or find.

import { tint } from "./tint.js";

const TILE = 64;
const MOST = 2560; // pixels across, which is as large as one is lent

/** The page's half of the landing page's `shuffle.mjs`, which has to agree with it.
 * @param {Uint8Array} seed @param {number} tiles */
export function plan(seed, tiles) {
  let [a, b, c, d] = [0, 4, 8, 12].map((i) => seed[i] | (seed[i + 1] << 8) | (seed[i + 2] << 16) | (seed[i + 3] << 24));
  const next = () => {
    const t = (((a + b) | 0) + d) | 0;
    d = (d + 1) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    c = (c + t) | 0;
    return t >>> 0;
  };
  for (let i = 0; i < 16; i++) next();
  const place = Array.from({ length: tiles }, (_, i) => i);
  for (let i = tiles - 1; i > 0; i--) {
    const j = next() % (i + 1);
    [place[i], place[j]] = [place[j], place[i]];
  }
  // Where each tile went, and what was done to it: 1 mirrored, 2 upside down, 4 negative.
  return { place, turn: Array.from({ length: tiles }, () => next() & 7) };
}

const unpacked = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

/** Sent as the text it is: before it sends JSON to another site a browser asks for leave, which is a
 * journey of its own. */
async function ask(url, what) {
  const answer = await fetch(url, { method: "POST", credentials: "omit", body: JSON.stringify(what) });
  if (!answer.ok) throw new Error(`${url}: ${answer.status}`);
  return answer;
}

/** A picture from another site. Once it has been drawn, the browser lets nothing read the canvas. */
const stain = (url) => new Promise((done, failed) => {
  const image = new Image();
  image.onload = () => done(image);
  image.onerror = failed;
  image.src = url;
});

/** What colour the photograph is, from a scrap of it that is thrown away: two pixels across each tile,
 * still scrambled.
 * @param {ImageBitmap} mixed @param {number[]} place @param {number[]} turn */
function coloured(mixed, place, turn) {
  const across = Math.ceil(mixed.width / TILE);
  const scrap = document.createElement("canvas");
  scrap.width = across * 2;
  scrap.height = Math.ceil(mixed.height / TILE) * 2;
  const at = scrap.getContext("2d", { willReadFrequently: true });
  at.imageSmoothingQuality = "high";
  at.drawImage(mixed, 0, 0, mixed.width / (TILE / 2), mixed.height / (TILE / 2));
  const { data, width } = at.getImageData(0, 0, scrap.width, scrap.height);
  place.forEach((to, tile) => {
    if (!(turn[tile] & 4)) return;
    for (const pixel of [0, 1, width, width + 1]) {
      const i = (Math.floor(to / across) * 2 * width + (to % across) * 2 + pixel) * 4;
      for (const k of [i, i + 1, i + 2]) data[k] = 255 - data[k];
    }
  });
  return tint(data);
}

/** @returns {Promise<{ canvas: HTMLCanvasElement, tint: string }>} the tint empty if the browser would not say */
async function assembled(answer, seed, dot) {
  const sealed = new Uint8Array(await answer.arrayBuffer());
  const [w, h] = answer.headers.get("x-size").split("x").map(Number);
  const key = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", seed), "AES-GCM", false, ["decrypt"]);
  const jpeg = await crypto.subtle.decrypt({ name: "AES-GCM", iv: sealed.subarray(0, 12) }, key, sealed.subarray(12));
  const mixed = await createImageBitmap(new Blob([jpeg], { type: "image/jpeg" }));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const at = canvas.getContext("2d", { alpha: false });
  at.drawImage(dot, 0, 0);
  at.imageSmoothingEnabled = false;
  const across = Math.ceil(w / TILE);
  const { place, turn } = plan(seed, across * Math.ceil(h / TILE));
  const negative = new Path2D();
  place.forEach((to, tile) => {
    const [x, y] = [(tile % across) * TILE, Math.floor(tile / across) * TILE];
    const [m, o] = [turn[tile] & 1, turn[tile] & 2];
    at.setTransform(m ? -1 : 1, 0, 0, o ? -1 : 1, m ? x + TILE : x, o ? y + TILE : y);
    at.drawImage(mixed, (to % across) * TILE, Math.floor(to / across) * TILE, TILE, TILE, 0, 0, TILE, TILE);
    if (turn[tile] & 4) negative.rect(x, y, TILE, TILE);
  });
  at.resetTransform();
  at.globalCompositeOperation = "difference"; // white less a negative is the picture
  at.fillStyle = "#fff";
  at.fill(negative);
  let own = "";
  try {
    own = coloured(mixed, place, turn);
  } catch (error) {
    console.warn("No colour for the button:", error);
  }
  mixed.close();
  return { canvas, tint: own };
}

/** An element with one photograph in it, where nothing on the page can find the canvas.
 * @param {HTMLCanvasElement} canvas */
export function framed(canvas) {
  const layer = document.createElement("div");
  canvas.style.cssText = "display:block;width:100%;height:100%;object-fit:cover";
  layer.attachShadow({ mode: "closed" }).append(canvas);
  return layer;
}

/** How wide a copy would be as sharp as the screen, or null where the one that is here is, or so nearly
 * that nobody would see it.
 * @param {number} w @param {number} h the photograph's own @param {number} across @param {number} high
 * the window's, in the screen's pixels @param {number} here how wide the one that is here is
 * @returns {number | null} */
export function sharper(w, h, across, high, here) {
  const width = Math.min(MOST, Math.round(Math.max(across, (high * w) / h)));
  return width > here * 1.04 ? width : null;
}

/** One photograph to fill a window of this many of its screen's pixels, chosen anew each time. What is
 * said of it is here before it is. It is of the size that the landing page can make quickly, and
 * `again` is the same one at another width.
 * @param {string} site @param {number} across @param {number} high */
export async function load(site, across, high) {
  const answer = await ask(`${site}/api/photo`, { fill: [across, high] });
  const { w, h, colour, view, seed, other } = JSON.parse(answer.headers.get("x-load"));
  const dotted = stain(other);
  const made = async (from) => assembled(from, unpacked(seed), await dotted);
  return {
    w, h, colour: /** @type {string} */ (colour),
    first: () => made(answer),
    again: async (/** @type {number} */ width) => made(await ask(`${site}/api/photo`, { view, width })),
  };
}

/** What makes taking one a nuisance, for what it is worth: the marks in it are what counts. */
export function deter() {
  const stage = document.documentElement;
  for (const kind of ["contextmenu", "dragstart"]) {
    document.addEventListener(kind, (event) => {
      if (!(event.target instanceof Element && event.target.closest("form"))) event.preventDefault();
    });
  }
  let back;
  const away = () => {
    stage.classList.add("away");
    clearTimeout(back);
    back = setTimeout(() => stage.classList.remove("away"), 2500);
  };
  addEventListener("keydown", (event) => {
    const held = event.ctrlKey || event.metaKey;
    if ((event.metaKey && event.shiftKey) || event.key === "PrintScreen") away(); // before the key that takes it
    if (held && ["s", "p"].includes(event.key.toLowerCase())) {
      event.preventDefault();
      away();
    }
  }, true);
  addEventListener("keyup", (event) => {
    if (event.key !== "PrintScreen") return; // Windows has taken it by now, so what it took is replaced
    away();
    navigator.clipboard?.writeText("Photograph © Chris Juresh, chrisj.uk").catch(() => {});
  }, true);
}
