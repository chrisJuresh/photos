<script>
  import SliderFilled from "./SliderFilled.svelte";
  import SliderOther from "./SliderOther.svelte";
  import { chosen } from "./looks.svelte.js";
  let { size, onzoom } = $props();
</script>

{#if chosen.look === "filled"}
  <SliderFilled {size} {onzoom} />
{:else}
  {#key chosen.look}<SliderOther look={chosen.look} {size} {onzoom} />{/key}
{/if}
