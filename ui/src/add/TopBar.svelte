<script>
  // The grid's glass bar, with the way back on the left and the theme on the right.
  import { refract } from "../lib/glass.js";
  import ThemeButton from "../lib/ThemeButton.svelte";

  let { title = "Add photos", children = undefined, wide = false, height = $bindable(0) } = $props();
</script>

<div class="topbar" class:wide>
  <div class="glass lifts bar" use:refract bind:clientHeight={height}>
    <div class="end">
      <button class="menu" onclick={() => location.assign("/")}>
        <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>
        Library
      </button>
    </div>
    <div class="middle">
      {#if children}{@render children()}{:else}<h1>{title}</h1>{/if}
    </div>
    <div class="end last"><ThemeButton /></div>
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

  /* Equal ends, so what is between them is in the middle of the bar. */
  .end {
    flex: 1 1 0;
    display: flex;
  }

  .end.last {
    justify-content: flex-end;
  }

  .middle {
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
</style>
