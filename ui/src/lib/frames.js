// Where an open tile's photographs go: all of them side by side, or one of them large.
// Pure, so it can be asserted without a browser.
import { GAP, aspect } from "./layout.js";

const PASSES = 25; // halvings of a window's height: well inside a pixel

/** Break the frames into rows no wider than `avail` when every one is `h` tall. */
function rowsAt(items, avail, h) {
  const rows = [];
  let width = Infinity;
  for (const item of items) {
    const w = aspect(item) * h;
    if (width + GAP + w > avail) {
      rows.push([]);
      width = -GAP;
    }
    rows.at(-1).push(w);
    width += GAP + w;
  }
  return rows;
}

/**
 * A box for each frame, all the same height and as large as fits `avail` by `limit`. The
 * same height because these are compared with one another, and a bigger copy looks better
 * than it is. Rows start at one left edge, so a burst stands in columns.
 */
export function sheetOf(items, avail, limit) {
  if (!items.length || avail <= 0 || limit <= 0) {
    return items.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  }
  let lo = 0;
  // A frame at this height is exactly as wide as there is room for.
  let hi = Math.min(limit, avail / Math.max(...items.map(aspect)));
  const fits = (h) => {
    const count = rowsAt(items, avail, h).length;
    return count * h + GAP * (count - 1) <= limit;
  };
  if (fits(hi)) lo = hi;
  for (let i = 0; i < PASSES && lo < hi; i++) {
    const mid = (lo + hi) / 2;
    if (fits(mid)) lo = mid;
    else hi = mid;
  }
  const rows = rowsAt(items, avail, lo);
  const span = (row) => row.reduce((sum, w) => sum + w, 0) + GAP * (row.length - 1);
  const left = (avail - Math.max(...rows.map(span))) / 2;
  const top = (limit - rows.length * lo - GAP * (rows.length - 1)) / 2;
  return rows.flatMap((row, r) => {
    let x = left;
    return row.map((w) => {
      const box = {
        x: Math.round(x),
        y: Math.round(top + r * (lo + GAP)),
        w: Math.round(w),
        h: Math.round(lo),
      };
      x += w + GAP;
      return box;
    });
  });
}

/** The transform that draws `box` where `from` is. */
export function onto(from, box) {
  if (!from || !box.w || !box.h) return null;
  const dx = from.x + from.w / 2 - (box.x + box.w / 2);
  const dy = from.y + from.h / 2 - (box.y + box.h / 2);
  return `translate(${dx}px, ${dy}px) scale(${from.w / box.w}, ${from.h / box.h})`;
}

/**
 * Which frame is large, as an index, or -1 for none. `large` is `{id, at}`: once that
 * frame has been taken out, the one that moved into its place is large instead.
 */
export function largeIn(frames, large) {
  if (!large || frames.length < 2) return -1;
  const at = frames.findIndex((frame) => frame.id === large.id);
  return at >= 0 ? at : Math.min(large.at, frames.length - 1);
}
