<script>
  // One line about what just happened, with the one thing to do about it. News leaves by
  // itself; an error waits to be dismissed.
  import { onMount } from "svelte";
  import { refract } from "./glass.js";
  import { rise } from "./menu.js";

  let {
    text,
    error = false,
    // The button's words and what it does, or null.
    action = null,
    onclose = () => {},
  } = $props();

  // Longer when there is something to reach for.
  const stay = () => (action ? 8000 : 3600);
  let timer = 0;

  function hold() {
    clearTimeout(timer);
  }

  function release() {
    clearTimeout(timer);
    if (!error) timer = setTimeout(onclose, stay());
  }

  onMount(() => {
    release();
    return hold;
  });
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="glass foot toast"
  class:error
  use:refract
  in:rise={{ duration: 180 }}
  out:rise={{ duration: 120 }}
  onpointerenter={hold}
  onpointerleave={release}
  onfocusin={hold}
  onfocusout={release}
>
  {#if error}
    <svg class="mark" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4" /><path d="M8 4.8v3.9M8 11.1v.1" /></svg>
  {/if}
  <span class="text">{text}</span>
  {#if action}
    <button
      class="menu"
      onclick={() => {
        action.run();
        onclose();
      }}
    >
      {action.label}
    </button>
  {/if}
  {#if error}
    <button class="menu round" aria-label="Dismiss" title="Dismiss" onclick={() => onclose()}>
      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" /></svg>
    </button>
  {/if}
</div>

<style>
  .toast {
    --glass-radius: 22px;
    display: flex;
    align-items: center;
    gap: 6px;
    min-height: 44px;
    max-width: min(560px, calc(100vw - 2 * var(--page-inset)));
    padding: 6px 7px 6px var(--s-4);
    pointer-events: auto;
  }

  .text {
    margin-right: 9px;
    line-height: 1.4;
  }

  .toast:has(button) .text {
    margin-right: var(--s-2);
  }

  svg {
    flex: none;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
  }

  .mark {
    width: 16px;
    height: 16px;
    margin: 0 2px 0 -2px;
    color: var(--error);
  }

  .round svg {
    width: 12px;
    height: 12px;
  }
</style>
