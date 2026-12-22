// Where things are on the sheet, for what sits around it: the date beside the scrollbar
// and the arrow keys. `sheet.js` keeps its rows to itself, so they are packed again here
// by the same function, and only when one of the two asks.

import { GAP, packRows, rowBoxes, visibleRows } from "./layout.js";

export function createBearings() {
  let items = [];
  let rows = [];
  let packed = 0;
  let width = 0;
  let look = "plain";

  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(next, avail, drawn, atEnd) {
      if (next[0] !== items[0] || next.length < packed || avail !== width || drawn !== look) {
        rows = [];
        packed = 0;
        width = avail;
        look = drawn;
      }
      items = next;
      if (width <= 0) return;
      const last = rows[rows.length - 1];
      let top = last ? last.top + last.height + GAP : 0;
      packed = packRows(items, packed, width, atEnd, (from, to, height) => {
        rows.push({ top, height, from, to });
        top += height + GAP;
      }, look);
    },
    /** The first item of the row at `y`, or null before there is one. */
    itemAt(y) {
      const span = visibleRows(rows, y, y);
      return span && items[rows[span[0]].from];
    },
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
