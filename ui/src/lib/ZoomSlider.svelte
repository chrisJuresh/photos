<script>
  // Fewer photographs and larger, or more and smaller. The pill is the track: it is filled
  // as far as the value in the colour of a control that is on, and a mark at either end
  // goes a stop that way.
  import { beyond, placeOf, sizeAt } from "./zoom.js";

  let { size, onzoom } = $props();

  const place = $derived(placeOf(size));

  let track = $state(null);
  // Where a press on a mark began, and whether it has moved enough to be a drag.
  let from = 0;
  let dragged = false;

  function press(event) {
    from = event.clientX;
    dragged = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  // The marks lie on the track, so a drag that starts on one is a drag of the slider.
  function pull(event) {
    if (!event.buttons || !track.offsetWidth) return;
    if (!dragged && Math.abs(event.clientX - from) < 4) return;
    dragged = true;
    const { left, width, height } = track.getBoundingClientRect();
    const along = (event.clientX - left - height / 2) / (width - height);
    onzoom(sizeAt(100 * Math.min(1, Math.max(0, along))));
  }

  function step(next) {
    if (!dragged && next !== null) onzoom(next);
    dragged = false;
  }
</script>

<!-- Not `disabled` at the last size, which would drop a drag that has just reached it. -->
{#snippet mark(by, label, title, x, y, width, height, rx)}
  {@const next = beyond(size, by)}
  <button
    {title}
    aria-label={label}
    aria-disabled={next === null}
    onpointerdown={press}
    onpointermove={pull}
    onclick={() => step(next)}
  >
    <svg viewBox="0 0 16 16" aria-hidden="true"><rect {x} {y} {width} {height} {rx} /></svg>
  </button>
{/snippet}

<div class="zoom" role="group" aria-label="Photo size" style:--at={place / 100}>
  {@render mark(-1, "Zoom out", "Smaller photos, more on screen", 4.75, 5.75, 6.5, 4.5, 1)}
  <input
    bind:this={track}
    type="range"
    min="0"
    max="100"
    step="any"
    aria-label="Photo size"
    aria-valuetext="{size} pixels tall"
    value={place}
    oninput={(event) => onzoom(sizeAt(event.currentTarget.valueAsNumber))}
  />
  {@render mark(1, "Zoom in", "Larger photos, fewer on screen", 1.75, 3.75, 12.5, 8.5, 1.75)}
</div>

<style>
  /* The other pills' ground and edge. The edge is drawn inside, so that the fill can lie
     over it and its end is concentric with the pill's. */
  .zoom {
    --wash: 16%;
    --line: 14%;
    position: relative;
    flex: none;
    display: flex;
    justify-content: space-between;
    width: 158px;
    height: var(--ctl);
    background: var(--glass-ctl);
    border-radius: var(--r-pill);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--glass-text) var(--line), transparent);
    touch-action: pan-y;
    transition: box-shadow 120ms var(--ease);
  }

  /* From a circle round the first mark to the whole pill. */
  .zoom::before {
    content: "";
    box-sizing: border-box;
    position: absolute;
    inset: 0 auto 0 0;
    width: calc(var(--ctl) + var(--at) * (100% - var(--ctl)));
    background: color-mix(in srgb, var(--glass-ink) var(--wash), transparent);
    border: 1px solid color-mix(in srgb, var(--glass-text) 26%, transparent);
    border-radius: inherit;
    transition:
      width 180ms var(--ease),
      background 120ms var(--ease);
  }

  /* Ink on a white pill says more than white on a clear one does. */
  :global(:root[data-theme="light"]) .zoom::before {
    opacity: 0.6;
  }

  .zoom:hover {
    --wash: 21%;
    --line: 24%;
  }

  .zoom:active {
    --wash: 26%;
  }

  /* Under the pointer it keeps up; a stop or a key is walked to. */
  .zoom:active::before {
    transition: background 120ms var(--ease);
  }

  .zoom button {
    position: relative;
    z-index: 1;
    width: var(--ctl);
    min-height: 0;
    padding: 0;
    color: var(--glass-text);
    background: none;
    border: 0;
    border-radius: 50%;
    touch-action: inherit;
  }

  .zoom button:hover:not([aria-disabled="true"]) {
    background: color-mix(in srgb, var(--glass-ink) 7%, transparent);
  }

  svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    /* Two shades, as the words have: a white mark on a light fill over a bright sky. */
    filter: drop-shadow(0 0 2px var(--glass-halo)) drop-shadow(0 0 1px var(--glass-halo));
    transition: opacity 120ms var(--ease);
  }

  [aria-disabled="true"] {
    cursor: default;
  }

  [aria-disabled="true"] svg {
    opacity: 0.4;
  }

  /* The real slider, unseen over the whole pill and under the marks. Its knob is as wide as
     the end of the fill, so the pointer holds that end wherever it is taken. */
  input {
    appearance: none;
    position: absolute;
    inset: 0;
    width: 100%;
    min-height: 0;
    margin: 0;
    padding: 0;
    background: none;
    border: 0;
    border-radius: inherit;
    cursor: pointer;
  }

  input::-webkit-slider-runnable-track {
    height: 100%;
  }

  input::-webkit-slider-thumb {
    appearance: none;
    width: var(--ctl);
    height: 100%;
  }

  input::-moz-range-track {
    height: 100%;
    background: none;
  }

  input::-moz-range-thumb {
    box-sizing: border-box;
    width: var(--ctl);
    height: 100%;
    background: none;
    border: 0;
  }

  /* The other controls' ring, with the dark in the gap that keeps it off a blue sky. */
  input:focus-visible {
    outline: 2px solid var(--accent);
    box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.6);
  }

  /* No room for a track: the two marks stand alone. */
  @media (max-width: 1190px) {
    .zoom {
      width: auto;
    }

    .zoom::before,
    input {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .zoom::before {
      transition: none;
    }
  }
</style>
