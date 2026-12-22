<script>
  // The pane that choosing, waiting and the summary are all shown on, in the same place, so
  // going from one to the next is not a new page.
  import { refract } from "../lib/glass.js";

  let { title = "", middle = false, children } = $props();
</script>

<section class="glass popover" class:middle use:refract>
  {#if title}<h2>{title}</h2>{/if}
  {@render children()}
</section>

<style>
  /* There is only the page behind it, which a shadow would make a lid of. */
  section {
    --glass-lift: 0;
    width: min(620px, 100%);
    padding: var(--s-6);
    overflow-wrap: anywhere;
  }

  .middle {
    text-align: center;
  }

  h2 {
    margin: 0;
    font-size: var(--fs-500);
    font-weight: 600;
    line-height: var(--lh-tight);
    letter-spacing: -0.01em;
  }

  section :global(button.menu) {
    min-height: 38px;
    padding: 0 var(--s-4);
  }

  section :global(:focus-visible) {
    outline-offset: 2px;
  }
</style>
