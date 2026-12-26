<script>
  // The years down the right edge, beside the scrollbar: each month is as long here as it is
  // on the sheet. It comes up while the sheet moves or the pointer is at that edge, so the
  // photographs keep the whole width the rest of the time. A press goes to the start of the
  // month under it, and a drag scrolls.
  import { onMount } from "svelte";
  import { monthName } from "./day.js";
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
    event.currentTarget.setPointerCapture(event.pointerId);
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
  {onpointerdown}
  {onpointermove}
  {onpointerup}
  onpointercancel={onpointerup}
  {onpointerleave}
>
  <div class="glass rail" use:refract>
    <div class="track" bind:this={track}>
      <i></i>
      {#each drawn as mark (mark.day)}
        <span class:year={mark.year} style:top="{mark.y}px">{mark.year ?? ""}</span>
      {/each}
    </div>
  </div>
  {#if pointed}
    {@const words = monthName(pointed.day)}
    <div class="glass month" style:top="{y}px" use:refract>
      <strong>{words.name}</strong> <span class="muted">{words.year}</span>
    </div>
  {/if}
</div>

<style>
  /* Only the page's own margin until it is used, so it covers no photograph. */
  .scale {
    --rail: 48px;
    position: fixed;
    /* Under the month's label, which is level with the count. */
    top: calc(var(--header-top) + 28px + var(--glass-tally-h, 44px) / 2 + var(--s-2));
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
      top: calc(var(--header-top) + var(--header-h) + var(--glass-tally-h, 44px) + 2 * var(--s-2));
    }
  }

  @media (max-width: 940px) {
    .scale {
      top: calc(var(--header-top) + var(--header-h) + 34px + 2 * var(--s-2));
    }
  }

  .scale[hidden] {
    display: none;
  }

  /* One month is nowhere to go. Not `display: none`: its length is measured. */
  .scale.empty,
  .scale.empty .rail {
    visibility: hidden;
  }

  .scale.using {
    width: calc(var(--page-inset) + var(--rail));
  }

  /* The count's glass again, stood on end. */
  .rail,
  .month {
    --glass-tint: var(--glass-tint-tally);
    --glass-text: var(--glass-text-tally);
  }

  .rail {
    --glass-radius: 24px;
    position: absolute;
    inset: 0 var(--page-inset) 0 auto;
    width: var(--rail);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition:
      opacity 200ms var(--ease),
      visibility 0s 200ms;
  }

  .shown .rail {
    opacity: 1;
    visibility: visible;
    transition-duration: 120ms, 0s;
    transition-delay: 0s;
  }

  /* Short of the ends by half the pill that travels it and the gap it keeps. */
  .track {
    position: absolute;
    inset: 20px 0;
  }

  .track span {
    position: absolute;
    left: calc(50% - 1px);
    width: 2px;
    height: 2px;
    margin-top: -1px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--glass-text) 50%, transparent);
  }

  .track span.year {
    left: 0;
    width: 100%;
    height: 16px;
    margin-top: -8px;
    font-size: var(--fs-200);
    font-weight: 500;
    line-height: 16px;
    text-align: center;
    font-variant-numeric: tabular-nums;
    text-shadow: 0 0 5px var(--glass-halo), 0 0 1.5px var(--glass-halo);
    background: none;
  }

  /* Where the reader is: a control that is on, as the bar draws one. Moved by the scroll
     itself, so it costs nothing to keep up. */
  i {
    position: absolute;
    inset: 0;
  }

  i::after {
    content: "";
    position: absolute;
    inset: calc(var(--ctl-sm) / -2) 5px auto;
    height: var(--ctl-sm);
    border: 1px solid color-mix(in srgb, var(--glass-text) 36%, transparent);
    border-radius: var(--r-pill);
    background: color-mix(in srgb, var(--glass-ink) 18%, var(--glass-ctl));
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
    --glass-radius: 17px;
    position: absolute;
    right: calc(var(--page-inset) + var(--rail) + var(--s-2));
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 5px;
    width: 148px;
    height: 34px;
    margin-top: 3px; /* `y` is down the track, which starts 20px in */
    line-height: 34px;
    white-space: nowrap;
    pointer-events: none;
  }

  .month strong {
    font-size: var(--fs-400);
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .month .muted {
    color: color-mix(in srgb, var(--glass-text) 92%, transparent);
    font-variant-numeric: tabular-nums;
  }

  /* A finger has no way to point at the edge first, so it can take hold while it is up. */
  @media (hover: none) {
    .scale.shown {
      width: calc(var(--page-inset) + var(--rail));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rail {
      transition: none;
    }
  }
</style>
