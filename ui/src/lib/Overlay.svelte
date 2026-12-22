<script>
  // An opened tile: its frames over the blurred grid, floating above the sheet and never
  // touching it, so closing lands exactly where the reader was.
  //
  // Frames are drawn from `/d/`, the 1536px tier. The cover and the prints that showed
  // behind it fly out of the tile into their places, and back on the way out; the rest
  // arrive where they belong. The arrows ask to step to the next tile and App decides.
  import { onMount } from "svelte";
  import { count } from "./api.js";
  import { dayLabel } from "./day.js";
  import { takenOut } from "./fixes.js";
  import { refract } from "./glass.js";
  import { GAP, aspect } from "./layout.js";

  let {
    frames = [],
    // Which of them the tile was drawing, by id, and the rect it was drawn in.
    cover = null,
    origin = null,
    // Where the prints behind it lay, by frame id — `printRects` in sheet.js.
    prints = new Map(),
    // Asks for the day a photograph was taken: `{day, count}` or null.
    caption = async () => null,
    // Go to that day, or null where there is nowhere to go.
    onsameday = null,
    // The stack's name, or null where photographs are not being stacked.
    name = null,
    // Corrects the stack: `cover` or `remove` with a frame, or `reset`.
    onfix = () => {},
    fixing = false,
    // The same stack redrawn after a correction, so nothing flies in again.
    still = false,
    back = false,
    forward = false,
    onstep = () => {},
    onreveal = () => {},
    onclose = () => {},
  } = $props();

  // The pane's own box, not the window's, which counts a scrollbar. Seeded rather than
  // started at zero: the binding reports after the first render, and a first render at
  // zero would leave the flight no box to land in.
  let width = $state(document.documentElement.clientWidth);
  let height = $state(document.documentElement.clientHeight);

  // What the frames keep clear of: the actions along the bottom and, where there is
  // width for it, a lane down each side for the arrows. On a narrow window the arrows
  // drop to the ends of the bottom row instead.
  const BOTTOM = 84;
  const PUCK = 44;
  const narrow = $derived(width < 640);
  // The close button stands in the side lane, or above the frames where there is none.
  const TOP = $derived(narrow ? 64 : 28);
  const SIDE = $derived(narrow ? 12 : 72);

  // A tile that stood for one photograph opens as one frame, so the label has
  // to say that rather than "1 frames in this stack" — there is no stack.
  const label = $derived(
    frames.length === 1 ? "one photograph" : `${frames.length} frames in this stack`,
  );

  // Where the cover landed, as an index into the frames on screen.
  const coverAt = $derived(frames.findIndex((frame) => frame.id === cover));

  let pane = $state(null);
  // Which frames have their substrate. A new Set on each arrival rather than a
  // mutation: `$state` does not proxy a Set, so reassignment is what redraws.
  let loaded = $state(new Set());

  // The shortest row the bisection will settle for, and how many halvings it
  // takes. Four pixels because a row thinner than that is not a photograph any
  // more; twenty-five halvings of a window's height land inside a thousandth of
  // a pixel, which is past what a rounded box can show.
  const MIN_ROW = 4;
  const PASSES = 25;

  // Where a frame sits before the window has been measured. A box per frame at
  // all times rather than an empty list, so nothing downstream has to ask
  // whether this one has been laid out yet.
  const UNPLACED = { x: 0, y: 0, w: 0, h: 0 };

  const boxW = $derived(Math.max(0, width - SIDE * 2));
  const boxH = $derived(Math.max(0, height - TOP - BOTTOM));
  const boxes = $derived(
    boxW > 0 && boxH > 0 ? pack(frames, boxW, boxH) : frames.map(() => UNPLACED),
  );

  // --- layout --------------------------------------------------------------
  //
  // Justified rows that fill a fixed box, which is the other half of the problem
  // `layout.js` solves. There the row height is settled and the sheet grows down
  // for as long as it has to; here the box is the window and the height is what
  // gives. They share `aspect` and the gap, and nothing else would be shared by
  // making one call the other.

  /** Where the rows break if they are packed at `h`, with each row's aspect sum. */
  function rowsAt(items, avail, h) {
    const rows = [];
    let from = 0;
    let sum = 0;
    for (let i = 0; i < items.length; i++) {
      sum += aspect(items[i]);
      if (sum * h + GAP * (i - from) >= avail) {
        rows.push({ from, to: i + 1, sum });
        from = i + 1;
        sum = 0;
      }
    }
    if (from < items.length) rows.push({ from, to: items.length, sum });
    return rows;
  }

  // Every row justified to the full width, except a trailing partial one — which
  // keeps the height it was packed at instead of being stretched to fill a row
  // it does not have the frames for. Same instinct as `layout.MAX_H`.
  function heights(rows, avail, cap) {
    return rows.map((row, index) => {
      const h = (avail - GAP * (row.to - row.from - 1)) / row.sum;
      return index === rows.length - 1 && h > cap ? cap : h;
    });
  }

  function stackHeight(rows, avail, cap) {
    return (
      heights(rows, avail, cap).reduce((a, b) => a + b, 0) + GAP * (rows.length - 1)
    );
  }

  /**
   * The frames' boxes, largest that fit. Taller rows hold fewer frames and so
   * stack deeper, which makes the total height monotone in the packing height —
   * so this bisects for the tallest row that still fits rather than solving it.
   * Thirty passes over at most 51 frames, once per resize.
   */
  function pack(items, avail, limit) {
    let lo = MIN_ROW;
    let hi = Math.max(MIN_ROW, limit);
    for (let i = 0; i < PASSES; i++) {
      const mid = (lo + hi) / 2;
      if (stackHeight(rowsAt(items, avail, mid), avail, mid) <= limit) lo = mid;
      else hi = mid;
    }
    const rows = rowsAt(items, avail, lo);
    const tall = heights(rows, avail, lo);
    const out = [];
    let y = (limit - (tall.reduce((a, b) => a + b, 0) + GAP * (rows.length - 1))) / 2;
    rows.forEach((row, index) => {
      const h = tall[index];
      const widths = [];
      for (let i = row.from; i < row.to; i++) widths.push(aspect(items[i]) * h);
      const span = widths.reduce((a, b) => a + b, 0) + GAP * (widths.length - 1);
      let x = (avail - span) / 2;
      for (const w of widths) {
        out.push({ x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) });
        x += w + GAP;
      }
      y += h + GAP;
    });
    return out;
  }

  // The transform that puts a frame back where the tile drew it: the offset and
  // scale that map its box here onto that one. A custom property for a keyframe to start
  // or end on, so opening needs no second render and closing is the same thing backwards.
  function flight(frame, box) {
    const from = frame.id === cover ? origin : prints.get(frame.id);
    if (!from || !box.w || !box.h) return null;
    const dx = from.left + from.width / 2 - (SIDE + box.x + box.w / 2);
    const dy = from.top - drift + from.height / 2 - (TOP + box.y + box.h / 2);
    return (
      `translate(${dx}px, ${dy}px) ` +
      `scale(${from.width / box.w}, ${from.height / box.h})`
    );
  }

  // How far the sheet has scrolled under the pane since that rect was read. The
  // grid is not locked while this is over it — a wheel still moves it, and
  // locking it would resize the sheet and repack the rows the reader is coming
  // back to — so by the time the cover flies home its tile may not be where it
  // was when the tile was clicked. A viewport rect against a sheet that only
  // scrolls vertically, so the correction is one number, and it is read at the
  // moment the exit begins rather than tracked.
  let anchor = window.scrollY;
  let drift = $state(0);

  // A step is a new rect, read after the sheet has scrolled to the tile it
  // belongs to, so the drift is measured from there instead. Nothing puts it
  // back to zero: the exit is the only thing that ever moves it, and the exit
  // is the end of this component.
  $effect(() => {
    void origin;
    anchor = window.scrollY;
  });

  // --- the actions ----------------------------------------------------------

  let taken = $state(null);

  // After a moment, so holding an arrow down does not ask once per photograph.
  $effect(() => {
    const id = cover;
    taken = null;
    const timer = setTimeout(async () => {
      const found = await caption(id);
      if (id === cover) taken = found;
    }, 90);
    return () => clearTimeout(timer);
  });

  // --- the arrows ----------------------------------------------------------

  // How long the pointer has to rest before they go. Long enough that reaching
  // for one does not lose it, short enough that a photograph being looked at is
  // not flanked by furniture.
  const REST_MS = 1600;

  let resting = $state(false);
  let restTimer = 0;

  function stir() {
    resting = false;
    clearTimeout(restTimer);
    restTimer = setTimeout(() => (resting = true), REST_MS);
  }

  // --- open and close ------------------------------------------------------

  // How long the way out takes, and the one place that number is written: the
  // pane carries it to the stylesheet as `--leave`, so the animation that plays
  // and the timer that ends the overlay cannot disagree about the length of the
  // exit. A little shorter than the way in — a reader closing has already seen
  // where the cover was and is on their way somewhere else.
  const LEAVE_MS = 220;

  let leaving = $state(false);
  let leaveTimer = 0;

  // Closing is the flight backwards, so the pane cannot simply be unmounted:
  // `onclose` is what unmounts it, and it is held until the cover has landed
  // back in its tile. Once, and after that every press is ignored — a second
  // Escape during the exit would schedule a second close over a component that
  // is already going.
  function leave() {
    if (leaving) return;
    drift = window.scrollY - anchor;
    leaving = true;
    leaveTimer = setTimeout(onclose, LEAVE_MS);
  }

  // Stepping while the exit is playing would hand the pane a fresh set of
  // frames to fade out and a tile the reader is no longer arriving at.
  function stepBy(delta, held = false) {
    if (!leaving) onstep(delta, held);
  }

  function onkeydown(event) {
    if (event.key === "Escape") {
      leave();
      return;
    }
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    // Otherwise the page behind scrolls sideways under a pane that is covering
    // it, and closing lands the reader somewhere they never went.
    event.preventDefault();
    // `repeat` is the whole of what the rate limit is for: a key being held
    // down. A press the reader made is never too fast to mean something.
    stepBy(event.key === "ArrowLeft" ? -1 : 1, event.repeat);
  }

  // A click on nothing closes it. On `pointerdown`, because a `click` listener added while
  // the opening click is still on its way up would be handed that same click.
  function onpointerdown(event) {
    if (!event.target.closest(".frame, .lane, .actions")) leave();
  }

  function reveal(frame) {
    if (leaving) return;
    onreveal(frame);
    leave();
  }

  onMount(() => {
    pane?.focus();
    stir();
    return () => {
      clearTimeout(restTimer);
      clearTimeout(leaveTimer);
    };
  });
