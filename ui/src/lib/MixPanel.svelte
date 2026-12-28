<script>
  // What Best photos goes by: a slider for each style, from less of it to more.
  import { onDestroy } from "svelte";
  import { debounce } from "./api.js";
  import { changed, moved, shuffled, valueOf } from "./mix.js";

  let {
    // `[{title, sliders: [{name, label, about, start, style}]}]` from `/api/facets`.
    groups = [],
    // slider name -> where it stands; one that is not here stands where it starts.
    mix = {},
    onmix = () => {},
  } = $props();

  // The bead keeps up with the pointer, and the photographs follow when it rests.
  // svelte-ignore state_referenced_locally
  let here = $state({ ...mix });
  const settle = debounce((next) => onmix(next), 220);
  onDestroy(() => settle.now($state.snapshot(here)));

  const sliders = $derived(groups.flatMap((group) => group.sliders));

  function move(slider, value) {
    here = moved(here, slider, value);
    settle($state.snapshot(here));
  }

  function put(next) {
    here = next;
    settle.now(next);
  }
</script>

<div class="mix">
  <header>
    <h2>Style</h2>
    <button class="link" onclick={() => put(shuffled(sliders))}>Surprise me</button>
    {#if changed(here)}<button class="link" onclick={() => put({})}>Reset</button>{/if}
  </header>
  <div class="scroll" data-col>
    {#each groups as group (group.title)}
      <section>
        <h3 class="legend">{group.title}</h3>
        {#each group.sliders as slider (slider.name)}
          {@const value = valueOf(here, slider)}
          <label class:moved={slider.name in here} title={slider.about}>
            <span class="name">{slider.label}</span>
            <span class="track" style:--at={(value + 100) / 200}>
              <input
                type="range"
                data-item
                min="-100"
                max="100"
                step="5"
                {value}
                aria-label={slider.label}
                aria-valuetext={value === 0 ? "Not counted" : `${Math.abs(value)}% ${value < 0 ? "less" : "more"}`}
                oninput={(event) => move(slider, event.currentTarget.valueAsNumber)}
                ondblclick={() => move(slider, slider.start)}
              />
            </span>
          </label>
        {/each}
      </section>
    {/each}
  </div>
</div>

<style>
  .mix {
    display: flex;
    flex-direction: column;
    min-height: 0;
  }

  header {
    display: flex;
    align-items: center;
    gap: var(--s-3);
    min-height: 28px;
    padding: var(--s-2) var(--s-4) 0 18px;
    margin-bottom: var(--s-1);
  }

  h2 {
    flex: 1;
    margin: 0;
    font-size: var(--fs-400);
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: var(--lh-tight);
  }

  .scroll {
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: var(--s-2) var(--s-4) var(--s-4) 18px;
    scrollbar-width: thin;
    scrollbar-color: color-mix(in srgb, var(--glass-ink) 28%, transparent) transparent;
  }

  section + section {
    margin-top: var(--s-3);
    padding-top: var(--s-3);
    border-top: 1px solid var(--glass-line);
  }

  label {
    display: grid;
    grid-template-columns: 128px minmax(0, 1fr);
    align-items: center;
    min-height: 30px;
    color: color-mix(in srgb, var(--glass-text) 86%, transparent);
  }

  .moved {
    color: var(--glass-text);
    font-weight: 550;
  }

  .track {
    --bead: 12px;
    --x: calc(var(--at) * (100% - var(--bead)) + var(--bead) / 2);
    position: relative;
    height: 30px;
  }

  .track::before,
  .track::after {
    content: "";
    position: absolute;
    pointer-events: none;
  }

  /* The line, with a mark in the middle, where it has no say. */
  .track::before {
    top: calc(50% - 4px);
    inset-inline: 0;
    height: 8px;
    background:
      linear-gradient(currentColor, currentColor) no-repeat 50% 50% / 2px 100%,
      linear-gradient(currentColor, currentColor) no-repeat 50% 50% / 100% 2px;
    opacity: 0.32;
  }

  .track::after {
    top: calc(50% - var(--bead) / 2);
    left: calc(var(--x) - var(--bead) / 2);
    width: var(--bead);
    height: var(--bead);
    border-radius: 50%;
    background: currentColor;
  }

  .moved .track::after {
    background: var(--accent);
  }

  .track:has(:focus-visible)::after {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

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
    width: 12px;
    height: 100%;
  }

  input::-moz-range-track {
    height: 100%;
    background: none;
  }

  input::-moz-range-thumb {
    box-sizing: border-box;
    width: 12px;
    height: 100%;
    background: none;
    border: 0;
  }
</style>
