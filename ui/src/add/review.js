// Where every photograph under review is drawn, and what a key press reaches. Plain data
// in and out, so it is tested without a browser.
//
// The photographs run in time order in justified rows, as in the grid. Look-alike shots
// are pulled together and share a panel with their buttons in a strip above them.

import { dayOf } from "./api.js";

export const TARGET = 236; // the height a row aims for
const TALLEST = 300;
const GAP = 6; // between photographs
const PAD = 8; // inside a panel
const APART = 12; // beside a panel
const STRIP = 38; // above the photographs, where any panel in the row needs it
const DAY = 58;

const aspect = (item) => (item.w && item.h ? Math.min(Math.max(item.w / item.h, 0.5), 2.4) : 1);

/** Shots in time order as units: a look-alike group, or one photograph on its own. */
export function units(shots) {
  const found = new Map();
  shots.forEach((shot, index) => {
    if (!found.has(shot.g)) found.set(shot.g, { g: shot.g, day: dayOf(shot), items: [], twins: [] });
    const unit = found.get(shot.g);
    unit.items.push({ index, w: shot.w, h: shot.h });
    if (shot.twin && !unit.twins.some((twin) => twin.s === shot.twin.s)) unit.twins.push(shot.twin);
  });
  return [...found.values()].map(({ twins, ...unit }) => ({
    ...unit,
    size: unit.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...unit.items, ...twins.slice(0, 1).map((twin) => ({ twin, w: twin.w, h: twin.h }))],
  }));
}

/** `{rows, height}`: day headings and rows of photographs, `width` pixels wide. */
export function lay(shots, width) {
  /** @type {any[]} */
  const rows = [];
  let top = 0;
  let row = [];

  const flush = () => {
    if (row.length) top = place(rows, row, top, width);
    row = [];
  };

  const all = units(shots);
  for (const day of new Set(all.map((unit) => unit.day))) {
    const mine = all.filter((unit) => unit.day === day);
    const indices = mine.flatMap((unit) => unit.items.flatMap((item) => item.index ?? []));
    rows.push({ day, top, height: DAY, indices });
    top += DAY;
    for (const unit of mine) {
      const piece = { unit, items: unit.items, first: true };
      if (heightOf([piece], width) < TARGET * 0.8) {
        // Too many for one row: rows of its own, so its panel never wraps mid-row.
        flush();
        let items = [];
        let first = true;
        for (const item of unit.items) {
          items.push(item);
          if (heightOf([{ unit, items }], width) <= TARGET) {
            top = place(rows, [{ unit, items, first }], top, width);
            items = [];
            first = false;
          }
        }
        if (items.length) row = [{ unit, items, first }];
        flush();
        continue;
      }
      const without = heightOf(row, width);
      const withIt = heightOf([...row, piece], width);
      if (row.length && withIt < TARGET && TARGET / withIt > without / TARGET) flush();
      row.push(piece);
      if (heightOf(row, width) <= TARGET) flush();
    }
    flush();
  }
  return { rows, height: top };
}

const framed = (piece) => piece.unit.items.length > 1;

function between(left, right) {
  return framed(left) || framed(right) ? APART : GAP;
}

/** The height at which these pieces exactly fill a row. */
function heightOf(pieces, width) {
  let room = width;
  let sum = 0;
  pieces.forEach((piece, at) => {
    room -= GAP * (piece.items.length - 1) + (framed(piece) ? PAD * 2 : 0);
    if (at) room -= between(pieces[at - 1], piece);
    for (const item of piece.items) sum += aspect(item);
  });
  return sum ? room / sum : Infinity;
}

function place(rows, pieces, top, width) {
  const full = heightOf(pieces, width);
  const exact = full <= TALLEST ? full : TARGET; // a short last row is not stretched
  const height = Math.round(exact);
  const panelled = pieces.some(framed);
  const y = panelled ? (pieces.some((piece) => framed(piece) && piece.first) ? STRIP : PAD) : 0;
  const tiles = [];
  const panels = [];
  let x = 0;
  pieces.forEach((piece, at) => {
    if (at) x += between(pieces[at - 1], piece);
    const left = Math.round(x);
    if (framed(piece)) x += PAD;
    piece.items.forEach((item, n) => {
      if (n) x += GAP;
      // Edges are rounded and not widths, or the row creeps out past the page's.
      const from = Math.round(x);
      x += aspect(item) * exact;
      tiles.push({ index: item.index, twin: item.twin, x: from, y, w: Math.round(x) - from, h: height });
    });
    if (framed(piece)) {
      x += PAD;
      const { g, size } = piece.unit;
      panels.push({ g, size, x: left, w: Math.round(x) - left, h: y + height + PAD, label: piece.first });
    }
  });
  const total = y + height + (panelled ? PAD : 0);
  rows.push({ top, height: total, tiles, panels });
  return top + total + (panelled ? APART : GAP);
}

/** The shot a key moves to from `index`, or `index` where there is nothing that way. */
export function move(rows, index, key) {
  const lines = rows
    .filter((row) => row.tiles)
    .map((row) => row.tiles.filter((tile) => tile.index !== undefined))
    .filter((line) => line.length);
  const at = lines.findIndex((line) => line.some((tile) => tile.index === index));
  if (at < 0) return lines[0]?.[0].index ?? null;
  if (key === "ArrowLeft" || key === "ArrowRight") {
    const flat = lines.flat();
    const next = flat.findIndex((tile) => tile.index === index) + (key === "ArrowRight" ? 1 : -1);
    return flat[next]?.index ?? index;
  }
  const line = lines[at + (key === "ArrowDown" ? 1 : -1)];
  if (!line) return index;
  const from = lines[at].find((tile) => tile.index === index);
  const middle = (tile) => tile.x + tile.w / 2;
  return line.reduce((best, tile) =>
    Math.abs(middle(tile) - middle(from)) < Math.abs(middle(best) - middle(from)) ? tile : best,
  ).index;
}

/** The best of a look-alike group: the sharpest and best exposed, as the stacks judge it. */
export function bestOf(group) {
  return group.reduce((best, shot) => ((shot.score ?? -1e9) > (best.score ?? -1e9) ? shot : best));
}

/** Which photographs each view holds. Turned-down ones are only in their own. */
export const VIEWS = {
  all: { label: "All", has: (shot) => !shot.old },
  alike: { label: "Look-alikes", has: (shot, groups) => !shot.old && (groups.get(shot.g).length > 1 || shot.twin) },
  check: { label: "Worth a check", has: (shot) => !shot.old && shot.hint },
  discarded: { label: "Discarded", has: (shot, groups, kept) => !shot.old && !kept[shot.s] },
  old: { label: "Turned down before", has: (shot) => shot.old },
};

export function groupsOf(shots) {
  const groups = new Map();
  for (const shot of shots) groups.set(shot.g, [...(groups.get(shot.g) ?? []), shot]);
  return groups;
}

export const inView = (view, shots, kept) => {
  const groups = groupsOf(shots);
  return shots.filter((shot) => VIEWS[view].has(shot, groups, kept));
};
