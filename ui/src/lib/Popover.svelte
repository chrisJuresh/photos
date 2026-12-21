<script>
  // The pane a header menu opens in: the frosted glass, its motion, and its keys.
  import { onMount } from "svelte";
  import { refract } from "./glass.js";
  import { pop, rove } from "./menu.js";

  let { label, left = 0, width, children } = $props();

  let node = $state(null);

  onMount(() => {
    const first =
      node.querySelector('[data-item][data-current="true"]') ?? node.querySelector("[data-item]");
    first?.focus({ preventScroll: true });
    first?.scrollIntoView({ block: "nearest" });
  });
</script>

<div
  class="glass popover"
  role="dialog"
  aria-label={label}
  tabindex="-1"
  bind:this={node}
  use:refract
  in:pop={{ duration: 180 }}
  out:pop={{ duration: 110 }}
  onkeydown={rove}
  style:left="{left}px"
  style:width="{width}px"
>
  {@render children()}
</div>

<style>
  .popover {
    position: absolute;
    top: calc(100% + var(--s-2));
    display: flex;
    flex-direction: column;
    /* What is left of the window under the bar; a long menu scrolls inside itself. */
    max-height: calc(
      100vh - var(--header-top) - var(--header-h) - var(--s-2) - var(--page-inset)
    );
    overflow: hidden;
    transform-origin: 40px 0;
  }
</style>
