// The virtualised contact sheet: the step 6 grid client's imperative core, with
// three things turned into parameters instead of being hardcoded to /api/photos.
//
// This is deliberately NOT a Svelte component. The hot path is a scroll event
// mutating transforms on ~150 recycled tiles, which framework diffing only adds
// to, and the item array reaches 686,351 entries in triage's screen 7. Svelte
// owns the chrome around it; this owns everything inside one element.
//
// The three seams:
//
//   fetchPage(cursor)  -> {photos, next}   which endpoint, which order
//   extend(el)                             called once per element ever created
//   fill(el, item)                         called when an item is bound to one
//   activate(item, event)                  a click that was not handled by fill's
//                                          own controls
//   menu(item, event, tile, index)  a right-click on a tile
//   sweepStart/sweepMove/sweepEnd          the marquee, while `setSweeping(true)`
//
// The packing and the recycling are step 6's, unchanged. Two things about the
// windowing are not, because step 6 was measured on a sheet the size of one
// screen and both only show up on a sheet the size of the library:
//
//   * the height is reserved for the whole answer, not grown page by page, so
//     the scrollbar stops being 1% of its final length — see `reserve`
//   * placeholders are decoded a frame after the images are requested, not on
//     the line before, so a fresh window's requests leave immediately — see
//     `drainPlaceholders`

import {
  GAP,
  TARGET_H,
  behind,
  cards,
  dayOf,
  headings,
  outgrows,
  partOf,
  rowBoxes,
  stackRows,
  startsDay,
  STRAY,
  tilesIn,
  visibleRows,
} from "./layout.js";
import { createDecks } from "./deck.js";
import { between, follow, join, meanHeight, onward, pan, shown } from "./glide.js";
import { createPainter, large as outsized } from "./painter.js";
import { edgeFor, hosted, large, sliver, thumb } from "./pictures.js";
import { settled } from "./zoom.js";

// How much laid-out runway to keep ahead of the reader before asking for another
// page. One page is roughly 2,500px of rows, so this is about one page of slack.
// At reading speed that is enough never to arrive at the packed edge; a fling
// still outruns it, and outruns any figure that does not page the whole library.
const PREFETCH_PX = 2500;

// With `options.readAhead` the rest of the view is then read in the background, one page
// at a time, so that no fling or scrollbar drag can reach rows that have not arrived. A
// page is 15-80 ms and the whole library about a second. Bounded because triage's screens
// reach a million rows. `options.sparing` leaves the pictures of what is not near the window
// where they are, and the painter out, which would fetch every one.
const READ_AHEAD_ROWS = 60_000;

// Another order or filter: the photographs that are up stay until the first window of the new
// ones is in, but after its page has come for no longer than this.
const TURN_MS = 1500;

// How many thumbnails are fetched into the browser's cache at once, ahead of being needed.
// A browser gives one origin six connections, and the tiles on screen get the rest.
const WARMERS = 2;
const NEAR_BACK = 200; // tiles above the window fetching starts from when the reader goes up

// The same margins where the painter has the pictures. Tiles only sharpen those, so few are
// needed out of sight, and each one costs style and paint on every frame it is there.
const BACKED_MARGIN = 0.5;

// Tiles placed per frame once the sheet slows, over the painter's picture: no more rows than
// this, because styling them afterwards costs more than placing them, nor longer than this.
const FILL_ROWS = 2;
const FILL_MS = 2;

const REVIVE_MS = 3000; // after the graphics card was reset

// Time spent on blurred placeholders per frame. The rest wait for the next one, and most
// of those are never needed: the photograph gets there first.
const PLACEHOLDER_MS = 4;

// Viewports of tiles kept mounted around the fold, in the direction of travel: scrolling
// up, "ahead" is above. Ahead is where images are
// won: a tile mounted two screens down has its request in flight long before it
// is looked at, which is the difference between arriving at a loaded row and
// arriving at a grey one. Measured cold, a fresh window's thumbnails take ~220ms
// to arrive, of which ~110ms is queueing behind the six connections a browser
// gives one origin — so they have to start early, not fast.
const BEHIND = 1;
const AHEAD = 2;

// How far the pointer travels before a press is a drag rather than a click. A
// hand that means to select one tile still moves a pixel or two on the way down,
// and a marquee that fired on those would replace select mode's single click
// with a one-tile sweep that says the same thing less clearly.
const SWEEP_MIN = 4;

// Chrome clamps an element's height near 33.5M px and then disagrees with any
// layout computed past it. Triage's largest screen is 1.24M rows, which wants
// ~80M px, so the reservation below stops well short of the cliff: the bar is
// still the length of the track, it just stops being linear in the deep tail.
const MAX_CANVAS_PX = 30_000_000;

// The sheet has slowed to a glance below this many px per ms, or after this long with no
// scrolling at all. Then a stack's other photographs are asked for, and faster than that
// the painter draws the sheet without its tiles.
const PEEK_SPEED = 1.2;
const PEEK_REST_MS = 110;

// Speed is averaged over about this long. From one frame to the next, at 280 frames a
// second, it is mostly noise, and a fling would keep looking as if it had stopped.
const PACE_MS = 40;

const FLASH_MS = 2200;

// The zoom has been let go, or is being held still, once it asks for nothing new for this long.
const STILL_MS = 120;
// The tiles come back after this long: placing them is work, and a hand that only paused
// would see it as a catch in the next movement.
const REST_MS = 450;

// How many larger pictures are read and decoded at once, for tiles that outgrow a thumbnail,
// and how many are kept for tiles that come back: a zoom puts all of them up again.
const SHARPENERS = 4;
const KEEPSAKES = 80;

// How far ahead of a moving reader the first picture to ask for is, because the ones before it
// would come too late.
const LEAD_MS = 150;

// Without a painter, how far past the tiles a fast scroll has the small pictures fetched, as the
// time it takes to get there, in windows at most, and how many are held on to. They would all be
// asked for on the way past; this is so that they are in by then.
const RUNWAY_MS = 900;
const RUNWAY = 4;
const RUNWAY_KEEP = 400;

// Without a painter, the cards behind this many tiles are fetched together, as far as this many
// windows ahead and behind, and this many times at most.
const CARDS_OF = 8;
const CARDS_BEYOND = 12;
const CARDS_CLOSE = 4; // and as far as this they are decoded
const CARDS_MOST = 48;

// The painter's larger pictures are asked for this many windows ahead and behind. Once the
// sheet is still so are those nearest the middle, however small they are drawn: they are what
// a zoom would enlarge.
const CLOSE_AHEAD = 4;
const CLOSE_BEHIND = 1;
const CLOSE_NEAREST = 200;

// A tile's inner elements, by the tile element that owns them.
const parts = new WeakMap();

/** The cover's box — what a click flies out of. */
export function photoRect(tile) {
  return parts.get(tile).photo.getBoundingClientRect();
}

/** Where each print behind a cover is drawn right now, by frame id. The overlay flies
 * them out too. */
export function printRects(tile) {
  const { cards, photo, deck } = parts.get(tile);
  const out = new Map();
  const cover = photo.getBoundingClientRect();
  for (const [id, { x, y, w, h }] of deck?.boxes() ?? []) {
    out.set(id, new DOMRect(cover.left + x, cover.top + y, w, h));
  }
  for (const card of cards) {
    if (card.hidden) continue;
    out.set(Number(card.dataset.id), card.getBoundingClientRect());
  }
  return out;
}

