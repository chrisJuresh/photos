// The motion between two sizes of the grid.
//
// Rows are packed anew for every size, and photographs change rows when they are, so a grid
// that was simply packed again as the slider moves would shuffle at every step. Instead there
// is an arrangement for each of a few sizes, `RUNGS`, and in between the picture is that far
// on the way from one to the next: see `join`. The hand on the slider moves it, not a clock,
// so it goes as fast as the hand does, stops when it stops, and goes back the way it came.
// Pure arithmetic: `sheet.js` packs the arrangements and `painter.js` draws them.

import { rowBoxes, visibleRows } from "./layout.js";
import { RUNGS } from "./zoom.js";

// How much larger one arrangement may be than the one it turns into: a stop of the marks, and
// under a hand rather more, to get to one that is any different.
const REACH = 1.35;
const FARTHEST = 1.55;
const DIFFERENT = 1.1;

// Per second: the picture is two of these behind. After a hand it only smooths, 80 ms; on its
// own, going to a stop, it takes its time.
const HELD = 25;
const LOOSE = 15;

/** The size after `ms`, following `target` without overshooting it: a critically damped
 * spring, by ratio, so that uneven pointer events come out as one even movement. `speed` is
 * in e-folds a second.
 * @param {{size: number, speed: number}} state
 * @param {number} target
 * @param {number} ms
 * @param {boolean} [held] whether a hand is moving the target */
export function follow({ size, speed }, target, ms, held = false) {
  const pace = held ? HELD : LOOSE;
  const t = ms / 1000;
  const off = Math.log(size / target);
  const lean = (speed + pace * off) * t;
  const fade = Math.exp(-pace * t);
  const left = (off + lean) * fade;
  const next = (speed - pace * lean) * fade;
  if (Math.abs(left) < 0.0004 && Math.abs(next) < 0.01) return { size: target, speed: 0 };
  return { size: target * Math.exp(left), speed: next };
}

/** The size of the arrangement to go to from the one for `from`, on the way to `target`.
 *
 * Left to itself it goes straight to a target that is near enough. Under a hand it is the
 * next that looks any different: a row takes a whole photograph more or none, so two sizes
 * near one another can have the very same rows, and the picture would stand still between
 * them and then hurry.
 * @param {number} from one of `RUNGS`
 * @param {number} target
 * @param {((size: number) => number) | null} seen how tall the photographs in the window are
 *   at a size, for one under a hand
 * @returns {number | null} null past the last */
export function onward(from, target, seen = null) {
  const up = target > from;
  const ratio = (one, two) => (up ? one / two : two / one);
  const ahead = RUNGS.filter((one) => ratio(one, from) > 1);
  if (!up) ahead.reverse();
  const near = ahead.filter((one) => ratio(one, from) <= (seen ? FARTHEST : REACH));
  if (seen) return near.find((one) => ratio(seen(one), seen(from)) >= DIFFERENT) ?? near.at(-1) ?? null;
  return near.filter((one) => ratio(target, one) >= 1).at(-1) ?? near[0] ?? null;
}

/** How far the picture is from arrangement `a` to `b`, both sizes, 0 to 1 between them. By
 * ratio, as the slider goes.
 * @param {number} size
 * @param {number} a
 * @param {number} b */
export const between = (size, a, b) => Math.log(size / a) / Math.log(b / a);

/** How much is seen, that far on the way, of what is only in the first (`fade` -1) or only in
 * the second (1). A row that goes is seen until those either side have nearly closed over it,
 * or there would be a dark band between them. The painter's shader says the same.
 * @param {number} fade
 * @param {number} turn */
export function shown(fade, turn) {
  if (!fade) return 1;
  const t = Math.min(1, Math.max(0, (fade < 0 ? 1 - turn : turn) * 1.3 - 0.3));
  return t * t * (3 - 2 * t);
}

/** Where the top of an arrangement is drawn, in px below the top of the window, when its
 * `middle` is held at `y`. It leaves no more room above the sheet than there is at the top of
 * the page (`head`), nor more below than at its end (`foot`).
 * @param {{middle: number, y: number, whole: number, head: number, foot: number, vh: number}} place */
export function pan({ middle, y, whole, head, foot, vh }) {
  return Math.min(head, Math.max(vh - foot - whole, y - middle));
}

/**
 * How arrangement `a` becomes `b`: each photograph near the window, with its box in both.
 *
 * Both hold the same photographs in the same order, cut into rows at different places. So a
 * row of one is paired with the row of the other that shares most with it, and the two are one
 * row on its way: what they share moves straight from box to box, and what only one has hangs
 * on at the end it belongs to, going out past the side of the sheet or coming in from it.
 * Pairs keep their order, so nothing crosses anything. Rows left without a pair fade in the
 * room that opens between those, or closes.
 *
 * An arrangement is `{rows, items, width, look, size, middle}`, `middle` being how far down it
 * stays where it is in the window. `spanA` and `spanB` are the heights of each to cover.
 *
 * @returns {{index: number, a: Box, b: Box, only: number, fade: number}[]} `only`: 0 for one
 *   that is in both, -1 for one in the first alone, 1 in the second. `fade` is the same, but 0
 *   for one that comes or goes past the side of the sheet, and needs no fading.
 * @typedef {{x: number, y: number, w: number, h: number, top: number}} Box `top` is its row's
 */
