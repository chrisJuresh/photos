<script>
  // Which month the reader is in, beside the scrollbar while the sheet moves. Nothing here
  // is Svelte state, and a scroll event that stays in one month writes nothing at all. It
  // keeps to one place: following the scrollbar cost most of a millisecond a frame.
  import { onMount } from "svelte";
  import { monthLabel } from "./day.js";
  import { refract } from "./glass.js";

  // The day at the top of the window, null if undated, undefined if not known yet.
  // `quiet` while the year scale is in use, which names the month itself.
  let { dayAt, quiet = false } = $props();

  const LINGER_MS = 700;

  let label = $state(null);

  onMount(() => {
    const text = label.firstChild;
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
        text.data = monthLabel(day);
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

<div class="glass date" class:quiet aria-hidden="true" bind:this={label} use:refract>&nbsp;</div>

<style>
  .date {
    /* More ground than the bar's: these few words cross every photograph there is. */
    --glass-tint: color-mix(in srgb, var(--bg) 62%, transparent);
    --glass-radius: 15px;
    position: fixed;
    /* Level with the bar. */
    top: calc(var(--header-top) + 13px);
    right: var(--page-inset);
    z-index: 20;
    /* One width, so it holds still while the months go by. */
    width: 136px;
    height: 30px;
    line-height: 30px;
    text-align: center;
    white-space: nowrap;
    font-weight: 600;
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 200ms var(--ease),
      visibility 0s 200ms;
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

  @media (prefers-reduced-motion: reduce) {
    .date,
    .date:global(.shown) {
      transition: none;
    }
  }
</style>
