// The painter's second, larger pictures: 640px a side where its own are 256, for photographs
// drawn too large for those. There is no room for every one, so it holds what the sheet says is
// near the window, and what was last there until its place is needed.

const SIDE = 640;
const BYTES = (SIDE * SIDE) / 2;
const LAYERS = 32; // photographs per texture: 6.5 MB
const MAX_TEXTURES = 24; // 157 MB

const ASK = 8; // per request: 1.6 MB
const ASKERS = 3;
const RETRY_MS = 15000; // before one that could not be had is asked for again

// See painter.js: an upload is kept small, and waits for the card to have finished the last few.
const UPLOAD = 2;
const IN_FLIGHT = 4;
const TELL_MS = 80; // between redrawings of the sheet as they come

/**
 * @param {WebGL2RenderingContext} gl
 * @param {number} format
 * @param {(hashes: Set<string>) => void} arrived these can be drawn now
 */
export function createCloseups(gl, format, arrived) {
  const TARGET = gl.TEXTURE_2D_ARRAY;
  const textures = [];
  const slots = new Map(); // hash -> slot, the longest unwanted first
  const free = [];
  const asking = new Set();
  const failed = new Map(); // hash -> when
  const queue = []; // {hash, data} to upload
  const fences = [];
  let wanted = []; // the most wanted first
  let wishes = new Set(); // the same
  let pinned = new Set(); // being drawn every frame, so their places cannot be given away
  let come = new Set(); // since the sheet was told
  let told = 0;
  let telling = 0;
  let askers = 0;
  let frame = 0;
  let full = false;
  let dead = false;

  /** What is worth having now, the most wanted first. Replaces what was said before. */
  function want(hashes) {
    if (dead) return;
    // No more than there is room for, or those in the window would find no place.
    wanted = hashes.slice(0, LAYERS * (full ? textures.length : MAX_TEXTURES));
    wishes = new Set(wanted);
    for (let i = wanted.length - 1; i >= 0; i--) {
      const slot = slots.get(wanted[i]);
      if (slot === undefined) continue;
      slots.delete(wanted[i]);
      slots.set(wanted[i], slot);
    }
    ask();
  }

  function ask() {
    const now = performance.now();
    while (!dead && askers < ASKERS && queue.length < ASK * 2) {
      const hashes = [];
      for (const hash of wanted) {
        if (slots.has(hash) || asking.has(hash) || now - (failed.get(hash) ?? -Infinity) < RETRY_MS) continue;
        if (hashes.push(hash) === ASK) break;
      }
      if (!hashes.length) return;
      for (const hash of hashes) asking.add(hash);
      fetchThem(hashes);
    }
  }

  async function fetchThem(hashes) {
    askers++;
    try {
      const answer = await fetch("/g?l=" + hashes.join("."));
      if (!answer.ok) throw new Error(String(answer.status));
      const body = new Uint8Array(await answer.arrayBuffer());
      let from = hashes.length;
      hashes.forEach((hash, i) => {
        if (body[i] !== 1) {
          failed.set(hash, performance.now());
          asking.delete(hash);
          return;
        }
        queue.push({ hash, data: body.subarray(from, (from += BYTES)) });
      });
    } catch {
      for (const hash of hashes) {
        failed.set(hash, performance.now());
        asking.delete(hash);
      }
    }
    askers--;
    if (dead) return;
    if (queue.length && !frame) frame = requestAnimationFrame(upload);
    ask();
  }

  // Somewhere to put one: never used, or the longest unwanted one's. All the room is made for the
  // first, while the page loads, because asking whether there was memory waits for the card. One
  // texture at a time would have that happen in the middle of a fling.
  function place() {
    while (!full) grow();
    if (free.length) return free.pop();
    for (const [hash, slot] of slots) {
      if (wishes.has(hash) || pinned.has(hash)) continue;
      slots.delete(hash);
      return slot;
    }
    return null;
  }

  function grow() {
    const texture = gl.createTexture();
    gl.bindTexture(TARGET, texture);
    gl.texStorage3D(TARGET, 1, format, SIDE, SIDE, LAYERS);
    if (gl.getError() !== gl.NO_ERROR) {
      gl.deleteTexture(texture);
      full = true;
      return;
    }
    gl.texParameteri(TARGET, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(TARGET, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(TARGET, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const first = textures.push(texture) * LAYERS - LAYERS;
    for (let layer = LAYERS - 1; layer >= 0; layer--) free.push(first + layer);
    full = textures.length === MAX_TEXTURES;
  }

  function upload() {
    frame = 0;
    if (dead) return;
    while (fences.length && gl.getSyncParameter(fences[0], gl.SYNC_STATUS) === gl.SIGNALED) {
      gl.deleteSync(fences.shift());
    }
    const until = performance.now() + 2;
    while (queue.length && fences.length < IN_FLIGHT && performance.now() < until) {
      for (let n = 0; n < UPLOAD && queue.length; ) {
        const { hash, data } = queue.shift();
        asking.delete(hash);
        if (!wishes.has(hash)) continue; // the reader has gone past it
        const slot = place();
        if (slot === null) {
          failed.set(hash, performance.now()); // or it would be asked for again at once
          continue;
        }
        gl.bindTexture(TARGET, textures[Math.floor(slot / LAYERS)]);
        gl.compressedTexSubImage3D(TARGET, 0, 0, 0, slot % LAYERS, SIDE, SIDE, 1, format, data);
        slots.set(hash, slot);
        come.add(hash);
        n++;
      }
      fences.push(gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0));
      gl.flush();
    }
    if (queue.length) frame = requestAnimationFrame(upload);
    if (come.size && !telling) telling = setTimeout(tell, Math.max(0, told + TELL_MS - performance.now()));
    ask();
  }

  function tell() {
    telling = 0;
    told = performance.now();
    const them = come;
    come = new Set();
    arrived(them);
  }

  return {
    SIDE,
    want,
    /** Where a photograph's is, or null. */
    find(hash) {
      const slot = slots.get(hash);
      return slot === undefined ? null : { texture: textures[Math.floor(slot / LAYERS)], layer: slot % LAYERS };
    },
    /** These stay where they are until something else is pinned. */
    pin(hashes) {
      pinned = hashes;
    },
    stop() {
      dead = true;
      cancelAnimationFrame(frame);
      clearTimeout(telling);
      queue.length = 0;
      slots.clear();
    },
  };
}
