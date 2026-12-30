// A stack's cards where there is no painter, as on the hosted site and on a phone: one small
// canvas over the cover's top edge.
//
// Five cards are thirty elements with their shadows, and styling and drawing those was most of
// what scrolling cost a phone. A deck here is there from the first frame, in its cover's average
// colour, and is drawn once more when all of its pictures are in: they come over the internet,
// and cards that turn up one by one are seen to. So is that colour, and `ahead` is there to have
// the pictures in before the deck is.

import { cards } from "./layout.js";
import { LIGHTING, crop } from "./painter.js";
import { root } from "./viewing.js";

const ROOM = 8; // for shadows, round what is drawn of the cards
const UNDER = 18; // how far it goes on below the top of the cover, whose corners are round
const RADIUS = 5;
const CORNER = 24; // as far along a card as its corner's shadow is any different
const DRAW_MS = 3; // of a frame, for the decks out of sight that have their pictures now

// As app.css has it for a tile's own cards: the front one sets off first.
const OPEN_MS = 380;
const WAIT_MS = 50;
const EACH_MS = 16;

const mix = (a, b, t) => a + (b - a) * t;

/** Where `count` cards are drawn over a `w` by `h` cover, nearest first, `open` of the way from
 * how the deck stands to how it is when it is pointed at. From the cover's top left corner.
 * @param {string} look
 * @param {number} count
 * @param {number} w
 * @param {number} h
 * @param {(deep: number) => number} [open] */
export function cardBoxes(look, count, w, h, open = () => 0) {
  return cards(look, count, w, h).map(({ rest, open: far }, i) => {
    const y = mix(rest.y, far.y, open(i));
    return { x: (w * (1 - rest.s)) / 2, y: y + (h * (1 - rest.s)) / 2, w: w * rest.s, h: h * rest.s };
  });
}

const colour = ([r, g, b], alpha = 1) => `rgb(${r * 255} ${g * 255} ${b * 255} / ${alpha})`;

// What a card casts round it: its shadows and its rim. Blurring those is nearly all of what a
// card costs to draw, so it is done once, for a short one, and that is stretched.
const casts = new Map();
function castOf(light, dpr) {
  const key = `${light} ${dpr}`;
  let cast = casts.get(key);
  if (cast) return cast;
  const { rim, ink, drops } = LIGHTING[light];
  cast = document.createElement("canvas");
  cast.width = Math.round((CORNER * 2 + 1) * dpr);
  cast.height = Math.round((ROOM * 2 + UNDER + 24) * dpr);
  const ctx = cast.getContext("2d", { willReadFrequently: true });
  ctx.scale(dpr, dpr);
  const shape = (by) => {
    ctx.beginPath();
    ctx.roundRect(ROOM - by, ROOM - by, CORNER * 2 + 1 - (ROOM - by) * 2, 200, RADIUS + by);
  };
  shape(0);
  ctx.fillStyle = colour(ink);
  // Under the first, the second. Canvas shadows ignore the scale.
  for (const [fall, half, dark] of [drops.slice(3), drops.slice(0, 3)]) {
    if (!dark) continue;
    ctx.shadowColor = colour(ink, dark);
    ctx.shadowOffsetY = fall * dpr;
    ctx.shadowBlur = half * 2 * dpr;
    ctx.fill();
  }
  ctx.shadowColor = "transparent";
  shape(1);
  ctx.fillStyle = colour(rim, rim[3]);
  ctx.fill();
  casts.set(key, cast);
  return cast;
}

/** @param {{ address: (s: string) => string, online: boolean, seen: (el: HTMLElement) => boolean,
 *   most: number }} from where one card's picture is, whether this is the hosted site, whether a
 *   deck's canvas is in the window, and how many pictures to keep */
