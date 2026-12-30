// Where things are when a face is looked at in its whole photograph: `Look.svelte`. Pure, so it can
// be asserted without a browser. A face's `box` is `[x, y, w, h]`, as shares of its photograph.

import { WHOLE, moved } from "../lib/magnify.js";

const AROUND = 0.2; // of a face, left clear between it and its ring
const LEAST = 30; // px: a ring round a face far away has to be seen
const CLOSE = 0.45; // of the room, that a face takes once it is gone in to
const NEARLY = 1.5; // times as large at least, or going in to a face would show nothing new
const AWAY = 60; // px a photograph is pulled before letting go moves on
const DOWN = 90;
const THROWN = 0.45; // px a ms, which moves on whatever the distance

/** All of a photograph of `size`, in the middle of the room. */
export function fitted(size, room) {
  const by = Math.min(room.w / size.w, room.h / size.h);
  const [w, h] = [size.w * by, size.h * by];
  return { x: (room.w - w) / 2, y: (room.h - h) / 2, w, h };
}

/** The ring round a face in a photograph drawn `w` by `h`, in px from its corner. */
export function ringed([x, y, wide, high], w, h) {
  const side = (at, long, all) => {
    const size = Math.max(long * all * (1 + 2 * AROUND), LEAST);
    const from = (at + long / 2) * all - size / 2;
    const start = Math.max(0, Math.min(from, all - LEAST));
    return [start, Math.max(LEAST, Math.min(from + size, all) - start)];
  };
  const [left, width] = side(x, wide, w);
  const [top, height] = side(y, high, h);
  return { x: left, y: top, w: width, h: height };
}

/** Gone in to a face, which is then in the middle, or as near as its photograph's edge allows. */
export function closeTo([x, y, wide, high], box, room, most) {
  const by = CLOSE * Math.min(room.w / (wide * box.w), room.h / (high * box.h));
  const scale = Math.min(Math.max(by, NEARLY), most);
  const off = (at, long, all) => (0.5 - at - long / 2) * all * scale;
  return moved({ ...WHOLE, scale }, off(x, wide, box.w), off(y, high, box.h), box, room);
}

/** What letting go of a photograph pulled this far, and thrown this fast, comes to: 1 for the next,
 * -1 for the one before, "close", or 0 for nothing. */
export function swiped({ x, y }, speed = { x: 0, y: 0 }) {
  if (x) {
    const on = Math.abs(x) > AWAY || (Math.abs(speed.x) > THROWN && speed.x * x > 0);
    return on ? (x < 0 ? 1 : -1) : 0;
  }
  return y > DOWN || (y > 0 && speed.y > THROWN) ? "close" : 0;
}
