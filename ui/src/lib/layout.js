// Justified-row layout. Pure functions over plain arrays, moved unchanged from
// the step 6 grid client -- they are the part of it that was measured, and
// nothing about triage gives a reason to touch them.
//
// The one thing that makes the sheet feel instant is that layout never waits
// for pixels. Every tile's box comes from width/height carried in the page
// JSON, so rows are placed before a single image is requested and nothing moves
// when one arrives.

export const GAP = 4;
// The usual height of a row: rows close once they fall to it. The header's zoom gives another,
// `tall` below, and what a row may be instead follows it.
/** @type {number} */
export const TARGET_H = 220;
const MAX = 340 / TARGET_H; // the final row is not stretched past this many of it to fill the width

// How a stack is drawn: its other photographs stand behind the cover like a deck of
// cards, square on, each showing a strip of itself above the one in front. `steps` is
// how far each card shows, nearest the cover first, so its length is how many are drawn.
// Each shows less than the one in front, as if seen going away.
// `lean` is how far a card draws in at each side for every pixel it stands above the cover.
export const DECKS = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
};

const THUMB = 384; // the long side of a thumbnail, in its own px
const SOFT = 0.9; // drawn at this much of its size, one is already seen to be soft

/** Whether a photograph drawn `w` by `h` css px is too large for its thumbnail. One no larger
 * than that itself has nothing more to show.
 * @param {{ w?: number | null, h?: number | null }} item
 * @param {number} w
 * @param {number} h
 * @param {number} dpr */
export function outgrows(item, w, h, dpr) {
  if (item.w && item.h && Math.max(item.w, item.h) <= THUMB) return false;
  return Math.max(w, h) * dpr >= THUMB * SOFT;
}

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
export function packRows(source, from, avail, atEnd, emit, look, tall = TARGET_H) {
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
      if (height <= tall) break;
    }
    if (height > tall && !atEnd) break; // incomplete: hold it back
    // Too few left to fill a row: they stand at the usual height and end where they end.
    emit(start, end, Math.round(height > tall * MAX ? tall : height));
    start = end;
  }
  return start;
}

// ------------------------------------------------------------------ by day
//
// Under a sort by date each day has its date: above it, or beside its first photograph
// (`packBeside`). Above, a day stands under a heading. Four days in ten hold one
// photograph, so a day too small to fill a row shares it with its neighbours, each under
// its own heading. Like `packRows` it is append-only: what depends on pages that have not
// arrived is held back until they have.

export const DAY_GAP = 28; // between two days on one row
const HEAD = 34; // the line a day's name is on, above its photographs
const APART = 24; // between a row and the headings of the next

// Rows that hold several days are as near the usual height as they can be between these many
// of it.
const LOW = 160 / TARGET_H;
const HIGH = 300 / TARGET_H;
// A phone is narrower than two photographs that tall.
const lowest = (avail, tall) => Math.min(tall * LOW, avail * 0.3);

const TAIL_ROWS = 4; // the end of a long day is shared out over about this many even rows
const RUN = 64; // photographs in small days that are arranged together

// A stack stands where its first photograph does and is dated by its cover, which can be
// from the other side of midnight. So a tile's day is what the next few agree the sheet
// has reached.
export const STRAY = 8;

/** The day a place in the sheet is in; null if undated. `order` is "newest" or "oldest", or
 * null for the tile's own day. */
export function dayOf(items, at, order) {
  let day = items[at].d ?? "";
  for (let i = at + 1; order && i <= at + STRAY && i < items.length; i++) {
    const next = items[i].d ?? "";
    if (order === "newest" ? next > day : next < day) day = next;
  }
  return day || null;
}

// What `packDays` asks of the photographs over and over, worked out once: their widths and
// their strips, each added up from `from`, and their days. A drag of the zoom packs the whole
// sheet between two frames.
//
// Widths are kept to a power of two, so that the sums are exact. Two ways to cut a day are
// often equally good, and whichever page a day came with, the same one has to win.
const EXACT = 2 ** 20;
function measure(source, from, avail, look, order) {
  const sums = new Float64Array(source.length - from + 1);
  const spares = new Float64Array(sums.length);
  const days = [];
  for (let i = from; i < source.length; i++) {
    const wide = Math.round(aspect(source[i]) * EXACT) / EXACT;
    sums[i - from + 1] = sums[i - from] + wide;
    spares[i - from + 1] = spares[i - from] + wide * strip(look, source[i]);
    days.push(dayOf(source, i, order));
  }
  return {
    day: (at) => days[at - from],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (a, b) => sums[b - from] - sums[a - from],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(a, b, held) {
      const gaps = GAP * (b - a - 1) + (DAY_GAP - GAP) * (held - 1);
      return (avail - gaps + spares[b - from] - spares[a - from]) / (sums[b - from] - sums[a - from]);
    },
  };
}

