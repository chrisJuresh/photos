<script>
  // One group of faces nobody has named: who it looks like, and a place to say who it is.
  import { api, count } from "../lib/api.js";
  import Faces from "./Faces.svelte";
  import { flip, naming, tidy } from "./people.js";

  let { group, busy = false, onanswer, onfail } = $props();

  let name = $state("");
  let all = $state(null); // every face of it, once asked for
  let out = $state(new Set()); // the ones that are somebody else

  async function open() {
    if (all) {
      all = null;
      out = new Set();
      return;
    }
    try {
      all = (await api.faces({ grp: group.grp })).faces;
    } catch (err) {
      onfail(err);
    }
  }

  function submit(event) {
    event.preventDefault();
    if (tidy(name) && out.size < (all?.length ?? Infinity)) onanswer(naming(name, group, all ?? [], out));
  }
</script>

<article>
  <div class="strip" aria-hidden="true">
    {#each group.faces.slice(0, 8) as face (face)}
      <img src="/f/{face}" alt="" loading="lazy" draggable="false" />
    {/each}
  </div>
  <form onsubmit={submit}>
    <input
      placeholder={group.animal ? `Which ${group.animal} is this?` : "Who is this?"}
      aria-label="Name of this {group.animal ?? 'person'}, in {group.photos} photos"
      list="known"
      maxlength="60"
      autocomplete="off"
      spellcheck="false"
      bind:value={name}
    />
    <button class="go" disabled={busy || !tidy(name)}>Save</button>
  </form>
  <div class="more">
    <span>{count(group.photos)} {group.photos === 1 ? "photo" : "photos"}</span>
    <button class="plain" onclick={open} aria-expanded={all !== null}>{all ? "Hide them" : "See them all"}</button>
    <button class="plain" disabled={busy} onclick={() => onanswer({ action: "nobody", grp: group.grp })}>
      {group.animal ? "Not a pet I know" : "Not someone I know"}
    </button>
  </div>
  {#if all}
    <div class="all">
      <p>{out.size ? `${count(out.size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."}</p>
      <Faces faces={all} marked={out} word="left out" onpress={(face) => (out = flip(out, face.id))} />
    </div>
  {/if}
</article>

<style>
  article {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 260px;
    gap: var(--s-2) var(--s-5);
    align-items: center;
    padding: var(--s-4) 0;
    border-top: 1px solid var(--line-soft);
  }

  .strip {
    grid-row: span 2;
    display: flex;
    gap: 6px;
    overflow: hidden;
  }

  .strip img {
    flex: none;
    width: 76px;
    height: 76px;
    border-radius: 12px;
    background: var(--tile-empty);
  }

  form {
    display: flex;
    gap: var(--s-2);
    align-self: end;
  }

  input {
    flex: 1;
    min-width: 0;
  }

  .go:not(:disabled) {
    color: var(--accent-ink);
    background: var(--accent);
    border-color: transparent;
  }

  .more {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    align-self: start;
    font-size: var(--fs-200);
    color: var(--text-2);
  }

  .plain {
    min-height: var(--ctl-sm);
    padding: 0 0 0 var(--s-3);
    border: 0;
    font-size: var(--fs-200);
    font-weight: 400;
    color: var(--text-2);
    background: none;
  }

  .plain:hover:not(:disabled) {
    color: var(--text);
    background: none;
  }

  .all {
    grid-column: 1 / -1;
  }

  p {
    margin: 0 0 var(--s-2);
    color: var(--text-2);
  }

  @media (max-width: 720px) {
    article {
      grid-template-columns: minmax(0, 1fr);
    }

    .strip {
      grid-row: auto;
    }

    .strip img {
      width: 64px;
      height: 64px;
    }
  }
</style>
