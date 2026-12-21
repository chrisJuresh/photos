<script>
  // The grid's glass bar, with the way back on the left and the theme on the right.
  import { refract } from "../lib/glass.js";
  import { current, set } from "../lib/theme.js";

  let { children = undefined, wide = false, height = $bindable(0) } = $props();
  let theme = $state(current());
</script>

<div class="topbar" class:wide>
  <div class="glass bar" use:refract bind:clientHeight={height}>
    <a class="pill" href="/">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>
      Library
    </a>
    <div class="middle">
      {#if children}{@render children()}{:else}<h1>Add photos</h1>{/if}
    </div>
    <button
      class="pill round"
      onclick={() => (theme = set(theme === "dark" ? "light" : "dark"))}
      title={theme === "dark" ? "White background" : "Black background"}
      aria-label={theme === "dark" ? "White background" : "Black background"}
    >
      {theme === "dark" ? "☀" : "☾"}
    </button>
  </div>
</div>

<style>
  .topbar {
    position: fixed;
    top: var(--header-top);
    left: 50%;
    translate: -50% 0;
    width: min(620px, calc(100% - 2 * var(--page-inset)));
    z-index: 30;
  }

  .topbar.wide {
    width: min(1240px, calc(100% - 2 * var(--page-inset)));
  }

  .bar {
    display: flex;
    align-items: center;
    gap: var(--s-3);
    min-height: 56px;
    padding: var(--s-3);
  }

  .middle {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--s-2);
  }

  h1 {
    margin: 0;
    font-size: var(--fs-400);
  }

  .bar :global(.pill) {
    display: inline-flex;
    align-items: center;
    flex: none;
    gap: 6px;
    min-height: var(--ctl);
    padding: 0 var(--s-3);
    font: 500 var(--fs-300) / 1 var(--font);
    color: var(--glass-text);
    text-decoration: none;
    white-space: nowrap;
    background: var(--glass-ctl);
    border: 1px solid color-mix(in srgb, var(--glass-text) 14%, transparent);
    border-radius: var(--r-pill);
  }

  .bar :global(.pill:hover:not(:disabled)) {
    background: color-mix(in srgb, var(--glass-ink) 10%, var(--glass-ctl));
    border-color: color-mix(in srgb, var(--glass-text) 24%, transparent);
  }

  .bar :global(.pill.on),
  .bar :global(.pill.on:hover) {
    background: color-mix(in srgb, var(--glass-ink) 18%, var(--glass-ctl));
    border-color: color-mix(in srgb, var(--glass-text) 36%, transparent);
  }

  .round {
    width: var(--ctl);
    justify-content: center;
    padding: 0;
  }

  svg {
    width: 14px;
    height: 14px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
</style>
