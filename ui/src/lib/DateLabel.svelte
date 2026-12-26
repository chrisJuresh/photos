<script>
  // Which month the reader is in, beside the scrollbar while the sheet moves. Nothing here
  // is Svelte state, and a scroll event that stays in one month writes nothing at all. It
  // keeps to one place: following the scrollbar cost most of a millisecond a frame.
  import { onMount } from "svelte";
  import { monthName } from "./day.js";
  import { refract } from "./glass.js";

  // The day at the top of the window, null if undated, undefined if not known yet.
  // `quiet` while the year scale is in use, which names the month itself.
  let { dayAt, quiet = false } = $props();

  const LINGER_MS = 700;

  let label = $state(null);

  onMount(() => {
    const [name, year] = label.children;
    let month = "";
    let shown = false;
    let leaving = 0;

    function onscroll() {
      const y = window.scrollY;
      clearTimeout(leaving);
      // The top is where a view opens and where changing it goes back to.
      const day = y > 0 ? dayAt(y) : undefined;
      if (day === undefined) return;
      const next = day ? day.slice(0, 7) : "none";
      if (next !== month) {
        month = next;
        const words = monthName(day);
        name.textContent = words.name;
        year.textContent = words.year;
      }
      if (!shown) label.classList.toggle("shown", (shown = true));
    }

    // Not a pause between scroll events: a scrollbar held still is still being used.
    function onscrollend() {
      clearTimeout(leaving);
      leaving = setTimeout(() => label.classList.toggle("shown", (shown = false)), LINGER_MS);
    }

    window.addEventListener("scroll", onscroll, { passive: true });
    window.addEventListener("scrollend", onscrollend);
    return () => {
      clearTimeout(leaving);
      window.removeEventListener("scroll", onscroll);
      window.removeEventListener("scrollend", onscrollend);
    };
  });
</script>

<div class="glass date" class:quiet aria-hidden="true" bind:this={label} use:refract>
  <strong></strong> <span class="muted"></span>
</div>

<style>
  /* The count's twin at the other side of the bar: its ground, its height and its type. */
  .date {
    --glass-tint: var(--glass-tint-tally);
    --glass-text: var(--glass-text-tally);
    position: fixed;
    top: calc(var(--header-top) + (56px - var(--glass-tally-h, 44px)) / 2);
    right: var(--page-inset);
    z-index: 20;
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 5px;
    /* One width, so it holds still while the months go by. */
    width: 156px;
    height: var(--glass-tally-h, 44px);
    line-height: var(--glass-tally-h, 44px);
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 200ms var(--ease),
      visibility 0s 200ms;
  }

  strong {
    font-size: var(--fs-400);
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .muted {
    color: color-mix(in srgb, var(--glass-text) 92%, transparent);
    font-variant-numeric: tabular-nums;
  }

  .date:global(.shown) {
    opacity: 1;
    visibility: visible;
    transition-duration: 120ms, 0s;
    transition-delay: 0s;
  }

  .date.quiet {
    visibility: hidden;
  }

  /* No room beside the bar, so under it. */
  @media (max-width: 1240px) {
    .date {
      top: calc(var(--header-top) + var(--header-h) + var(--s-2));
    }
  }

  /* As tall as the count is there. */
  @media (max-width: 940px) {
    .date {
      height: 34px;
      line-height: 34px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .date,
    .date:global(.shown) {
      transition: none;
    }
  }
</style>
