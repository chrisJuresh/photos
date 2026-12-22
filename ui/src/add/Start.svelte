<script>
  import { onMount } from "svelte";
  import { bytes } from "../lib/api.js";
  import { imports } from "./api.js";

  let { onscan, error = "" } = $props();

  let path = $state("");
  let drives = $state([]);
  let picking = $state(false);
  let starting = $state(false);
  let said = $state("");

  async function look() {
    drives = (await imports.drives().catch(() => ({ drives: [] }))).drives;
  }

  onMount(() => {
    look();
    const timer = setInterval(look, 4000);
    return () => clearInterval(timer);
  });

  async function browse() {
    picking = true;
    said = "";
    try {
      path = (await imports.pick()).path ?? path;
    } catch (err) {
      said = err.message;
    } finally {
      picking = false;
    }
  }

  async function start(source) {
    starting = true;
    await onscan(source);
    starting = false;
  }
</script>

<section>
  <h2>Where are the new photos?</h2>
  <p class="lead">
    Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.
  </p>

  {#each drives as drive (drive.path)}
    <button class="drive" onclick={() => start(drive.path)} disabled={starting}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3" />
      </svg>
      <span class="name">{drive.label || "Card"} <span class="dim">{drive.path}</span></span>
      <span class="dim">{bytes(drive.used)} on it</span>
      <span class="go">Look for new photos</span>
    </button>
  {:else}
    <div class="drive none">Put a card in and it will show up here.</div>
  {/each}

  <form
    onsubmit={(event) => {
      event.preventDefault();
      start(path);
    }}
  >
    <!-- svelte-ignore a11y_autofocus -->
    <input
      class="mono"
      bind:value={path}
      placeholder="or paste the path of a folder"
      aria-label="Folder"
      spellcheck="false"
      autofocus
    />
    <button type="button" onclick={browse} disabled={picking}>
      {picking ? "Choosing…" : "Browse…"}
    </button>
    <button class="primary" disabled={!path.trim() || starting}>
      {starting ? "Starting…" : "Look"}
    </button>
  </form>

  {#if said || error}<p class="error" role="alert">{said || error}</p>{/if}
</section>

<style>
  section {
    width: min(620px, 100%);
    display: flex;
    flex-direction: column;
    gap: var(--s-3);
  }

  h2 {
    margin: 0;
    font-size: var(--fs-500);
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .lead {
    margin: 0 0 var(--s-3);
    font-size: var(--fs-400);
    color: var(--text-2);
  }

  .drive {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: var(--s-3);
    min-height: 68px;
    padding: 0 var(--s-4);
    font-weight: 400;
    text-align: left;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: var(--r-3);
  }

  .drive .name {
    flex: 1;
    font-size: var(--fs-400);
    font-weight: 600;
  }

  .drive .go {
    padding: var(--s-2) var(--s-3);
    font-weight: 500;
    color: var(--accent-ink);
    background: var(--accent);
    border-radius: var(--r-pill);
  }

  .drive svg {
    width: 24px;
    fill: none;
    stroke: var(--text-2);
    stroke-width: 1.5;
    stroke-linejoin: round;
  }

  .none {
    justify-content: center;
    color: var(--dim);
    background: none;
    border-style: dashed;
  }

  form {
    display: flex;
    gap: var(--s-2);
  }

  form > * {
    min-height: 40px;
    padding: 0 var(--s-5);
    border-radius: var(--r-pill);
  }

  input {
    flex: 1;
    min-width: 0;
  }

  input::placeholder {
    font-family: var(--font);
    font-size: var(--fs-300);
  }

  .primary,
  .primary:hover:not(:disabled) {
    color: var(--accent-ink);
    background: var(--accent);
    border-color: transparent;
  }

  .dim {
    font-weight: 400;
    font-size: var(--fs-300);
    color: var(--dim);
  }

  .error {
    margin: 0;
    color: var(--error);
  }
</style>
