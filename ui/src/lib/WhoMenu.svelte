<script>
  // The list of who is in the selection, standing on the bar at the foot of the window.
  import { onMount } from "svelte";
  import { refract } from "./glass.js";
  import { rise, rove } from "./menu.js";
  import WhoList from "./WhoList.svelte";

  // `x` is the middle of the button that opened it.
  let { x, people, disabled = false, onnot } = $props();

  const WIDTH = 272;
  let node = $state(null);
  const left = $derived(Math.max(8, Math.min(x - WIDTH / 2, document.documentElement.clientWidth - WIDTH - 8)));

  onMount(() => node.querySelector("[data-item]")?.focus({ preventScroll: true }));
</script>

<div
  class="glass popover"
  role="dialog"
  aria-label="Who is not in these photos"
  tabindex="-1"
  bind:this={node}
  use:refract
  in:rise={{ duration: 160 }}
  out:rise={{ duration: 100 }}
  onkeydown={rove}
  style:left="{left}px"
  style:width="{WIDTH}px"
>
  <WhoList {people} {disabled} {onnot} />
</div>

<style>
  .popover {
    position: fixed;
    bottom: 72px;
    z-index: 31;
    display: flex;
    flex-direction: column;
    max-height: min(440px, calc(100vh - 160px));
    overflow: hidden;
  }
</style>
