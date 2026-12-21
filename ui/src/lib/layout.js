// Justified-row layout. Pure functions over plain arrays, moved unchanged from
// the step 6 grid client -- they are the part of it that was measured, and
// nothing about triage gives a reason to touch them.
//
// The one thing that makes the sheet feel instant is that layout never waits
// for pixels. Every tile's box comes from width/height carried in the page
// JSON, so rows are placed before a single image is requested and nothing moves
// when one arrives.

export const GAP = 4;
export const TARGET_H = 220; // rows close once they fall to this height
export const MAX_H = 340; // ...but the final ragged row must not become a billboard

// The room around each photograph, in px. A stack's other photographs show in the
// gaps, so each look opens the gaps it needs — for every tile, stacked or not, which
// is what keeps a row's edges level. `lead` is the space above the first row,
// `trail` the space kept beside the last photograph of each.
export const SPACING = {
  plain: { gap: GAP, row: GAP, lead: 0, trail: 0 },
  pile: { gap: 22, row: 34, lead: 14, trail: 0 },
  fan: { gap: 28, row: 30, lead: 14, trail: 12 },
  sheaf: { gap: 10, row: 36, lead: 26, trail: 0 },
};

// How many photographs show behind a cover, whatever the size of the stack.
export const PRINTS = 3;

export function aspect(item) {
  // Null dimensions are the common case in triage, not the rare one: 641,764
  // files have never had their bytes read. A square box is the honest default
  // and it is also what the grid used for the tiles that have no thumbnail.
  if (!item.w || !item.h || item.w <= 0 || item.h <= 0) return 1;
  return Math.min(Math.max(item.w / item.h, 0.2), 5);
}

// Greedy justified packing, append-only. A row is committed only once it is
// full — the trailing partial row waits for the next page — so rows[k] never
// changes after being pushed and nothing already on screen can move. That is
// the whole of "no layout shift"; there is no measuring step anywhere.
export function packRows(source, from, avail, atEnd, emit, gap = GAP) {
  let start = from;
  while (start < source.length) {
    let end = start;
    let sum = 0;
    let height = Infinity;
    while (end < source.length) {
      sum += aspect(source[end]);
      end++;
      height = (avail - gap * (end - start - 1)) / sum;
      if (height <= TARGET_H) break;
    }
    if (height > TARGET_H && !atEnd) break; // incomplete: hold it back
    emit(start, end, Math.round(Math.min(height, MAX_H)));
    start = end;
  }
  return start;
}

// The other half of `packRows`. That one solves the row equation for the height
// every tile shares; this one solves it for each tile's width and walks the row
// left to right accumulating the gaps. Together they are one equation, and it
// lives here rather than in the renderer so that anything needing to know where
// a tile is drawn -- a hit-test against tiles that are not mounted, say -- gets
// the same answer the renderer got, by construction rather than by agreement.
//
// Plain data in, plain data out: `row` is one of the {top, height, from, to}
// records `packRows` emitted, `items` the array it packed, `avail` the canvas
// width it was packed against. Returns one {index, x, w} per tile in the row.
//
// (`Overlay.svelte` packs the fanned-out sheet with a third solution of the same
// relation -- fixed box, height gives -- which is the dual problem and stays
// where it is.)
export function rowBoxes(row, items, avail, gap = GAP) {
  const boxes = [];
  let x = 0;
  for (let i = row.from; i < row.to; i++) {
    // The last tile takes the remainder, so a row is exactly `avail` wide and
    // rounding never accumulates into a ragged right edge.
    const last = i === row.to - 1;
    const w = last ? avail - x : Math.round(aspect(items[i]) * row.height);
    boxes.push({ index: i, x, w });
    x += w + gap;
  }
  return boxes;
}

/** Which of a stack's other frames show behind its cover: up to `PRINTS`, spread
 * through the stack so a long burst does not show three copies of one instant. */
export function peeks(item) {
  const rest = (item.m ?? []).filter((frame) => frame.id !== item.id);
  if (rest.length <= PRINTS) return rest;
  return Array.from({ length: PRINTS }, (_, i) => rest[Math.floor(((i + 0.5) * rest.length) / PRINTS)]);
}

const DEG = Math.PI / 180;
// Per print, nearest the cover first: the way it leans, how much of the full lean, and
// where it slides. Alternating, so a pile never reads as a fan.
const LEANS = [
  { turn: 1, x: 0.5, y: -0.55 },
  { turn: -0.8, x: -0.75, y: 0.35 },
  { turn: 0.45, x: -0.35, y: -1 },
];

