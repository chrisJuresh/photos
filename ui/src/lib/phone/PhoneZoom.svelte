<script>
  // How large the photographs are, as one slide of the thumb. It is the desktop's slider at
  // a finger's size.
  import Icon from "./Icon.svelte";
  import { beyond, placeOf, sizeAt } from "../zoom.js";

  let { size, onzoom } = $props();

  let held = $state(false);
  const at = $derived(placeOf(size) / 100);

  function step(by) {
    const next = beyond(size, by);
    if (next !== null) onzoom(next);
  }

  // The arrow keys go from stop to stop, as the marks do.
  function key(event) {
    const by = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[event.key];
    if (!by) return;
    event.preventDefault();
    event.stopPropagation();
    step(by);
  }
</script>

<div class="zoom" class:held style:--at={at}>
  <button aria-label="Smaller photos" disabled={beyond(size, -1) === null} onclick={() => step(-1)}>
    <Icon name="smaller" />
  </button>
  <div class="slot">
    <div class="track"><span class="fill"></span></div>
    <span class="knob"></span>
    <input
      type="range"
      min="0"
      max="100"
      step="any"
      aria-label="Photo size"
      aria-valuetext="{size} pixels tall"
      value={at * 100}
      oninput={(event) => onzoom(sizeAt(event.currentTarget.valueAsNumber))}
      onkeydown={key}
      onpointerdown={() => (held = true)}
      onpointerup={() => (held = false)}
      onpointercancel={() => (held = false)}
      onchange={() => (held = false)}
    />
  </div>
  <button aria-label="Larger photos" disabled={beyond(size, 1) === null} onclick={() => step(1)}>
    <Icon name="larger" />
  </button>
</div>

<style>
  .zoom {
    --knob: 24px;
    display: flex;
    align-items: center;
    gap: 2px;
    width: 100%;
    height: 100%;
  }

  button {
    flex: none;
    width: 44px;
    height: 44px;
    min-height: 0;
    padding: 0;
    border: 0;
    border-radius: 50%;
    color: var(--glass-text);
    background: none;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }

  button:hover:not(:disabled) {
    background: none;
  }

  button:active:not(:disabled) {
    background: color-mix(in srgb, var(--glass-ink) 14%, transparent);
  }

  /* Over to the left by half of what the large frame is wider than the small one, so that
     the line is as far from either. */
  .slot {
    position: relative;
    flex: 1;
    height: 44px;
    margin: 0 2px 0 -2px;
  }

  .track {
    position: absolute;
    inset: 20.5px 0;
    overflow: hidden;
    border-radius: 1.5px;
    background: color-mix(in srgb, var(--glass-ink) 20%, transparent);
  }

  /* As far as the middle of the knob. */
  .fill {
    position: absolute;
    inset: 0 auto 0 0;
    width: calc(var(--knob) / 2 + var(--at) * (100% - var(--knob)));
    background: color-mix(in srgb, var(--glass-ink) 88%, transparent);
    transition: width 220ms var(--ease);
  }

  .knob {
    position: absolute;
    top: 10px;
    left: calc(var(--at) * (100% - var(--knob)));
    width: var(--knob);
    height: var(--knob);
    border-radius: 50%;
    background: #fff;
    box-shadow:
      0 0 0 0.5px rgba(0, 0, 0, 0.1),
      0 2px 8px rgba(0, 0, 0, 0.32);
    transition:
      left 220ms var(--ease),
      scale 180ms var(--ease);
  }

  /* Under the finger it keeps up; a stop is walked to. */
  .held .knob {
    scale: 1.17;
    transition: scale 180ms var(--ease);
  }

  .held .fill {
    transition: none;
  }

  /* The real control, over what is drawn of it. Its own knob is as wide as the one drawn, so
     that one stays under the finger. */
  input {
    appearance: none;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    border: 0;
    opacity: 0;
    cursor: pointer;
    touch-action: none;
  }

  input::-webkit-slider-thumb {
    appearance: none;
    width: var(--knob);
    height: 44px;
  }

  input::-moz-range-thumb {
    width: var(--knob);
    height: 44px;
    border: 0;
  }

  .slot:has(input:focus-visible) .knob {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    .knob,
    .fill {
      transition: none;
    }
  }
</style>
