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
const STRIP = 42; // above the photographs, where any panel in the row needs it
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
      const piece = { unit, items: unit.items, first: true, last: true };
      if (heightOf([piece], width) < TARGET * 0.8) {
        // Too many for one row: rows of its own under one panel, and the last of them no
        // larger than the first, so look-alikes are compared at one size.
        flush();
        const lines = [[]];
        for (const item of unit.items) {
          if (heightOf([{ unit, items: lines.at(-1) }], width) <= TARGET) lines.push([]);
          lines.at(-1).push(item);
        }
        const most = heightOf([{ unit, items: lines[0] }], width);
        lines.forEach((items, n) => {
          const last = n === lines.length - 1;
          top = place(rows, [{ unit, items, first: !n, last }], top, width, most);
        });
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

/** `most` is the height of the row above, in a group that has several. */
function place(rows, pieces, top, width, most = 0) {
  const full = heightOf(pieces, width);
  // A short last row is not stretched.
  const exact = most ? Math.min(full, most) : full <= TALLEST ? full : TARGET;
  const height = Math.round(exact);
  const panelled = pieces.some(framed);
  const { first, last } = pieces[0];
  const y = panelled && first ? STRIP : 0;
  const foot = last ? PAD : GAP;
  if (panelled && rows.at(-1)?.panels?.length === 0) top += APART - GAP;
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
      const w = most ? width : Math.round(x) - left;
      panels.push({ g, size, x: left, w, h: y + height + foot, label: first, last });
    }
  });
  const total = y + height + (panelled ? foot : 0);
  rows.push({ top, height: total, tiles, panels });
  return top + total + (panelled ? (last ? APART : 0) : GAP);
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

/** The first shot of the group after the one `index` is in, or before it. */
export function leap(members, index, by) {
  let at = index;
  while (members[at]?.g === members[index].g) at += by;
  if (!members[at]) return index;
  while (by < 0 && members[at - 1]?.g === members[at].g) at -= 1;
  return at;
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
  for (const shot of shots) {
    if (groups.has(shot.g)) groups.get(shot.g).push(shot);
    else groups.set(shot.g, [shot]);
  }
  return groups;
}

/** Photographs turned down before are never drawn beside new ones, so they are not grouped
 * with them either: "Keep best" must not choose one that is out of sight. */
export const apart = (shots) => shots.map((shot) => (shot.old ? { ...shot, g: `old ${shot.g}` } : shot));

/** What a view holds, in the order `lay` draws it, so the next one along is the next index. */
export function inView(view, shots, kept, groups = groupsOf(shots)) {
  const found = shots.filter((shot) => VIEWS[view].has(shot, groups, kept));
  const all = units(found);
  return [...new Set(all.map((unit) => unit.day))].flatMap((day) =>
    all
      .filter((unit) => unit.day === day)
      .flatMap((unit) => unit.items.flatMap((item) => found[item.index] ?? [])),
  );
}
