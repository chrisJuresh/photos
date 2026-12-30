<script>
  // What a button on the phone's pill opens: a pane of the same glass standing on it.
  import { onMount } from "svelte";
  import { refract } from "../glass.js";
  import { rove } from "../menu.js";

  // `from` is where across the window the button is, which the pane grows out of. `slim` is
  // a pane the shape of the pill.
  let { label, from, slim = false, children } = $props();

  let node = $state(null);

  onMount(() => node.focus({ preventScroll: true }));

  function grow(node, { duration }) {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.style.transformOrigin = `${from - node.offsetLeft}px calc(100% + 30px)`;
    return {
      duration: still ? 0 : duration,
      css: (t) => {
        const away = (1 - t) ** 3;
        return `opacity: ${Math.min(1, t * 1.6)}; transform: translateY(${10 * away}px) scale(${1 - 0.1 * away})`;
      },
    };
  }
</script>

<div
  class="glass popover panel"
  class:slim
  role="dialog"
  aria-label={label}
  tabindex="-1"
  bind:this={node}
  use:refract
  onkeydown={rove}
  in:grow={{ duration: 240 }}
  out:grow={{ duration: 120 }}
>
  {@render children()}
</div>

<style>
  /* One geometry throughout: controls stand 12px in and are full pills, so the pane's corner
     is theirs and the 12 round it; words stand 24px in, whatever they belong to. */
  .panel {
    --glass-radius: 34px;
    --raised: color-mix(in srgb, var(--glass-ink) 24%, transparent);
    --well: color-mix(in srgb, var(--glass-ink) 9%, transparent);
    --faint: color-mix(in srgb, var(--glass-text) 72%, transparent);
    position: fixed;
    left: 0;
    right: 0;
    bottom: calc(72px + env(safe-area-inset-bottom, 0px));
    z-index: 31;
    display: flex;
    flex-direction: column;
    width: min(100% - 24px, 366px);
    max-height: calc(100dvh - 84px - env(safe-area-inset-bottom, 0px));
    margin: 0 auto;
    overflow: hidden;
    font-size: 16px;
    background-color: color-mix(in srgb, var(--panel) 72%, transparent);
  }

  /* As white as the pill: dark photographs behind a clearer pane turn it grey. */
  :global(:root[data-theme="light"]) .panel {
    --raised: #fff;
    --well: rgba(0, 0, 0, 0.065);
    background-color: rgba(255, 255, 255, 0.86);
  }

  /* The pill's own shape and size, standing on it. */
  .panel.slim {
    --glass-radius: 26px;
    --glass-reach: 1;
    --glass-roundness: 1;
    width: 292px;
    height: 52px;
    padding: 0 4px;
  }

  .panel :global(button) {
    -webkit-tap-highlight-color: transparent;
  }

  .panel :global(.item) {
    min-height: 44px;
    padding: 0 12px;
    border-radius: 22px;
    font-size: 16px;
    letter-spacing: -0.01em;
  }

  /* A finger leaves its hover behind on the last row it touched. */
  @media (hover: none) {
    .panel :global(.item:hover:not(:disabled)) {
      background: none;
    }
  }

  .panel :global(.item:active:not(:disabled)) {
    background: var(--well);
  }

  .panel :global(.item .n) {
    font-size: 14px;
    font-variant-numeric: tabular-nums;
    color: var(--faint);
  }

  .panel :global(.item.on) {
    font-weight: 600;
  }

  .panel :global(.head) {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 24px 8px;
  }

  .panel :global(.head h2) {
    margin: 0;
    font-size: 18px;
    font-weight: 650;
    letter-spacing: -0.018em;
    line-height: 24px;
  }

  .panel :global(.legend) {
    margin: 0 0 8px;
    padding-left: 12px;
    font-size: 13px;
    line-height: 18px;
    color: var(--faint);
  }

  .panel :global(.segments) {
    padding: 3px;
    border-radius: 22px;
    background: var(--well);
  }

  .panel :global(.segment) {
    min-height: 38px;
    border-radius: 19px;
    font-size: 15px;
    font-weight: 450;
    letter-spacing: -0.01em;
    transition: background 160ms var(--ease);
  }

  /* Raised, not coloured: the accent is left for what is ticked or switched on. */
  .panel :global(.segment.on),
  .panel :global(.segment.on:hover:not(:disabled)) {
    font-weight: 600;
    color: var(--glass-text);
    background: var(--raised);
  }

  :global(:root[data-theme="light"]) .panel :global(.segment.on) {
    box-shadow:
      0 0 0 0.5px rgba(0, 0, 0, 0.05),
      0 1px 5px rgba(0, 0, 0, 0.14);
  }

  .panel :global(.quiet) {
    font-size: 14px;
    color: var(--faint);
  }

  .panel :global(.switch) {
    width: 50px;
    height: 30px;
  }

  .panel :global(.switch::after) {
    width: 26px;
    height: 26px;
  }

  .panel :global(.switch.on::after) {
    transform: translateX(20px);
  }
</style>
