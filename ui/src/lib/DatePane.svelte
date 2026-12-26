<script>
  // The month the reader is in, up beside the bar, and the years down the right edge: both
  // while the sheet moves or the pointer is at that edge. A press on the edge goes to a
  // year, and a drag scrolls. Resting on the month brings down a menu of every month there
  // is, to press or drag through the same way.
  import { onMount } from "svelte";
  import { monthName } from "./day.js";
  import { refract } from "./glass.js";
  import { pop } from "./menu.js";
  import { ladder, nearest, placeAt, placeOf, years } from "./scale.js";

  const LOOK = new URLSearchParams(location.search).get("years") ?? "line"; // PROTOTYPE

  // `dayAt` is the day at the top of the window: null if undated, undefined if not known yet.
  let { dayAt, months = [], hidden = false } = $props();

  const LINGER_MS = 700;
  const LEAVE_MS = 260;

  // A row of the menu, and where its dots are across it.
  const ROW = 24;
  const DOTS = 58;
  const PITCH = 12;

  let here = $state(null); // the day it was when the month last changed; null is undated
  let moving = $state(false);
  let open = $state(false);
  let pointed = $state(null);
  let grid = $state(null);
  let tall = $state(0); // the edge, in px
  let along = $state(null); // the pointer, down the edge
  let held = $state(false);
  let mark = $state(null); // where the page is, down the edge
  let done = $state(null); // and the line behind it, from the start of the year
  let wide = $state(null); // the year that is open; it waits while the edge is held

  const rows = $derived(open ? years(months, document.documentElement.scrollHeight) : []);
  const reach = $derived(
    months.length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1,
  );
  const rungs = $derived(tall > 0 ? ladder(months, reach, tall, LOOK === "letters" ? wide : null) : []);
  const aimed = $derived(along === null || !rungs.length ? null : placeAt(rungs, along));
  const at = $derived(rungs.find((rung) => here?.startsWith(rung.year)));

  $effect(() => {
    if (!held && here) wide = here.slice(0, 4);
  });

  // Every frame of a scroll, so it is written to the element and nothing is derived from it.
  function place() {
    if (!mark) return;
    const y = placeOf(rungs, window.scrollY, here);
    mark.hidden = y === null;
    if (y === null) return;
    mark.style.transform = `translateY(${y}px)`;
    if (done) done.style.transform = `translateY(${y - at.y - at.tall}px)`;
  }
  $effect(place);
  const day = $derived(pointed?.day ?? aimed?.day ?? here);
  const words = $derived(monthName(day));
  const lit = $derived(day?.slice(0, 7) ?? "none");

  // A scroll event that stays in one month changes nothing at all.
  function look() {
    // The top is where a view opens and where changing it goes back to.
    const next = dayAt(window.scrollY);
    if (next !== undefined && next?.slice(0, 7) !== here?.slice(0, 7)) here = next;
    return next !== undefined;
  }

  onMount(() => {
    let leaving = 0;
    const onscroll = () => {
      clearTimeout(leaving);
      if (window.scrollY > 0 && look()) moving = true;
      place();
    };
    // Not a pause between scroll events: a scrollbar held still is still being used.
    const onscrollend = () => {
      clearTimeout(leaving);
      leaving = setTimeout(() => (moving = false), LINGER_MS);
    };
    window.addEventListener("scroll", onscroll, { passive: true });
    window.addEventListener("scrollend", onscrollend);
    return () => {
      clearTimeout(leaving);
      clearTimeout(turning);
      window.removeEventListener("scroll", onscroll);
      window.removeEventListener("scrollend", onscrollend);
    };
  });

  let turning = 0;

  function enter() {
    clearTimeout(turning);
    if (open || months.length < 2) return;
    look();
    open = true;
  }

  function leave() {
    if (held) return;
    clearTimeout(turning);
    pointed = null;
    turning = setTimeout(() => (open = false), LEAVE_MS);
  }

  const down = (event) =>
    Math.max(0, Math.min(tall, event.clientY - event.currentTarget.getBoundingClientRect().top));

  function edgedown(event) {
    if (event.button !== 0 || !rungs.length) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    held = true;
    along = down(event);
    window.scrollTo(0, placeAt(rungs, along).top);
  }

  function edgemove(event) {
    const before = along;
    along = down(event);
    if (held && along !== before) window.scrollTo(0, placeAt(rungs, along).top);
  }

  function edgeup(event) {
    held = false;
    // The year it was let go in may open, and then the pointer is somewhere else.
    if (event.pointerType !== "mouse" || LOOK === "letters") along = null;
  }

  function edgeleave() {
    if (!held) along = null;
  }

  function follow(event) {
    if (!open) return; // on its way out
    const box = grid.getBoundingClientRect();
    const row = Math.max(0, Math.min(rows.length - 1, Math.floor((event.clientY - box.top) / ROW)));
    const column = Math.floor((event.clientX - box.left - DOTS) / PITCH);
    pointed = nearest(rows[row], column);
  }

  function onpointerdown(event) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    held = true;
    follow(event);
    if (pointed) window.scrollTo(0, pointed.top);
  }

  function onpointermove(event) {
    const before = pointed;
    follow(event);
    if (held && pointed && pointed !== before) window.scrollTo(0, pointed.top);
  }

  function onpointerup(event) {
    held = false;
    if (event.pointerType !== "mouse") leave();
  }
