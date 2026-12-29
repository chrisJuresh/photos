<script>
  // What can be done with one photograph, at the pointer.
  import { onMount } from "svelte";
  import { onBack } from "./back.js";
  import { refract } from "./glass.js";
  import { pop, rove } from "./menu.js";

  let { x, y, items = [], onclose = () => {} } = $props();

  let node = $state(null);
  let left = $state(0);
  let top = $state(0);

  // Kept inside the window, whichever corner was pressed.
  $effect(() => {
    left = Math.max(8, Math.min(x, document.documentElement.clientWidth - node.offsetWidth - 8));
    top = Math.max(8, Math.min(y, window.innerHeight - node.offsetHeight - 8));
  });

  onMount(() => {
    const before = /** @type {HTMLElement | null} */ (document.activeElement);
    node.querySelector("[data-item]")?.focus({ preventScroll: true });
    return () => {
      if (node?.contains(document.activeElement)) before?.focus({ preventScroll: true });
    };
  });

  onMount(() => onBack(() => onclose()));

  function choose(item) {
    onclose();
    item.run();
  }
</script>

<svelte:window
  onpointerdown={(event) => node && !node.contains(event.target) && onclose()}
  onscroll={() => onclose()}
  onblur={() => onclose()}
  onkeydown={(event) => (event.key === "Escape" || event.key === "Tab") && onclose()}
/>

<div
  class="glass popover menu"
  role="menu"
  tabindex="-1"
  data-col
  bind:this={node}
  use:refract
  in:pop={{ duration: 140 }}
  out:pop={{ duration: 90 }}
  onkeydown={rove}
  oncontextmenu={(event) => event.preventDefault()}
  style:left="{left}px"
  style:top="{top}px"
>
  {#each items as item (item.label)}
    <button class="item" role="menuitem" data-item onclick={() => choose(item)}>
      <span class="name">{item.label}</span>
    </button>
  {/each}
</div>

<style>
  .menu {
    position: fixed;
    z-index: 50;
    display: flex;
    flex-direction: column;
    min-width: 176px;
    padding: 6px;
    transform-origin: 0 0;
    --glass-radius: 16px;
  }
</style>
