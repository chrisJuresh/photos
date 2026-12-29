// Justified-row layout. Pure functions over plain arrays, moved unchanged from
// the step 6 grid client -- they are the part of it that was measured, and
// nothing about triage gives a reason to touch them.
//
// The one thing that makes the sheet feel instant is that layout never waits
// for pixels. Every tile's box comes from width/height carried in the page
// JSON, so rows are placed before a single image is requested and nothing moves
// when one arrives.

export const GAP = 4;
// How tall photographs may be. Rows are all as near one height, a little under this, as filling
// the width allows, so that none looks larger than the next. The header's zoom gives another,
// `tall` below.
/** @type {number} */
export const TARGET_H = 220;
/** The most the zoom gives. */
export const LARGEST_H = 380;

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

// ------------------------------------------------------------------ rows
//
// Packing is append-only: a row is committed only once nothing that has yet to arrive could
// change it, so rows[k] never changes after being pushed and nothing already on screen can
// move. That is the whole of "no layout shift"; there is no measuring step anywhere.
//
// Under a sort by date each day has its date: above it, under a heading, or beside its first
// photograph. Days that fit on a row share it with their neighbours and are never cut in two. A
// longer one has rows to itself, so that no photograph is under another day's date. Where that
// leaves too little to fill a row, its end is left empty: were it filled, its height would be
// whatever the number of photographs made it.
//
// A phone is too narrow for that: a day of one photograph would leave most of its row empty.
// There every row is full, and days run on from one to the next.

export const DAY_GAP = 28; // between two days on one row
const HEAD = 34; // the line a day's name is on, above its photographs
const APART = 24; // between a row and the headings of the next
const BESIDE = 28; // the column a date stands in, before its day's first photograph
const BESIDE_GAP = 14; // more room between that and the day before, so it reads as its own day's

const AHEAD = 6; // about how many rows are arranged together
const HELD = 2; // and how many of those are arranged again with what follows
const UNDER = 0.375; // half the width of a portrait, for each px of its height
const FITS = 0.95; // a day that fills a row at this many of the usual height or more is not cut

// What is wrong with a row, to be weighed against the square of how far its height is off: that
// its end is empty, that all of it is, and that all of it is partway through a day. A row
// is only short there where very wide photographs would make it a seventh too tall.
const SHORT = 0.002;
const EMPTY = 0.01;
const PARTWAY = 0.12;

const NARROW = 960; // a sheet no wider than this, as a phone's is either way up, has only full rows
const MIXED = 0.02; // what is wrong there with a row that ends one day and starts another
const TALLEST = 800; // but one photograph is not made taller than this to fill the width

// On a phone held upright the largest zoom is one photograph to a row, a portrait being as wide
// as a landscape and so taller. These are heights for each px of the sheet's width.
const UPRIGHT = 640; // as wide as a sheet is there, at most
const ALONE = 1.5; // what rows aim for: a 2:3 portrait's
const ALONE_TALLEST = 3; // in place of `TALLEST`, so that a tall screenshot fills its row too

// Somebody's photographs come in parts, the surest first: a tile's `t` is which it is in, if not
// the first. Each part has rows to itself under its own heading, and is drawn smaller and fainter
// than the one before, as it is more likely to be somebody else.
// PROTOTYPE: ?parts=fade|small|folded, until the owner has chosen.
const asked = globalThis.location && new URLSearchParams(location.search).get("parts");
if (asked) sessionStorage.setItem("parts", asked);
export const VARIANT = (globalThis.sessionStorage && sessionStorage.getItem("parts")) || "fade";
export const PARTS = {
  fade: [{ size: 1, light: 1 }, { size: 0.8, light: 0.88 }, { size: 0.66, light: 0.7 }, { size: 0.55, light: 0.5 }],
  small: [{ size: 1, light: 1 }, { size: 0.7, light: 1 }, { size: 0.5, light: 1 }, { size: 0.36, light: 1 }],
  folded: [{ size: 1, light: 1 }, { size: 0.9, light: 1 }, { size: 0.8, light: 1 }, { size: 0.7, light: 1 }],
}[VARIANT];
const PART = 76; // the room for a part's heading, with what sets it apart from the last one
const PART_HEAD = 48; // the heading itself

/** Which part a tile is in. */
export const partOf = (item) => item.t ?? 0;
/** How brightly it is drawn, 1 being as it is. */
export const lightOf = (item) => PARTS[partOf(item)].light;

/** Whether a day starts at `at`: it is another than the one before, or in another part. */
export function startsDay(items, at, order) {
  if (at === 0 || partOf(items[at]) !== partOf(items[at - 1])) return true;
  return dayOf(items, at, order) !== dayOf(items, at - 1, order);
}