// How far a row's height is from the one wanted; past `HIGH` it is not filled, which costs
// more than any height. Every row costs something, so days share where they can.
function badness(height, tall) {
  if (height > tall * HIGH) return 2 + 2 * (1 - tall / height);
  return 0.1 + 3 * (height / tall - 1) ** 2;
}

// The cheapest way to cut `count` things into rows. `height(a, b)` is the row holding `a` up
// to `b`, and rows only get lower as they get longer: none of several is under `low`.
function cut(count, low, tall, height) {
  const best = [{ cost: 0, from: 0, height: 0 }];
  for (let b = 1; b <= count; b++) {
    best[b] = { cost: Infinity, from: b - 1, height: 0 };
    for (let a = b - 1; a >= 0; a--) {
      const h = height(a, b);
      if (h < low && a < b - 1) break;
      const cost = best[a].cost + badness(h, tall);
      if (cost < best[b].cost) best[b] = { cost, from: a, height: h };
    }
  }
  const rows = [];
  for (let b = count; b > 0; b = best[b].from) rows.unshift({ from: best[b].from, to: b, height: best[b].height });
  return rows;
}

/** `packRows` by day. `emit(from, to, height, loose)`: a loose row is not as wide as the
 * sheet, there being too little to fill it. */
export function packDays(source, from, avail, atEnd, emit, look, order, tall = TARGET_H) {
  const known = atEnd ? source.length : source.length - STRAY; // how far days are settled
  const put = (a, b, height) => {
    const loose = height > tall * HIGH;
    emit(a, b, Math.round(loose ? tall : height), loose);
  };
  const low = lowest(avail, tall);
  const { day: dayAt, wide, fill } = measure(source, from, avail, look, order);
  let start = from;
  while (start < known) {
    // The small days from here, up to one that fills rows by itself.
    const run = [];
    let at = start;
    let settled = true;
    while (at < known && at - start < RUN) {
      const day = dayAt(at);
      const inside = at > 0 && (at > from ? dayAt(at - 1) : dayOf(source, at - 1, order)) === day;
      let end = at + 1;
      while (end < known && dayAt(end) === day) end++;
      if (inside || fill(at, end, 1) < low) break;
      if (end === known && !atEnd) {
        settled = false; // there may be more of it
        break;
      }
      run.push({ from: at, to: end });
      at = end;
    }
    if (run.length) {
      if (!settled || (at === known && !atEnd)) return start;
      const rows = cut(run.length, low, tall, (a, b) => fill(run[a].from, run[b - 1].to, b - a));
      // Cut off by its length, its last rows are arranged again with what follows.
      if (at - start >= RUN && at < known && rows.length > 2) rows.length -= 2;
      for (const row of rows) put(run[row.from].from, run[row.to - 1].to, row.height);
      start = run[rows[rows.length - 1].to - 1].to;
      continue;
    }
    if (!settled) return start;

    // One day over several rows: full ones, then the last few evened out.
    const day = dayAt(start);
    let end = start + 1;
    while (end < known && dayAt(end) === day) end++;
    while (wide(start, end) * tall > avail * TAIL_ROWS) {
      let stop = start + 1;
      while (stop < end && fill(start, stop, 1) > tall) stop++;
      put(start, stop, fill(start, stop, 1));
      start = stop;
    }
    if (end === known && !atEnd) return start;
    const base = start;
    for (const row of cut(end - base, low, tall, (a, b) => fill(base + a, base + b, 1))) {
      put(base + row.from, base + row.to, row.height);
    }
    start = end;
  }
  return start;
}

const BESIDE = 28; // the column a date stands in, before its day's first photograph
const BESIDE_GAP = 14; // more room between that and the day before, so it reads as its own day's

