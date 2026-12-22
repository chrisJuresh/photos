<script>
  // One question, with the answer that does it on the right. Escape is no.
  import { refract } from "../lib/glass.js";

  // `back` is false where there is nothing to say no to.
  let { title, yes, onyes, onno, back = true, children } = $props();
  let dialog = $state();
  $effect(() => dialog.showModal());
</script>

<dialog
  class="glass popover"
  use:refract
  bind:this={dialog}
  oncancel={(event) => {
    event.preventDefault();
    onno();
  }}
  onkeydown={(event) => event.stopPropagation()}
>
  <h2>{title}</h2>
  {@render children()}
  <footer>
    {#if back}<button class="menu" onclick={onno}>Back</button>{/if}
    <button class="menu go" onclick={onyes}>{yes}</button>
  </footer>
</dialog>

<style>
  dialog {
    width: min(460px, calc(100% - 40px));
    padding: var(--s-6);
    border: 0;
    overflow-wrap: anywhere;
  }

  dialog::backdrop {
    background: rgba(0, 0, 0, 0.4);
  }

  h2 {
    margin: 0 0 var(--s-3);
    font-size: var(--fs-500);
    font-weight: 600;
  }

  footer {
    display: flex;
    justify-content: flex-end;
    gap: var(--s-2);
    margin-top: var(--s-5);
  }
</style>
