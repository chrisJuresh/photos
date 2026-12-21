<script>
  // One question, with the answer that does it on the right. Escape is no.
  let { title, yes, onyes, onno, children } = $props();
  let dialog = $state();
  $effect(() => dialog.showModal());
</script>

<dialog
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
    <button onclick={onno}>Back</button>
    <button class="yes" onclick={onyes}>{yes}</button>
  </footer>
</dialog>

<style>
  dialog {
    width: min(460px, calc(100% - 40px));
    padding: var(--s-6);
    color: var(--text);
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: var(--r-4);
  }

  dialog::backdrop {
    background: rgba(0, 0, 0, 0.55);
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

  .yes,
  .yes:hover {
    color: var(--accent-ink);
    background: var(--accent);
    border-color: transparent;
  }
</style>
