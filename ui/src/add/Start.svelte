<script>
  import { onMount, tick } from "svelte";
  import { bytes } from "../lib/api.js";
  import { imports, shortPath } from "./api.js";
  import Card from "./Card.svelte";

  let { onscan, error = "" } = $props();

  let path = $state("");
  let drives = $state(null); // until the first answer
  let picking = $state(false);
  let starting = $state("");
  let said = $state("");
  let go = $state();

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
      const chosen = (await imports.pick()).path;
      if (chosen) {
        path = chosen;
        await tick();
        go.focus(); // Enter is all that is left to press
      }
    } catch (err) {
      said = err.message;
    } finally {
      picking = false;
    }
  }

  async function start(source) {
    starting = source;
    said = "";
    await onscan(source);
    starting = "";
  }
</script>

<Card title="Where are the new photos?">
  <p class="lead">
    Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.
  </p>

  {#each drives ?? [] as drive (drive.path)}
    <button class="drive" onclick={() => start(drive.path)} disabled={!!starting} title={drive.path}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3" />
      </svg>
      <span class="name">
        <strong>{drive.label || "Card"}</strong>
        <span class="dim">{shortPath(drive.path, 40)} · {bytes(drive.used)} on it</span>
      </span>
      <span class="look">{starting === drive.path ? "Starting…" : "Find new photos"}</span>
    </button>
  {:else}
    <div class="drive none">{drives ? "Put a card in and it will show up here." : ""}</div>
  {/each}

  <form
    onsubmit={(event) => {
      event.preventDefault();
      start(path);
    }}
  >
    <label for="folder">Or a folder on this computer</label>
    <div class="row">
      <!-- svelte-ignore a11y_autofocus -->
      <input
        id="folder"
        bind:value={path}
        placeholder="Paste its path"
        title={path}
        spellcheck="false"
        autocomplete="off"
        autofocus
      />
      <button class="menu" type="button" onclick={browse} disabled={picking}>
        {picking ? "Choosing…" : "Choose…"}
      </button>
      <button class="menu" class:go={path.trim()} bind:this={go} disabled={!path.trim() || !!starting}>
        {starting && starting === path ? "Starting…" : "Find new photos"}
      </button>
    </div>
  </form>

  {#if said || error}<p class="error" role="alert">{said || error}</p>{/if}
</Card>

<style>
  .lead {
    margin: var(--s-2) 0 var(--s-5);
    font-size: var(--fs-400);
    color: color-mix(in srgb, var(--glass-text) 76%, transparent);
  }

  .drive {
    display: flex;
    justify-content: flex-start;
    gap: var(--s-4);
    width: 100%;
    min-height: 72px;
    margin-bottom: var(--s-2);
    padding: 0 var(--s-4);
    font-weight: 400;
    text-align: left;
    background: var(--glass-ctl);
    border: 1px solid color-mix(in srgb, var(--glass-text) 14%, transparent);
    border-radius: var(--r-3);
  }

  .drive:hover:not(:disabled) {
    background: color-mix(in srgb, var(--glass-ink) 7%, var(--glass-ctl));
    border-color: color-mix(in srgb, var(--glass-text) 24%, transparent);
  }

  .drive svg {
    flex: none;
    width: 26px;
    height: 26px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.4;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.8;
  }

  .name {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 5px;
  }

  .name > * {
    overflow: hidden;
    line-height: var(--lh-tight);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .name strong {
    font-size: var(--fs-400);
    font-weight: 600;
  }

  .look {
    flex: none;
    padding: 11px var(--s-4);
    font-weight: 500;
    color: var(--accent-ink);
    background: var(--accent);
    border-radius: var(--r-pill);
  }

  .none {
    align-items: center;
    justify-content: center;
    background: none;
    border-style: dashed;
  }

  .none,
  .dim,
  label {
    color: color-mix(in srgb, var(--glass-text) 66%, transparent);
  }

  .dim,
  label {
    font-size: var(--fs-200);
  }

  label {
    display: block;
    margin: var(--s-5) 0 var(--s-2);
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--s-2);
  }

  input {
    flex: 1 1 180px;
    min-width: 0;
    min-height: 38px;
    padding: 0 var(--s-4);
    color: var(--glass-text);
    text-overflow: ellipsis;
    background: var(--glass-ctl);
    border-color: color-mix(in srgb, var(--glass-text) 14%, transparent);
    border-radius: var(--r-pill);
  }

  input::placeholder {
    color: color-mix(in srgb, var(--glass-text) 60%, transparent);
  }

  .error {
    margin: var(--s-4) 0 0;
    color: var(--error);
  }
</style>
