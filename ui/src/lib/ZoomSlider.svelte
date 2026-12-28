<script>
  // Fewer photographs and larger, or more and smaller: a slider with a step at either end.
  import { beyond, placeOf, sizeAt } from "./zoom.js";

  let { size, onzoom } = $props();

  const place = $derived(placeOf(size));
</script>

{#snippet step(by, label, title, path)}
  {@const next = beyond(size, by)}
  <button {title} aria-label={label} disabled={next === null} onclick={() => onzoom(next)}>
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d={path} /></svg>
  </button>
{/snippet}

<div class="zoom" role="group" aria-label="Photo size">
  {@render step(-1, "Zoom out", "Smaller photos, more on screen", "M3.5 8h9")}
  <input
    type="range"
    min="0"
    max="100"
    aria-label="Photo size"
    value={place}
    style:--at={place / 100}
    oninput={(event) => onzoom(sizeAt(event.currentTarget.valueAsNumber))}
  />
  {@render step(1, "Zoom in", "Larger photos, fewer on screen", "M3.5 8h9M8 3.5v9")}
</div>

<style>
  /* The other pills' ground and edge, round all three. */
  .zoom {
    flex: none;
    display: flex;
    align-items: center;
    height: var(--ctl);
    background: var(--glass-ctl);
    border: 1px solid color-mix(in srgb, var(--glass-text) 14%, transparent);
    border-radius: var(--r-pill);
  }

  .zoom button {
    width: 31px;
    min-height: 0;
    height: 100%;
    padding: 0;
    color: var(--glass-text);
    background: none;
    border: 0;
    border-radius: var(--r-pill);
  }

  .zoom button:hover:not(:disabled) {
    background: color-mix(in srgb, var(--glass-ink) 12%, transparent);
  }

  .zoom button:active:not(:disabled) {
    background: color-mix(in srgb, var(--glass-ink) 24%, transparent);
  }

  /* At the last size only the mark fades. */
  .zoom button:disabled {
    opacity: 1;
  }

  svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    filter: drop-shadow(0 0 2px var(--glass-halo));
    transition: opacity 120ms var(--ease);
  }

  :disabled svg {
    opacity: 0.35;
  }

  /* The whole height takes the pointer; the track is a line down the middle of it. */
  input {
    --knob: 14px;
    appearance: none;
    width: 92px;
    height: 100%;
    min-height: 0;
    margin: 0 2px;
    padding: 0;
    background: none;
    border: 0;
    border-radius: var(--r-pill);
    cursor: pointer;
  }

  /* Filled as far as the middle of the knob, which stops half its width short of each end. */
  input::-webkit-slider-runnable-track {
    --reach: calc(var(--knob) / 2 + var(--at) * (100% - var(--knob)));
    height: 3px;
    border-radius: 2px;
    background: linear-gradient(
      to right,
      color-mix(in srgb, var(--glass-text) 85%, transparent) var(--reach),
      color-mix(in srgb, var(--glass-text) 26%, transparent) var(--reach)
    );
  }

  input::-webkit-slider-thumb {
    appearance: none;
    width: var(--knob);
    height: var(--knob);
    margin-top: calc((3px - var(--knob)) / 2);
    border: 0;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.18), 0 1px 4px rgba(0, 0, 0, 0.45);
    transition: scale 160ms var(--ease);
  }

  input:hover::-webkit-slider-thumb {
    scale: 1.12;
  }

  input:active::-webkit-slider-thumb {
    scale: 1.2;
  }

  /* The same for Firefox, which has names of its own for the parts. */
  input::-moz-range-track {
    height: 3px;
    border-radius: 2px;
    background: color-mix(in srgb, var(--glass-text) 26%, transparent);
  }

  input::-moz-range-progress {
    height: 3px;
    border-radius: 2px;
    background: color-mix(in srgb, var(--glass-text) 85%, transparent);
  }

  input::-moz-range-thumb {
    width: var(--knob);
    height: var(--knob);
    border: 0;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.18), 0 1px 4px rgba(0, 0, 0, 0.45);
  }

  /* No room for a track: the two steps stand alone. */
  @media (max-width: 1190px) {
    input {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    input::-webkit-slider-thumb {
      transition: none;
    }
  }
</style>
