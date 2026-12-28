// The motion between two sizes of the grid.
//
// Rows are packed anew for every size, and photographs change rows when they are, so a grid
// that was simply packed again as the slider moves would shuffle at every step. Instead one
// arrangement is enlarged or shrunk whole, as a picture is, and when it has gone as far as
// looks right it flows into the next one, packed for about the size reached: see `join`.
// Pure arithmetic: `sheet.js` packs the arrangements and `painter.js` draws them.

import { rowBoxes, visibleRows } from "./layout.js";

// How far an arrangement is enlarged before it gives way. It is hardly ever shrunk, because it
// would no longer reach the sides of the sheet.
const STRETCH = 1.25;
const SLACK = 0.985;
const LEAD = 1.18; // the next, going smaller, is packed for at least this much less

const JUMP = 1.12; // a target this much away at once was pressed, or typed, and not dragged to

export const FLOW_MS = 260; // one arrangement into another

const PACE = 26; // per second: the picture is two of these behind the pointer, 77 ms

/** The size after `ms`, following `target` without overshooting it: a critically damped
 * spring, by ratio, so that uneven pointer events come out as one even movement. `speed` is
 * in e-folds a second.
 * @param {{size: number, speed: number}} state
 * @param {number} target
 * @param {number} ms */
export function follow({ size, speed }, target, ms) {
  const t = ms / 1000;
  const off = Math.log(size / target);
  const lean = (speed + PACE * off) * t;
  const fade = Math.exp(-PACE * t);
  const left = (off + lean) * fade;
  const next = (speed - PACE * lean) * fade;
  if (Math.abs(left) < 0.0004 && Math.abs(next) < 0.01) return { size: target, speed: 0 };
  return { size: target * Math.exp(left), speed: next };
}

/** The size to pack the next arrangement for, or null while this one will do.
 * @param {{size: number, speed: number, target: number, drawn: number, still: boolean,
 *   jumped: boolean}} now `drawn` is what this one was packed for. `still`: the target has
 *   stopped moving. */
export function due({ size, speed, target, drawn, still, jumped }) {
  if (drawn === target) return null;
  if (still || jumped) return target;
  // Where the size will be, half way into the next one and all the way.
  const soon = size * Math.exp((speed * FLOW_MS) / 2000);
  const then = size * Math.exp((speed * FLOW_MS) / 1000);
  if (size > drawn * STRETCH) return Math.max(size, Math.min(target, then));
  if (soon < drawn * SLACK) return Math.min(size / LEAD, then / 1.08);
  return null;
}

/** Whether a new target is a jump and not the next moment of a drag.
 * @param {number} from
 * @param {number} to */
export const jumps = (from, to) => Math.max(from / to, to / from) > JUMP;

/** How far one arrangement is into the next, 0 to 1, `ms` after it set off.
 * @param {number} ms */
export function turned(ms) {
  const t = Math.min(1, Math.max(0, ms / FLOW_MS));
  return t * t * (3 - 2 * t);
}

/** Where the top of an arrangement is drawn, in px below the top of the window, when it is
 * enlarged by `scale` and its `middle` is held at `y`. It leaves no more room above the sheet
 * than there is at the top of the page (`head`), nor more below than at its end (`foot`).
 * @param {{middle: number, y: number, scale: number, whole: number, head: number, foot: number,
 *   vh: number}} place */
export function pan({ middle, y, scale, whole, head, foot, vh }) {
  return Math.min(head, Math.max(vh - foot - whole * scale, y - middle * scale));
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
 * An arrangement is `{rows, items, width, look, size, middle, centre}`, `middle` being how far
 * down it stays where it is in the window, and `centre` how far across. `spanA` and `spanB` are the heights of each to cover.
 *
 * @returns {{index: number, a: Box, b: Box, fade: number}[]} `fade`: 0 for one that is in
 *   both, -1 for one going, 1 for one coming.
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
  const { ofA, ofB } = pairs(a.rows, b.rows, from, to);

  const out = [];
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
      out.push({ index, a: box, b, fade: shared ? 0 : -1 });
    }
    for (const box of inB) {
      const { index } = box;
      if (index >= first && index <= last) continue;
      const end = index < first ? first : last;
      out.push({ index, a: hang(box, at(inB, end), at(inA, end)), b: box, fade: 1 });
    }
  }
  const alone = (own, other, span, paired, fade) => {
    const [lo, hi] = rowsOf(own.rows, from, to);
    for (let r = lo; r <= hi; r++) {
      if (paired.has(r) || !seen(own.rows[r], span)) continue;
      const there = between(own, other, paired, r);
      for (const box of boxes(own, r)) {
        const away = there(box);
        out.push({ index: box.index, a: fade < 0 ? box : away, b: fade < 0 ? away : box, fade });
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

/** Which row of `a` goes with which of `b`, both ways round, among those holding `from` up to
 * `to`: those sharing the most photographs first, each row once. */
export function pairs(a, b, from, to) {
  const [loA, hiA] = rowsOf(a, from, to);
  const [loB, hiB] = rowsOf(b, from, to);
  const shared = [];
  for (let i = loA, j = loB; i <= hiA && j <= hiB; ) {
    const both = Math.min(a[i].to, b[j].to) - Math.max(a[i].from, b[j].from);
    if (both > 0) shared.push({ i, j, both });
    if (a[i].to < b[j].to) i++;
    else j++;
  }
  shared.sort((one, two) => two.both - one.both);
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
// the nearest rows either side that have one, and the same size to the eye.
function between(own, other, paired, r) {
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
  return (box) => ({
    x: other.centre + (box.x - own.centre) * by,
    y: there + (box.y - here) * by,
    w: box.w * by,
    h: box.h * by,
    top: there + (box.top - here) * by,
  });
}
