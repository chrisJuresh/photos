// The sheet's photographs, a stack's cards and all, drawn by the graphics card while the sheet is moving.
//
// A page element per photograph costs style, layout and paint on one thread, and a fast
// scroll passes thousands a second. So a compressed copy of every one the view shows is kept
// in graphics memory (`photolib.pack` makes them, 32 KB each, near thumbnail sharpness),
// and one canvas lying under the tiles draws whatever is near the window from those.
//
// The canvas is part of the page and five windows tall, not fixed to the window: the
// browser scrolls it with everything else, so it cannot slide against the tiles, and it is
// only redrawn when the reader nears its edge.

import { behind, cards, rowBoxes } from "./layout.js";

const SIDE = 256;
const BYTES = (SIDE * SIDE) / 2;
const LAYERS = 256; // photographs per texture: 8 MB
const MAX_TEXTURES = 128; // 1 GB. Photographs past it are drawn by their tiles alone

const ASK = 64; // photographs per request, the most the server answers
const ASKERS = 2;
const QUEUE = 2; // answers waiting to be uploaded before another is asked for

// What could not be had is asked for again, less and less often: the server may be back, or
// the pack may have been still in the making.
const RETRY_MS = 5000;
const RETRIES = 8;

// An upload blocks this thread when the card has fallen behind, so each is small and a new
// one waits until the card has finished one of the last few.
const UPLOAD = 16;
const IN_FLIGHT = 4;

// Windows of picture. When this thread is late the browser scrolls on without it, so most
// of the canvas lies ahead of the reader: 3 windows are 75 ms of the fastest fling.
const TALL = 5;
const BEHIND = 1;

const FLOATS = 13; // x y w h, u v scale, layer, radius, r g b, deep, shown

// How a stack's cards are told apart. These are app.css's `--print-*` over again, and have
// to agree with them, or a deck changes when its tile takes over from the painter. `drops` is
// two shadows, each how far down it falls, half its blur, and how dark it is.
const LIGHTING = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9], ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2], shine: 0, dim: 0.07,
  },
};
const FRAME = 3; // the "framed" look's white border
const SPREAD = 12; // how far round a card its shadow is drawn

const VERTEX = `#version 300 es
layout(location=0) in vec4 box;
layout(location=1) in vec4 look; // u scale, v scale, layer, radius
layout(location=2) in vec3 flat_;
layout(location=3) in vec2 card; // how deep in its stack, -1 if in none; how much is drawn
uniform vec2 size;
uniform float spread; // above 0, shadows are being drawn and not photographs
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(card.y, look.w * 2.0) : card.y;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && card.x < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * look.xy + 0.5, look.z);
  deep = card.x;
  extent = box.zw * 0.5;
  radius = look.w;
  colour = flat_;
}`;

const FRAGMENT = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
uniform float frame;
out vec4 ink;
highp float outside(highp vec2 p) {
  highp vec2 q = abs(p) - extent + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}
