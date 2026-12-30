<script>
  // Which face of a photograph is meant. `w` and `h` are how large it is drawn, and `scale` how far
  // it is then zoomed into, which makes the ring no thicker.
  import { ringed } from "./look.js";

  let { box, w, h, scale = 1 } = $props();
  const at = $derived(ringed(box, w, h));
</script>

<span
  style:left="{at.x}px"
  style:top="{at.y}px"
  style:width="{at.w}px"
  style:height="{at.h}px"
  style:--px="{1 / scale}px"
></span>

<style>
  span {
    position: absolute;
    border-radius: 26%;
    /* Not a border, which is never drawn thinner than a pixel and so grows with the photograph. */
    box-shadow:
      0 0 0 calc(2.5 * var(--px)) #fff,
      0 0 0 calc(3.5 * var(--px)) rgba(0, 0, 0, 0.55),
      inset 0 0 0 var(--px) rgba(0, 0, 0, 0.55);
    pointer-events: none;
  }
</style>