/** `packRows` with a date beside each day's first photograph, on the same row as it. */
function packBeside(source, from, avail, atEnd, emit, look, order, tall) {
  const known = atEnd ? source.length : source.length - STRAY;
  let start = from;
  while (start < known) {
    let end = start;
    let sum = 0;
    let spare = avail + GAP; // width the photographs may have
    let height = Infinity;
    while (end < known) {
      const wide = aspect(source[end]);
      sum += wide;
      spare += wide * strip(look, source[end]) - GAP;
      if (end === 0 || dayOf(source, end, order) !== dayOf(source, end - 1, order)) {
        spare -= BESIDE + GAP + (end > start ? BESIDE_GAP : 0);
      }
      end++;
      height = spare / sum;
      if (height <= tall) break;
    }
    if (height > tall && !atEnd) break;
    const loose = height > tall * MAX;
    emit(start, end, Math.round(loose ? tall : height), loose);
    start = end;
  }
  return start;
}

/**
 * Pack onto the end of `rows` whatever of `items` is ready, by day if there is an `order`,
 * and return how many items are in rows now. `beside` puts the dates there and not above, and
 * `tall` is the usual height of a row.
 *
 * A row is `{top, height, from, to, lead, loose, days, beside}`. `top` is its photographs',
 * and `lead` the room above that for the headings of `days`: `{at, day, month}`, `at` being
 * the day's first item and `month` whether it is also the month's.
 */
export function stackRows(
  rows, items, packed, avail, atEnd, look, order = null, beside = false, tall = TARGET_H,
) {
  const last = rows[rows.length - 1];
  let end = last ? last.top + last.height + GAP : 0;
  const push = (from, to, height, loose = false) => {
    const days = [];
    for (let at = from; order && at < to; at++) {
      const day = dayOf(items, at, order);
      const before = at > 0 ? dayOf(items, at - 1, order) : undefined;
      if (day === before) continue;
      days.push({ at, day, month: before === undefined || day?.slice(0, 7) !== before?.slice(0, 7) });
    }
    const lead = days.length && !beside ? HEAD + (from > 0 ? APART : 0) : 0;
    rows.push({ top: end + lead, height, from, to, lead, loose, days, beside });
    end += lead + height + GAP;
  };
  if (!order) return packRows(items, packed, avail, atEnd, push, look, tall);
  return (beside ? packBeside : packDays)(items, packed, avail, atEnd, push, look, order, tall);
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
// (An open stack is packed by `frames.js`: there the window is fixed and the height gives.)
export function rowBoxes(row, items, avail, look) {
  const boxes = [];
  let x = 0;
  for (let i = row.from; i < row.to; i++) {
    if (row.days?.some((day) => day.at === i)) {
      if (row.beside) x += BESIDE + GAP + (i > row.from ? BESIDE_GAP : 0);
      else if (i > row.from) x += DAY_GAP - GAP;
    }
    // The last tile takes the remainder, so a row is exactly `avail` wide and
    // rounding never accumulates into a ragged right edge. Where that is far more than
    // rounding, the photographs ran out, and stretching one over it would crop it.
    const dy = strip(look, items[i]);
    const own = Math.round(aspect(items[i]) * (row.height - dy));
    const w = i === row.to - 1 && !row.loose && x + own > avail * 0.8 ? avail - x : own;
    boxes.push({ index: i, x, w, dy });
    x += w + GAP;
  }
  return boxes;
}

/** Where a row's dates go: `{at, day, month, x, w, top, height}` each. Above, as wide as the
 * day's own photographs so that no name runs into the next one's. Beside, as tall as the row,
 * and `leads` is the first in it. */
export function headings(row, items, avail, look) {
  if (!row.days.length) return [];
  const boxes = rowBoxes(row, items, avail, look);
  if (row.beside) {
    return row.days.map((one, i) => {
      const x = boxes[one.at - row.from].x - GAP - BESIDE;
      return { ...one, beside: true, leads: i === 0, x, w: BESIDE, top: row.top, height: row.height };
    });
  }
  return row.days.map((one, i) => {
    const first = boxes[one.at - row.from];
    const next = row.days[i + 1];
    const end = next ? boxes[next.at - row.from].x - DAY_GAP / 2 : avail;
    return { ...one, x: first.x, w: end - first.x, top: row.top - HEAD, height: HEAD };
  });
}

/** Which of a stack's other frames show behind its cover: up to `most`, spread through
 * the stack so a long burst does not show several copies of one instant. */
export function peeks(item, most) {
  const rest = (item.m ?? []).filter((frame) => frame.id !== item.id);
  if (rest.length <= most) return rest;
  return Array.from({ length: most }, (_, i) => rest[Math.floor(((i + 0.5) * rest.length) / most)]);
}

/** The frames drawn behind a cover, nearest first: none for a photograph alone, or where
 * stacks are drawn plain. */
export function behind(look, item) {
  return DECKS[look] ? peeks(item, DECKS[look].steps.length) : [];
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