export function createSheet(canvas, sentinel, options) {
  const items = []; // page order, never reordered
  const rows = []; // see `stackRows` — immutable once pushed
  const heads = []; // the headings over them, in the same order
  const mounted = new Map(); // item index -> element
  const pool = []; // detached tiles, reused
  const spare = []; // the same, still in the page; empty except while `fill` runs
  const pending = []; // mounted, still owed a ThumbHash placeholder
  let painter = null; // draws the sheet while it moves; null where the browser cannot
  // The stacks' cards without one. A picture is 77 KB on the hosted site and 390 KB at home.
  const decks = createDecks({
    address: sliver,
    online: hosted,
    seen: (el) => inView.has(Number(el.parentElement?.dataset.index)),
    most: hosted ? 1200 : 400,
  });

  let packed = 0; // items consumed into rows
  const waiting = []; // what has been read of the parts that are folded away
  let upto = 0; // the last part that is not: the first there is, until more is asked for
  let folds = null; // what the first page says of each: `{t, title, about, photos, tiles}`
  let look = options.look ?? "plain";
  let worn = look; // the one the tiles that are up were made for
  let order = options.order ?? null; // "newest" or "oldest" where rows are laid out by day
  let beside = options.beside ?? false; // the dates beside their days, not above
  let asked = options.tall ?? TARGET_H; // the height of a row the slider is at
  let tall = settled(asked); // and the usual one here
  let nextTop = 0; // y of the next row to commit
  let cursor = null; // the envelope's `next`, passed straight back
  let total = null; // rows the whole query has, or null while unknown
  // The tiles those rows stand for, or null when a row is already a tile —
  // which is every query except a stacked one. `total` is what the sheet
  // reserves height for and so has to be the number of rows it will hold; the
  // tiles they collapsed are what the count pane says instead of it while
  // stacking is on, and nothing here uses them for anything but reporting.
  let tiles = null;
  let stacked = null; // how many of the rows are stacks and not one photograph
  let exhausted = false;
  let inflight = false;
  let width = 0;
  let generation = 0; // bumped by reset(); stale pages are dropped
  let placeholderFrame = 0;
  let onState = options.onState || (() => {});
  // False while another sheet has the window. The rows, the pages and the scroll
  // position are all kept, so coming back is coming back to the same place.
  let active = true;
  let savedY = 0;
  let upward = false; // which way the reader last scrolled
  let stale = false; // corrected while another sheet had the window
  let turning = null; // {order, beside, pictures} of the view being fetched, while the last one stays up
  let regrouping = false; // the server stacks another way now, and the pages here are from before

  // ------------------------------------------------------------- layout

  // Whether the last there is to show has been read. The parts folded away are read no further
  // than that there are some.
  const ended = () => exhausted || waiting.length > 0;

  // Onto the sheet, but for what is in a part that is folded away.
  function admit(list) {
    if (list.length && !items.length) upto = Math.max(upto, partOf(list[0]));
    for (const one of list) (partOf(one) <= upto ? items : waiting).push(one);
    options.folded?.(waiting.length ? partOf(waiting[0]) : null, folds);
  }

  function pack(atEnd) {
    // A tab that loads while hidden reports clientWidth 0. Packing against that
    // produces one tile per row at a height of a few pixels, and nothing later
    // corrects it, so hold off until a width exists — the ResizeObserver below
    // is what delivers one.
    if (width <= 0) return;
    const had = rows.length;
    const high = zoom ? zoom.began : tall; // the rows are the old size's until a zoom is over
    packed = stackRows(rows, items, packed, width, atEnd, look, order, beside, high);
    if (rows.length > had) {
      const last = rows[rows.length - 1];
      nextTop = last.top + last.height + GAP;
      for (const row of rows.slice(had)) heads.push(...headings(row, items, width, look));
    }
    stretch();
  }

  // Height for the rows the sheet has not paged in yet, so the scrollbar is the
  // length of the whole answer from the first page rather than growing under the
  // reader on every one of them.
  //
  // The earlier version reserved nothing, on the grounds that a stable bar is
  // bought with a scroll mapping that corrects itself. That trade only holds if
  // the estimate is a guess: here `total` is exact — counted from `photo` for the
  // grid, from the bucket surface for triage — so the only inexact part is the
  // mean row of what has not been read yet, and that converges after one page.
  // What is left is a bar that settles instead of one that grows 250 times.
  function reserve() {
    // Same guard as `pack`: with no width there is no row to average and no
    // sensible per-row occupancy, and guessing one asks for a 278M px canvas.
    const due = folds
      ? folds.reduce((sum, part) => sum + (part.t <= upto ? part.tiles : 0), 0)
      : total;
    if (due === null || ended() || width <= 0 || packed >= due) return 0;
    const perRow = rows.length ? packed / rows.length : Math.max(1, width / tall);
    const rowHeight = rows.length
      ? nextTop / rows.length
      : tall + GAP;
    const wanted = Math.round(((due - packed) / perRow) * rowHeight);
    return Math.max(0, Math.min(wanted, MAX_CANVAS_PX - nextTop));
  }

  // The sentinel stays at the end of the *packed* rows, never at the end of the
  // reservation: it exists to say "real content is running out", and parking it
  // in reserved emptiness would stop it ever saying so.
  function stretch() {
    canvas.style.height = nextTop + reserve() + "px";
    sentinel.style.top = Math.max(0, nextTop - 1) + "px";
  }

  // Where the canvas starts on the page. Step 6's canvas was the whole page, so
  // this was 0 and the arithmetic could ignore it; triage puts a sticky rule bar
  // above the sheet, and without the offset the window would be one bar-height
  // out at every scroll position.
  function origin() {
    return window.scrollY - canvas.offsetTop;
  }

  // ------------------------------------------------------------- tiles

  // Stacks are drawn by elements that were stacks before: changing over restyles every card.
  function acquire(stacked) {
    for (const from of [spare, pool]) {
      for (let i = from.length - 1; i >= 0; i--) {
        if (from[i].classList.contains("stacked") === stacked) return from.splice(i, 1)[0];
      }
    }
    const el = document.createElement("div");
    el.className = stacked ? "tile stacked" : "tile";
    // Focusable by script but not by Tab: the overlay closes onto whichever
    // tile the reader walked to, and the keyboard has to land somewhere real
    // for the arrow keys they were just using to keep meaning something. Not in
    // the tab order, because 150 mounted tiles in it would be a tab order
    // nobody could get past.
    el.tabIndex = -1;
    const photo = document.createElement("div");
    photo.className = "tile-photo";
    const img = document.createElement("img");
    img.decoding = "async";
    // Otherwise a press on a photograph starts the browser's own image drag,
    // which swallows the pointer stream a marquee is drawn from.
    img.draggable = false;
    // No loading="lazy": it layers the browser's own viewport heuristic on top
    // of our windowing, and the two disagree at the edges.
    img.addEventListener("load", () => {
      parts.get(el).thumbed = true;
      reveal(el);
    });
    img.addEventListener("error", () => el.classList.add("missing"));
    photo.appendChild(img);
    el.appendChild(photo);
    parts.set(el, { img, photo, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: false, kept: false, y: 0, w: 0, h: 0, tally: null, asked: false, deck: null });
    if (options.extend) options.extend(el);
    return el;
  }

  // `keep` leaves it in the page for the next `acquire`, already styled. Putting an element
  // back into the page has the browser style all of it again.
  function release(index, el, keep = false) {
    const bits = parts.get(el);
    for (const img of [bits.img, ...bits.cards.map((card) => card.firstChild)]) {
      // Cancels an in-flight request. Without this, fast scrolling queues hundreds of
      // fetches for tiles nobody will see. One that is in keeps its `src`, unseen, because
      // the browser builds an element of its own inside an image that loses it.
      if (!img.complete) img.removeAttribute("src");
    }
    blunt(bits);
    bits.deck?.hide();
    bits.asked = bits.thumbed = false;
    el.classList.remove("loaded", "missing", "error", "found");
    bits.photo.style.backgroundImage = "";
    mounted.delete(index);
    adrift.delete(index);
    // Never one with the focus in it: a key press would land on another file's buttons.
    bits.kept = keep && !el.contains(document.activeElement);
    if (bits.kept) {
      spare.push(el);
      return;
    }
    el.remove();
    pool.push(el);
  }

  // Over the painter's deck a tile's own cards stay unseen until every one of them is in.
  // They change places with it all at once then, and no shadow falls twice.
  function deal(el) {
    const bits = parts.get(el);
    if (!bits.asked) return; // of the stack this element drew before
    const cards = bits.cards.slice(0, bits.frames.length);
    if (cards.every((card) => card.firstChild.complete)) el.classList.add("dealt");
  }

  // The prints behind the cover, or the one picture of them where there is no painter, and the
  // count on it, made the first time an element needs that many and recycled with it after that.
  function dress(el, count) {
    const bits = parts.get(el);
    if (!painter && !bits.deck) {
      bits.deck = decks.create();
      el.insertBefore(bits.deck.el, bits.photo);
    }
    while (painter && bits.cards.length < count) {
      const card = document.createElement("div");
      card.className = "print";
      card.hidden = true;
      const img = document.createElement("img");
      img.decoding = "async";
      img.draggable = false;
      img.fetchPriority = "low";
      img.addEventListener("load", () => {
        card.classList.add("in");
        deal(el);
      });
      img.addEventListener("error", () => deal(el));
      card.appendChild(img);
      el.insertBefore(card, el.firstChild); // each one deeper than the last
      card.style.setProperty("--deep", String(bits.cards.length + 1));
      bits.cards.push(card);
    }
    if (bits.tally) return;
    bits.tally = document.createElement("span");
    bits.tally.className = "tally-chip";
    bits.tally.textContent = "0";
    bits.photo.appendChild(bits.tally);
  }

  // Clear away the last stack's cards and count this one. Its own stay out of the page, and
  // untouched, until `askPeeks` wants them: styling five cards a tile is most of what a
  // fling would cost.
  function bindCards(el, item, frames, w, h, urgent) {
    const bits = parts.get(el);
    if (frames.length) dress(el, frames.length);
    el.classList.remove("dealt");
    bits.frames = painter ? frames : [];
    bits.w = w;
    bits.h = h;
    // This one is there from the start: a phone has nothing else to show a stack by.
    if (!painter && frames.length) bits.deck.show(frames, w, h, look, tint(item), urgent && !speed ? null : () => cardsAmong(Number(el.dataset.index)));
    for (const card of bits.cards) {
      if (card.hidden) continue;
      card.hidden = true;
      card.className = "print";
    }
    if (bits.tally) bits.tally.firstChild.data = String(item.n);
  }

  // `still` is whether the sheet is: a card rises into place then, and is simply there when
  // the sheet is moving, because every card on its way is styled again every frame. So is one
  // on a tile that never left the page, which would set off from where the last stack had it,
  // and one over the painter's deck, which is in its place already.
  function showCards(bits, still) {
    const spec = cards(look, bits.frames.length, bits.w, bits.h);
    bits.frames.forEach((frame, i) => {
      const card = bits.cards[i];
      card.dataset.id = String(frame.id);
      card.className = still ? "print" : "print prompt";
      card.style.setProperty("--rest", place(spec[i].rest));
      card.style.setProperty("--open", place(spec[i].open));
      card.hidden = false;
      card.firstChild.src = sliver(frame.s);
    });
  }

  // A larger picture over the thumbnail, on the tiles near the window that are too large for
  // theirs. The thumbnail stays under it, so the tile is never without a picture. With a
  // painter this waits until the sheet is slow enough to be looked at. Without one, as on a
  // phone, these are all there is to see while it moves, and the ones ahead are fetched then too.
  const dull = new Set(); // hashes that have no such picture
  const keepsakes = new Map(); // hash -> one that is ready, the longest unused first
  let sharpening = 0;

  const outgrown = (item, bits) => options.sharp && !dull.has(item.s)
    && outgrows(item, bits.w, bits.h, devicePixelRatio);

  function sharpen(top = origin(), vh = window.innerHeight) {
    if (!options.sharp || !active || zoom || (painter && speed >= PEEK_SPEED)) return;
    const lead = painter ? 0 : Math.min(vh, speed * LEAD_MS) * (upward ? -1 : 1);
    const near = [];
    for (const [index, el] of mounted) {
      const bits = parts.get(el);
      const item = items[index];
      if (!bits.edge && !outgrown(item, bits)) continue;
      const off = bits.y + bits.h / 2 - top - vh / 2;
      const away = Math.abs(off - lead) - bits.h / 2;
      const long = Math.max(bits.w, bits.h) * devicePixelRatio;
      if (bits.edge && away > vh * 2) {
        blunt(bits); // decoded, they are megabytes each
        reveal(el);
      } else if (edgeFor(long) > bits.edge && away < vh) near.push({ el, item, away, long });
    }
    near.sort((a, b) => a.away - b.away);
    for (const { el, item, long } of near.slice(0, SHARPENERS - sharpening)) focus(el, item.s, long);
  }

  // One that is there already, from before the sheet was zoomed in, stays until this is in.
  async function focus(el, s, long) {
    const bits = parts.get(el);
    const img = new Image();
    callOff(bits);
    bits.coming = img;
    const halted = new Promise((_, reject) => (bits.halt = reject));
    bits.edge = edgeFor(long);
    img.alt = "";
    img.draggable = false;
    img.src = large(s, long);
    sharpening++;
    try {
      const ready = img.decode().catch((err) => {
        if (bits.coming !== img || hosted || bits.edge === edgeFor(Infinity)) throw err;
        bits.edge = edgeFor(Infinity); // the one between is not made yet
        img.src = large(s);
        return img.decode();
      });
      await Promise.race([ready, halted]);
      if (bits.coming === img) clarify(bits, s, img);
    } catch {
      if (bits.coming === img) {
        bits.coming = null;
        if (!bits.sharp) {
          bits.edge = 0;
          dull.add(s);
        }
      }
    }
    reveal(el);
    sharpening--;
    sharpen(seen.top, seen.vh); // asking the page would have it laid out again, mid-scroll
  }

  // `img`, which is decoded, over the tile's thumbnail.
  function clarify(bits, s, img) {
    bits.sharp?.remove();
    bits.sharp = img;
    bits.coming = null;
    bits.img.after(img);
    keepsakes.delete(s);
    keepsakes.set(s, { img, edge: bits.edge });
    if (keepsakes.size > KEEPSAKES) keepsakes.delete(keepsakes.keys().next().value);
  }

  // Call off the request for a larger picture. Chrome can leave the `decode` of one waiting for
  // ever, and it would go on counting as one of the `SHARPENERS`.
  function callOff(bits) {
    bits.coming?.removeAttribute("src");
    bits.coming = null;
    bits.halt?.();
  }

  function blunt(bits) {
    bits.sharp?.remove();
    callOff(bits);
    bits.sharp = null;
    bits.edge = 0;
  }

  // Whether the tile is seen, or the painter's picture under it still. That one is the better
  // of the two while the tile has only a thumbnail that is too small for it.
  function reveal(el) {
    const bits = parts.get(el);
    const item = items[Number(el.dataset.index)];
    if (!item || !bits.thumbed) return;
    const waits = !bits.sharp && el.classList.contains("backed") && painter?.clear(item.s)
      && outgrown(item, bits);
    el.classList.toggle("loaded", !waits);
  }

  // Tell the painter which photographs are, or may soon be, too large for its small pictures.
  let toldAt = null; // {top, tall, still, count} when it last was
  let resting = 0;
  function closeUp(top, vh) {
    if (!painter) return;
    const still = speed === 0;
    clearTimeout(resting);
    if (!still) {
      resting = setTimeout(() => {
        if (!active || zoom) return;
        speed = 0;
        closeUp(origin(), window.innerHeight);
      }, PEEK_REST_MS);
    }
    const same = toldAt && toldAt.tall === tall && toldAt.still === still && toldAt.count === rows.length;
    if (same && Math.abs(toldAt.top - top) < vh / 4) return;
    toldAt = { top, tall, still, count: rows.length };
    const way = upward ? -1 : 1;
    const middle = top + vh / 2 + speed * LEAD_MS * way;
    const [above, below] = upward ? [CLOSE_AHEAD, CLOSE_BEHIND] : [CLOSE_BEHIND, CLOSE_AHEAD];
    const span = visibleRows(rows, middle - vh * (0.5 + above), middle + vh * (0.5 + below));
    if (!span) return painter.want([]);
    const near = [];
    for (let r = span[0]; r <= span[1]; r++) {
      const row = rows[r];
      const off = (row.top + row.height / 2 - middle) * way;
      // What is behind matters less than what is as far ahead.
      near.push({ row, away: off < 0 ? -off * 2 : off });
    }
    near.sort((a, b) => a.away - b.away);
    const out = [];
    for (const { row } of near) {
      for (const { index, w } of rowBoxes(row, items, width, look)) {
        const wanted = outsized(Math.max(w, row.height) * devicePixelRatio);
        if (wanted || (still && out.length < CLOSE_NEAREST)) out.push(items[index].s);
      }
    }
    painter.want(out);
  }

  const place = ({ y, s }) => `translateY(${y.toFixed(2)}px) scale(${s.toFixed(4)})`;

  // Ask for the pictures behind the covers near the window.
  let peekTimer = 0;
  function askPeeks(from = origin()) {
    clearTimeout(peekTimer);
    peekTimer = 0;
    if (look === "plain" || !active || !painter) return;
    const vh = window.innerHeight;
    const top = from - vh / 2;
    const span = visibleRows(rows, top, top + vh * 2);
    if (!span) return;
    for (let index = rows[span[0]].from; index < rows[span[1]].to; index++) {
      const bits = parts.get(mounted.get(index));
      if (!bits || bits.asked) continue;
      bits.asked = true;
      if (!bits.frames.length) continue;
      const backed = mounted.get(index).classList.contains("backed");
      showCards(bits, speed === 0 && !bits.kept && !backed && inView.has(index));
    }
  }

  let lastY = 0;
  let lastAt = 0;
  let speed = 0; // px per ms
  let seen = { top: 0, vh: window.innerHeight }; // the window, as last rendered
  function pacePeeks({ top, vh }) {
    if (speed < PEEK_SPEED) {
      askPeeks(top);
      sharpen(top, vh);
    } else {
      if (!painter) sharpen(top, vh);
      clearTimeout(peekTimer);
      peekTimer = setTimeout(() => {
        speed = 0;
        askPeeks();
        sharpen();
      }, PEEK_REST_MS);
    }
  }

  function mount(index, x, y, w, h, urgent) {
    let el = mounted.get(index);
    const item = items[index];
    if (adrift.delete(index)) {
      const bits = parts.get(el);
      bits.w = w;
      bits.h = h;
      bits.deck?.resize(w, h);
      if (!el.classList.contains("loaded")) pending.push(index);
    }
    if (!el) {
      const frames = behind(look, item);
      el = acquire(frames.length > 0);
      el.dataset.index = String(index);
      const img = parts.get(el).img;
      bindCards(el, item, frames, w, h, urgent);
      // Before the src, because the hint is read when the request is created and
      // ignored afterwards — which also means it only ever decides the order
      // *within* a freshly built window: a reset, a screen change, a first paint,
      // where 23 visible tiles and 57 prefetched ones are queued in one go and
      // have to share six connections. During steady scrolling every tile enters
      // through the prefetch band and they are all "low", which is the same
      // ordering they would have had anyway.
      img.fetchPriority = urgent ? "high" : "low";
      // The last picture's `load` may have come after the tile was released.
      el.classList.remove("loaded", "missing");
      img.src = thumb(item.s);
      if (img.complete && img.naturalWidth) {
        parts.get(el).thumbed = true; // it was in already: no frame without it
        el.classList.add("loaded");
      }
      // The painter's picture shows through until the photograph is in. Without one, a
      // placeholder, deliberately not decoded here. See drainPlaceholders.
      const backed = painter?.has(item.s) ?? false;
      el.classList.toggle("backed", backed);
      const kept = outgrown(item, parts.get(el)) ? keepsakes.get(item.s) : null;
      if (kept && !kept.img.isConnected && kept.edge >= edgeFor(Math.max(w, h) * devicePixelRatio)) {
        parts.get(el).edge = kept.edge;
        clarify(parts.get(el), item.s, kept.img);
      }
      if (!backed) pending.push(index);
      if (options.fill) options.fill(el, item);
      wash(el);
      if (!el.isConnected) canvas.appendChild(el);
      mounted.set(index, el);
    }
    parts.get(el).y = y;
    el.style.width = w + "px";
    el.style.height = h + "px";
    el.style.transform = "translate(" + x + "px," + y + "px)";
  }

  // A stack that is selected is, cards and all.
  function wash(el) {
    parts.get(el).deck?.wash(el.dataset.selected === "on" && canvas.classList.contains("selecting"));
  }

  // The flat colour the painter gives a photograph whose picture has not come.
  function tint(item) {
    if (item.tint === undefined) item.tint = item.th ? options.average(item.th) : null;
    return item.tint;
  }

  function placeholder(el, item) {
    if (!item.th) return;
    if (item.url === undefined) item.url = options.thumbHash(item.th);
    if (item.url) parts.get(el).photo.style.backgroundImage = "url(" + item.url + ")";
  }

  // Never inside `mount`: every request in a fresh window would wait on the decodes ahead
  // of it. A frame later a warm cache has already fired `load`, and then there is nothing
  // to decode. What is in the window goes first, and a frame spends only `PLACEHOLDER_MS`,
  // so a fling cannot be held up by placeholders for tiles it has already passed.
  function drainPlaceholders() {
    placeholderFrame = 0;
    const until = performance.now() + PLACEHOLDER_MS;
    const owed = [];
    for (const index of pending) {
      const el = mounted.get(index);
      // Released while it waited, or the real image got there first.
      if (el && !el.classList.contains("loaded")) owed.push(index);
    }
    owed.sort((a, b) => Number(inView.has(b)) - Number(inView.has(a)));
    let done = 0;
    while (done < owed.length && performance.now() < until) {
      const index = owed[done++];
      placeholder(mounted.get(index), items[index]);
    }
    pending.length = 0;
    for (const index of owed.slice(done)) pending.push(index);
    if (pending.length) placeholderFrame = requestAnimationFrame(drainPlaceholders);
  }

  // ------------------------------------------------------------- headings

  const named = new Map(); // index in `heads` -> element
  const nameless = []; // elements to use again
  let headSpan = ""; // which are up

  // Put up the headings a window either side of this one. Not with the tiles, which wait for
  // the sheet to slow: the painter draws no words, and a day going past without its name is
  // the moment the name is wanted. There are a few to a window, so it costs next to nothing.
  function renderHeads(top, vh) {
    const span = heads.length ? visibleRows(heads, top - vh, top + vh * 2) : null;
    const now = span ? span.join() : "";
    if (now === headSpan) return;
    headSpan = now;
    for (const [index, el] of named) {
      if (span && index >= span[0] && index <= span[1]) continue;
      named.delete(index);
      el.remove();
      nameless.push(el);
    }
    for (let index = span?.[0] ?? 0; span && index <= span[1]; index++) {
      if (named.has(index)) continue;
      const head = heads[index];
      const el = nameless.pop() ?? options.makeHead();
      el.dataset.head = String(index);
      setHead(el, head);
      canvas.appendChild(el);
      named.set(index, el);
    }
  }

  function setHead(el, head) {
    el.style.width = head.w + "px";
    el.style.height = head.height + "px";
    el.style.transform = "translate(" + head.x + "px," + head.top + "px)";
    options.fillHead(el, head, head.part ? [] : dayItems(head.at));
  }

  function dropHeads() {
    for (const el of named.values()) {
      el.remove();
      nameless.push(el);
    }
    named.clear();
    heads.length = 0;
    headSpan = "";
  }

  // What has been read of the day that starts at `at`.
  function dayItems(at) {
    let end = at + 1;
    while (end < items.length && !startsDay(items, end, order)) end++;
    return items.slice(at, end);
  }

  let nearFrom = 0; // where the reader was when `nextNear` last took its bearings
  const adrift = new Set(); // the indices of tiles that are still where they were at another size
  const inView = new Set(); // the indices whose rows cross the window, as last rendered

  let filling = 0;
  let settling = 0;

  // The tiles a render still owes, a few milliseconds of them at a time. Those in the window
  // are all placed at once if there is nothing under them to look at.
  function fill(span, y, whole) {
    cancelAnimationFrame(filling);
    filling = 0;
    const until = whole ? Infinity : performance.now() + FILL_MS;
    const lo = rows[span[0]].from;
    const hi = rows[span[1]].to;
    const gone = [];
    for (const index of mounted.keys()) if (index < lo || index >= hi) gone.push(index);
    // What is in the window, then onwards the way the reader is going, then behind.
    const order = [];
    for (let r = span[0]; r <= span[1]; r++) order.push(r);
    const vh = window.innerHeight;
    const crosses = (row) => row.top < y + vh && row.top + row.height > y;
    const rank = (row) => (crosses(row) ? 0 : row.top < y === upward ? 1 : 2);
    order.sort((a, b) => rank(rows[a]) - rank(rows[b]) || (upward ? b - a : a - b));
    inView.clear();
    for (const r of order) {
      if (!crosses(rows[r])) break;
      for (let i = rows[r].from; i < rows[r].to; i++) inView.add(i);
    }
    let late = false;
    let placed = 0;
    const bare = !painted(y, vh); // nothing to look at until the tiles in the window are up
    for (const r of order) {
      const row = rows[r];
      // Rows never change, but for the size of all of them.
      if (!adrift.size && mounted.has(row.from) && mounted.has(row.to - 1)) continue;
      if (!(bare && crosses(row)) && until < Infinity) {
        if ((late = placed++ >= FILL_ROWS || performance.now() > until)) break;
      }
      // Their elements are wanted again on the next line.
      for (let i = row.from; i < row.to && gone.length; i++) {
        const index = gone.pop();
        release(index, mounted.get(index), true);
      }
      placeRow(row, crosses(row));
    }
    for (const el of spare) el.remove();
    pool.push(...spare.splice(0));
    while (gone.length && !(late ||= performance.now() > until)) {
      const index = gone.pop();
      release(index, mounted.get(index));
    }
    if (late) filling = requestAnimationFrame(() => render());
    if (pending.length && !placeholderFrame) {
      placeholderFrame = requestAnimationFrame(drainPlaceholders);
    }
  }

  function placeRow(row, urgent) {
    for (const box of rowBoxes(row, items, width, look)) {
      mount(box.index, box.x, row.top + box.dy, box.w, row.height - box.dy, urgent);
    }
  }

  // Draw the sheet where the window now is. While it is moving fast the painter does that
  // alone, if it has the pictures, and the tiles follow when it slows.
  //
  // The window is measured once, before any tile moves. Asking for `scrollY` or
  // `offsetTop` after that makes the browser lay the page out again on the spot.
  function render(whole = false) {
    if (!active || zoom) return;
    const vh = window.innerHeight;
    const y = window.scrollY;
    const top = y - canvas.offsetTop;
    const now = performance.now();
    seen = { top, vh };
    if (y !== lastY) {
      upward = y > 0 && y < lastY;
      const took = Math.max(1, now - lastAt);
      speed += (Math.abs(y - lastY) / took - speed) * (1 - Math.exp(-took / PACE_MS));
      lastY = savedY = y;
      lastAt = now;
    } else if (now - lastAt >= PEEK_REST_MS) speed = 0;
    painter?.paint({
      rows, items, width, look, top, upward, vh, whole: nextTop,
      between: (a, b) => visibleRows(rows, a, b),
    });
    closeUp(top, vh);
    renderHeads(top, vh);
    const drawn = painted(top, vh);
    const above = drawn ? BACKED_MARGIN : upward ? AHEAD : BEHIND;
    const below = drawn ? BACKED_MARGIN : upward ? BEHIND : AHEAD;
    const span = visibleRows(rows, top - vh * above, top + vh * (1 + below));
    if (!span) return;
    if (y !== nearFrom) {
      nearFrom = y;
      nearAt = upward ? Math.max(0, rows[span[0]].from - NEAR_BACK) : rows[span[0]].from;
    }
    clearTimeout(settling);
    if (!whole && speed >= PEEK_SPEED && drawn) {
      clearTimeout(peekTimer);
      settling = setTimeout(render, PEEK_REST_MS);
      return;
    }
    if (speed) dealAhead(span, vh);
    fill(span, top, whole);
    runOn(span, vh);
    if (!speed) dealAhead(span, vh);
    pacePeeks(seen);
  }

  // Fetch the small pictures that a fast scroll is coming to, before it is time for their tiles.
  const runway = new Map(); // hash -> its picture, the first asked for first
  function runOn(span, vh) {
    if (painter || !options.readAhead || speed < PEEK_SPEED) return;
    const way = upward ? -1 : 1;
    const far = Math.min(speed * RUNWAY_MS, vh * RUNWAY);
    const first = rows[upward ? span[0] : span[1]];
    for (let r = (upward ? span[0] : span[1]) + way; rows[r]; r += way) {
      if (Math.abs(rows[r].top - first.top) > far) break;
      for (let i = rows[r].from; i < rows[r].to; i++) {
        const { s } = items[i];
        if (runway.has(s)) continue;
        const img = new Image();
        img.fetchPriority = "low";
        img.src = thumb(s);
        runway.set(s, img);
      }
    }
    for (const [s, img] of runway) {
      if (runway.size <= RUNWAY_KEEP) break;
      if (!img.complete) img.removeAttribute("src");
      runway.delete(s);
    }
  }

  let ranTo = -1; // the last row there were tiles for when the cards were asked for

  // The cards of the tiles that are fetched with this one's. The same ones every time, so that
  // on the next visit the browser has the answer already.
  function cardsAmong(index) {
    const from = index - (index % CARDS_OF);
    return items.slice(from, from + CARDS_OF).flatMap((item) => behind(look, item).map(({ s }) => s));
  }

  // Fetch the cards behind the covers round about, still or not. They are small, and a stack
  // whose cover is in and whose cards are not is seen to be.
  function dealAhead(span, vh) {
    if (painter || !options.readAhead || look === "plain") return;
    const edge = upward ? span[0] : span[1];
    if (edge === ranTo) return;
    ranTo = edge;
    const groups = (windows) => {
      const [a, b] = visibleRows(rows, seen.top - vh * windows, seen.top + vh * (1 + windows)) ?? span;
      return [Math.floor(rows[a].from / CARDS_OF), Math.ceil(rows[b].to / CARDS_OF)];
    };
    const [from, to] = groups(CARDS_BEYOND);
    const close = groups(CARDS_CLOSE);
    const here = Math.floor(rows[edge].from / CARDS_OF);
    const lists = [];
    for (let k = from; k < to; k++) {
      const off = (k - here) * (upward ? -1 : 1);
      // What is behind is mostly in, and matters less than what is as far ahead.
      lists.push({ k, away: off < 0 ? -off * 2 : off, close: k >= close[0] && k < close[1] });
    }
    lists.sort((a, b) => a.away - b.away);
    lists.length = Math.min(lists.length, CARDS_MOST);
    decks.ahead(lists.map(({ k, close }) => ({ list: cardsAmong(k * CARDS_OF), close })), speed > 0);
  }

  // Whether the painter has the pictures for nearly everything in the window.
  function painted(top, vh) {
    const span = painter && visibleRows(rows, top, top + vh);
    if (!span) return false;
    const from = rows[span[0]].from;
    const to = rows[span[1]].to;
    let bare = 0;
    for (let i = from; i < to; i++) if (!painter.has(items[i].s)) bare++;
    return bare <= (to - from) * 0.1;
  }

  // ------------------------------------------------------------- paging

  // True while the laid-out content ends within the prefetch margin of the
  // viewport. One 500-row page does not always fill a tall window plus 1000px,
  // and waiting for an intersection event that will never fire again stalls the
  // sheet one page short — permanently.
  function needsMore(top = origin()) {
    // Without this guard an unpacked layout keeps its empty nextTop forever, and
    // the fill loop below would page the entire corpus into memory in one go.
    if (width <= 0 || !active) return false;
    return nextTop - (top + window.innerHeight) < PREFETCH_PX;
  }

  function wantsRest() {
    return options.readAhead && active && width > 0 && !ended() && items.length < READ_AHEAD_ROWS;
  }

  // What is done with nothing asked for: the rest of the pages, and once those are in, the
  // rest of the pictures. In that order, because the server is one Python process and warming beside
  // a page read makes the page take five times as long.
  function goOn() {
    if (wantsRest()) loadNext(true);
    else if (painter) painter.load(); // and then `warmAll`, for any it has no picture of
    else warmAll();
  }

  function warmAll() {
    for (let i = 0; i < WARMERS; i++) warmOn();
  }

  // The read that is running, kept so it can be waited on. `walkTo` steps past
  // the end of what has been paged in and has to wait for the page that brings
  // the tile it wants; a `loadNext` that returns at once while a page is already
  // in flight cannot be awaited in a loop without spinning. So the guard and the
  // reading are separate, and the guard hands back the promise of the read that
  // is already going.
  let reading = Promise.resolve();

  function loadNext(quiet = false) {
    if (inflight || ended() || regrouping) return reading;
    inflight = true;
    reading = readPages(quiet);
    return reading;
  }

  // How many rows the view has and, stacked, the photographs behind them. Triage's page
  // carries neither: see `setTotal`.
  function size(body) {
    if (typeof body.stacks === "number") {
      total = body.stacks;
      tiles = typeof body.total === "number" ? body.total : null;
      stacked = body.stacked ?? null;
    } else if (typeof body.total === "number") {
      total = body.total;
    }
  }

  // Put one page of the view on the sheet.
  function take(body, quiet) {
    if (cursor === null) folds = body.parts ?? null;
    admit(body.photos);
    cursor = body.next;
    exhausted = cursor === null; // an explicit end, not len < limit
    size(body);
    pack(ended());
    painter?.spoil();
    render();
    painter?.load(); // what is around the reader, before the rest of the pages
    onState({ loading: !quiet, count: items.length, exhausted: ended(), total, tiles, stacked });
  }

  // The first page of another view, and the pictures of its first window, before anything of the
  // one that is up goes. That one can be scrolled and opened meanwhile, and reads no more pages.
  async function turnOver() {
    const mine = generation;
    const next = turning;
    let failed = false;
    onState({ loading: true, exhausted: false });
    try {
      const body = await options.fetchPage(null);
      if (mine !== generation) return;
      const first = [];
      stackRows(first, body.photos, 0, width, body.next === null, look, next.order, next.beside, tall);
      const deep = first.findIndex((row) => row.top > window.innerHeight - canvas.offsetTop);
      const seen = body.photos.slice(0, first[deep < 0 ? first.length - 1 : deep]?.to ?? 0);
      await picturesOf(seen, next.pictures);
      if (mine !== generation) return;
      clear(next.order, next.beside);
      take(body, false);
    } catch (err) {
      failed = true;
      if (mine !== generation) return;
      clear(next.order, next.beside); // or the header would name one view over another's photographs
      onState({ error: String(err) });
    } finally {
      if (mine === generation) {
        inflight = false;
        onState({ loading: false, count: items.length, exhausted: ended(), total, tiles, stacked });
        if (!failed && !ended() && needsMore()) loadNext();
        else if (!failed) goOn();
      }
    }
  }

  // Have the small pictures of these ready to draw. `pictures` holds on to them, so that a tile
  // which asks for one of them has it at once.
  function picturesOf(list, pictures) {
    const ready = list.filter(({ s }) => !painter?.has(s)).map(({ s }) => {
      const img = new Image();
      pictures.push(img);
      img.fetchPriority = "high";
      img.src = thumb(s);
      return img.decode().catch(() => {}); // the tile will say that it is missing
    });
    if (!painter) ready.push(decks.ready(list.flatMap((item) => behind(look, item).map(({ s }) => s))));
    return Promise.race([Promise.all(ready), new Promise((done) => setTimeout(done, TURN_MS))]);
  }

  // Nothing of the view that is up, and the next one's page still to come.
  function clear(sorted, aside) {
    turning = null;
    endZoom();
    order = sorted;
    beside = aside;
    for (const [index, el] of Array.from(mounted)) release(index, el);
    decks.ahead([]);
    ranTo = -1;
    items.length = 0;
    waiting.length = 0;
    upto = 0;
    folds = null;
    options.folded?.(null, null);
    rows.length = 0;
    dropHeads();
    pending.length = 0;
    packed = 0;
    nextTop = 0;
    held = poised = null;
    cursor = null;
    // A new predicate is a new answer and therefore a new size. Keeping the
    // old one would reserve the previous screen's height for this one.
    total = null;
    tiles = null;
    stacked = null;
    exhausted = false;
    canvas.style.height = "0px";
    painter?.spoil();
    savedY = 0;
    if (active) window.scrollTo(0, 0); // otherwise the page is another sheet's
  }

  // `quiet` for the background read, which nobody is waiting on.
  async function readPages(quiet) {
    const mine = generation;
    let failed = false;
    onState({ loading: !quiet, count: items.length, exhausted: ended(), total, tiles, stacked });
    try {
      do {
        const body = await options.fetchPage(cursor);
        // A reset landed while this was in flight. Its rows belong to a
        // predicate nobody is looking at any more.
        if (mine !== generation) return;
        take(body, quiet);
      } while (!ended() && needsMore());
    } catch (err) {
      failed = true; // the next scroll asks again; a loop would hammer a server that is down
      if (mine === generation) onState({ error: String(err) });
    } finally {
      if (mine === generation) {
        inflight = false;
        onState({ loading: false, count: items.length, exhausted: ended(), total, tiles, stacked });
        if (!failed) goOn();
      }
    }
  }

  /** Bring out the next part that is folded away. */
  function unfold() {
    if (!waiting.length) return;
    finishZoom();
    upto = partOf(waiting[0]);
    admit(waiting.splice(0));
    pack(ended());
    painter?.spoil();
    render();
    onState({ count: items.length, exhausted: ended() });
    if (needsMore()) loadNext();
    else goOn();
  }

  // ------------------------------------------------------------- warming

  // Every thumbnail the painter has no picture of, fetched into the browser's cache while
  // no page is being read: onwards from the reader first, then back round to the start. The URL is a
  // content hash served `immutable`, so what is fetched once is not asked for again.
  const warm = new Set(); // hashes fetched, or on their way
  let warmers = 0;
  let nearAt = 0;

  // The next hash `seek` finds in an item, onwards from the reader. It looks in the same item
  // again the next time, because a stack has several.
  function nextNear(seek) {
    for (let tried = 0; tried < items.length; tried++) {
      if (nearAt >= items.length) nearAt = 0;
      const s = seek(items[nearAt]);
      if (s) return s;
      nearAt++;
    }
    return null;
  }

  const nextCold = () => nextNear(({ s }) => (warm.has(s) || painter?.has(s) ? null : s));

  // What the painter fetches next: every cover before any card, which has its cover's
  // picture to stand in for it.
  function nextPictures(most) {
    const out = new Set();
    const lacks = ({ s }) => !out.has(s) && !painter.asked(s);
    const cover = (item) => (lacks(item) ? item.s : null);
    const card = (item) => behind(look, item).find(lacks)?.s;
    for (const seek of [cover, card]) {
      for (let s; out.size < most && (s = nextNear(seek)); ) out.add(s);
    }
    return [...out];
  }

  async function warmOn() {
    if (!options.readAhead || options.sparing || warmers >= WARMERS) return;
    warmers++;
    let failures = 0;
    for (let s; active && !inflight && failures < 3 && (s = nextCold()) !== null; ) {
      warm.add(s);
      try {
        const answer = await fetch(thumb(s), { priority: "low" });
        await answer.arrayBuffer(); // unread, it is not cached
        failures = 0;
      } catch {
        // Chrome cancels one now and then. Three in a row is a server that has gone away,
        // and the next page read starts this again.
        failures++;
        warm.delete(s);
        await new Promise((done) => setTimeout(done, 1000));
      }
    }
    warmers--;
  }

  // ------------------------------------------------------------- events

  let frame = 0;
  function onScroll() {
    if (!active) return;
    savedY = window.scrollY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const top = origin();
      render();
      // A drag held still while the wheel scrolls is still growing its box: the
      // anchor is a point on the sheet and the sheet has moved under the hand.
      if (drag) trackSweep();
      if (needsMore(top)) loadNext();
    });
  }

  // Pack everything again, keeping the reader where they were: a tile that was in view
  // stays at the height in the window it was at. `relist` may change the items first, and
  // then the tile that moved least in the order is the one held still.
  //
  // Otherwise it is the first whole row's, and the same one for as long as they have not
  // scrolled since: zooming out for a look and back in ends where it began.
  let held = null; // {anchor, y}

  // The tiles in the window, by where they are in it.
  function tilesShown() {
    const span = visibleRows(rows, origin(), origin() + window.innerHeight);
    const seen = [];
    if (span) {
      for (const row of rows.slice(span[0], span[1] + 1)) {
        for (let i = row.from; i < row.to; i++) {
          seen.push({ id: items[i].id, at: i, offset: row.top - origin() });
        }
      }
    }
    return seen;
  }

  // What to hold still when the stacks change: the same photograph again if the reader has
  // not scrolled since the last time, so that a look at another setting and back ends where
  // it began. Otherwise any in the window that the header is not covering.
  function keepers() {
    if (held?.y === window.scrollY) return [held.anchor];
    const seen = tilesShown();
    const whole = seen.filter((one) => one.offset >= canvas.offsetTop);
    return whole.length ? whole : seen;
  }

  function repack(relist, keep = null) {
    endZoom();
    poised = toldAt = null;
    const seen = keep ?? tilesShown();
    // Without a painter the tiles are all there is to look at, so one that is on the screen keeps
    // its picture, however large that is, until a larger one is in.
    const stay = !painter && !relist && look === worn;
    worn = look;
    for (const [index, el] of Array.from(mounted)) {
      if (stay && !el.classList.contains("backed")) adrift.add(index);
      else release(index, el);
    }
    rows.length = 0;
    dropHeads();
    pending.length = 0;
    packed = 0;
    nextTop = 0;
    painter?.spoil();
    const whole = seen.find((one) => one.offset >= canvas.offsetTop) ?? seen[0];
    let anchor = held && held.y === window.scrollY ? held.anchor : whole;
    if (relist) {
      relist();
      const now = new Map(items.flatMap((item, at) => (item.m ?? [item]).map((one) => [one.id, at])));
      const moved = seen
        .filter((one) => now.has(one.id))
        .map((one) => ({ ...one, at: now.get(one.id), by: Math.abs(now.get(one.id) - one.at) }));
      anchor = moved.reduce((a, b) => (b.by < a.by ? b : a), moved[0]);
    }
    pack(ended());
    const target = anchor && rows.find((row) => row.to > anchor.at);
    // At the top of the page there is nothing to hold still, and the lead changes.
    if (target && window.scrollY > 0) {
      window.scrollTo(0, target.top + canvas.offsetTop - anchor.offset);
      held = { anchor, y: window.scrollY };
    } else held = null;
    render(true);
    for (const index of adrift) release(index, mounted.get(index));
    options.laid?.();
    if (needsMore()) loadNext();
  }

  // ------------------------------------------------------------- zooming

  // Going from one size to another: `glide.js` says how, and the painter alone draws it, each
  // frame, while the tiles are hidden. The rows here are still the old size's until it is over.
  //
  // `a` is the arrangement it is coming from and `b` the one it is going to, if it is between
  // two: each what `stackRows` makes of the sheet at one size, and kept in `views`. `ahead` is
  // the pair after them, made ready a part a frame, because all of it at once is a frame's worth.
  //
  // Nothing here may ask the page where anything is once a heading has moved: the browser
  // would lay all of it out again to answer. So `head`, the room above the sheet, is kept.
  let zoom = null;
  let poised = null; // {anchor, y}: as `held`, for the next zoom

  const canZoom = () => active && painter !== null && painted(origin(), window.innerHeight);

  // Say where an arrangement is held.
  function hold(view, anchor) {
    const row = view.rows.find((one) => one.to > anchor.at) ?? view.rows[view.rows.length - 1];
    view.middle = anchor.at < 0 ? 0 : row.top + row.height / 2;
    return view;
  }

  // How tall the photographs that are in the window in one arrangement are at any size.
  function talls(view) {
    const top = -panOf(view);
    const span = visibleRows(view.rows, top, top + window.innerHeight) ?? [0, 0];
    const { from } = view.rows[span[0]];
    const { to } = view.rows[span[1]];
    return (size) => meanHeight(arranged(size).rows, from, to);
  }

  function arranged(size) {
    let view = zoom.views.get(size);
    if (view) return view;
    view = size === zoom.began ? { rows, packed } : { rows: [] };
    view.packed ??= stackRows(view.rows, items, 0, width, ended(), look, order, beside, size);
    const last = view.rows[view.rows.length - 1];
    Object.assign(view, { size, items, width, look, whole: last.top + last.height + GAP });
    zoom.views.set(size, hold(view, zoom.anchor));
    return view;
  }

  // The photograph nearest the middle of the window keeps its height there, or at the top of
  // the page the top does. The same one again if the reader has not scrolled since the last
  // zoom, so that out for a look and back in ends where it began.
  function takeAnchor() {
    const y = window.scrollY;
    if (!zoom && poised?.y === y) return poised.anchor;
    if (y <= 0) return { at: -1, y: canvas.offsetTop };
    const middle = (canvas.offsetTop + window.innerHeight) / 2;
    const [r] = visibleRows(rows, origin() + middle, origin() + middle);
    const off = (box) => Math.abs(box.x + box.w / 2 - width / 2);
    const { index } = rowBoxes(rows[r], items, width, look).reduce((a, b) => (off(b) < off(a) ? b : a));
    return { at: index, y: rows[r].top + rows[r].height / 2 - origin() };
  }

  function zoomTo(size) {
    const now = performance.now();
    if (!zoom) {
      const anchor = takeAnchor();
      const head = canvas.offsetTop;
      zoom = {
        began: tall, views: new Map(), a: null, b: null, near: null, ahead: null,
        anchor, size: tall, speed: 0, y: window.scrollY, since: 0, dragged: false, then: now, head,
        foot: document.documentElement.scrollHeight - head - canvas.offsetHeight,
        signs: [], frame: requestAnimationFrame(glide),
      };
      zoom.a = arranged(tall);
      clearTimeout(settling);
      clearTimeout(peekTimer);
      cancelAnimationFrame(filling);
    }
    // A drag is a run of these. One after a rest was pressed or typed, or begins a drag.
    zoom.dragged = now - zoom.since < STILL_MS;
    zoom.since = now;
    asked = size;
    tall = settled(size);
  }

  // Where the top of an arrangement is, below the window's.
  const panOf = (view) => pan({
    middle: view.middle, y: zoom.anchor.y, whole: view.whole,
    head: zoom.head, foot: ended() ? zoom.foot : Infinity, vh: window.innerHeight,
  });

  // Move the size on, and say which two arrangements it is between and how far.
  function advance(now) {
    const held = zoom.dragged && now - zoom.since < STILL_MS;
    let goal = held ? asked : tall;
    if (zoom.b && !held) {
      // Let go between two that are not next to one another: to the one that looks more like
      // where it is to rest, and there from that.
      const { a: { size: a }, b: { size: b } } = zoom;
      if (goal > Math.min(a, b) && goal < Math.max(a, b)) {
        const seen = talls(zoom.a);
        goal = between(seen(tall), seen(a), seen(b)) < 0.5 ? a : b;
      }
    }
    // A long frame is not made up for in one leap.
    Object.assign(zoom, follow(zoom, goal, Math.min(40, now - zoom.then), held), { then: now });
    for (;;) {
      if (!zoom.b) {
        const { size, a } = zoom;
        if (size === a.size) return 0;
        const target = size > a.size ? Math.max(size, goal) : Math.min(size, goal);
        const to = onward(a.size, target, held ? talls(a) : null);
        if (to === null) return 0;
        zoom.b = arranged(to);
      }
      const turn = between(zoom.size, zoom.a.size, zoom.b.size);
      if (turn > 0 && turn < 1) return turn;
      if (turn >= 1) zoom.a = zoom.b;
      zoom.b = null;
    }
  }

  function glide() {
    const now = performance.now();
    const vh = window.innerHeight;
    const y = window.scrollY;
    if (Math.abs(y - zoom.y) > vh) {
      // Sent somewhere else, by the years or a key, in the page as it was: hold what is there.
      zoom.anchor = takeAnchor();
      for (const view of zoom.views.values()) hold(view, zoom.anchor);
      zoom.near = zoom.ahead = null;
    } else if (y !== zoom.y) {
      // The wheel still scrolls: the photograph held goes with it.
      zoom.anchor = { ...zoom.anchor, y: zoom.anchor.y - (y - zoom.y) };
    }
    zoom.y = y;
    const turn = advance(now);
    const { a } = zoom;
    const b = zoom.b ?? a;
    const pans = [a, b].map(panOf);
    const fits = (near) => near?.a === a && near.b === b
      && near.spans.every(([from, to], i) => -pans[i] >= from && vh - pans[i] <= to);
    if (!fits(zoom.near)) {
      zoom.near = fits(zoom.ahead) ? zoom.ahead : lookAround(a, b, vh);
      zoom.ahead = null;
      closeUpOn(zoom.near, vh);
      putSigns();
    } else if (zoom.b) lookAhead(vh);
    const { near } = zoom;
    const top = y - zoom.head;
    canvas.classList.add("zooming");
    painter.glide(near, pans.map((pan, i) => pan + near.down[i]), turn, { width, top, vh });
    placeSigns(pans, turn, top);
    if (!zoom.b && zoom.size === tall && now - zoom.since > REST_MS) land();
    else zoom.frame = requestAnimationFrame(glide);
  }

  // The photographs and the headings that will be seen from here on, and some to spare.
  function lookAround(a, b, vh) {
    const spare = vh * 0.4;
    const spans = [a, b].map(panOf).map((pan) => [-pan - spare, vh - pan + spare]);
    const near = join(a, b, spans[0], spans[1]);
    const signs = signsOf(b, 1, near);
    if (a !== b) signs.push(...signsOf(a, 0, near));
    return { a, b, near, items, look, down: spans.map(([from]) => from), spans, signs };
  }

  // Every photograph that is `outsized` in either arrangement, from the middle of the window out.
  function closeUpOn(near, vh) {
    const [{ down }, middle] = [near, vh / 2 + vh * 0.4];
    const out = [];
    for (const { index, a, b } of near.near) {
      if (!outsized(Math.max(a.w, a.h, b.w, b.h) * devicePixelRatio)) continue;
      out.push({ s: items[index].s, away: Math.abs(b.y + b.h / 2 - down[1] - middle) });
    }
    toldAt = null;
    painter.want(out.sort((a, b) => a.away - b.away).map(({ s }) => s));
  }

  // The same for the two arrangements after these, if it goes on as it is going.
  function lookAhead(vh) {
    if (zoom.ahead) return;
    const { a, b } = zoom;
    const target = b.size > a.size ? Infinity : 0;
    let fresh = false;
    const seen = talls(b);
    const next = onward(b.size, target, (size) => {
      if (zoom.views.has(size)) return seen(size);
      if (fresh) return target; // one a frame: say it will do, and ask again in the next
      fresh = true;
      return seen(size);
    });
    if (next !== null && !fresh) zoom.ahead = lookAround(b, arranged(next), vh);
  }

  function putSigns() {
    for (const { el } of zoom.signs) el.remove();
    zoom.signs = zoom.near.signs;
    canvas.append(...zoom.signs.map(({ el }) => el));
  }

  // The headings of one arrangement. Each goes with the photograph its day starts with, and
  // stays the size it is: they are page text, and the photographs are what is being enlarged.
  function signsOf(view, which, near) {
    const boxes = new Map();
    for (const one of near) {
      // One that is in both has the same name in both, so the second speaks for the two.
      if (which ? one.only >= 0 : one.only < 0) boxes.set(one.index, one);
    }
    const signs = [];
    if (!boxes.size) return signs;
    const last = Math.max(...boxes.keys());
    const first = Math.min(...boxes.keys());
    const shown = view.rows.filter((row) => row.to > first && row.from <= last);
    for (const head of shown.flatMap((row) => headings(row, items, width, look))) {
      const box = boxes.get(head.at);
      if (!box) continue;
      const el = options.makeHead();
      el.classList.add("adrift");
      setHead(el, head);
      const own = which ? box.b : box.a;
      if (head.part) el.style.width = head.w + "px";
      signs.push({ el, box, right: head.x - own.x, down: head.top - own.top });
    }
    return signs;
  }

  function placeSigns(pans, turn, top) {
    for (const { el, box, right, down } of zoom.signs) {
      const ya = box.a.top + pans[0];
      const x = box.a.x + (box.b.x - box.a.x) * turn + right;
      const y = ya + (box.b.top + pans[1] - ya) * turn + down + top;
      el.style.transform = "translate(" + x.toFixed(2) + "px," + y.toFixed(2) + "px)";
      // One that comes or goes past the side fades all the same: the side does not clip it.
      if (box.only) el.style.opacity = shown(box.only, turn).toFixed(3);
    }
  }

  // Stop drawing it, leaving the sheet as it was before.
  function endZoom() {
    if (!zoom) return;
    cancelAnimationFrame(zoom.frame);
    for (const { el } of zoom.signs) el.remove();
    zoom = null;
    canvas.classList.remove("zooming");
    painter?.rest();
  }

  // The sheet is packed at the new size already, and drawn where it is going to be: take that
  // over, and the tiles follow.
  function land() {
    const { a: view, anchor } = zoom;
    const down = Math.round(zoom.head - panOf(view));
    endZoom();
    if (view.rows !== rows) {
      for (const [index, el] of Array.from(mounted)) release(index, el);
      dropHeads();
      pending.length = 0;
      rows.length = 0;
      for (const row of view.rows) {
        rows.push(row);
        for (const head of headings(row, items, width, look)) heads.push(head);
      }
      packed = view.packed;
      nextTop = view.whole;
      pack(ended()); // pages that came meanwhile
    }
    held = null;
    if (!active) {
      savedY = down; // the page is another sheet's by now
      return;
    }
    if (window.scrollY !== down) window.scrollTo(0, down);
    // Not a scroll of the reader's, so no reason for the tiles to wait.
    lastY = savedY = window.scrollY;
    lastAt = performance.now();
    speed = 0;
    poised = { anchor, y: window.scrollY };
    render();
    options.laid?.();
    if (needsMore()) loadNext();
  }

  // At its new size now, for whatever cannot wait.
  function finishZoom() {
    if (!zoom) return;
    zoom.a = arranged(tall);
    land();
  }

  // Read again down to a little past the window and swap those pages in at once, so a
  // correction shows up without the sheet emptying under the reader. The background read
  // brings the rest back.
  //
  // Where the stacks are other ones, how many tiles there were says nothing about how far
  // that is. Then it is until most of the photographs in the window have turned up: not all,
  // because a copy sent years later can put one of them anywhere.
  async function reread() {
    const mine = ++generation;
    inflight = true;
    onState({ loading: true });
    // Asked again after each page: the reader may be scrolling.
    const held = () => {
      if (!options.readAhead) return items.length;
      const span = visibleRows(rows, origin(), origin() + window.innerHeight * (1 + AHEAD));
      return span ? rows[span[1]].to : 0;
    };
    const fresh = [];
    const places = new Map(); // where each photograph read is in `fresh`, while regrouping
    const enough = () => {
      if (!regrouping || window.scrollY <= 0) return fresh.length >= held();
      const wanted = keepers();
      const found = wanted.filter((one) => places.has(one.id)).map((one) => places.get(one.id));
      return found.length * 2 > wanted.length
        && fresh.length >= Math.max(...found) + 2 * tilesShown().length;
    };
    let next = null;
    let failed = false;
    try {
      do {
        const body = await options.fetchPage(next);
        if (mine !== generation) return;
        if (next === null) folds = body.parts ?? null;
        for (const item of body.photos) {
          if (regrouping) for (const one of item.m ?? [item]) places.set(one.id, fresh.length);
          fresh.push(item);
        }
        next = body.next;
        size(body);
      } while (next !== null && !enough());
      const keep = regrouping ? keepers() : null;
      regrouping = false;
      inflight = false;
      cursor = next;
      exhausted = next === null;
      repack(() => {
        items.length = 0;
        waiting.length = 0;
        admit(fresh);
      }, keep);
    } catch (err) {
      failed = true;
      if (mine === generation) onState({ error: String(err) });
    } finally {
      if (mine === generation) {
        if (failed) inflight = false; // otherwise `repack` may have a page on its way already
        onState({ loading: false, count: items.length, exhausted: ended(), total, tiles, stacked });
        if (!failed) goOn();
      }
    }
  }


  function reflow() {
    if (!active) return;
    const measured = canvas.clientWidth;
    if (measured === width || measured <= 0) return;
    width = measured;
    repack();
  }

  // ------------------------------------------------------------- the marquee

  // A press on the canvas rubber-bands a box over the tiles it crosses. It lives
  // here rather than above the sheet because this file holds `rows`, `items` and
  // `width`, which is the whole of the geometry the box is tested against.
  // Nothing here knows what being selected is — the seams hand up the tiles the
  // box covers and the caller decides what to do about them.
  //
  // Coordinates are the canvas's own throughout, so a wheel-scroll mid-drag
  // extends the box over content rather than dragging it over the window: the
  // anchor is a point on the sheet, and the sheet is what moves. That is also
  // what lets a drag reach tiles that were never mounted, which is most of them.
  let sweeping = false;
  let drag = null; // {ax, ay, cx, cy, index, live} or null
  let sweepFrame = 0;
  let band = null;
  // A finished drag leaves a click behind it, on whichever element the press and
  // the release have in common. It selects nothing, and it is the one click
  // select mode must not act on.
  let sweptClick = false;

  // The pointer, in canvas coordinates. Read per event rather than cached: the
  // canvas moves under a scroll, and the drag is meant to notice.
  function pointAt(clientX, clientY) {
    const box = canvas.getBoundingClientRect();
    return { x: clientX - box.left, y: clientY - box.top };
  }

  function drawBand(rect) {
    if (!band) {
      band = document.createElement("div");
      band.className = "marquee";
      canvas.appendChild(band);
    }
    band.hidden = false;
    band.style.width = rect.right - rect.left + "px";
    band.style.height = rect.bottom - rect.top + "px";
    band.style.transform = "translate(" + rect.left + "px," + rect.top + "px)";
  }

  // The box as it now stands, and what it covers. Called from a frame rather
  // than from the pointer event, and from the scroll handler as well, so a drag
  // held still over a scrolling sheet keeps up.
  function trackSweep() {
    if (!drag) return;
    const { x, y } = pointAt(drag.cx, drag.cy);
    if (!drag.live) {
      if (Math.abs(x - drag.ax) < SWEEP_MIN && Math.abs(y - drag.ay) < SWEEP_MIN) return;
      drag.live = true;
      options.sweepStart(drag.index === null ? null : items[drag.index], drag.index);
    }
    const rect = {
      left: Math.min(drag.ax, x),
      right: Math.max(drag.ax, x),
      top: Math.min(drag.ay, y),
      bottom: Math.max(drag.ay, y),
    };
    drawBand(rect);
    options.sweepMove(tilesIn(rows, items, width, rect, look).map((index) => items[index]));
  }

  function onPointerDown(event) {
    finishZoom(); // what is pressed has to be where it looks
    sweptClick = false;
    // Shift is the other gesture: it extends from the last tile touched, and a
    // press that could be either would have to guess which.
    if (!sweeping || event.button !== 0 || event.shiftKey) return;
    const { x, y } = pointAt(event.clientX, event.clientY);
    // The tile under the pointer decides the whole drag, and it is asked for
    // the same way every other tile in the box will be — not off the DOM, so a
    // press on empty canvas below the rows is one answer rather than a missing
    // element handled somewhere else.
    const spot = { left: x, top: y, right: x, bottom: y };
    const under = tilesIn(rows, items, width, spot, look);
    drag = {
      ax: x,
      ay: y,
      cx: event.clientX,
      cy: event.clientY,
      index: under.length ? under[0] : null,
      live: false,
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
  }

  function onPointerMove(event) {
    if (!drag) return;
    drag.cx = event.clientX;
    drag.cy = event.clientY;
    if (sweepFrame) return;
    sweepFrame = requestAnimationFrame(() => {
      sweepFrame = 0;
      trackSweep();
    });
  }

  function onPointerUp(event) {
    if (!drag) return;
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerUp);
    cancelAnimationFrame(sweepFrame);
    sweepFrame = 0;
    // The last move may still be waiting on a frame, and the release is itself a
    // position: the box commits where the reader let go, not where the last
    // frame happened to catch it.
    drag.cx = event.clientX;
    drag.cy = event.clientY;
    trackSweep();
    const live = drag.live;
    drag = null;
    if (band) band.hidden = true;
    if (!live) return;
    sweptClick = true;
    options.sweepEnd();
  }

  canvas.addEventListener("pointerdown", onPointerDown);

  // The tile an event is on. Just after a fling the photograph under the pointer may be only
  // the painter's, and then its tile is put there now.
  function tileUnder(event) {
    const tile = event.target.closest(".tile");
    if (tile || !painter) return tile;
    const { x, y } = pointAt(event.clientX, event.clientY);
    const [index] = tilesIn(rows, items, width, { left: x, top: y, right: x, bottom: y }, look);
    if (index === undefined) return null;
    render(true);
    return mounted.get(index) ?? null;
  }

  // One delegated listener. Per-tile listeners and recycling are incompatible.
  function onClick(event) {
    if (sweptClick) {
      sweptClick = false;
      return;
    }
    const name = event.target.closest(".day");
    if (name) {
      options.head(heads[Number(name.dataset.head)], event);
      return;
    }
    const tile = tileUnder(event);
    if (!tile || !canvas.contains(tile)) return;
    const index = Number(tile.dataset.index);
    const item = items[index];
    if (item && options.activate) options.activate(item, event, tile, index);
  }

  canvas.addEventListener("click", onClick);

  // A deck that was put up at once still eases open and shut under the pointer.
  let pointed = null;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  function onOver(event) {
    const bits = parts.get(event.target.closest(".tile"));
    for (const card of bits?.cards ?? []) card.classList.remove("prompt");
    const deck = event.type === "pointerover" && event.pointerType === "mouse" && !still.matches ? bits?.deck : null;
    if (deck === pointed) return;
    pointed?.open(false);
    deck?.open(true);
    pointed = deck;
  }
  canvas.addEventListener("pointerover", onOver);
  canvas.addEventListener("pointerleave", onOver);

  const relight = new MutationObserver(decks.redraw);
  relight.observe(document.documentElement, { attributeFilter: ["data-theme"] });

  function onMenu(event) {
    const tile = options.menu && tileUnder(event);
    if (!tile) return;
    const index = Number(tile.dataset.index);
    if (items[index]) options.menu(items[index], event, tile, index);
  }

  canvas.addEventListener("contextmenu", onMenu);
  window.addEventListener("scroll", onScroll, { passive: true });

  // A ResizeObserver on the mount element rather than a window resize listener:
  // it also fires when the element gets its first real width, which a window
  // resize event does not, and it sees the scrollbar appearing.
  let reflowTimer = 0;
  const resize = new ResizeObserver(() => {
    clearTimeout(reflowTimer);
    reflowTimer = setTimeout(reflow, 100);
  });
  resize.observe(canvas);

  const intersect = new IntersectionObserver(
    (entries) => {
      if (active && entries.some((entry) => entry.isIntersecting)) loadNext();
    },
    { rootMargin: "0px 0px " + PREFETCH_PX + "px 0px" },
  );
  intersect.observe(sentinel);

  // A card that is reset drops every picture. The tiles take over, and the painter is given
  // another go, but not for ever on a card that keeps failing.
  let goes = 3;
  let revival = 0;
  function hirePainter() {
    if (!options.readAhead || options.sparing || goes-- <= 0) return;
    toldAt = null;
    painter = createPainter(canvas, {
      next: (most) => (active ? nextPictures(most) : []),
      colour: tint,
      arrived: () => {
        if (painter.freshen()) render();
      },
      idle: warmAll,
      lost: () => {
        painter = null;
        endZoom();
        repack(); // the tiles were leaning on it
        goOn(); // and what it held is fetched ahead for them instead
        revival = setTimeout(() => {
          hirePainter();
          goOn();
        }, REVIVE_MS);
      },
    });
  }

  width = canvas.clientWidth;
  loadNext(); // on its way before the painter is set up, which takes a moment
  hirePainter();

  return {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(sorted = null, aside = false) {
      generation++;
      regrouping = false;
      for (const img of turning?.pictures ?? []) if (!img.complete) img.removeAttribute("src");
      // Triage says how long its list is without being asked, so it has nothing to keep up.
      if (options.readAhead && items.length) {
        turning = { order: sorted, beside: aside, pictures: [] };
        inflight = true;
        reading = turnOver();
        return;
      }
      inflight = false;
      clear(sorted, aside);
      render(); // takes the old picture down
      loadNext();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(value) {
      const next = typeof value === "number" ? value : null;
      if (next === total) return;
      total = next;
      stretch();
      onState({ total });
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [index, el] of named) options.fillHead(el, heads[index], dayItems(heads[index].at));
      if (!options.fill) return;
      for (const [index, el] of mounted) {
        options.fill(el, items[index]);
        wash(el);
      }
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(next, high = asked, sorted = order, aside = beside) {
      if (turning) {
        // Those two are of the view that is coming, and this may be of the one that is up.
        Object.assign(turning, { order: sorted, beside: aside });
        [sorted, aside] = [order, beside];
      }
      const same = next === look && sorted === order && aside === beside;
      if (same && high === asked) return;
      if (same && (zoom || canZoom())) {
        zoomTo(high);
        return;
      }
      look = next;
      asked = high;
      tall = settled(high);
      order = sorted;
      beside = aside;
      width = canvas.clientWidth;
      repack();
      goOn(); // another look shows other cards
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(next) {
      if (next === active) return;
      // `savedY` is kept as the reader scrolls rather than read here: by now the canvas
      // is hidden and the page has collapsed under it.
      active = next;
      finishZoom();
      clearTimeout(peekTimer);
      if (!next) return;
      window.scrollTo(0, savedY);
      reflow();
      render(true);
      if (stale) this.refresh();
      else if (needsMore()) loadNext();
      else goOn();
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      stale = !active;
      if (stale) return Promise.resolve();
      if (turning) this.reset(turning.order, turning.beside); // that page may be from before
      else reading = reread();
      return reading;
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      regrouping = true;
      return this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(index) {
      return { item: items[index], tile: mounted.get(index) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(id) {
      const holds = (item) => item.id === id || item.m?.some((frame) => frame.id === id);
      let from = 0;
      for (;;) {
        for (; from < items.length; from++) if (holds(items[from])) return from;
        if (waiting.length) {
          unfold();
          continue;
        }
        if (exhausted) return -1;
        const before = items.length;
        await loadNext();
        if (items.length === before) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(index) {
      if (zoom) {
        finishZoom();
        render(true);
      }
      const el = mounted.get(index);
      if (!el) return;
      el.classList.add("found");
      setTimeout(() => el.classList.remove("found"), FLASH_MS);
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(index) {
      finishZoom();
      while (index >= packed && !ended()) {
        const before = packed;
        await loadNext();
        if (packed === before) break;
      }
      const row = rows.find((one) => one.to > index);
      if (!row) return null;
      const middle = Math.max(0, (window.innerHeight - row.height) / 2);
      window.scrollTo(0, Math.max(0, canvas.offsetTop + row.top - middle));
      render(true);
      const el = mounted.get(index);
      return el ? { item: items[index], tile: el } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom,
    unfold,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(index) {
      mounted.get(index)?.focus({ preventScroll: true });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(value) {
      sweeping = value;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(at) {
      const mine = generation;
      const day = dayOf(items, at, order);
      let from = at;
      while (!startsDay(items, from, order)) from--;
      for (;;) {
        const found = dayItems(from);
        const before = items.length;
        // The days of the last few wait on the next page: see `dayOf`.
        if (ended() || from + found.length < before - STRAY) return { from, day, items: found };
        await loadNext();
        if (mine !== generation || items.length === before) return { from: at, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(a, b) {
      return items.slice(Math.min(a, b), Math.max(a, b) + 1);
    },
    destroy() {
      generation++;
      active = false;
      canvas.removeEventListener("click", onClick);
      canvas.removeEventListener("pointerover", onOver);
      canvas.removeEventListener("pointerleave", onOver);
      relight.disconnect();
      decks.destroy();
      canvas.removeEventListener("contextmenu", onMenu);
      clearTimeout(peekTimer);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      resize.disconnect();
      intersect.disconnect();
      clearTimeout(reflowTimer);
      clearTimeout(settling);
      clearTimeout(revival);
      cancelAnimationFrame(filling);
      cancelAnimationFrame(placeholderFrame);
      endZoom();
      painter?.destroy();
      cancelAnimationFrame(sweepFrame);
      band?.remove();
    },
  };
}