// A stack stands where its first photograph does and is dated by its cover, which can be
// from the other side of midnight. So a tile's day is what the next few agree the sheet
// has reached.
export const STRAY = 8;

/** The day a place in the sheet is in; null if undated. `order` is "newest" or "oldest", or
 * null for the tile's own day. */
export function dayOf(items, at, order) {
  let day = items[at].d ?? "";
  for (let i = at + 1; order && i <= at + STRAY && i < items.length; i++) {
    if (partOf(items[i]) !== partOf(items[at])) break; // whose days start over
    const next = items[i].d ?? "";
    if (order === "newest" ? next > day : next < day) day = next;
  }
  return day || null;
}

// What `pack` asks of the photographs over and over, worked out once: their widths, their strips
// and the days that start, each added up from `from`. A drag of the zoom packs the whole sheet
// between two frames.
//
// Widths are kept to a power of two, so that the sums are exact. Two ways to cut a run are
// often equally good, and whichever page a photograph came with, the same one has to win.
//
// A stack's cover is shorter than its row by its deck's strip and so takes less of the width,
// which `fill` gives back as height: no photograph is cropped to make room for the cards.
const EXACT = 2 ** 20;
function measure(source, from, avail, look, order, beside) {
  const sums = new Float64Array(source.length - from + 1);
  const spares = new Float64Array(sums.length);
  const starts = new Int32Array(sums.length);
  const fresh = from > 0 && partOf(source[from]) !== partOf(source[from - 1]);
  let before = order && from > 0 && !fresh ? dayOf(source, from - 1, order) : undefined;
  for (let i = from; i < source.length; i++) {
    const wide = Math.round(aspect(source[i]) * EXACT) / EXACT;
    const day = order ? dayOf(source, i, order) : before;
    sums[i - from + 1] = sums[i - from] + wide;
    spares[i - from + 1] = spares[i - from] + wide * strip(look, source[i]);
    starts[i - from + 1] = starts[i - from] + (day === before ? 0 : 1);
    before = day;
  }
  const started = (a, b) => starts[b - from] - starts[a - from];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (a, b) => sums[b - from] - sums[a - from],
    /** How many days start from `a` up to `b`. */
    started,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (at) => started(at, at + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(a, b) {
      const inside = started(a + 1, b); // days that start after the row does
      const dates = beside ? (BESIDE + GAP) * started(a, b) + BESIDE_GAP * inside : (DAY_GAP - GAP) * inside;
      const width = avail - GAP * (b - a - 1) - dates;
      return (width + spares[b - from] - spares[a - from]) / (sums[b - from] - sums[a - from]);
    },
  };
}

// The way to cut `from` up to `to` into rows that are the most nearly `aim` tall. Unless this is
// the `last` of the sheet the final row is only the start of one, so it may be short for nothing. `full` is whether
// every row has to fill the width, whatever becomes of the days.
function cut(from, to, aim, last, full, { fill, starts, started }) {
  const count = to - from;
  const long = new Uint8Array(count); // whether each is of a day with rows to itself
  for (let a = from, end; a < to; a = end) {
    end = a + 1;
    while (end < to && !starts(end)) end++;
    if (full || !starts(a) || fill(a, end) < aim * FITS) long.fill(1, a - from, end - from);
  }
  // Whether one row may end there and the next start: not inside a day that fits on one.
  const open = (at) => at === from || at === to || starts(at) || long[at - from] === 1;

  const costs = new Float64Array(count + 1).fill(Infinity); // of the best way to cut all before each place
  const begins = new Int32Array(count + 1); // where the last row of that way starts
  const shorts = new Uint8Array(count + 1); // and whether its end is empty
  costs[0] = 0;
  for (let b = from + 1; b <= to; b++) {
    if (!open(b)) continue;
    const ends = b === to ? last : starts(b); // whether a day does
    const alone = long[b - 1 - from];
    for (let a = b - 1; a >= from; a--) {
      if (long[a - from] !== alone || (alone && !full && started(a + 1, b))) break; // another day's
      if (!open(a)) continue;
      const height = fill(a, b);
      let off = Math.log(height / aim) ** 2;
      if (height < aim && off >= costs[b - from]) break; // rows only get lower as they get longer
      let short = 0;
      if (height > aim) {
        const empty = SHORT + (ends ? EMPTY : PARTWAY) * (1 - aim / height);
        if (b === to && !last) off = 0;
        else if (!full && empty < off) [off, short] = [empty, 1];
      }
      if (full && !starts(a) && started(a + 1, b)) off += MIXED;
      const cost = costs[a - from] + off;
      if (cost < costs[b - from]) {
        costs[b - from] = cost;
        begins[b - from] = a;
        shorts[b - from] = short;
      }
    }
  }
  const rows = [];
  for (let b = to; b > from; b = rows[0].from) {
    const a = begins[b - from];
    rows.unshift({ from: a, to: b, height: fill(a, b), short: shorts[b - from] === 1 });
  }
  return rows;
}

