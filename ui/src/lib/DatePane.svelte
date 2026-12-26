<script>
  // The years down the right edge, with the months of the one the reader is in and the month
  // itself lit: while the sheet moves or the pointer is at that edge. A press on the edge
  // goes there, and a drag scrolls.
  import { onMount } from "svelte";
  import { monthName } from "./day.js";
  import { ladder, placeAt } from "./scale.js";

  // `dayAt` is the day at the top of the window: null if undated, undefined if not known yet.
  let { dayAt, months = [], hidden = false } = $props();

  const LINGER_MS = 700;
  const SETTLE_MS = 140; // in a year before it opens, so that flying past it does not

  let here = $state(null); // the day it was when the month last changed; null is undated
  let moving = $state(false);
  let tall = $state(0); // the edge, in px
  let along = $state(null); // the pointer, down the edge
  let held = $state(false);
  let over = $state(false); // the pointer is at the edge
  let wide = $state(null); // the year that is open
  let lively = $state(false); // the edge is up already, so what changes on it moves

  const reach = $derived(
    months.length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1,
  );
  const edge = $derived(ladder(months, reach, tall, wide));
  const rungs = $derived(edge.rungs);
  const aimed = $derived(along === null || !rungs.length ? null : placeAt(edge, along));
  const shown = $derived((moving || over) && months.length > 1);
  const letters = $derived.by(() => {
    const names = Array.from({ length: 12 }, (_, at) => monthName(`2001-${String(at + 1).padStart(2, "0")}-01`).name[0]);
    return edge.newest ? names.reverse() : names;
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

  // It does what the scrollbar does.
  $effect(() => {
    document.documentElement.classList.toggle("years", !hidden);
    return () => document.documentElement.classList.remove("years");
  });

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
      window.removeEventListener("scroll", onscroll);
      window.removeEventListener("scrollend", onscrollend);
    };
  });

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
</script>

<!-- The keys already go everywhere this does. -->
<div
  class="edge"
  role="presentation"
  aria-hidden="true"
  {hidden}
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
        <b class:none={!month} class:here={now && month?.day.startsWith(here.slice(0, 7))} class:aim={month && month.day === aimed?.day} style:--slot={slot + 1}>{month ? letters[slot] : ""}</b>
      {/each}
    </div>
  {/each}
</div>

<style>
  .edge[hidden] {
    display: none;
  }

  /* The page's own margin until it is used, so it covers no photograph at rest. */
  .edge {
    position: fixed;
    top: var(--s-5);
    right: 0;
    bottom: var(--s-5);
    z-index: 19;
    width: var(--page-right);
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
    width: calc(var(--page-right) - 3px); /* the line is 3px into the scrollbar */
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

  .rung :is(span, b).aim {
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

  /* The month it is. */
  .rung b.here {
    font-weight: 700;
    color: var(--accent);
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

  /* The bar reaches the edge. */
  @media (max-width: 1240px) {
    .edge {
      top: calc(var(--header-top) + var(--header-h) + var(--s-5));
    }
  }

  /* A finger cannot point at the edge first, so it can take hold while the years are up. */
  @media (hover: none) {
    .edge.shown {
      width: 44px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .edge :is(.rung, b, span) {
      transition: none !important;
    }
  }
</style>
