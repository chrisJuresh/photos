<script>
  // The years down the right edge, beside the scrollbar: each month is as long here as it is
  // on the sheet. It comes up while the sheet moves or the pointer is at that edge, so the
  // photographs keep the whole width the rest of the time. A press goes to the start of the
  // month under it, and a drag scrolls.
  import { onMount } from "svelte";
  import { monthLabel } from "./day.js";
  import { refract } from "./glass.js";
  import { marks, monthAt } from "./scale.js";

  let { months, hidden = false, using = $bindable(false) } = $props();

  const LINGER_MS = 900;
  const DRAG_MIN = 4; // px, below which a press is a press

  let track = $state(null);
  let tall = $state(0); // the track, in px
  let reach = $state(1); // how far the page scrolls
  let moving = $state(false);
  let y = $state(0); // the pointer, down the track
  let drag = null; // {from, live}

  const drawn = $derived(marks(months, reach, tall));
  const pointed = $derived(using ? monthAt(months, drawn, reach, tall, y) : null);

  $effect(() => {
    void months;
    if (!hidden) measure();
  });

  function measure() {
    tall = track?.clientHeight ?? 0;
    reach = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  onMount(() => {
    let leaving = 0;
    const onscroll = () => {
      clearTimeout(leaving);
      if (!moving && window.scrollY > 0) moving = true;
    };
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

  function follow(event) {
    y = Math.max(0, Math.min(tall, event.clientY - track.getBoundingClientRect().top));
  }

  function onpointerdown(event) {
    if (event.button !== 0) return;
    event.preventDefault();
    measure();
    follow(event);
    using = true;
    track.setPointerCapture(event.pointerId);
    drag = { from: y, live: false };
    const month = monthAt(months, drawn, reach, tall, y);
    if (month) window.scrollTo(0, month.top);
  }

  function onpointermove(event) {
    follow(event);
    using = true;
    if (!drag || (!drag.live && Math.abs(y - drag.from) < DRAG_MIN)) return;
    drag.live = true;
    window.scrollTo(0, (y / tall) * reach);
  }

  function onpointerup(event) {
    drag = null;
    if (event.pointerType !== "mouse") using = false;
  }

  function onpointerleave() {
    if (!drag) using = false;
  }
</script>

<svelte:window onresize={measure} />

<!-- The keys and the scrollbar already go everywhere this does. -->
<div
  class="scale"
  class:shown={moving || using}
  class:using
  class:empty={drawn.length < 2}
  {hidden}
  aria-hidden="true"
  bind:this={track}
  {onpointerdown}
  {onpointermove}
  {onpointerup}
  onpointercancel={onpointerup}
  {onpointerleave}
>
  <div class="face">
    {#each drawn as mark (mark.day)}
      <span class:year={mark.year} style:top="{mark.y}px">{mark.year ?? ""}</span>
    {/each}
    <i></i>
  </div>
  {#if pointed}
    <div class="glass month" style:top="{y}px" use:refract>{monthLabel(pointed.day)}</div>
  {/if}
</div>

<style>
  /* Only the page's own margin until it is used, so it covers no photograph. */
  .scale {
    position: fixed;
    top: calc(var(--header-top) + 56px);
    right: 0;
    bottom: var(--page-inset);
    z-index: 19;
    width: var(--page-inset);
    cursor: pointer;
    touch-action: none;
    user-select: none;
  }

  /* Where the month's label is under the bar, this is under that. */
  @media (max-width: 1240px) {
    .scale {
      top: calc(var(--header-top) + var(--header-h) + 56px);
    }
  }

  .scale[hidden] {
    display: none;
  }

  /* One month is nowhere to go. Not `display: none`: its length is measured. */
  .scale.empty {
    visibility: hidden;
  }

  .scale.empty .face {
    display: none;
  }

  .scale.using {
    width: 60px;
  }

  .face {
    position: absolute;
    inset: 0 0 0 auto;
    width: 84px;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition:
      opacity 200ms var(--ease),
      visibility 0s 200ms;
  }

  .shown .face {
    opacity: 1;
    visibility: visible;
    transition-duration: 120ms, 0s;
    transition-delay: 0s;
  }

  /* The whole height of the window, or its ends would show. */
  .face::before {
    content: "";
    position: fixed;
    inset: 0 0 0 auto;
    width: 84px;
    background: linear-gradient(
      to left,
      color-mix(in srgb, var(--bg) 82%, transparent) 40%,
      transparent
    );
  }

  span {
    position: absolute;
    right: 12px;
    width: 3px;
    height: 3px;
    margin-top: -1.5px;
    border-radius: 50%;
    background: var(--dim);
  }

  span.year {
    width: auto;
    height: 16px;
    margin-top: -8px;
    font-size: var(--fs-200);
    font-weight: 600;
    line-height: 16px;
    font-variant-numeric: tabular-nums;
    background: none;
  }

  /* Where the reader is. Moved by the scroll itself, so it costs nothing to keep up. */
  i {
    position: absolute;
    inset: 0 0 0 auto;
    width: 8px;
  }

  i::after {
    content: "";
    position: absolute;
    right: 0;
    top: 0;
    width: 8px;
    height: 2px;
    margin-top: -1px;
    border-radius: 1px;
    background: var(--accent);
  }

  @supports (animation-timeline: scroll()) {
    i {
      animation: down linear both;
      animation-timeline: scroll(root block);
    }

    @keyframes down {
      from {
        transform: translateY(0);
      }
      to {
        transform: translateY(100%);
      }
    }
  }

  @supports not (animation-timeline: scroll()) {
    i {
      display: none;
    }
  }

  .month {
    --glass-tint: color-mix(in srgb, var(--bg) 62%, transparent);
    --glass-radius: 15px;
    position: absolute;
    right: 64px;
    width: 136px;
    height: 30px;
    margin-top: -15px;
    line-height: 30px;
    text-align: center;
    white-space: nowrap;
    font-weight: 600;
    pointer-events: none;
  }

  /* A finger has no way to point at the edge first, so it can take hold while it is up. */
  @media (hover: none) {
    .scale.shown {
      width: 44px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .face {
      transition: none;
    }
  }
</style>