</script>

<!-- The keys and the scrollbar already go everywhere this does. -->
<div class="dates" aria-hidden="true" {hidden}>
  <div
    class="edge {LOOK}"
    role="presentation"
    class:shown={(moving || along !== null) && !open && rungs.length > 1}
    class:using={along !== null}
    bind:clientHeight={tall}
    onpointerdown={edgedown}
    onpointermove={edgemove}
    onpointerup={edgeup}
    onpointercancel={edgeup}
    onpointerleave={edgeleave}
  >
    {#each rungs as rung (rung.year)}
      <span class:here={lit.startsWith(rung.year)} style:top="{rung.y}px">{rung.year.slice(2)}</span>
      {#if LOOK === "ticks" || (LOOK === "letters" && rung.year === wide)}
        {#each rung.months as month (month.day)}
          <b class:here={month.day.startsWith(lit)} style:top="{month.y + month.tall / 2}px">
            {LOOK === "letters" ? monthName(month.day).name[0] : ""}
          </b>
        {/each}
      {/if}
    {/each}
    {#if LOOK === "line" && at}<u style:top="{at.y + 16}px" style:height="{at.tall - 16}px"><s bind:this={done}></s></u>{/if}
    <em bind:this={mark}></em>
  </div>
  <div
    class="glass month"
    role="presentation"
    class:shown={moving || open || along !== null}
    onpointerenter={enter}
    onpointerleave={leave}
    use:refract
  >
    <strong>{words.name}</strong> <span class="muted">{words.year}</span>
  </div>
  {#if open}
    <div
      class="glass popover menu"
      role="presentation"
      onpointerenter={enter}
      onpointerleave={leave}
      use:refract
      in:pop={{ duration: 180 }}
      out:pop={{ duration: 110 }}
    >
      <div
        class="grid"
        role="presentation"
        bind:this={grid}
        {onpointerdown}
        {onpointermove}
        {onpointerup}
        onpointercancel={onpointerup}
      >
        {#each rows as row (row.year)}
          <div class="row" class:here={lit.startsWith(row.year)}>
            <span class="year">{row.year}</span>
            {#each row.months as month, at (at)}
              <i class:none={!month} class:here={month?.day.startsWith(lit)} style:--much={month?.much ?? 0}></i>
            {/each}
          </div>
        {/each}
      </div>
    </div>
  {/if}
</div>

<style>
  .dates[hidden] {
    display: none;
  }

  /* The page's own margin until it is used, so it covers no photograph at rest. */
  .edge {
    position: fixed;
    top: calc(var(--header-top) + 56px + var(--s-5));
    right: 0;
    bottom: var(--s-5);
    z-index: 19;
    width: var(--page-inset);
    cursor: pointer;
    touch-action: none;
    user-select: none;
  }

  .edge.using {
    width: 44px;
  }

  /* Two figures, which is what the margin holds: they stand on the page, not a photograph. */
  .edge span {
    position: absolute;
    right: 0;
    width: var(--page-inset);
    text-align: center;
    letter-spacing: -0.02em;
    height: 16px;
    font-size: var(--fs-100);
    font-weight: 500;
    line-height: 16px;
    font-variant-numeric: tabular-nums;
    color: var(--dim);
    opacity: 0;
    pointer-events: none;
    transition:
      opacity 200ms var(--ease),
      color 120ms var(--ease);
  }

  .edge.shown > * {
    opacity: 1;
  }

  /* PROTOTYPE */
  b,
  u,
  em {
    position: absolute;
    right: 0;
    opacity: 0;
    pointer-events: none;
    transition: opacity 200ms var(--ease);
  }

  em {
    top: 0;
    right: 3px;
    width: 8px;
    height: 2px;
    margin-top: -1px;
    border-radius: 1px;
    background: var(--text);
  }

  /* line */
  u {
    right: 6px;
    width: 2px;
    border-radius: 1px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 22%, transparent);
  }

  s {
    position: absolute;
    inset: 0;
    background: var(--text);
  }

  .line em {
    right: 4px;
    width: 6px;
    height: 6px;
    margin-top: -3px;
    border-radius: 50%;
  }

  /* ticks */
  .ticks b {
    right: 5px;
    width: 4px;
    height: 1px;
    background: color-mix(in srgb, var(--text) 38%, transparent);
  }

  .ticks em {
    right: 2px;
    width: 10px;
  }

  /* letters */
  .letters b {
    width: var(--page-inset);
    height: 13px;
    margin-top: -6.5px;
    font-size: 9px;
    font-weight: 500;
    line-height: 13px;
    text-align: center;
    color: var(--dim);
  }

  .letters b,
  .letters span {
    transition:
      top 200ms var(--ease),
      opacity 200ms var(--ease);
  }

  .letters b.here {
    right: 0.5px;
    width: 13px;
    border-radius: 50%;
    font-weight: 700;
    color: var(--bg);
    background: var(--text);
  }

  .letters em {
    display: none;
  }

  .edge span.here {
    font-weight: 700;
    color: var(--text);
  }

  /* The count's ground at the other side of the bar, the size of the bar's own buttons. */
  .month {
    --glass-tint: var(--glass-tint-tally);
    --glass-text: var(--glass-text-tally);
    --tall: 32px;
    --at: calc(var(--header-top) + (56px - var(--tall)) / 2);
    position: fixed;
    top: var(--at);
    right: var(--page-inset);
    z-index: 21;
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 5px;
    /* One width, so it holds still while the months go by. */
    width: 96px;
    height: var(--tall);
    line-height: var(--tall);
    white-space: nowrap;
    cursor: default;
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 200ms var(--ease),
      visibility 0s 200ms;
  }

  .month.shown {
    opacity: 1;
    visibility: visible;
    transition-duration: 120ms, 0s;
    transition-delay: 0s;
  }

  strong {
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .muted {
    color: color-mix(in srgb, var(--glass-text) 92%, transparent);
    font-variant-numeric: tabular-nums;
  }

  /* Hung from the month as the bar's menus are from their pills. */
  .menu {
    position: fixed;
    top: calc(var(--header-top) + 28px + 16px + var(--s-2));
    right: var(--page-inset);
    z-index: 20;
    max-height: calc(100vh - 120px);
    padding: 10px;
    overflow: hidden auto;
    transform-origin: calc(100% - 40px) 0;
  }

  .grid {
    cursor: pointer;
    touch-action: none;
    user-select: none;
  }

  /* `ROW`, `DOTS` and `PITCH` above are these. */
  .row {
    display: flex;
    align-items: center;
    width: 210px;
    height: 24px;
    padding: 0 8px 0 10px;
    border-radius: var(--r-pill);
    font-size: var(--fs-200);
    font-variant-numeric: tabular-nums;
    color: color-mix(in srgb, var(--glass-text) 76%, transparent);
  }

  .row.here {
    color: var(--glass-text);
    background: color-mix(in srgb, var(--glass-ink) 9%, transparent);
  }

  .year {
    flex: none;
    width: 48px;
  }

  i {
    flex: none;
    display: grid;
    place-items: center;
    width: 12px;
    height: 24px;
  }

  i::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--glass-text);
    opacity: calc(0.3 + 0.55 * var(--much));
  }

  i.none::before {
    width: 2px;
    height: 2px;
    opacity: 0.25;
  }

  i.here::before {
    width: 8px;
    height: 14px;
    border-radius: 4px;
    opacity: 1;
  }

  /* No room beside the bar, so under it. */
  @media (max-width: 1240px) {
    .edge {
      top: calc(var(--header-top) + var(--header-h) + 32px + var(--s-2) + var(--s-5));
    }

    .month {
      --at: calc(var(--header-top) + var(--header-h) + var(--s-2));
    }

    .menu {
      top: calc(var(--header-top) + var(--header-h) + 32px + 2 * var(--s-2));
    }
  }

  /* A finger cannot point at the edge first, so it can take hold while the years are up. */
  @media (hover: none) {
    .edge.shown {
      width: 44px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .edge span,
    .month,
    .month.shown {
      transition: none;
    }
  }
</style>
