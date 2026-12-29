// Where things are on the sheet, for what sits around it: the years down the edge
// and the arrow keys. `sheet.js` keeps its rows to itself, so they are packed again here
// by the same function, and only when one of the two asks.

import { TARGET_H, dayOf, partOf, rowBoxes, stackRows, visibleRows } from "./layout.js";

export function createBearings() {
  let items = [];
  let rows = [];
  let packed = 0;
  let width = 0;
  let look = "plain";
  let order = null;
  let beside = false;
  let tall = 0;

  // Whether a row is in a part whose days start over, so not of the first there is.
  const again = (row) => partOf(items[row.from]) !== partOf(items[0]);

  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(next, avail, drawn, atEnd, sorted = null, aside = false, high = TARGET_H) {
      const same =
        avail === width && drawn === look && sorted === order && aside === beside && high === tall;
      if (!same || next[0] !== items[0] || next.length < packed) {
        rows = [];
        packed = 0;
        width = avail;
        look = drawn;
        order = sorted;
        beside = aside;
        tall = high;
      }
      items = next;
      if (width <= 0) return;
      packed = stackRows(rows, items, packed, width, atEnd, look, order, beside, tall);
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(y) {
      const span = visibleRows(rows, y, y);
      if (!span) return undefined;
      const row = rows[span[0]];
      return again(row) ? null : dayOf(items, row.from, order);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () =>
      rows.filter((row) => !again(row)).flatMap((row) =>
        (row.days ?? [])
          .filter((one) => one.month)
          .map((one) => ({ day: one.day, top: row.top - row.lead })),
      ),
    /** The row an item is in. */
    rowOf: (at) => rows[rowIndex(rows, at)],
    /** The first item whose whole row is below `y`. */
    firstBelow(y) {
      const span = visibleRows(rows, y, y);
      if (!span) return -1;
      const row = rows[span[0]];
      return (row.top < y ? (rows[span[0] + 1] ?? row) : row).from;
    },
    step: (at, key, page, goal) => step({ rows, items, width, look }, at, key, page, goal),
  };
}

function rowIndex(rows, at) {
  let lo = 0;
  let hi = rows.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (rows[mid].to <= at) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/**
 * Where a key goes from item `at`: `{at, goal}`, or null for a key that goes nowhere.
 * `page` is the height of a window. `goal` is the x that Up and Down hold to, so that a
 * run of them does not drift sideways over rows of different widths.
 */
export function step({ rows, items, width, look }, at, key, page, goal = null) {
  const end = rows[rows.length - 1].to - 1;
  const aside = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: end }[key];
  if (aside !== undefined) return { at: Math.max(0, Math.min(end, aside)), goal: null };

  const here = rowIndex(rows, at);
  let there;
  if (key === "ArrowUp") there = here - 1;
  else if (key === "ArrowDown") there = here + 1;
  else if (key === "PageUp") there = Math.min(here - 1, below(rows[here].top - page));
  else if (key === "PageDown") there = Math.max(here + 1, below(rows[here].top + page));
  else return null;

  const from = rowBoxes(rows[here], items, width, look)[at - rows[here].from];
  const x = goal ?? from.x + from.w / 2;
  if (there < 0 || there >= rows.length) return { at, goal: x };
  const away = (box) => Math.max(box.x - x, x - box.x - box.w, 0);
  const nearest = rowBoxes(rows[there], items, width, look).reduce((a, b) =>
    away(b) < away(a) ? b : a,
  );
  return { at: nearest.index, goal: x };

  function below(y) {
    return visibleRows(rows, y, y)[0];
  }
}