</script>

<svelte:window {onkeydown} {onpointerdown} onpointermove={stir} />

<!-- The header's glass without the refraction, which would be a displacement map the size
     of the window, for a pane that has no rim to show it. The arrows do take it. -->
<div
  class="glass pane"
  class:resting
  class:leaving
  class:still
  bind:this={pane}
  bind:clientWidth={width}
  bind:clientHeight={height}
  style:--leave="{LEAVE_MS}ms"
  role="dialog"
  aria-label={label}
  tabindex="-1"
>
  <div class="frames" style:inset="{TOP}px {SIDE}px {BOTTOM}px">
    {#each frames as frame, index (frame.id)}
      <div
        class="frame"
        class:cover={index === coverAt}
        style:left="{boxes[index].x}px"
        style:top="{boxes[index].y}px"
        style:width="{boxes[index].w}px"
        style:height="{boxes[index].h}px"
        class:flies={index === coverAt || prints.has(frame.id)}
        style:--flight={flight(frame, boxes[index])}
      >
        <button
          class="picture"
          type="button"
          title="Show in folder"
          aria-label="Show in folder"
          onclick={() => reveal(frame)}
        >
        <!-- The thumbnail the grid is already showing, so what flies is a picture and not
             an empty box waiting for the larger one. -->
        {#if index === coverAt || prints.has(frame.id)}
          <img class="thumb" src="/t/{frame.s}.webp" alt="" />
        {/if}
        <img
          class:loaded={loaded.has(frame.id)}
          src="/d/{frame.s}.webp"
          alt=""
          decoding="async"
          onload={() => (loaded = new Set(loaded).add(frame.id))}
        />
        </button>
        {#if frames.length > 1 && name}
          <div class="tools" class:small={boxes[index].w < 236}>
            {#if index === coverAt}
              <span class="is">Cover</span>
            {:else}
              <button
                type="button"
                title="Make cover"
                aria-label="Make cover"
                disabled={fixing}
                onclick={() => onfix("cover", frame)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z" /></svg>
                <span>Make cover</span>
              </button>
            {/if}
            <button
              type="button"
              title="Take out of stack"
              aria-label="Take out of stack"
              disabled={fixing}
              onclick={() => onfix("remove", frame)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg>
              <span>Take out of stack</span>
            </button>
          </div>
        {/if}
      </div>
    {/each}
  </div>

  <div class="glass actions" class:narrow>
    <span class="when">{taken?.day ? dayLabel(taken.day, narrow ? "short" : "long") : ""}</span>
    {#if onsameday}
      <button type="button" disabled={!taken?.day} onclick={() => onsameday(cover)}>
        Same day<span class="n">{taken?.day ? count(taken.count) : ""}</span>
      </button>
    {/if}
    <button type="button" onclick={() => reveal(frames[Math.max(0, coverAt)])}>
      Show in folder
    </button>
    {#if name && (frames.length > 1 || takenOut(name))}
      <button class="reset" type="button" disabled={fixing} onclick={() => onfix("reset")}>
        {frames.length > 1 ? "Reset stack" : "Put back in stack"}
      </button>
    {/if}
  </div>

  <!-- The lanes take the press a disabled arrow would let through to the pane, which
       would close it. -->
  <div class="lane" class:narrow style:width="{PUCK}px" style:left="{narrow ? SIDE : (SIDE - PUCK) / 2}px">
    <button
      class="glass puck"
      type="button"
      use:refract
      title="Previous tile"
      aria-label="Previous tile"
      disabled={!back}
      onclick={() => stepBy(-1)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>
    </button>
  </div>

  <div class="lane" class:narrow style:width="{PUCK}px" style:right="{narrow ? SIDE : (SIDE - PUCK) / 2}px">
    <button
      class="glass puck"
      type="button"
      use:refract
      title="Next tile"
      aria-label="Next tile"
      disabled={!forward}
      onclick={() => stepBy(1)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7" /></svg>
    </button>
  </div>

  <div class="lane close" style:width="{PUCK}px" style:right="{narrow ? SIDE : (SIDE - PUCK) / 2}px">
    <button class="glass puck" type="button" use:refract title="Close" aria-label="Close" onclick={leave}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></svg>
    </button>
  </div>
</div>

<style>
  /* The menus' frosted glass, edge to edge. */
  .pane {
    position: fixed;
    inset: 0;
    z-index: 40;
    border-radius: 0;
    background-color: var(--glass-tint-sheet);
    backdrop-filter: blur(var(--glass-blur-sheet))
      saturate(var(--glass-saturate, 130%)) brightness(var(--glass-bright-sheet));
    animation: rise 200ms ease both;
  }

  @keyframes rise {
    from {
      opacity: 0;
    }
  }

  /* No rim on a full-bleed surface: the fresnel and the glare draw the edge of a
     floating pane, and this one has no edge that is not the window's. */
  .pane::before,
  .pane::after {
    content: none;
  }

  .frames {
    position: absolute;
  }

  .frame {
    position: absolute;
    border-radius: var(--r-1);
    overflow: hidden;
  }

  .picture,
  .picture:hover:not(:disabled) {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    border: none;
    border-radius: inherit;
    background: none;
  }

  /* Out of the tile behind the pane and into place, the cover over the rest. */
  .frame.flies {
    animation: emanate 300ms cubic-bezier(0.22, 0.8, 0.3, 1) both;
  }

  .frame.cover {
    z-index: 1;
  }

  @keyframes emanate {
    from {
      transform: var(--flight, none);
    }
  }

  /* The way out: the cover goes back where it came from while the rest of the
     sheet clears in front of it, and the pane holds its blur until the cover
     has nearly landed rather than dissolving out from under it. `--leave` is
     `LEAVE_MS`, so the animation and the timer that ends the overlay cannot
     disagree about how long the exit is. */
  .pane.still,
  .still .frame.flies {
    animation: none;
  }

  .pane.leaving {
    animation: fade var(--leave) cubic-bezier(0.7, 0, 0.9, 0.35) both;
  }

  .leaving .frame {
    animation: fade 140ms ease both;
  }

  /* One way of going for both, at two speeds: the frames clear the cover's path
     early and the pane holds on behind it. */
  @keyframes fade {
    to {
      opacity: 0;
    }
  }

  /* Opacity is the pane's to fade here: a cover that dimmed on its own would
     arrive back at the tile as nothing, and the tile it is landing on is the
     thing the reader is meant to end up looking at. */
  .leaving .frame.flies {
    animation: land var(--leave) cubic-bezier(0.4, 0, 0.2, 1) both;
  }

  @keyframes land {
    to {
      transform: var(--flight, none);
    }
  }

  /* Without motion nothing flies and the pane's own fade is all there is. */
  @media (prefers-reduced-motion: reduce) {
    .frame,
    .frame.flies,
    .leaving .frame,
    .leaving .frame.flies {
      animation: none;
    }

    /* Which leaves the cover unmarked, and marking it is the whole of why the
       movement exists. So it is said in the one way that costs no movement: a
       ring, dashed rather than the solid one focus draws, for as long as the
       pane is open. */
    .frame.cover {
      outline: 2px dashed var(--accent);
      outline-offset: 2px;
    }
  }

  .picture:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: -3px;
  }

  /* Absolute, because the cover carries two of these: the thumbnail it flies
     with and the substrate that lands on top of it. */
  .frame img {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 160ms ease;
  }

  /* Already decoded, so it is drawn rather than faded in — a cover that faded
     up over the flight would be the empty rectangle this exists to avoid. */
  .frame img.thumb {
    opacity: 1;
    transition: none;
  }

  /* The substrate is a 1536px read and arrives after the flight does. Fading it
     in is what keeps an arriving frame from being an empty rectangle snapping
     to a photograph. */
  .frame img.loaded {
    opacity: 1;
  }

  /* What can be done with one frame of a stack, over its foot while it is pointed at. */
  .tools {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    justify-content: center;
    gap: 6px;
    padding: 28px 8px 10px;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.45));
    opacity: 0;
    transition: opacity 140ms var(--ease);
    pointer-events: none;
  }

  .frame:hover .tools,
  .frame:focus-within .tools {
    opacity: 1;
  }

  .tools button,
  .tools .is {
    min-height: 26px;
    padding: 0 11px;
    border: 0;
    border-radius: var(--r-pill);
    font-size: var(--fs-200);
    line-height: 26px;
    color: #fff;
    background: rgba(12, 12, 16, 0.66);
  }

  .tools button {
    pointer-events: auto;
  }

  .tools .is {
    background: none;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
  }

  .tools button:hover:not(:disabled) {
    color: var(--accent-ink);
    background: var(--accent);
  }

  .tools svg {
    display: none;
    width: 14px;
    height: 14px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* A frame too narrow for the words gets the marks. */
  .tools.small {
    gap: 4px;
    padding: 20px 4px 5px;
  }

  .tools.small button {
    width: 26px;
    padding: 0;
  }

  .tools.small svg {
    display: block;
  }

  .tools.small span {
    display: none;
  }

  .actions {
    position: absolute;
    bottom: 20px;
    left: 50%;
    translate: -50% 0;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 6px;
    height: 44px;
    padding: 0 7px 0 var(--s-4);
    border-radius: var(--r-pill);
    white-space: nowrap;
  }

  /* As wide as the longest date, so the buttons hold still while one is fetched, and in
     the middle of that, so a shorter one is not stranded at the far end of it. */
  .actions .when {
    min-width: 188px;
    margin-right: var(--s-2);
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  .actions button {
    color: var(--glass-text);
    background: var(--glass-ctl);
    border-color: color-mix(in srgb, var(--glass-text) 14%, transparent);
    border-radius: var(--r-pill);
  }

  .actions button:hover:not(:disabled) {
    background: color-mix(in srgb, var(--glass-ink) 12%, var(--glass-ctl));
  }

  .actions .reset {
    background: none;
    border-color: transparent;
    font-weight: 400;
    color: color-mix(in srgb, var(--glass-text) 66%, transparent);
  }

  .actions .n {
    min-width: 2ch;
    color: color-mix(in srgb, var(--glass-text) 60%, transparent);
  }

  /* The arrows take the ends of this row, so the date goes above it. */
  .actions.narrow {
    padding: 0 7px;
  }

  .actions.narrow .when {
    position: absolute;
    bottom: 100%;
    left: 0;
    right: 0;
    min-width: 0;
    margin: 0;
    font-size: var(--fs-200);
    line-height: 20px;
    text-align: center;
  }

  .actions.narrow .reset {
    position: absolute;
    right: 0;
    bottom: 100%;
    min-height: 20px;
    padding: 0 4px;
    font-size: var(--fs-200);
  }

  .actions.narrow:has(.reset) .when {
    left: 4px;
    text-align: left;
  }

  /* Centred in the margin `SIDE` opens down each edge — which is the margin the
     frames are laid out inside, so an arrow is never over a photograph. Square,
     because the puck is round. */
  .lane {
    position: absolute;
    top: 50%;
    translate: 0 -50%;
    aspect-ratio: 1;
  }

  .lane.narrow {
    top: auto;
    bottom: 20px;
    translate: none;
  }

  .lane.close {
    top: 14px;
    translate: none;
  }

  /* The arrows and the close button. Round, so the radius is the one thing about the material
     they state for themselves; everything else — the blur, the tint, the
     fresnel, the glare, the refraction `use:refract` fills in — is the header's,
     because a second visual language for one control would show. */
  .puck {
    --glass-radius: 50%;
    width: 100%;
    height: 100%;
    display: grid;
    place-items: center;
    padding: 0;
    border: none;
    cursor: pointer;
    transition: opacity 260ms ease;
  }

  /* A control on glass is a place the pane is denser, not a coloured box —
     app.css's `button:hover` would put an opaque fill on a surface whose whole
     point is being seen through. Same wash of `--glass-ink` the header's own
     controls use. The `.pane` in front is specificity: `button:hover:not(...)`
     is three classes and an element, so three classes alone would lose to it. */
  .pane .puck:hover:not(:disabled) {
    background-color: color-mix(in srgb, var(--glass-ink) 10%, var(--glass-tint));
  }

  .puck svg {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.4;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* Gone while the pointer is still, back the moment it moves. A photograph
     being looked at is not flanked by furniture; a reader reaching for the
     furniture has already moved the pointer by the time they need it. */
  .pane.resting .lane:not(.close) .puck {
    opacity: 0;
  }

  /* Unavailable at the ends of the view: still there, so the reader can see
     which end they are at, and plainly not a thing to press. `disabled` already
     stops the click; this is what says so. */
  .puck:disabled {
    opacity: 0.25;
    cursor: default;
  }

  @media (prefers-reduced-motion: reduce) {
    .puck {
      transition: none;
    }
  }
</style>
