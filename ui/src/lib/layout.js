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
export const MAX_H = 340; // ...and the final one is not stretched past this to fill the width

// How a stack is drawn: its other photographs stand behind the cover like a deck of
// cards, square on, each showing a strip of itself above the one in front. `steps` is
// how far each card shows, nearest the cover first, so its length is how many are drawn.
// Each shows a little over half of what the one in front does, as if seen going away.
// `lean` is how far a card draws in at each side for every pixel it stands above the cover.
export const DECKS = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 },
};

// How much higher the furthest card stands when its deck is pointed at, in px. Less than
// `GAP`, so it never reaches the row above.
const OPEN = 3;

/** How much of its tile's height a stack's deck stands in. The cover gets the rest, so a
 * stack is as tall as the photographs beside it and rows need no room between them. */
export function strip(look, item) {
  const behind = (item.m?.length ?? 1) - 1;
  const steps = DECKS[look]?.steps.slice(0, Math.max(0, behind)) ?? [];
  return steps.reduce((sum, step) => sum + step, 0);
}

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
//
// `look` is how stacks are drawn. A stack's cover is shorter than its row by its deck's
// strip and so takes less of the width, which the row equation gives back as height: no
// photograph is cropped to make room for the cards.
export function packRows(source, from, avail, atEnd, emit, look) {
  let start = from;
  while (start < source.length) {
    let end = start;
    let sum = 0;
    let spare = 0; // width the strips do not take
    let height = Infinity;
    while (end < source.length) {
      sum += aspect(source[end]);
      spare += aspect(source[end]) * strip(look, source[end]);
      end++;
      height = (avail - GAP * (end - start - 1) + spare) / sum;
      if (height <= TARGET_H) break;
    }
    if (height > TARGET_H && !atEnd) break; // incomplete: hold it back
    // Too few left to fill a row: they stand at the usual height and end where they end.
    emit(start, end, Math.round(height > MAX_H ? TARGET_H : height));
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
// width it was packed against. Returns one {index, x, w, dy} per tile in the row, `dy`
// being how far below the row's top its cover starts.
//
// (`Overlay.svelte` packs the fanned-out sheet with a third solution of the same
// relation -- fixed box, height gives -- which is the dual problem and stays
// where it is.)
export function rowBoxes(row, items, avail, look) {
  const boxes = [];
  let x = 0;
  for (let i = row.from; i < row.to; i++) {
    // The last tile takes the remainder, so a row is exactly `avail` wide and
    // rounding never accumulates into a ragged right edge. Where that is far more than
    // rounding, the photographs ran out, and stretching one over it would crop it.
    const dy = strip(look, items[i]);
    const own = Math.round(aspect(items[i]) * (row.height - dy));
    const w = i === row.to - 1 && x + own > avail * 0.8 ? avail - x : own;
    boxes.push({ index: i, x, w, dy });
    x += w + GAP;
  }
  return boxes;
}

/** Which of a stack's other frames show behind its cover: up to `most`, spread through
 * the stack so a long burst does not show several copies of one instant. */
export function peeks(item, most) {
  const rest = (item.m ?? []).filter((frame) => frame.id !== item.id);
  if (rest.length <= most) return rest;
  return Array.from({ length: most }, (_, i) => rest[Math.floor(((i + 0.5) * rest.length) / most)]);
}

/**
 * Where `count` cards stand behind a `w` by `h` cover, nearest first: how far up each
 * is moved and how much it is scaled about its centre. `rest` as the deck stands,
 * `open` when it is pointed at: spread a little, the furthest card most, and never as
 * far as the row above.
 */
export function cards(look, count, w, h) {
  const { steps, lean } = DECKS[look];
  // Capped by the width, so a narrow portrait's deck does not become a wedge.
  const drawn = Math.min(lean, (w * 0.1) / steps.reduce((sum, step) => sum + step, 0));
  let above = 0;
  return steps.slice(0, count).map((step, i) => {
    above += step;
    const scale = 1 - (2 * above * drawn) / w;
    const lift = (rise) => ({ y: -rise - (h * (1 - scale)) / 2, s: scale });
    return { rest: lift(above), open: lift(above + (OPEN * (i + 1)) / count) };
  });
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
// A tile is its cover: the deck standing above it is not swept.
//
// The row span comes from the same binary search the renderer windows with, so
// this is O(log rows + tiles in the box) rather than a walk of a sheet that
// reaches 686,351 entries. `visibleRows` clamps its answer into the array rather
// than reporting an empty span, so each end is checked against its own row here:
// a box dragged into the reserved height below the last packed row is over
// nothing, and clamping alone would call that the last row.
export function tilesIn(rows, items, avail, rect, look) {
  const span = visibleRows(rows, rect.top, rect.bottom);
  if (!span) return [];
  const hits = [];
  for (let r = span[0]; r <= span[1]; r++) {
    const row = rows[r];
    if (row.top > rect.bottom || row.top + row.height < rect.top) continue;
    for (const box of rowBoxes(row, items, avail, look)) {
      if (row.top + box.dy > rect.bottom) continue;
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