export function join(a, b, spanA, spanB) {
  const boxes = (sheet, r) => {
    const row = sheet.rows[r];
    return rowBoxes(row, sheet.items, sheet.width, sheet.look).map(({ index, x, w, dy }) => ({
      index, x, y: row.top + dy, w, h: row.height - dy, top: row.top,
    }));
  };
  const nearA = visibleRows(a.rows, ...spanA);
  const nearB = visibleRows(b.rows, ...spanB);
  if (!nearA || !nearB) return [];
  // From the first photograph either shows to the last.
  const from = Math.min(a.rows[nearA[0]].from, b.rows[nearB[0]].from);
  const to = Math.max(a.rows[nearA[1]].to, b.rows[nearB[1]].to);
  const { ofA, ofB } = pairs(a.rows, b.rows, from, to, a.middle, spanA[1] - spanA[0]);

  const out = [];
  const off = ({ x, w }) => x + w <= 0 || x >= a.width;
  const seen = (row, [top, foot]) => row.top + row.height >= top && row.top <= foot;
  for (const [ra, rb] of ofA) {
    if (!seen(a.rows[ra], spanA) && !seen(b.rows[rb], spanB)) continue;
    const inA = boxes(a, ra);
    const inB = boxes(b, rb);
    const first = Math.max(inA[0].index, inB[0].index);
    const last = Math.min(inA[inA.length - 1].index, inB[inB.length - 1].index);
    const at = (row, index) => row[index - row[0].index];
    for (const box of inA) {
      const { index } = box;
      const shared = index >= first && index <= last;
      const end = index < first ? first : last;
      const b = shared ? at(inB, index) : hang(box, at(inA, end), at(inB, end));
      out.push({ index, a: box, b, only: shared ? 0 : -1, fade: shared || off(b) ? 0 : -1 });
    }
    for (const box of inB) {
      const { index } = box;
      if (index >= first && index <= last) continue;
      const end = index < first ? first : last;
      const a = hang(box, at(inB, end), at(inA, end));
      out.push({ index, a, b: box, only: 1, fade: off(a) ? 0 : 1 });
    }
  }
  const alone = (own, other, span, paired, fade) => {
    const [lo, hi] = rowsOf(own.rows, from, to);
    for (let r = lo; r <= hi; r++) {
      if (paired.has(r) || !seen(own.rows[r], span)) continue;
      const there = amid(own, other, paired, r);
      for (const box of boxes(own, r)) {
        const away = there(box);
        out.push({ index: box.index, a: fade < 0 ? box : away, b: fade < 0 ? away : box, only: fade, fade });
      }
    }
  };
  alone(a, b, spanA, ofA, -1);
  alone(b, a, spanB, ofB, 1);
  return out;
}

// The rows holding items `from` up to `to`: the first and the last.
function rowsOf(rows, from, to) {
  const find = (index) => {
    let lo = 0;
    let hi = rows.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (rows[mid].to <= index) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  return [find(from), find(to - 1)];
}

/** How tall the photographs `from` up to `to` are, one with another.
 * @param {{from: number, to: number, height: number}[]} rows
 * @param {number} from
 * @param {number} to */
export function meanHeight(rows, from, to) {
  let [r] = rowsOf(rows, from, to);
  let sum = 0;
  for (; rows[r] && rows[r].from < to; r++) {
    sum += (Math.min(to, rows[r].to) - Math.max(from, rows[r].from)) * Math.log(rows[r].height);
  }
  return Math.exp(sum / (to - from));
}

/** Which row of `a` goes with which of `b`, both ways round, among those holding `from` up to
 * `to`: those sharing the most photographs first, each row once. The further a row is from
 * `middle`, by `reach`, the less they count, or one out of sight could take the partner of one
 * being looked at, which would go and leave a hole. */
export function pairs(a, b, from, to, middle = 0, reach = Infinity) {
  const [loA, hiA] = rowsOf(a, from, to);
  const [loB, hiB] = rowsOf(b, from, to);
  const shared = [];
  for (let i = loA, j = loB; i <= hiA && j <= hiB; ) {
    const both = Math.min(a[i].to, b[j].to) - Math.max(a[i].from, b[j].from);
    const off = Math.abs(a[i].top + a[i].height / 2 - middle);
    if (both > 0) shared.push({ i, j, worth: both / (1 + (2 * off) / reach) });
    if (a[i].to < b[j].to) i++;
    else j++;
  }
  shared.sort((one, two) => two.worth - one.worth);
  const ofA = new Map();
  const ofB = new Map();
  for (const { i, j } of shared) {
    if (ofA.has(i) || ofB.has(j)) continue;
    ofA.set(i, j);
    ofB.set(j, i);
  }
  return { ofA, ofB };
}

// Where a box that is only in one of two paired rows goes in the other: as far past the last
// photograph they share, `end` there and `mate` here, as it was.
function hang(box, end, mate) {
  const by = mate.h / end.h;
  const right = box.x > end.x;
  const x = right ? mate.x + mate.w + (box.x - end.x - end.w) * by : mate.x + (box.x - end.x) * by;
  const top = mate.top;
  return { x, y: top + (box.y - box.top) * by, w: box.w * by, h: box.h * by, top };
}

// Where the boxes of a row with no pair go in the other arrangement: the same place between
// the nearest rows either side that have one, at its own size.
function amid(own, other, paired, r) {
  const by = other.size / own.size;
  const middle = (row) => row.top + row.height / 2;
  const mate = (step) => {
    for (let i = r + step; own.rows[i] && Math.abs(i - r) < 12; i += step) {
      if (paired.has(i)) return { here: middle(own.rows[i]), there: middle(other.rows[paired.get(i)]) };
    }
    return null;
  };
  const here = middle(own.rows[r]);
  const over = mate(-1);
  const under = mate(1);
  const near = over ?? under ?? { here: own.middle, there: other.middle };
  const there =
    over && under
      ? over.there + ((under.there - over.there) * (here - over.here)) / (under.here - over.here)
      : near.there + (here - near.here) * by;
  return (box) => ({ ...box, y: box.y + there - here, top: box.top + there - here });
}
