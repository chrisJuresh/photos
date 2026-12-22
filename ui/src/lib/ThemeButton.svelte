<script>
  // Black page or white one. The mark is the ground you are not on, because that is what
  // pressing it gives.
  import { current, set } from "./theme.js";

  // Read off the document: main.js has already put the remembered theme on it.
  let theme = $state(current());
  const next = $derived(theme === "dark" ? "White background" : "Black background");
</script>

<button
  class="menu round"
  title={next}
  aria-label={next}
  onclick={() => (theme = set(theme === "dark" ? "light" : "dark"))}
>
  <svg viewBox="0 0 16 16" aria-hidden="true">
    {#if theme === "dark"}
      <circle cx="8" cy="8" r="2.9" />
      <path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1" />
    {:else}
      <path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z" />
    {/if}
  </svg>
</button>

<style>
  svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
</style>
