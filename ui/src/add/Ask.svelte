<script>
  // One question, with the answer that does it on the right. Escape is no.
  import { refract } from "../lib/glass.js";

  // `no` is empty where there is nothing to say no to. `lasting` marks an answer that cannot
  // be taken back: it is not blue, and Enter does not land on it. A press outside is no too, unless
  // `onaway` takes it, for a question that comes up by itself under somebody's finger.
  let { title, yes, no = "Keep reviewing", lasting = false, onyes, onno, onaway = onno, children } = $props();
  let dialog = $state();
  $effect(() => {
    dialog.showModal();
    dialog.querySelector(lasting ? "footer button" : "footer button:last-child").focus();
  });
</script>

<dialog
  class="glass popover"
  aria-label={title}
  use:refract
  bind:this={dialog}
  oncancel={(event) => {
    event.preventDefault();
    onno();
  }}
  onclick={(event) => event.target === dialog && onaway()}
  onkeydown={(event) => event.stopPropagation()}
>
  <div class="inside">
    <h2>{title}</h2>
    {@render children()}
    <footer>
      {#if no}<button class="menu" onclick={onno}>{no}</button>{/if}
      <button class="menu" class:go={!lasting} class:lasting onclick={onyes}>{yes}</button>
    </footer>
  </div>
</dialog>

<style>
  /* The padding is inside, so a press on the dialog itself is a press outside it. */
  dialog {
    width: min(460px, calc(100% - 40px));
    padding: 0;
    border: 0;
    overflow-wrap: anywhere;
  }

  .inside {
    padding: var(--s-6);
  }

  dialog::backdrop {
    background: rgba(0, 0, 0, 0.4);
  }

  h2 {
    margin: 0 0 var(--s-3);
    font-size: var(--fs-500);
    font-weight: 600;
    line-height: var(--lh-tight);
    letter-spacing: -0.01em;
  }

  footer {
    display: flex;
    justify-content: flex-end;
    gap: var(--s-2);
    margin-top: var(--s-5);
  }

  footer button.menu {
    min-height: 38px;
    padding: 0 var(--s-4);
  }

  footer button:focus-visible {
    outline-offset: 2px;
  }

  .glass footer button.lasting,
  .glass footer button.lasting:hover:not(:disabled) {
    color: #fff;
    background: #b23a24;
    border-color: transparent;
  }
</style>
