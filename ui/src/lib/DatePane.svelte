<script>
  // The month the reader is in, up beside the bar, and the years down the right edge with
  // the months of the one they are in: both while the sheet moves or the pointer is at that
  // edge. A press on the edge goes there, and a drag scrolls. Resting on the month brings
  // down a menu of every month there is, to press or drag through the same way.
  import { onMount } from "svelte";
  import { monthName } from "./day.js";
  import { refract } from "./glass.js";
  import { pop } from "./menu.js";
  import { ladder, nearest, placeAt, years } from "./scale.js";

  // `dayAt` is the day at the top of the window: null if undated, undefined if not known yet.
  let { dayAt, months = [], hidden = false } = $props();

  const LINGER_MS = 700;
  const LEAVE_MS = 260;
  const SETTLE_MS = 140; // in a year before it opens, so that flying past it does not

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
  let over = $state(false); // the pointer is at the edge
  let wide = $state(null); // the year that is open
  let lively = $state(false); // the edge is up already, so what changes on it moves

  const rows = $derived(open ? years(months, document.documentElement.scrollHeight) : []);
  const reach = $derived(
    months.length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1,
  );
  const edge = $derived(ladder(months, reach, tall, wide));
  const rungs = $derived(edge.rungs);
  const aimed = $derived(along === null || !rungs.length ? null : placeAt(edge, along));
  const shown = $derived((moving || over) && !open && rungs.length > 1);
  const letters = $derived.by(() => {
    const names = Array.from({ length: 12 }, (_, at) => monthName(`2001-${String(at + 1).padStart(2, "0")}-01`).name[0]);
    return rungs.length && rungs[0].year > rungs.at(-1).year ? names.reverse() : names;
  });

  // Where the month is among the open year's, from 1. It stays put on the way to another year.
  let last = 1;
  const spot = $derived.by(() => {
    const open = rungs.find((rung) => rung.year === wide);
    const at = here && open ? open.slots.findIndex((one) => one?.day.startsWith(here.slice(0, 7))) : -1;
    return at < 0 ? last : (last = at + 1);
  });

  // While the edge is held it keeps still under the pointer.
  $effect(() => {
    const year = here?.slice(0, 4);
    if (held || !year) return;
    const settling = setTimeout(() => (wide = year), SETTLE_MS);
    return () => clearTimeout(settling);
  });

  $effect(() => {
    if (!shown) return;
    const next = requestAnimationFrame(() => (lively = true));
    return () => {
      cancelAnimationFrame(next);
      lively = false;
    };
  });

  const day = $derived(pointed?.day ?? aimed?.day ?? here);
  const words = $derived(monthName(day));
  const lit = $derived(day?.slice(0, 7) ?? "none");

  // Two years can meet in one row, and the bottom of the page is short of the last of them:
  // while the page is where a press put it, it is in the month that was pressed.
  let went = null;
  $effect(() => {
    void months;
    went = null;
  });
  function go({ day, top }) {
    window.scrollTo(0, top);
    went = { day, y: window.scrollY };
    look();
  }

  // A scroll event that stays in one month changes nothing at all.
  function look() {
    if (went?.y !== window.scrollY) went = null;
    // The top is where a view opens and where changing it goes back to.
    const next = went ? went.day : dayAt(window.scrollY);
    if (next !== undefined && next?.slice(0, 7) !== here?.slice(0, 7)) here = next;
    if (!shown && here) wide = here.slice(0, 4);
    return next !== undefined;
  }

  onMount(() => {
    let leaving = 0;
    const onscroll = () => {
      clearTimeout(leaving);
      if (window.scrollY > 0 && look()) moving = true;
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
    go(placeAt(edge, along));
  }

  function edgemove(event) {
    const before = along;
    along = down(event);
    if (held && along !== before) go(placeAt(edge, along));
  }

  // The year it was let go in opens, so what is under the pointer is not what it chose.
  function edgeup(event) {
    held = false;
    along = null;
    if (event.pointerType !== "mouse") over = false;
  }

  function edgeenter() {
    look();
    over = true;
  }

  function edgeleave() {
    if (held) return;
    over = false;
    along = null;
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
    if (pointed) go(pointed);
  }

  function onpointermove(event) {
    const before = pointed;
    follow(event);
    if (held && pointed && pointed !== before) go(pointed);
  }

  function onpointerup(event) {
    held = false;
    if (event.pointerType !== "mouse") leave();
  }
</script>

<!-- The keys and the scrollbar already go everywhere this does. -->
<div class="dates" aria-hidden="true" {hidden}>
  <div
    class="edge"
    role="presentation"
    class:shown
    class:lively
    class:using={over}
    style:--pitch="{edge.pitch}px"
    bind:clientHeight={tall}
    onpointerenter={edgeenter}
    onpointerdown={edgedown}
    onpointermove={edgemove}
    onpointerup={edgeup}
    onpointercancel={edgeup}
    onpointerleave={edgeleave}
  >
    {#each rungs as rung (rung.year)}
      {@const now = here?.startsWith(rung.year)}
      <div class="rung" class:open={edge.named && rung.year === wide} style:--y="{rung.y}px">
        <span class:here={now} class:aim={aimed?.day.startsWith(rung.year)}>{rung.year.slice(2)}</span>
        {#each rung.slots as month, slot (slot)}
          <b class:none={!month} class:aim={month && month.day === aimed?.day} style:--slot={slot + 1}>{month ? letters[slot] : ""}</b>
        {/each}
        {#if edge.named && rung.year === wide}
          <em class:gone={!now} style:--slot={spot}><i>{letters.join("\n")}</i></em>
        {/if}
      </div>
    {/each}
  </div>
  <div
    class="glass month"
    role="presentation"
    class:shown={moving || open || over}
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

  .rung {
    position: absolute;
    top: 0;
    right: 0;
    width: var(--page-inset);
    height: var(--pitch);
    line-height: var(--pitch);
    text-align: center;
    color: var(--dim);
    opacity: 0;
    transform: translateY(var(--y));
    pointer-events: none;
    transition: opacity 240ms var(--ease);
  }

  .edge.shown .rung {
    opacity: 1;
    transition-duration: 140ms;
  }

  /* Two figures, which is what the margin holds: they stand on the page, not a photograph. */
  .rung span {
    display: block;
    font-size: var(--fs-100);
    font-weight: 500;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
    transition: color 160ms var(--ease);
  }

  .rung span.here {
    font-weight: 700;
    color: var(--text);
  }

  .rung span.aim,
  .rung b.aim {
    color: var(--text);
  }

  /* The months are folded up behind the year's name until it opens, and come down from it
     at the pace the years below make way. */
  .rung b {
    position: absolute;
    inset: 0;
    font-size: 10px;
    font-weight: 500;
    opacity: 0;
  }

  .rung.open b {
    opacity: 1;
    transform: translateY(calc(var(--slot) * var(--pitch)));
  }

  .rung b.none::before {
    content: "";
    position: absolute;
    top: calc(50% - 1px);
    left: calc(50% - 1px);
    width: 2px;
    height: 2px;
    border-radius: 50%;
    background: currentColor;
    opacity: 0.6;
  }

  /* The month it is: a disc that goes from letter to letter, and the letters again in the
     page's own colour, which stay where they are while it passes over them. */
  em {
    position: absolute;
    top: calc(50% - 7px);
    left: calc(50% - 7px);
    width: 14px;
    height: 14px;
    border-radius: 50%;
    overflow: hidden;
    font-style: normal;
    color: var(--bg);
    background: var(--text);
    transform: translateY(calc(var(--slot) * var(--pitch)));
    /* Once its year has opened. */
    animation: land 160ms var(--ease) 180ms backwards;
  }

  em.gone {
    opacity: 0;
  }

  em i {
    display: block;
    width: auto;
    height: auto;
    margin-top: calc(7px + var(--pitch) / 2);
    font-size: 10px;
    font-style: normal;
    font-weight: 700;
    white-space: pre;
    transform: translateY(calc(var(--slot) * var(--pitch) * -1));
  }

  em i::before {
    content: none;
  }

  .edge.lively {
    --move: 300ms cubic-bezier(0.3, 0, 0.1, 1);
  }

  .edge.lively .rung {
    transition:
      opacity 140ms var(--ease),
      transform var(--move);
  }

  .edge.lively b {
    transition:
      opacity 90ms linear,
      transform var(--move),
      color 120ms var(--ease);
  }

  .edge.lively .open b {
    transition:
      opacity 160ms linear 120ms,
      transform var(--move),
      color 120ms var(--ease);
  }

  .edge.lively em {
    transition:
      opacity 100ms linear,
      transform 200ms var(--ease);
  }

  .edge.lively em i {
    transition: transform 200ms var(--ease);
  }

  @keyframes land {
    from {
      opacity: 0;
    }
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
    .edge.lively,
    .month,
    .month.shown {
      transition: none;
    }

    .edge :is(.rung, b, em, i, span) {
      animation: none !important;
      transition: none !important;
    }
  }
</style>
