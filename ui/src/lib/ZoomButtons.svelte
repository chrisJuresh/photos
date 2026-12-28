<script>
  // Fewer photographs and larger, or more and smaller: one pill in two halves.
  import { beyond } from "./zoom.js";

  let { size, onzoom } = $props();

  const STEPS = [
    { by: -1, label: "Zoom out", title: "Smaller photos, more on screen", path: "M3.5 8h9" },
    { by: 1, label: "Zoom in", title: "Larger photos, fewer on screen", path: "M3.5 8h9M8 3.5v9" },
  ];
</script>

<div class="zoom" role="group" aria-label="Photo size">
  {#each STEPS as { by, label, title, path } (by)}
    {@const next = beyond(size, by)}
    <button class="menu" {title} aria-label={label} disabled={next === null} onclick={() => onzoom(next)}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d={path} /></svg>
    </button>
  {/each}
</div>

<style>
  .zoom {
    flex: none;
    display: flex;
  }

  /* Each round end is further from its mark than the seam is, so the marks are moved in. */
  .zoom button.menu {
    width: 34px;
    padding: 0 0 0 3px;
    border-radius: var(--r-pill) 0 0 var(--r-pill);
  }

  /* The seam is one border, the first half's. */
  .zoom button.menu + button.menu {
    padding: 0 3px 0 0;
    border-left: 0;
    border-radius: 0 var(--r-pill) var(--r-pill) 0;
  }

  /* At the last size the mark fades and the pill stays whole. */
  .zoom button.menu:disabled {
    opacity: 1;
  }

  svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    transition: opacity 120ms var(--ease);
  }

  :disabled svg {
    opacity: 0.35;
  }
</style>