// `emit(from, to, height, loose)`: a loose row is not as wide as the sheet, there being too
// little to fill it.
function pack(source, from, avail, atEnd, emit, look, order, beside, tall) {
  const known = atEnd || !order ? source.length : source.length - STRAY; // how far days are settled
  const sizes = measure(source, from, avail, look, order, beside);
  // Half a photograph more in a row than would fill it at `tall`. That is next to nothing on a
  // desktop, and on a phone it is three portraits across and not two.
  const alone = avail <= UPRIGHT && tall >= LARGEST_H;
  const aim = alone ? avail * ALONE : tall / (1 + (UNDER * tall) / avail);
  const tallest = alone ? avail * ALONE_TALLEST : TALLEST;
  const full = avail <= NARROW;
  let start = from;
  let end = from;
  while (start < known) {
    while (end < known && sizes.wide(start, end) * aim < avail * AHEAD) end++;
    const last = sizes.wide(start, end) * aim < avail * AHEAD; // all there is
    if (last && !atEnd) break;
    const rows = cut(start, end, aim, last, full, sizes);
    if (!last) rows.length = Math.max(1, rows.length - HELD);
    for (const row of rows) {
      const loose = row.short || row.height > tallest;
      emit(row.from, row.to, Math.round(loose ? aim : row.height), loose);
      start = row.to;
    }
  }
  return start;
}

/**
 * Pack onto the end of `rows` whatever of `items` is ready, by day if there is an `order`,
 * and return how many items are in rows now. `beside` puts the dates there and not above, and
 * `tall` is how tall photographs may be.
 *
 * A row is `{top, height, from, to, lead, loose, days, beside}`. `top` is its photographs',
 * and `lead` the room above that for the headings of `days`: `{at, day, month}`, `at` being
 * the day's first item and `month` whether it is also the month's. `part` is which part starts
 * with it, if one does.
 */
export function stackRows(
  rows, items, packed, avail, atEnd, look, order = null, beside = false, tall = TARGET_H,
) {
  for (;;) {
    // A part is packed as a sheet of its own would be, once it is known where it ends.
    const part = packed < items.length ? partOf(items[packed]) : 0;
    let end = packed;
    while (end < items.length && partOf(items[end]) === part) end++;
    const over = end < items.length;
    const own = over ? items.slice(0, end) : items;
    packed = packPart(rows, own, packed, avail, over || atEnd, look, order, beside, tall * PARTS[part].size);
    if (!over) return packed;
  }
}

function packPart(rows, items, packed, avail, atEnd, look, order, beside, tall) {
  const last = rows[rows.length - 1];
  let end = last ? last.top + last.height + GAP : 0;
  const push = (from, to, height, loose = false) => {
    const days = [];
    for (let at = from; order && at < to; at++) {
      if (!startsDay(items, at, order)) continue;
      const day = dayOf(items, at, order);
      const first = at === 0 || partOf(items[at]) !== partOf(items[at - 1]);
      const before = first ? undefined : dayOf(items, at - 1, order);
      days.push({ at, day, month: before === undefined || day?.slice(0, 7) !== before?.slice(0, 7) });
    }
    const part = partOf(items[from]);
    const starts = part > 0 && (from === 0 || partOf(items[from - 1]) !== part);
    const lead = (days.length && !beside ? HEAD + (from > 0 && !starts ? APART : 0) : 0) + (starts ? PART : 0);
    rows.push({ top: end + lead, height, from, to, lead, loose, days, beside, part: starts ? part : 0 });
    end += lead + height + GAP;
  };
  return pack(items, packed, avail, atEnd, push, look, order, beside, tall);
}

// The other half of `pack`. That one solves the row equation for the height
// every tile shares; this one solves it for each tile's width and walks the row
// left to right accumulating the gaps. Together they are one equation, and it
// lives here rather than in the renderer so that anything needing to know where
// a tile is drawn -- a hit-test against tiles that are not mounted, say -- gets
// the same answer the renderer got, by construction rather than by agreement.
//
// Plain data in, plain data out: `row` is one of the {top, height, from, to}
// records `stackRows` pushed, `items` the array it packed, `avail` the canvas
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
  const out = dayHeadings(row, items, avail, look);
  if (!row.part) return out;
  const top = row.top - row.lead + PART - PART_HEAD;
  return [{ at: row.from, part: row.part, x: 0, w: avail, top, height: PART_HEAD }, ...out];
}

function dayHeadings(row, items, avail, look) {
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
