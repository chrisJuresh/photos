<script>
  // Fewer photographs and larger, or more and smaller: a line with a bead on it, and a mark
  // at either end that goes a stop that way.
  import { RUNGS, beyond, placeOf, settled, sizeAt } from "./zoom.js";

  let { size, onzoom } = $props();

  const place = $derived(placeOf(size));
  const seen = $derived(settled(size)); // what the photographs are at, which a stop goes from

  // A key goes to the next size there is, where the browser's own step would not show.
  function key(event) {
    const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    const next = beyond(seen, by, RUNGS);
    if (next !== null) onzoom(next);
  }
</script>

{#snippet mark(by, label, title, x, y, width, height, rx)}
  {@const next = beyond(seen, by)}
  <button
    {title}
    aria-label={label}
    aria-disabled={next === null}
    onclick={() => next !== null && onzoom(next)}
  >
    <svg viewBox="0 0 16 16" aria-hidden="true"><rect {x} {y} {width} {height} {rx} /></svg>
  </button>
{/snippet}

<div class="zoom" role="group" aria-label="Photo size">
  {@render mark(-1, "Zoom out", "Smaller photos, more on screen", 4.75, 5.75, 6.5, 4.5, 1)}
  <div class="track" style:--at={place / 100}>
    <i class="line"></i>
    <i class="line done"></i>
    <i class="bead"></i>
    <input
      type="range"
      min="0"
      max="100"
      step="any"
      aria-label="Photo size"
      aria-valuetext="{seen} pixels tall"
      value={place}
      onkeydown={key}
      oninput={(event) => onzoom(sizeAt(event.currentTarget.valueAsNumber))}
    />
  </div>
  {@render mark(1, "Zoom in", "Larger photos, fewer on screen", 1.75, 3.75, 12.5, 8.5, 1.75)}
</div>

<style>
  /* Each mark is in the middle of a circle the size of the buttons beside it, which leaves
     11px either side of the small frame and 8 of the large one. The margins make that 12px
     from either frame to the line. All of it is on whole pixels. */
  .zoom {
    --bead: 12px;
    --run: 84; /* px the bead goes: it stops with its edge at the end of the line */
    flex: none;
    display: flex;
    height: var(--ctl);
    color: var(--glass-text);
    border-radius: var(--r-pill);
  }

  /* Near-black on clear glass is lost over a dark photograph, so on white it has the ground
     the buttons have. */
  :global(:root[data-theme="light"]) .zoom {
    background: var(--glass-ctl);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--glass-text) 14%, transparent);
  }

  button {
    flex: none;
    width: var(--ctl);
    height: 100%;
    min-height: 0;
    padding: 0;
    color: inherit;
    background: none;
    border: 0;
    border-radius: 50%;
  }

  button:hover:not([aria-disabled="true"]) {
    background: color-mix(in srgb, var(--glass-ink) 10%, transparent);
  }

  button:active:not([aria-disabled="true"]) {
    background: color-mix(in srgb, var(--glass-ink) 20%, transparent);
  }

  [aria-disabled="true"],
  [aria-disabled="true"]:is(:hover, :active) {
    background: none;
    cursor: default;
  }

  svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    transition: opacity 120ms var(--ease);
  }

  [aria-disabled="true"] svg {
    opacity: 0.4;
  }

  /* Two shades, as the words have: a white mark over a bright sky. */
  svg,
  .track {
    filter: drop-shadow(0 0 2px var(--glass-halo)) drop-shadow(0 0 1px var(--glass-halo));
  }

  .track {
    position: relative;
    flex: none;
    width: calc(var(--run) * 1px + var(--bead));
    margin: 0 4px 0 1px;
  }

  .track i {
    position: absolute;
    left: 0;
    pointer-events: none;
  }

  .line {
    top: calc(50% - 1px);
    width: 100%;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.32;
  }

  .line.done {
    transform-origin: left;
    scale: calc((var(--at) * var(--run) + 6) / (var(--run) + 12)) 1; /* to the bead's middle */
    opacity: 1;
  }

  .bead {
    top: calc(50% - var(--bead) / 2);
    width: var(--bead);
    height: var(--bead);
    translate: calc(var(--at) * var(--run) * 1px);
  }

  .bead::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: currentColor;
    transition: scale 160ms var(--ease);
  }

  .track:hover .bead::before {
    scale: 1.17;
  }

  .track:active .bead::before {
    scale: 1.34;
  }

  /* A stop or a key is walked to, in the time the photographs take. */
  .bead,
  .done {
    transition: translate 260ms var(--ease), scale 260ms var(--ease);
  }

  /* Under the pointer it keeps up. */
  .track:active :is(.bead, .done) {
    transition: none;
  }

  /* The real slider, unseen over the line. Its knob is the bead's size and in its place, so
     the pointer holds the bead wherever it is taken. */
  input {
    appearance: none;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    min-height: 0;
    margin: 0;
    padding: 0;
    background: none;
    border: 0;
    outline: none;
    cursor: pointer;
    touch-action: pan-y;
  }

  input::-webkit-slider-runnable-track {
    height: 100%;
  }

  input::-webkit-slider-thumb {
    appearance: none;
    width: var(--bead);
    height: 100%;
  }

  input::-moz-range-track {
    height: 100%;
    background: none;
  }

  input::-moz-range-thumb {
    box-sizing: border-box;
    width: var(--bead);
    height: 100%;
    background: none;
    border: 0;
  }

  /* The other controls' ring, round the bead. */
  .track:has(:focus-visible) .bead::before {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
    box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.6);
  }

  /* No room for the line. The marks are two buttons then, on a button's ground. */
  @media (max-width: 1190px) {
    .track {
      display: none;
    }

    .zoom {
      background: var(--glass-ctl);
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--glass-text) 14%, transparent);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .bead,
    .done,
    .bead::before {
      transition: none;
    }
  }
</style>
