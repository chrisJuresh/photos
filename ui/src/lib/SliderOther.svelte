<script>
  // Four other looks for the zoom, over one real slider.
  import { SIZES, beyond, placeOf, sizeAt } from "./zoom.js";

  let { look, size, onzoom } = $props();

  const place = $derived(placeOf(size));
  const STEPS = SIZES.length - 1;

  let from = 0;
  let dragged = false;
  function press(event) {
    from = event.clientX;
    dragged = false;
  }
  function moved(event) {
    if (event.buttons && Math.abs(event.clientX - from) > 3) dragged = true;
  }
  // A click on one of the frames means that one, not somewhere near it.
  function settle() {
    if (look === "frames" && !dragged) onzoom(SIZES[Math.round((placeOf(size) / 100) * STEPS)]);
  }
</script>

{#snippet frame(x, y, width, height, rx)}
  <svg viewBox="0 0 16 16" aria-hidden="true"><rect {x} {y} {width} {height} {rx} /></svg>
{/snippet}

{#snippet mark(by, label, title)}
  {@const next = beyond(size, by)}
  <button class="mark" {title} aria-label={label} aria-disabled={next === null} onclick={() => next !== null && onzoom(next)}>
    {#if by < 0}{@render frame(4.75, 5.75, 6.5, 4.5, 1)}{:else}{@render frame(1.75, 3.75, 12.5, 8.5, 1.75)}{/if}
  </button>
{/snippet}

<div class="zoom {look}" role="group" aria-label="Photo size" style:--at={place / 100}>
  {#if look === "tucked"}
    <!-- What it is at rest: a frame as large as the photographs are. -->
    <span class="rest"><svg viewBox="0 0 16 16" aria-hidden="true">
      {#each [place / 100] as at (0)}
        {@const w = 5 + 8.5 * at}
        {@const h = 3.6 + 5.9 * at}
        <rect class="ghost" x="1.25" y="3.25" width="13.5" height="9.5" rx="2" />
        <rect class="now" x={8 - w / 2} y={8 - h / 2} width={w} height={h} rx={0.8 + at} />
      {/each}
    </svg></span>
  {/if}
  <div class="inside">
    {#if look !== "frames"}{@render mark(-1, "Zoom out", "Smaller photos, more on screen")}{/if}
    <div class="track">
      {#if look === "frames"}
        {#each SIZES as _, i (i)}
          {@const lit = Math.max(0, 1 - Math.abs((place / 100) * STEPS - i))}
          {@const w = 5 + i * 2}
          <i style:left="{(i / STEPS) * 100}%" style:width="{w}px" style:height="{3.5 + i * 1.5}px" style:--lit={lit}></i>
        {/each}
        <i class="here" style:left="{place}%" style:width="{5 + (place / 100) * 10}px" style:height="{3.5 + (place / 100) * 7.5}px"></i>
      {:else}
        <i class="line"></i><i class="line done"></i><i class="knob"></i>
      {/if}
      <input
        type="range"
        min="0"
        max="100"
        step="any"
        aria-label="Photo size"
        aria-valuetext="{size} pixels tall"
        value={place}
        onpointerdown={press}
        onpointermove={moved}
        onclick={settle}
        oninput={(event) => onzoom(sizeAt(event.currentTarget.valueAsNumber))}
      />
    </div>
    {#if look !== "frames"}{@render mark(1, "Zoom in", "Larger photos, fewer on screen")}{/if}
  </div>
</div>

<style>
  .zoom {
    --grip: 20px;
    --shade: drop-shadow(0 0 2px var(--glass-halo)) drop-shadow(0 0 1px var(--glass-halo));
    position: relative;
    flex: none;
    height: var(--ctl);
    color: var(--glass-text);
    border-radius: var(--r-pill);
  }

  .inside {
    display: flex;
    align-items: center;
    height: 100%;
  }

  /* Near-black on clear glass is lost over a dark photograph, so light gets the ground. */
  :global(:root[data-theme="light"]) .bead,
  .marker,
  .frames,
  .tucked {
    background: var(--glass-ctl);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--glass-text) 14%, transparent);
    transition: box-shadow 120ms var(--ease);
  }

  :is(.marker, .frames, .tucked):hover {
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--glass-text) 24%, transparent);
  }

  .mark {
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

  .mark:hover:not([aria-disabled="true"]) {
    background: color-mix(in srgb, var(--glass-ink) 9%, transparent);
  }

  .mark svg {
    transition: opacity 120ms var(--ease);
  }

  .mark[aria-disabled="true"] {
    cursor: default;
  }

  .mark[aria-disabled="true"] svg {
    opacity: 0.4;
  }

  svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    filter: var(--shade);
  }

  .track {
    position: relative;
    width: 96px;
    height: 100%;
    margin: 0 4px;
    filter: var(--shade);
  }

  .track i {
    position: absolute;
    top: 50%;
    translate: 0 -50%;
    pointer-events: none;
  }

  .line {
    left: 0;
    right: 0;
    height: 1.5px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.34;
  }

  .line.done {
    right: auto;
    width: calc(var(--at) * 100%);
    opacity: 0.95;
  }

  .knob {
    left: calc(var(--at) * 100%);
    background: currentColor;
  }

  .track .knob {
    translate: -50% -50%;
  }

  /* The real slider: its middle runs from one end of the line to the other. */
  input {
    appearance: none;
    position: absolute;
    top: 0;
    left: calc(var(--grip) / -2);
    width: calc(100% + var(--grip));
    height: 100%;
    min-height: 0;
    margin: 0;
    padding: 0;
    background: none;
    border: 0;
    border-radius: var(--r-pill);
    cursor: pointer;
  }

  input::-webkit-slider-runnable-track {
    height: 100%;
  }

  input::-webkit-slider-thumb {
    appearance: none;
    width: var(--grip);
    height: 100%;
  }

  input::-moz-range-track {
    height: 100%;
    background: none;
  }

  input::-moz-range-thumb {
    width: var(--grip);
    height: 100%;
    background: none;
    border: 0;
  }

  input:focus-visible {
    outline: 2px solid var(--accent);
    box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.6);
  }

  /* ------------------------------------------------------ line and bead: straight on the glass */

  .bead .knob {
    width: 11px;
    height: 11px;
    border-radius: 50%;
    transition: scale 160ms var(--ease);
  }

  .bead .track:hover .knob {
    scale: 1.18;
  }

  .bead .track:active .knob {
    scale: 1.36;
  }

  .bead .mark {
    width: 26px;
  }

  /* ------------------------------------------------------ fine marker */

  .marker .knob {
    width: 2px;
    height: 13px;
    border-radius: 1px;
    transition: height 160ms var(--ease), width 160ms var(--ease);
  }

  .marker .track:hover .knob {
    height: 16px;
  }

  .marker .track:active .knob {
    width: 3px;
    height: 18px;
  }

  /* The line stops short of the marker on both sides. */
  .marker .line {
    left: min(calc(var(--at) * 100% + 5px), 100%);
  }

  .marker .line.done {
    left: 0;
    width: max(0px, calc(var(--at) * 100% - 5px));
  }

  /* ------------------------------------------------------ growing frames */

  .frames .track {
    width: 100px;
    margin: 0 17px 0 15px;
  }

  .frames .track i {
    translate: -50% -50%;
    border: 1.25px solid currentColor;
    border-radius: 2px;
    opacity: calc(0.5 * (1 - var(--lit)));
    transition: opacity 120ms var(--ease);
  }

  .frames .track:hover i {
    opacity: calc(0.75 * (1 - var(--lit)));
  }

  /* The one the photographs are at: it grows as it goes. */
  .frames .track i.here {
    box-sizing: content-box;
    border-width: 1px;
    background: currentColor;
    opacity: 1;
  }

  /* ------------------------------------------------------ tucked away */

  .tucked {
    width: var(--ctl);
    overflow: hidden;
    transition: width 260ms var(--ease) 260ms, box-shadow 120ms var(--ease);
  }

  .tucked .inside {
    position: absolute;
    right: 0;
    width: 158px;
    opacity: 0;
    transition: opacity 160ms var(--ease) 260ms;
  }

  .tucked .track {
    width: 88px;
    margin: 0 5px;
  }

  .tucked .knob {
    width: 11px;
    height: 11px;
    border-radius: 50%;
  }

  .rest {
    position: absolute;
    inset: 0 0 0 auto;
    width: var(--ctl);
    display: grid;
    place-items: center;
    pointer-events: none;
    transition: opacity 160ms var(--ease) 260ms;
  }

  .rest .ghost {
    opacity: 0.4;
    stroke-width: 1.25;
  }

  .rest .now {
    fill: currentColor;
    stroke: none;
  }

  /* `:active` keeps it open while a drag runs off the end of it. */
  .tucked:is(:hover, :active, :has(:focus-visible)) {
    width: 158px;
    transition-delay: 0ms;
  }

  .tucked:is(:hover, :active, :has(:focus-visible)) .inside {
    opacity: 1;
    transition-delay: 60ms;
  }

  .tucked:is(:hover, :active, :has(:focus-visible)) .rest {
    opacity: 0;
    transition-delay: 0ms;
  }

  /* ------------------------------------------------------ no room for a track */

  @media (max-width: 1190px) {
    .zoom:not(.tucked, .frames) .track {
      display: none;
    }
  }
</style>