/**
 * Where `count` prints sit behind a `w` by `h` cover, nearest first, as offsets of
 * their centres in px, a turn in degrees and a scale: `rest` as the pile lies and
 * `open` when it is pointed at. `seed` varies one pile from the next.
 *
 * `rest` stays inside the gap `SPACING` opens round the tile, whatever its shape — the
 * lean is worked back from the room there is — so prints never cover a neighbour.
 */
export function prints(look, count, w, h, seed = 0) {
  const space = SPACING[look];
  const out = [];
  for (let i = 0; i < Math.min(count, PRINTS); i++) {
    const at = i + 1;
    if (look === "sheaf") {
      const card = (step) => {
        const s = 1 - Math.min(0.04, 14 / w) * at;
        return { x: 0, y: -step * at - (h * (1 - s)) / 2, r: 0, s };
      };
      out.push({ rest: card(count === 1 ? 11 : 8), open: card(count === 1 ? 20 : 15) });
    } else if (look === "fan") {
      // Swung about a point below the cover, all one way, like a hand of cards.
      const card = (reach, lift) => {
        const r = Math.asin(Math.min(0.2, reach / (1.6 * h), reach / w)) * (at / count);
        return { x: 1.1 * h * Math.sin(r), y: 1.1 * h * (1 - Math.cos(r)) - lift * at, r: r / DEG, s: 1 };
      };
      out.push({ rest: card(space.gap - 6, 2.5), open: card(space.gap + 14, 5) });
    } else {
      const lean = LEANS[i];
      const flip = seed % 2 ? -1 : 1;
      const card = (reach, most) => {
        const slide = reach * 0.42;
        const x = lean.x * flip * slide;
        const y = lean.y * slide;
        const room = reach - Math.max(Math.abs(x), Math.abs(y));
        const r = Math.min(most * DEG, Math.asin(Math.min(1, (2 * room) / Math.max(w, h))));
        return { x, y, r: (lean.turn * flip * r) / DEG, s: 1 };
      };
      out.push({ rest: card(space.gap - 6, 5), open: card(space.gap + 12, 8) });
    }
  }
  return out;
}

// Which tiles a rubber-band box covers, as indices into `items`, in the order
// the grid is sorted in.
//
// The marquee cannot ask the DOM: about three viewports of tiles are mounted at
// a time and the rest are pooled away, so an element hit-test would answer for a
// fraction of what the box crosses. It asks the geometry instead — the committed
// rows, the items they packed, and the canvas width they were packed against —
// through the same `rowBoxes` walk the renderer places tiles with, which is what
// makes the box and the picture agree by construction.
//
// `rect` is {left, top, right, bottom} in canvas coordinates, already the right
// way round; the drag is what knows which of its two corners came first. Both
// ends are inclusive, because the reader cannot see which pixel they pressed.
//
// A tile is its cover: the prints showing round it in the gap are not swept.
//
// The row span comes from the same binary search the renderer windows with, so
// this is O(log rows + tiles in the box) rather than a walk of a sheet that
// reaches 686,351 entries. `visibleRows` clamps its answer into the array rather
// than reporting an empty span, so each end is checked against its own row here:
// a box dragged into the reserved height below the last packed row is over
// nothing, and clamping alone would call that the last row.
export function tilesIn(rows, items, avail, rect, gap = GAP) {
  const span = visibleRows(rows, rect.top, rect.bottom);
  if (!span) return [];
  const hits = [];
  for (let r = span[0]; r <= span[1]; r++) {
    const row = rows[r];
    if (row.top > rect.bottom || row.top + row.height < rect.top) continue;
    for (const box of rowBoxes(row, items, avail, gap)) {
      if (box.x <= rect.right && box.x + box.w >= rect.left) hits.push(box.index);
    }
  }
  return hits;
}

// First and last row index intersecting [top, bottom], by binary search.
export function visibleRows(source, top, bottom) {
  if (!source.length) return null;
  let lo = 0;
  let hi = source.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (source[mid].top + source[mid].height < top) lo = mid + 1;
    else hi = mid;
  }
  const first = lo;
  hi = source.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (source[mid].top <= bottom) lo = mid;
    else hi = mid - 1;
  }
  return [first, Math.max(first, lo)];
}
