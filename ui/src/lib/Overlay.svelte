<script>
  // An opened tile: its frames over the blurred grid, floating above the sheet and never
  // touching it, so closing lands exactly where the reader was.
  //
  // Frames are drawn from `/d/`, the 1536px tier. The cover and the prints that showed
  // behind it fly out of the tile into their places, and back on the way out; the rest
  // arrive where they belong. The arrows ask to step to the next tile and App decides.
  //
  // Pressing a photograph of a stack makes it large, in place, and then the arrows step
  // through the stack instead. The wheel, a pinch or a double tap zooms into the one being looked
  // at and a drag moves it. Then it is drawn from the photograph at its own size.
  import { onMount, tick, untrack } from "svelte";
  import { flip } from "svelte/animate";
  import { count } from "./api.js";
  import { onBack } from "./back.js";
  import { dayLabel } from "./day.js";
  import Detail from "./Detail.svelte";
  import { arrived, read, unmetered } from "./detail.js";
  import { takenOut } from "./fixes.js";
  import { refract } from "./glass.js";
  import { largeIn, onto, sheetOf } from "./frames.js";
  import { TAPPED, WHOLE, closest, moved, turned, zoomed } from "./magnify.js";
  import { LARGEST, full, hosted, large as larger, thumb, wantsFull } from "./pictures.js";
  import { createTouch } from "./touch.js";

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
    // The stack's name, or null where photographs are not being stacked or cannot be corrected.
    name = null,
    // Corrects the stack: `cover` or `remove` with a frame, or `reset`.
    onfix = () => {},
    fixing = false,
    // Stepped to, or the same stack redrawn after a correction, so nothing flies in.
    still = false,
    back = false,
    forward = false,
    onstep = () => {},
    // Shows a frame in its folder, or null where there is no folder to show.
    onreveal = null,
    // Takes a frame out on the hosted site, or puts it back where that is what is being seen.
    ontakeout = null,
    seeingOut = false,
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

  const stacked = $derived(frames.length > 1);

  const label = $derived(stacked ? `${frames.length} photos in this stack` : "One photo");

  // Where the cover landed, as an index into the frames on screen.
  const coverAt = $derived(frames.findIndex((frame) => frame.id === cover));

  let pane = $state(null);
  // Which frames have their substrate. A new Set on each arrival rather than a
  // mutation: `$state` does not proxy a Set, so reassignment is what redraws.
  let loaded = $state(new Set());

  const boxW = $derived(Math.max(0, width - SIDE * 2));
  const boxH = $derived(Math.max(0, height - TOP - BOTTOM));
  const sheet = $derived(sheetOf(frames, boxW, boxH));

  // The frame being looked at large, as `{id, at}`, or null for the whole stack.
  let large = $state(null);
  const largeAt = $derived(largeIn(frames, large));
  const boxes = $derived(
    sheet.map((box, at) => (at === largeAt ? sheetOf([frames[at]], boxW, boxH)[0] : box)),
  );
  const tally = $derived(
    largeAt >= 0 ? `${largeAt + 1} of ${frames.length}` : `${frames.length} photos`,
  );
  // What the actions act on.
  const subject = $derived(frames[largeAt >= 0 ? largeAt : Math.max(0, coverAt)]);

  // --- zoomed into ----------------------------------------------------------

  const FULL_MS = 200; // held this long before the photograph at its own size is asked for
  const EARLY_MS = 500; // and looked at this long before it is fetched for somebody who may zoom in

  // The one that is alone in the window, or -1.
  const alone = $derived(!stacked ? 0 : largeAt);
  let view = $state.raw(WHOLE);
  let pinch = $state(1); // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  let looking = $state.raw({ x: 0, y: 0 }); // and where in the page that is, which a finger moves
  let across = $state(0); // the longer side of the photograph at its own size, once it is here
  let grip = $state(null); // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  let fullId = $state(null);
  /** @type {{ state: string | null, share?: number | null, pixels?: number }} */
  let detail = $state.raw({ state: null }); // what has become of that one, for `Detail`
  let fullUrl = $state(null);
  let drawnId = $state(null); // and the frame it is drawn in: decoding it is work, so not before it shows

  const room = $derived({ w: width, h: height });
  const place = (at) => ({ ...boxes[at], x: boxes[at].x + SIDE, y: boxes[at].y + TOP });

  function onwheel(event) {
    if (alone < 0 || leaving) return;
    event.preventDefault();
    if (grip) return;
    settle();
    stir();
    zoomBy(turned(event), { x: event.clientX, y: event.clientY });
  }

  function zoomBy(by, point) {
    const box = place(alone);
    const most = closest(box, aloneId === fullId ? across : 0, devicePixelRatio);
    view = zoomed(view, by, point, box, room, most);
    // One that failed is asked for again by whoever goes on zooming.
    if (aloneId === fullId && detail.state === "failed" && performance.now() - failedAt > AGAIN_MS) tries++;
  }

  // --- fingers ---

  const TAP_MS = 300; // as in touch.js: a tap waits this long to see if it is the first of two
  const GLIDE_MS = 300; // how soon a throw has slowed to about a third

  let spread = 1; // how far a pinch over a whole stack has gone
  let pinched = null; // and where in the photograph it was, from its middle: that is what it goes into
  let outside = false; // the finger came down beside the photographs
  let deafUntil = 0; // the click that follows what was no press
  let tapTimer = 0;
  let gliding = 0;
  let caught = false; // the finger came down to stop a glide, which is no tap
  let byFinger = false; // the last press, which not every browser says of the click it makes
  let eased = $state(false); // a double tap's change of size is seen to happen

  const fingers = createTouch({
    onpinch(by, at, dx, dy) {
      if (leaving || pinch > 1.01) return;
      if (alone >= 0) {
        const box = place(alone);
        const into = pinched && {
          x: box.x + box.w / 2 + view.x + pinched.x * box.w * view.scale,
          y: box.y + box.h / 2 + view.y + pinched.y * box.h * view.scale,
        };
        zoomBy(by, into ?? at);
        view = moved(view, dx, dy, box, room);
        return;
      }
      // Of a whole stack, the one the fingers are over is made large, and then zoomed into.
      spread *= by;
      if (spread < 1.06) return;
      const over = nearest(at);
      const box = place(over);
      pinched = { x: (at.x - box.x) / box.w - 0.5, y: (at.y - box.y) / box.h - 0.5 };
      enlarge(over, false);
    },
    onpan(dx, dy) {
      if (alone >= 0 && pinch <= 1.01) view = moved(view, dx, dy, place(alone), room);
    },
    onthrow(vx, vy) {
      if (alone < 0 || view.scale <= 1 || calm()) return;
      let then = performance.now();
      const go = (now) => {
        const took = Math.min(Math.max(now - then, 0), 32);
        then = now;
        gliding = 0;
        if (alone < 0 || leaving) return;
        const was = view;
        view = moved(view, vx * took, vy * took, place(alone), room);
        if (took && view.x === was.x && view.y === was.y) return; // at its edge
        const less = Math.exp(-took / GLIDE_MS);
        [vx, vy] = [vx * less, vy * less];
        if (Math.hypot(vx, vy) > 0.03) gliding = requestAnimationFrame(go);
      };
      gliding = requestAnimationFrame(go);
    },
    ontap(at, twice) {
      if (outside) return leave();
      if (!twice || alone < 0 || leaving || pinch > 1.01) return;
      deafUntil = performance.now() + TAP_MS;
      settle();
      eased = !calm();
      if (view.scale > 1) view = WHOLE;
      else zoomBy(TAPPED, at);
    },
  });

  // What a finger had set going is over.
  function unhand() {
    cancelAnimationFrame(gliding);
    gliding = 0;
    clearTimeout(tapTimer);
  }

  function touched(event) {
    if (event.target.closest(".lane, .actions, .tools")) return;
    caught = gliding !== 0;
    unhand();
    eased = false;
    spread = 1;
    pinched = null;
    outside = !event.target.closest(".frame");
    fingers.down(event);
  }

  function lifted(event) {
    if (event.pointerType !== "touch") return release();
    fingers.up(event);
    if (fingers.moved() || caught) deafUntil = performance.now() + TAP_MS;
  }

  function pressed(index, event) {
    const now = performance.now();
    if (now < deafUntil) return;
    if (index !== largeAt) enlarge(index, event.detail === 0);
    else if (byFinger && event.detail !== 0) {
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => largeAt >= 0 && !leaving && shrink(), TAP_MS);
    } else shrink();
  }

  function grab(event) {
    if (view.scale <= 1) return;
    grip = { x: event.clientX, y: event.clientY, gone: false };
  }

  function drag(event) {
    if (!grip) return;
    const [dx, dy] = [event.clientX - grip.x, event.clientY - grip.y];
    if (!grip.gone && Math.hypot(dx, dy) < 4) return;
    view = moved(view, dx, dy, place(alone), room);
    grip = { x: event.clientX, y: event.clientY, gone: true };
  }

  // The click that ends a drag is not a press of the photograph.
  function release() {
    if (grip?.gone) {
      const swallow = (event) => event.stopPropagation();
      window.addEventListener("click", swallow, { capture: true, once: true });
      setTimeout(() => window.removeEventListener("click", swallow, { capture: true }));
    }
    grip = null;
  }

  // Another photograph is seen whole first.
  const aloneId = $derived(frames[alone]?.id);
  $effect(() => {
    void aloneId;
    view = WHOLE;
    grip = null;
    eased = false;
    unhand();
    // And one still on its way is given up, which somebody may be paying for.
    if (untrack(() => detail.state) === "loading") fullId = null;
  });

  // Of a whole stack, the one nearest to a place.
  function nearest({ x, y }) {
    const away = (at) => {
      const box = place(at);
      return Math.hypot(box.x + box.w / 2 - x, box.y + box.h / 2 - y);
    };
    return frames.reduce((best, _, at) => (away(at) < away(best) ? at : best), 0);
  }

  // At home, or on a connection nobody pays for by the photograph.
  const free = () =>
    !hosted || unmetered(/** @type {any} */ (navigator).connection, matchMedia("(pointer: fine)").matches);

  // The frame drawn so large that the photograph at its own size shows more. Where fetching it
  // costs somebody, only once they have zoomed in.
  const sharper = $derived.by(() => {
    const zoom = view.scale * pinch;
    if (leaving || (zoom <= 1.01 && (alone < 0 || !free()))) return null;
    const { x, y } = looking;
    const seen = window.visualViewport;
    const at = alone < 0 ? nearest({ x: x + seen.width / 2, y: y + seen.height / 2 }) : alone;
    if (!boxes[at]) return null;
    return wantsFull(Math.max(boxes[at].w, boxes[at].h) * devicePixelRatio * zoom) ? frames[at].id : null;
  });

  // Where it costs nothing it is fetched before anybody zooms in, and is there when they do.
  $effect(() => {
    const id = sharper ?? (alone >= 0 && !leaving && free() ? aloneId : null);
    if (!id) return;
    const timer = setTimeout(() => (fullId = id), sharper ? FULL_MS : EARLY_MS);
    return () => clearTimeout(timer);
  });

  $effect(() => {
    if (sharper) drawnId = sharper;
  });

  const AGAIN_MS = 1000;
  let tries = $state(0);
  let failedAt = 0;

  function fail() {
    failedAt = performance.now();
    detail = { state: "failed" };
  }

  $effect(() => {
    void tries;
    const id = fullId;
    const s = untrack(() => frames.find((frame) => frame.id === id)?.s);
    across = 0;
    detail = { state: null };
    if (!s) return;
    const stop = new AbortController();
    let url = null;
    detail = { state: "loading", share: null };
    read(full(s), (share) => !stop.signal.aborted && (detail = { state: "loading", share }), stop.signal)
      .then((blob) => {
        if (stop.signal.aborted) return;
        if (blob) fullUrl = url = URL.createObjectURL(blob);
        else detail = { state: "most" };
      })
      .catch(() => stop.signal.aborted || fail());
    return () => {
      stop.abort();
      fullUrl = null;
      if (url) URL.revokeObjectURL(url);
    };
  });

  onMount(() => {
    const seen = window.visualViewport;
    const pinched = () => {
      if (pinch !== seen.scale) stir();
      pinch = seen.scale;
      looking = { x: seen.offsetLeft, y: seen.offsetTop };
    };
    pinched();
    for (const kind of ["resize", "scroll"]) seen.addEventListener(kind, pinched);
    return () => {
      for (const kind of ["resize", "scroll"]) seen.removeEventListener(kind, pinched);
    };
  });

  // The transform that puts a frame back where the tile drew it. A custom property for a
  // keyframe to start or end on, so opening needs no second render and closing is the same
  // thing backwards. A large frame goes home as the cover: there may be no print of it.
  function flight(frame, box, at) {
    const from = frame.id === cover || at === largeAt ? origin : prints.get(frame.id);
    if (!from) return null;
    return onto(
      { x: from.left - SIDE, y: from.top - drift - TOP, w: from.width, h: from.height },
      box,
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
  const subjectId = $derived(subject?.id);

  // After a moment, so holding an arrow down does not ask once per photograph. The last
  // answer stands until the next one is here: clearing it made the bar blink on each step.
  $effect(() => {
    const id = subjectId;
    // False once another photograph is asked about, or the overlay has closed.
    let live = true;
    const timer = setTimeout(async () => {
      const found = await caption(id);
      if (live) taken = found;
    }, 90);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  });

  // --- one of the stack, large ----------------------------------------------

  const GROW_MS = 220;
  const HELD_MS = 110; // a held arrow goes no faster than this
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The frame on its way between its place in the stack and filling the window. It is
  // over the others until it lands.
  let moving = $state(null);
  let growth = null;
  let held = 0;

  const frameAt = (at) => pane?.querySelectorAll(".frame")[at];

  function settle() {
    growth?.cancel();
    growth = null;
    moving = null;
  }

  // From wherever it is drawn now, so turning back half way does not jump.
  async function resize(at, next) {
    const area = pane.querySelector(".frames").getBoundingClientRect();
    const now = frameAt(at).getBoundingClientRect();
    settle();
    large = next;
    if (calm()) return;
    moving = frames[at].id;
    await tick();
    if (!pane) return; // closed meanwhile
    const from = { x: now.left - area.left, y: now.top - area.top, w: now.width, h: now.height };
    const run = frameAt(at)?.animate(
      { transform: [onto(from, boxes[at]) ?? "none", "none"] },
      { duration: GROW_MS, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)" },
    );
    if (!run) return settle();
    growth = run;
    run.onfinish = () => growth === run && settle();
  }

  // The pane takes the keyboard while one is large, so no focus ring is drawn round the
  // photograph being compared. Somebody using the keyboard gets their place back after.
  let keyed = false;

  function enlarge(at, byKey) {
    if (leaving) return;
    keyed = byKey;
    resize(at, { id: frames[at].id, at });
    pane.focus({ preventScroll: true });
  }

  async function shrink() {
    const at = largeAt;
    view = WHOLE;
    await resize(at, null);
    if (keyed && pane) frameAt(at)?.querySelector(".picture")?.focus({ preventScroll: true });
  }

  // At once and in the same place: what changes between two frames is then the difference
  // between them, and nothing else.
  function turn(delta) {
    const at = largeAt + delta;
    if (at < 0 || at >= frames.length) return;
    settle();
    large = { id: frames[at].id, at };
  }

  // A correction can take away the button that made it, and a step takes everything. The
  // keyboard stays in here either way.
  $effect(() => {
    void largeAt;
    // Or the next stack stepped to would open with one of it large.
    if (frames.length < 2) large = null;
    tick().then(() => {
      if (document.activeElement === document.body) pane?.focus({ preventScroll: true });
    });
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

  // Said for as long as it is loading, for a moment once it is not, and then while the arrows are there.
  const SAID_MS = 2400;
  const settled = $derived(detail.state !== null && detail.state !== "loading");
  let fresh = $state(false);

  $effect(() => {
    if (!settled) return;
    fresh = true;
    const timer = setTimeout(() => (fresh = false), SAID_MS);
    return () => {
      clearTimeout(timer);
      fresh = false;
    };
  });

  const telling = $derived(
    detail.state !== null && view.scale * pinch > 1.01 && !leaving &&
      (alone < 0 || aloneId === fullId) && (!settled || fresh || !resting),
  );

  // Closing is the flight backwards, so the pane cannot simply be unmounted:
  // `onclose` is what unmounts it, and it is held until the cover has landed
  // back in its tile. Once, and after that every press is ignored — a second
  // Escape during the exit would schedule a second close over a component that
  // is already going.
  function leave() {
    if (leaving) return;
    settle();
    view = WHOLE;
    drift = window.scrollY - anchor;
    leaving = true;
    leaveTimer = setTimeout(onclose, LEAVE_MS);
  }

  // Stepping while the exit is playing would hand the pane a fresh set of
  // frames to fade out and a tile the reader is no longer arriving at.
  function stepBy(delta, repeat = false) {
    if (leaving) return;
    if (largeAt < 0) {
      onstep(delta, repeat);
      return;
    }
    const now = performance.now();
    if (repeat && now - held < HELD_MS) return;
    held = now;
    turn(delta);
  }

  // Tab goes round inside the pane: behind it is a grid nobody can see.
  function round(event) {
    const stops = [...pane.querySelectorAll("button:not(:disabled)")].filter((one) =>
      one.checkVisibility({ visibilityProperty: true }),
    );
    const at = stops.indexOf(document.activeElement);
    const inside = at >= 0 || document.activeElement === pane;
    if (event.shiftKey ? at > 0 : inside && at < stops.length - 1) return;
    event.preventDefault();
    stops.at(event.shiftKey ? -1 : 0)?.focus();
  }

  function onkeydown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "Tab") {
      round(event);
      return;
    }
    if (event.key === "Escape") {
      if (view.scale > 1) view = WHOLE;
      else if (largeAt >= 0 && !leaving) shrink();
      else leave();
      return;
    }
    // On a button these press it.
    if ((event.key === "Enter" || event.key === " ") && event.target === pane) {
      event.preventDefault();
      if (event.repeat || !stacked) return;
      if (largeAt >= 0) shrink();
      else enlarge(Math.max(0, coverAt), false);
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
  // the opening click is still on its way up would be handed that same click. Only on the
  // pane itself: a message lying over it is not outside the pictures.
  function onpointerdown(event) {
    if (event.button !== 0 || !pane.contains(event.target)) return;
    byFinger = event.pointerType === "touch";
    // Two fingers are often either side of a photograph, so for them it waits until they lift.
    if (byFinger) return touched(event);
    if (event.target.closest(".frame.near")) grab(event);
    if (!event.target.closest(".frame, .lane, .actions")) leave();
  }

  // One for the overlay, and one more while a frame is large.
  onMount(() => onBack(leave));
  $effect(() => (largeAt >= 0 ? onBack(() => !leaving && shrink()) : undefined));

  onMount(() => {
    pane?.focus();
    stir();
    return () => {
      growth?.cancel();
      unhand();
      clearTimeout(restTimer);
      clearTimeout(leaveTimer);
    };
  });
</script>

<svelte:window {onkeydown} {onpointerdown} onpointermove={(event) => (stir(), event.pointerType === "touch" ? fingers.move(event) : drag(event))} onpointerup={lifted} onpointercancel={(event) => (fingers.cancel(event), release())} />

{#snippet star()}
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z" /></svg>
{/snippet}

<!-- The thumbnail first, which the grid has already read, so a frame is a picture from the
     start and not an empty box waiting for the larger one. On the hosted site only the cover's
     is waited for: the grid has read no other, and a large stack's would hold up the flight. While one is large the picture
     is decoded before it is shown: otherwise a step blinks. -->
{#snippet picture(frame, box, first)}
  <img class="thumb" src={thumb(frame.s)} alt="" draggable="false" decoding={hosted && !first ? "async" : "sync"} fetchpriority="high" />
  <img
    class:loaded={loaded.has(frame.id)}
    src={larger(frame.s, Math.max(box.w, box.h) * devicePixelRatio)}
    alt=""
    draggable="false"
    decoding={largeAt >= 0 ? "sync" : "async"}
    onload={() => (loaded = new Set(loaded).add(frame.id))}
  />
  {#if frame.id === fullId && fullUrl && drawnId === fullId}
    <img
      class="full"
      src={fullUrl}
      alt=""
      draggable="false"
      decoding="async"
      onload={(event) => {
        const img = /** @type {HTMLImageElement} */ (event.currentTarget);
        img.classList.add("loaded");
        across = Math.max(img.naturalWidth, img.naturalHeight);
        detail = arrived(img.naturalWidth, img.naturalHeight, LARGEST);
      }}
      onerror={fail}
    />
  {/if}
{/snippet}

<!-- The header's glass without the refraction, which would be a displacement map the size
     of the window, for a pane that has no rim to show it. The arrows do take it. -->
<div
  class="glass pane"
  class:resting
  class:leaving
  class:still
  class:fixing
  bind:this={pane}
  bind:clientWidth={width}
  bind:clientHeight={height}
  style:--leave="{LEAVE_MS}ms"
  style:touch-action={pinch > 1.01 ? "auto" : "none"}
  role="dialog"
  aria-modal="true"
  aria-label={label}
  tabindex="-1"
  {onwheel}
>
  <div
    class="frames"
    class:one={largeAt >= 0}
    class:moving={moving !== null}
    style:inset="{TOP}px {SIDE}px {BOTTOM}px"
  >
    {#each frames as frame, index (frame.id)}
      <div
        class="frame"
        class:cover={index === coverAt}
        class:large={index === largeAt}
        class:top={frame.id === moving}
        class:near={index === alone && view.scale > 1}
        class:eased={index === alone && eased}
        class:held={index === alone && grip !== null}
        style:left="{boxes[index].x}px"
        style:top="{boxes[index].y}px"
        style:width="{boxes[index].w}px"
        style:height="{boxes[index].h}px"
        class:flies={index === coverAt || prints.has(frame.id) || (leaving && index === largeAt)}
        style:--flight={flight(frame, boxes[index], index)}
        style:scale={index === alone && view.scale > 1 ? view.scale : null}
        style:translate={index === alone && view.scale > 1 ? `${view.x}px ${view.y}px` : null}
        animate:flip={{ duration: largeAt >= 0 || calm() ? 0 : 220 }}
      >
        {#if stacked}
          <button
            class="picture"
            type="button"
            aria-label={index === largeAt
              ? "Back to the whole stack"
              : `Enlarge photo ${index + 1} of ${frames.length}${index === coverAt ? ", the cover" : ""}`}
            onclick={(event) => pressed(index, event)}
          >
            {@render picture(frame, boxes[index], index === coverAt)}
          </button>
        {:else}
          <div class="picture">{@render picture(frame, boxes[index], true)}</div>
        {/if}
        {#if stacked && name}
          <div class="tools" class:small={boxes[index].w < 264} class:tiny={boxes[index].w < 130}>
            {#if index === coverAt}
              <span class="is" title="Cover">{@render star()}<span>Cover</span></span>
            {:else}
              <button
                type="button"
                title="Make cover"
                aria-label="Make cover"
                onclick={() => onfix("cover", frame)}
              >
                {@render star()}<span>Make cover</span>
              </button>
            {/if}
            <button
              type="button"
              title="Take out of stack"
              aria-label="Take out of stack"
              onclick={() => onfix("remove", frame)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg>
              <span>Take out</span>
            </button>
          </div>
        {/if}
      </div>
    {/each}
  </div>

  <div class="glass actions" class:narrow use:refract>
    {#if stacked}<span class="count" aria-live="polite">{tally}</span>{/if}
    <span class="when">{taken?.day ? dayLabel(taken.day, narrow ? "short" : "long") : ""}</span>
    {#if largeAt >= 0 && name}
      <!-- One button in both states, so the row holds still from frame to frame. -->
      <button
        class="crown"
        class:on={largeAt === coverAt}
        type="button"
        aria-disabled={largeAt === coverAt}
        onclick={() => largeAt !== coverAt && onfix("cover", subject)}
      >
        {@render star()}{largeAt === coverAt ? "Cover" : "Make cover"}
      </button>
      <button type="button" onclick={() => onfix("remove", subject)}>
        {narrow ? "Take out" : "Take out of stack"}
      </button>
    {:else if onsameday}
      <button type="button" disabled={!taken?.day} onclick={() => onsameday(cover)}>
        Same day<span class="n">{taken?.day ? count(taken.count) : ""}</span>
      </button>
    {/if}
    {#if onreveal && !(narrow && largeAt >= 0)}
      <button
        type="button"
        title={stacked && largeAt < 0 ? "Show the cover in its folder" : null}
        onclick={() => onreveal(subject)}
      >
        Show in folder
      </button>
    {/if}
    {#if ontakeout && (!stacked || largeAt >= 0)}
      <button type="button" onclick={() => ontakeout(subject)}>{seeingOut ? "Put back" : "Take out"}</button>
    {/if}
    {#if largeAt < 0 && name && (stacked || takenOut(name))}
      <button class="reset" type="button" onclick={() => onfix("reset")}>
        {stacked ? "Reset stack" : "Put back in stack"}
      </button>
    {/if}
  </div>

  <Detail {...detail} shown={telling} corner={looking} {pinch} />

  <!-- The lanes take the press a disabled arrow would let through to the pane, which
       would close it. -->
  <div class="lane" class:narrow style:width="{PUCK}px" style:left="{narrow ? SIDE : (SIDE - PUCK) / 2}px">
    <button
      class="glass puck"
      type="button"
      use:refract
      title="{largeAt >= 0 ? 'Previous in this stack' : 'Previous'} (Left arrow)"
      aria-label={largeAt >= 0 ? "Previous in this stack" : "Previous"}
      disabled={largeAt >= 0 ? largeAt === 0 : !back}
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
      title="{largeAt >= 0 ? 'Next in this stack' : 'Next'} (Right arrow)"
      aria-label={largeAt >= 0 ? "Next in this stack" : "Next"}
      disabled={largeAt >= 0 ? largeAt === frames.length - 1 : !forward}
      onclick={() => stepBy(1)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7" /></svg>
    </button>
  </div>

  <div class="lane close" style:width="{PUCK}px" style:right="{narrow ? SIDE : (SIDE - PUCK) / 2}px">
    <button
      class="glass puck"
      type="button"
      use:refract
      title={largeAt >= 0 ? "Close" : "Close (Esc)"}
      aria-label="Close"
      onclick={leave}
    >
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

  button.picture {
    cursor: zoom-in;
  }

  .large button.picture {
    cursor: zoom-out;
  }

  /* One of them large. The rest are gone at once when stepping, and fade only while it
     grows out of its place or goes back to it. */
  .one .frame:not(.large) {
    opacity: 0;
    visibility: hidden;
  }

  .moving .frame {
    transition:
      opacity 180ms var(--ease),
      visibility 180ms;
  }

  .frame.top {
    z-index: 2;
  }

  /* Zoomed into. Its corners would be drawn as much larger as it is. */
  .frame.near,
  .frame.near button.picture {
    cursor: grab;
    border-radius: 0;
  }

  .frame.eased {
    transition:
      scale 240ms var(--ease),
      translate 240ms var(--ease);
  }

  .frame.held,
  .frame.held button.picture {
    cursor: grabbing;
  }

  .one .tools,
  .moving .tools {
    display: none;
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

    .moving .frame {
      transition: none;
    }
  }

  /* Over the photograph: an outline is painted under what the button holds. */
  .picture:focus-visible {
    outline: none;
  }

  .picture:focus-visible::after {
    content: "";
    position: absolute;
    inset: 0;
    border: 3px solid var(--accent);
    border-radius: inherit;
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

  /* What can be done with one frame of a stack, while it is pointed at. The cover says so
     all the time, in the place the others offer to become it. */
  .tools {
    position: absolute;
    left: 10px;
    bottom: 10px;
    display: flex;
    gap: 6px;
    pointer-events: none;
  }

  /* The grid's count chip, a little larger where it is pressed. */
  .tools button,
  .tools .is {
    display: flex;
    align-items: center;
    gap: 5px;
    min-height: 28px;
    padding: 0 11px 0 8px;
    border: 0;
    border-radius: var(--r-pill);
    font-size: var(--fs-200);
    font-weight: 550;
    line-height: 1;
    color: #fff;
    background: rgba(12, 12, 16, 0.64);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
  }

  .tools button {
    color: #15151a;
    background: rgba(255, 255, 255, 0.92);
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.35);
    opacity: 0;
    transition: opacity 140ms var(--ease);
  }

  .frame:hover .tools button,
  .frame:focus-within .tools button {
    opacity: 1;
    pointer-events: auto;
  }

  .tools button:hover:not(:disabled) {
    color: var(--accent-ink);
    background: var(--accent);
  }

  .tools svg,
  .crown svg {
    flex: none;
    width: 14px;
    height: 14px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .tools .is svg,
  .crown.on svg {
    fill: currentColor;
  }

  /* A frame too narrow for the words gets the marks. */
  .tools.small {
    left: 6px;
    bottom: 6px;
    gap: 4px;
  }

  .tools.small button,
  .tools.tiny .is {
    justify-content: center;
    width: 28px;
    padding: 0;
  }

  .tools.small button span,
  .tools.tiny .is span {
    display: none;
  }

  /* Only a correction slow enough to notice. */
  .fixing :is(.tools, .actions) button {
    opacity: 0.6;
    transition: opacity 120ms var(--ease) 250ms;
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

  /* Glass takes its colour from what is behind it, and behind these is the pane, which is
     already dark or already light. They get the ground a control has instead. */
  .pane :is(.actions, .puck) {
    --glass-radius: var(--r-pill);
    background-color: var(--glass-ctl);
  }

  .actions .count {
    min-width: 7ch;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  .actions .crown {
    min-width: 116px;
  }

  .actions .crown.on,
  .actions .crown.on:hover {
    background: none;
    border-color: transparent;
    cursor: default;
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

  /* And the count goes in front of the date. */
  .actions.narrow .count {
    position: absolute;
    bottom: 100%;
    left: 4px;
    min-width: 0;
    font-size: var(--fs-200);
    line-height: 20px;
  }

  .actions.narrow .reset {
    position: absolute;
    right: 0;
    bottom: 100%;
    min-height: 20px;
    padding: 0 4px;
    font-size: var(--fs-200);
  }

  .actions.narrow:has(.count) .when {
    left: 64px;
    text-align: left;
  }

  /* Centred in the margin `SIDE` opens down each edge — which is the margin the
     frames are laid out inside, so an arrow is never over a photograph. Square,
     because the puck is round. */
  .lane {
    z-index: 2; /* over a photograph zoomed into */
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
    background-color: color-mix(in srgb, var(--glass-ink) 14%, var(--glass-ctl));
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
  .pane.resting .lane:not(.close) .puck:not(:focus-visible) {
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