void main() {
  highp float edge = outside(spot);
  if (spread > 0.0) {
    float clear = 1.0;
    for (int i = 0; i < 2; i++) {
      highp float far = outside(spot - vec2(0.0, drops[i].x * px)) / (drops[i].y * px);
      clear *= 1.0 - drops[i].z / (1.0 + exp(1.7 * far)); // near enough a blurred edge
    }
    float line = rim.a * clamp(0.5 - edge + px, 0.0, 1.0);
    ink = vec4(rim.rgb * line, line) + vec4(shadow, 1.0) * (1.0 - clear) * (1.0 - line);
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : texture(sheet, at).rgb;
  if (deep >= 0.0) {
    if (frame > 0.0) c = mix(c, vec3(0.965, 0.957, 0.937), clamp(0.5 + edge + frame, 0.0, 1.0));
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover);
}`;

/** How much of a photograph shows in a `w` by `h` box that it fills and is cropped to, as
 * a share of its own width and height: CSS's `object-fit: cover`.
 * @param {{w?: number | null, h?: number | null}} item
 * @param {number} w
 * @param {number} h */
export function crop(item, w, h) {
  if (!item.w || !item.h || item.w <= 0 || item.h <= 0) return [1, 1];
  const own = item.w / item.h;
  const box = w / h;
  return box > own ? [1, own / box] : [box / own, 1];
}

/** Where a canvas `tall` high goes for a window at `top`: most of it ahead of the reader,
 * and never past either end of the sheet, which would lengthen the page. */
export function berth(top, vh, tall, whole, upward) {
  const above = upward ? tall - vh * (1 + BEHIND) : vh * BEHIND;
  return Math.round(Math.max(0, Math.min(top - above, whole - tall)));
}

function program(gl) {
  const made = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(made, shader);
  }
  gl.linkProgram(made);
  return gl.getProgramParameter(made, gl.LINK_STATUS) ? made : null;
}

/**
 * Null where the browser cannot do it, and then the tiles do everything.
 *
 * @param {HTMLElement} host the sheet's element
 * @param {object} options
 * @param {(most: number) => string[]} options.next the next photographs worth having, by hash
 * @param {(item: any) => number[] | null} options.colour its average colour, 0-1 each,
 *   for one whose picture is not here yet
 * @param {() => void} options.arrived pictures were added
 * @param {() => void} options.idle there is nothing more to fetch
 * @param {() => void} options.lost the card dropped everything; make no more calls
 */
export function createPainter(host, options) {
  const surface = document.createElement("canvas");
  surface.className = "painted";
  surface.setAttribute("aria-hidden", "true");
  const gl = surface.getContext("webgl2", {
    antialias: false,
    depth: false,
    powerPreference: "high-performance",
  });
  const packed = gl?.getExtension("WEBGL_compressed_texture_s3tc");
  const shader = gl && packed ? program(gl) : null;
  if (!shader) return null;
  const FORMAT = packed.COMPRESSED_RGB_S3TC_DXT1_EXT;
  const TARGET = gl.TEXTURE_2D_ARRAY;
  const LIMIT = gl.getParameter(gl.MAX_TEXTURE_SIZE); // of the canvas too, in its own pixels

  const slots = new Map(); // hash -> slot; the texture is slot / LAYERS
  const asked = new Set(); // hashes fetched, on their way, or owed
  const owed = new Set(); // hashes that failed or are not in the pack
  const textures = [];
  let used = 0;
  let full = false;
  let dead = false;

  gl.useProgram(shader);
  const uniform = (name) => gl.getUniformLocation(shader, name);
  const sizeAt = uniform("size");
  const spreadAt = uniform("spread");
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  for (const at of [0, 1, 2, 3]) {
    gl.enableVertexAttribArray(at);
    gl.vertexAttribDivisor(at, 1);
  }
  gl.enable(gl.BLEND);

  // ------------------------------------------------------------- fetching

  const queue = []; // {hashes, data} still to upload, oldest first
  let askers = 0;
  let refused = false; // the last request failed: leave the server alone until the retry
  let retries = 0;
  let retry = 0;

  function load() {
    while (!dead && !full && !refused && askers < ASKERS && askers + queue.length < ASKERS + QUEUE) {
      const hashes = options.next(ASK);
      if (!hashes.length) break;
      for (const s of hashes) asked.add(s);
      ask(hashes);
    }
    if (dead || askers || queue.length) return;
    if (owed.size && !full && !retry && retries < RETRIES) {
      retry = setTimeout(askAgain, RETRY_MS * 2 ** Math.min(retries++, 4));
    }
    options.idle();
  }

  function askAgain() {
    clearTimeout(retry);
    retry = 0;
    refused = false;
    for (const hash of owed) asked.delete(hash);
    owed.clear();
    load();
  }

  async function ask(hashes) {
    askers++;
    try {
      const answer = await fetch("/g?s=" + hashes.join("."));
      if (!answer.ok) throw new Error(String(answer.status));
      const body = new Uint8Array(await answer.arrayBuffer());
      // One byte each for whether it is there, then the pictures of those that are.
      const here = hashes.filter((_, i) => body[i] === 1);
      if (here.length) {
        queue.push({ hashes: here, data: body.subarray(hashes.length) });
        retries = 0;
      }
      hashes.forEach((hash, i) => body[i] === 1 || owed.add(hash));
    } catch {
      for (const hash of hashes) owed.add(hash); // meanwhile their tiles draw them
      refused = true;
    }
    askers--;
    if (dead) return;
    if (queue.length) pump();
    load();
  }

  // ------------------------------------------------------------- uploading

  const fences = [];
  let frame = 0;

  function pump() {
    if (!frame && !dead) frame = requestAnimationFrame(upload);
  }

  function upload() {
    frame = 0;
    if (dead) return;
    while (fences.length && gl.getSyncParameter(fences[0], gl.SYNC_STATUS) === gl.SIGNALED) {
      gl.deleteSync(fences.shift());
    }
    const until = performance.now() + 2;
    let added = false;
    while (queue.length && !full && fences.length < IN_FLIGHT && performance.now() < until) {
      const batch = queue[0];
      const layer = used % LAYERS;
      if (layer === 0 && !room()) break;
      const count = Math.min(UPLOAD, batch.hashes.length, LAYERS - layer);
      gl.bindTexture(TARGET, textures[Math.floor(used / LAYERS)]);
      gl.compressedTexSubImage3D(
        TARGET, 0, 0, 0, layer, SIDE, SIDE, count, FORMAT, batch.data.subarray(0, count * BYTES),
      );
      for (const s of batch.hashes.splice(0, count)) {
        slots.set(s, used++);
        if (missing.has(s)) wanted = true;
      }
      batch.data = batch.data.subarray(count * BYTES);
      if (!batch.hashes.length) queue.shift();
      fences.push(gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0));
      gl.flush();
      added = true;
    }
    if (full) queue.length = 0;
    if (added) options.arrived();
    if (queue.length) pump();
    load();
  }

  // One more texture, unless the card has no memory for it.
  function room() {
    if (textures.length >= MAX_TEXTURES) {
      full = true;
      return false;
    }
    const texture = gl.createTexture();
    gl.bindTexture(TARGET, texture);
    gl.texStorage3D(TARGET, 1, FORMAT, SIDE, SIDE, LAYERS);
    if (gl.getError() !== gl.NO_ERROR) {
      gl.deleteTexture(texture);
      full = true;
      return false;
    }
    gl.texParameteri(TARGET, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(TARGET, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(TARGET, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    textures.push(texture);
    return true;
  }

  // ------------------------------------------------------------- drawing

  let at = 0; // the canvas's own top, in the sheet's pixels
  let tall = 0;
  let wide = 0;
  let sharp = 0;
  let stale = true; // what is drawn is out of date, wherever the window is
  const missing = new Set(); // hashes drawn without their pictures
  let wanted = false; // one of those has come since
  let theme = "";
  let framed = null;

  // What every card on the sheet has in common. False if none of it has changed.
  function light(look) {
    const now = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (now === theme && framed === (look === "framed") && !stale) return false;
    theme = now;
    framed = look === "framed";
    const { rim, ink, drops, shine, dim } = LIGHTING[theme];
    gl.uniform1f(uniform("px"), sharp);
    gl.uniform4fv(uniform("rim"), rim);
    gl.uniform3fv(uniform("shadow"), ink);
    gl.uniform3fv(uniform("drops"), drops);
    gl.uniform1f(uniform("shine"), shine);
    gl.uniform1f(uniform("dim"), dim);
    gl.uniform1f(uniform("frame"), framed ? FRAME * sharp : 0);
    return true;
  }

  /**
   * Have the canvas under the window, redrawing it only if it has to move or has changed.
   * `rows` are already packed and `from`..`to` finds the ones crossing a span.
   *
   * @param {{rows: any[], items: any[], width: number, look: string, top: number, upward: boolean,
   *   vh: number, whole: number, between: (a: number, b: number) => [number, number] | null}} sheet
   */
  function paint({ rows, items, width, look, top, upward, vh, whole, between }) {
    if (dead || width <= 0) return;
    const dpr = window.devicePixelRatio || 1;
    const height = Math.min(vh * TALL, Math.ceil(whole), Math.floor(LIMIT / dpr));
    surface.hidden = height <= 0;
    if (surface.hidden) return;
    if (height !== tall || width !== wide || dpr !== sharp) {
      tall = height;
      wide = width;
      sharp = dpr;
      surface.width = Math.round(width * dpr);
      surface.height = Math.round(height * dpr);
      surface.style.width = width + "px";
      surface.style.height = height + "px";
      gl.viewport(0, 0, surface.width, surface.height);
      gl.uniform2f(sizeAt, surface.width, surface.height);
      stale = true;
    }
    if (light(look)) stale = true;
    const spot = berth(top, vh, tall, whole, upward);
    // Two windows left ahead, or next to nothing behind.
    const near =
      (top - at < vh * (upward ? 2 : 0.25) && at > 0) ||
      (at + tall - top - vh < vh * (upward ? 0.25 : 2) && at + tall < whole);
    if (!stale && (!near || spot === at)) return;
    stale = false;
    at = spot;
    surface.style.transform = "translateY(" + at + "px)";

    // By how deep in a stack each lies, because the nearer is drawn over the further, and
    // in those by texture, because a draw reads from one.
    const depths = [];
    let count = 0;
    missing.clear();
    wanted = false;
    // `stand` is drawn for a photograph whose own picture has not come.
    const put = (item, stand, tint, x, y, w, h, shown, deep) => {
      let slot = slots.get(item.s);
      if (slot === undefined) {
        missing.add(item.s);
        slot = slots.get(stand.s);
        item = stand;
      }
      const texture = slot === undefined ? 0 : Math.floor(slot / LAYERS);
      const [u, v] = crop(item, w, h);
      const groups = (depths[Math.max(0, deep)] ??= new Map());
      let group = groups.get(texture);
      if (!group) groups.set(texture, (group = []));
      group.push(
        x * dpr, (y - at) * dpr, w * dpr, h * dpr,
        u, v, slot === undefined ? -1 : slot % LAYERS, (deep < 0 ? 3 : 5) * dpr,
        tint[0], tint[1], tint[2], deep, Math.min(shown, h) * dpr,
      );
      count++;
    };
    const span = between(at, at + tall);
    for (let r = span ? span[0] : 0; span && r <= span[1]; r++) {
      const row = rows[r];
      for (const box of rowBoxes(row, items, width, look)) {
        const item = items[box.index];
        const h = row.height - box.dy;
        const y = row.top + box.dy;
        const tint = slots.has(item.s) ? [0, 0, 0] : options.colour(item);
        if (!tint) {
          missing.add(item.s);
          continue;
        }
        const frames = behind(look, item);
        put(item, item, tint, box.x, y, box.w, h, h, frames.length ? 0 : -1);
        if (!frames.length) continue;
        cards(look, frames.length, box.w, h).forEach(({ rest }, i) => {
          const inset = (box.w * (1 - rest.s)) / 2;
          const above = -rest.y - (h * (1 - rest.s)) / 2;
          // Of a card, only what stands above the cover and shows past its round corners.
          put(frames[i], item, tint, box.x + inset, y - above, box.w * rest.s, h * rest.s, above + 6, i + 1);
        });
      }
    }
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (!count) return;
    const data = new Float32Array(count * FLOATS);
    let offset = 0;
    depths.reverse(); // the furthest cards first, the covers last
    for (const groups of depths) {
      for (const group of groups?.values() ?? []) {
        data.set(group, offset);
        offset += group.length;
      }
    }
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STREAM_DRAW);
    let start = 0;
    for (const groups of depths) {
      if (!groups) continue;
      if (depths.length > 1) {
        // Only on what is drawn already. The tiles cast their own on the page round them, and
        // both would show.
        gl.blendFunc(gl.DST_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.uniform1f(spreadAt, SPREAD * dpr);
        let floats = 0;
        for (const group of groups.values()) floats += group.length;
        draw(start, floats);
      }
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1f(spreadAt, 0);
      for (const [texture, group] of groups) {
        gl.bindTexture(TARGET, textures[texture] ?? null);
        draw(start, group.length);
        start += group.length;
      }
    }
  }

  // The boxes in this many floats of the buffer.
  function draw(start, floats) {
    let from = start * 4;
    [4, 4, 3, 2].forEach((size, at) => {
      gl.vertexAttribPointer(at, size, gl.FLOAT, false, FLOATS * 4, from);
      from += size * 4;
    });
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, floats / FLOATS);
  }

  function stop() {
    dead = true;
    clearTimeout(retry);
    cancelAnimationFrame(frame);
    queue.length = 0;
    slots.clear();
    surface.remove();
  }

  surface.addEventListener("webglcontextlost", () => {
    if (dead) return;
    stop();
    options.lost();
  });

  host.prepend(surface);

  return {
    paint,
    /** Whether a photograph's picture is here to draw. */
    has: (hash) => slots.has(hash),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (hash) => asked.has(hash),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      retries = 0;
      if (refused) askAgain();
      else load();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      stale = true;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      if (wanted) stale = true;
      return wanted;
    },
    destroy() {
      stop();
      // Given back now rather than whenever the page is collected.
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