export function createDecks({ address, online, seen, most }) {
  const kept = new Map(); // hash -> its picture, the longest unused first
  const wanted = new Map(); // hash -> the decks waiting for its picture
  const images = new Map(); // hash -> the image that is bringing it
  let worker = null; // `cards.js`, from when it is first of use
  let broken = false;
  const dirty = new Set();
  const moving = new Set();
  const all = new Set(); // those that show anything
  let frame = 0;

  function later(deck) {
    if (deck) dirty.add(deck);
    frame ||= requestAnimationFrame((now) => {
      frame = 0;
      for (const one of moving) one.draw(now);
      // Those that are looked at now, and the rest as there is time.
      const until = performance.now() + DRAW_MS;
      const owed = [...dirty].map((one) => ({ one, near: seen(one.el) }));
      owed.sort((a, b) => Number(b.near) - Number(a.near));
      for (const { one, near } of owed) {
        if (!near && performance.now() > until) break;
        dirty.delete(one);
        one.draw(now);
      }
      if (dirty.size || moving.size) later();
    });
  }

  function keep(s, picture) {
    kept.set(s, picture);
    if (kept.size > most) kept.delete(kept.keys().next().value);
  }

  // It is in, or is not to be had.
  function tell(s) {
    const decks = wanted.get(s);
    wanted.delete(s);
    for (const deck of decks ?? []) deck.came(s);
  }

  // The worker, or null if there is none to be had. At home the pictures are near enough, and
  // only the page knows which are hidden from Claude.
  function helper() {
    if (worker || broken || !online) return worker;
    try {
      worker = new Worker(`${root}/cards.js`, { name: root });
    } catch {
      broken = true;
      return null;
    }
    worker.onmessage = ({ data }) => {
      for (const [s, picture] of data) {
        if (picture) keep(s, picture);
        else if (wanted.has(s)) bringNow(s);
        if (kept.has(s)) tell(s);
      }
    };
    worker.onerror = () => {
      broken = true;
      worker = null;
      for (const s of [...wanted.keys()]) {
        bringNow(s);
        if (kept.has(s)) tell(s);
      }
    };
    return worker;
  }

  // As an image, as its cover is: the browser has those of the last visit in memory, and then
  // it is in when this returns.
  function bringNow(s) {
    if (images.has(s)) return;
    const img = new Image();
    img.fetchPriority = "low"; // than the covers
    img.src = address(s);
    if (img.complete && img.naturalWidth) {
      keep(s, img);
      return;
    }
    images.set(s, img);
    const done = (is) => {
      if (images.get(s) !== img) return; // called off
      images.delete(s);
      if (is) keep(s, img);
      tell(s); // without one the card stays its cover's colour
    };
    img.decode().then(() => done(true), () => done(false));
  }

  // Whether it is in. It counts as just used, if so.
  function has(s) {
    const picture = kept.get(s);
    if (!picture) return false;
    kept.delete(s);
    kept.set(s, picture);
    return true;
  }

  // Which of these are not in. `deck` is told when each is. `among` says which others to fetch
  // them with, and without that they are wanted at once.
  function ask(list, deck, among = null) {
    let lacking = list.filter((s) => !has(s));
    const help = lacking.length && among ? helper() : null;
    if (!help) lacking.forEach(bringNow);
    lacking = lacking.filter((s) => !kept.has(s));
    for (const s of lacking) {
      if (!wanted.has(s)) wanted.set(s, new Set());
      wanted.get(s).add(deck);
    }
    if (help) help.postMessage({ need: lacking, list: among() });
    return lacking;
  }

  // `deck` does not want it any more.
  function drop(s, deck) {
    const decks = wanted.get(s);
    decks?.delete(deck);
    if (!decks || decks.size) return;
    wanted.delete(s);
    images.get(s)?.removeAttribute("src");
    images.delete(s);
  }

  /** One for a tile, which shows nothing until `show`. */
  function create() {
    const el = document.createElement("canvas");
    el.className = "deck";
    el.setAttribute("aria-hidden", "true");
    el.hidden = true;
    // Kept off the graphics card, which would be a layer to set up for each.
    const ctx = el.getContext("2d", { willReadFrequently: true });
    const waiting = new Set();
    let now = null; // what it shows
    let washed = false;
    let goal = 0;
    let began = 0; // when it was last sent open or shut
    let from = [];
    let at = [];

    const deck = { el, came, draw };

    function came(s) {
      waiting.delete(s);
      if (!waiting.size) later(deck); // all of them at once
    }

    // `plain` is without what takes time, for one whose pictures are still on their way.
    function draw(time, plain = false) {
      if (!now) return;
      const { frames, w, h, look, tint } = now;
      let busy = false;
      at = frames.map((_, i) => {
        const t = Math.min(1, Math.max(0, (time - began - WAIT_MS - (i + 1) * EACH_MS) / OPEN_MS));
        busy ||= t < 1 && from[i] !== goal;
        return mix(from[i] ?? 0, goal, 1 - (1 - t) ** 3);
      });
      if (busy) moving.add(deck);
      else moving.delete(deck);

      const dpr = window.devicePixelRatio || 1;
      const open = cardBoxes(look, frames.length, w, h, () => 1);
      const top = Math.ceil(ROOM - open[open.length - 1].y);
      const wide = Math.round((w + ROOM * 2) * dpr);
      const tall = Math.round((top + UNDER) * dpr);
      if (el.width !== wide || el.height !== tall) {
        el.width = wide;
        el.height = tall;
        el.style.width = w + ROOM * 2 + "px";
        el.style.height = top + UNDER + "px";
        el.style.top = -top + "px";
        el.style.left = -ROOM + "px";
      }
      const light = document.documentElement.dataset.theme === "light" ? "light" : "dark";
      const accent = washed ? getComputedStyle(el).getPropertyValue("--accent") : "";
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, wide, tall);
      ctx.setTransform(dpr, 0, 0, dpr, ROOM * dpr, top * dpr);
      const boxes = cardBoxes(look, frames.length, w, h, (i) => at[i]);
      for (let i = boxes.length - 1; i >= 0; i--) {
        card(boxes[i], frames[i], tint, i + 1, light, dpr, accent, plain);
      }
      if (plain) return;
      // Beside the cover their shadows die away, where those of whole cards would go on down it.
      const fade = ctx.createLinearGradient(0, RADIUS - 1, 0, UNDER);
      fade.addColorStop(0, "rgb(0 0 0 / 0)");
      fade.addColorStop(1, "rgb(0 0 0 / 1)");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = fade;
      ctx.fillRect(-ROOM, RADIUS - 1, w + ROOM * 2, UNDER);
      ctx.globalCompositeOperation = "source-over";
    }

    function card({ x, y, w, h }, item, tint, deep, light, dpr, accent, plain) {
      const { shine, dim, rim } = LIGHTING[light];
      if (plain) {
        const flat = (by, ink) => {
          ctx.beginPath();
          ctx.roundRect(x - by, y - by, w + by * 2, UNDER - y + RADIUS * 2, RADIUS + by);
          ctx.fillStyle = ink;
          ctx.fill();
        };
        flat(1, colour(rim, rim[3]));
        flat(0, colour(tint.map((one) => one * (1 - dim * deep))));
        return;
      }
      const cast = castOf(light, dpr);
      const end = Math.min(CORNER, w / 2 + ROOM) * dpr;
      // Only as much of it as there is canvas for, and the middle no further than the card's top.
      const seen = Math.min(h, UNDER - y);
      const stamp = (sx, sw, dx, dw, tall) =>
        ctx.drawImage(cast, sx, 0, sw, tall * dpr, dx, y - ROOM, dw, tall);
      stamp(0, end, x - ROOM, end / dpr, ROOM + seen);
      stamp(CORNER * dpr, dpr, x - ROOM + end / dpr, w + ROOM * 2 - (end * 2) / dpr, ROOM + 1);
      stamp(cast.width - end, end, x + w + ROOM - end / dpr, end / dpr, ROOM + seen);

      const shape = (down = 0) => ctx.roundRect(x, y + down, w, seen + RADIUS, [RADIUS, RADIUS, 0, 0]);
      ctx.save();
      ctx.beginPath();
      shape();
      ctx.fillStyle = colour(tint);
      ctx.fill();
      ctx.clip();
      const picture = kept.get(item.s);
      if (picture) {
        const [u, v] = crop({ w: picture.width, h: picture.height }, w, h);
        const [sw, sh] = [picture.width * u, picture.height * v];
        const [sx, sy] = [(picture.width - sw) / 2, (picture.height - sh) / 2];
        ctx.drawImage(picture, sx, sy, sw, (sh * seen) / h, x, y, w, seen);
      }
      ctx.globalAlpha = accent ? 0.5 : dim * deep;
      ctx.fillStyle = accent || "#000";
      ctx.fillRect(x, y, w, seen);
      if (shine) {
        ctx.beginPath();
        shape();
        shape(1);
        ctx.globalAlpha = shine;
        ctx.fillStyle = "#fff";
        ctx.fill("evenodd");
      }
      ctx.restore();
    }

    function forget() {
      for (const s of waiting) drop(s, deck);
      waiting.clear();
    }

    return {
      el,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(frames, w, h, look, tint, among = null) {
        forget();
        now = { frames, w, h, look, tint: tint ?? [0.12, 0.12, 0.14] };
        el.hidden = false;
        all.add(deck);
        [goal, began, from] = [0, 0, frames.map(() => 0)];
        for (const s of ask(frames.map(({ s }) => s), deck, among)) waiting.add(s);
        // Now and not in the next frame, or it would be a blank one.
        draw(performance.now(), waiting.size > 0);
      },
      /** The cover is another size. */
      resize(w, h) {
        if (!now) return;
        Object.assign(now, { w, h });
        draw(performance.now());
      },
      hide() {
        if (!now) return;
        forget();
        now = null;
        washed = false;
        el.hidden = true;
        all.delete(deck);
        dirty.delete(deck);
        moving.delete(deck);
      },
      /** Pointed at, or not any more. */
      open(is) {
        if (!now || goal === Number(is)) return;
        [from, goal, began] = [at, Number(is), performance.now()];
        if (!is) began -= WAIT_MS;
        moving.add(deck);
        later(deck);
      },
      /** Selected, or not any more. */
      wash(is) {
        if (washed === is) return;
        washed = is;
        if (now) later(deck);
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!now) return new Map();
        const boxes = cardBoxes(now.look, now.frames.length, now.w, now.h, (i) => at[i]);
        return new Map(now.frames.map(({ id }, i) => [id, boxes[i]]));
      },
    };
  }

  return {
    create,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(lists, first = false) {
      if (!lists.length && !worker) return;
      const close = lists.flatMap((one) => (one.close ? one.list : [])).slice(0, most / 2);
      // The nearest is touched last, so that it is the last to be let go of.
      const needs = close.reverse().filter((s) => !has(s)).reverse();
      helper()?.postMessage({ lists: lists.map(({ list }) => list), needs, waiting: [...wanted.keys()], first });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(list) {
      return new Promise((done) => {
        const left = new Set();
        const waiter = {
          came(s) {
            left.delete(s);
            if (!left.size) done();
          },
        };
        for (const s of ask(list, waiter)) left.add(s);
        if (!left.size) done();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const deck of all) later(deck);
    },
    destroy() {
      cancelAnimationFrame(frame);
      worker?.terminate();
      kept.clear();
    },
  };
}
