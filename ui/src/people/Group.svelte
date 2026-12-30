<script>
  // One group of faces nobody has named: who it looks like, and a place to say who it is.
  import { tick } from "svelte";
  import { api, count } from "../lib/api.js";
  import Faces from "./Faces.svelte";
  import Look from "./Look.svelte";
  import { HOW, backTo, flip, naming, tidy } from "./people.js";

  let { group, busy = false, onanswer, onfail } = $props();

  let name = $state("");
  let all = $state(null); // every face of it, once asked for
  let out = $state(new Set()); // the ones that are somebody else
  let looking = $state.raw(null); // the one whose whole photograph is open

  async function open() {
    try {
      all = (await api.faces({ grp: group.grp })).faces;
    } catch (err) {
      onfail(err);
    }
  }

  function toggle() {
    if (!all) return open();
    all = null;
    out = new Set();
  }

  // Who somebody is can be told by where they were, so the few faces shown open theirs too.
  async function look(id) {
    if (!all) await open();
    looking = all?.find((face) => face.id === id) ?? null;
  }

  function say(face, them) {
    if (out.has(face.id) === them) out = flip(out, face.id);
  }

  async function close(face) {
    looking = null;
    await tick();
    backTo(face);
  }

  function submit(event) {
    event.preventDefault();
    if (tidy(name) && out.size < (all?.length ?? Infinity)) onanswer(naming(name, group, all ?? [], out));
  }
</script>

<article>
  <div class="strip">
    {#each group.faces.slice(0, 8) as face (face)}
      <button title="See the whole photo" aria-label="See the whole photo" onclick={() => look(face)}>
        <img src="/f/{face}" alt="" loading="lazy" draggable="false" />
      </button>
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
    <button class="plain" onclick={toggle} aria-expanded={all !== null}>{all ? "Hide them" : "See them all"}</button>
    <button class="plain" disabled={busy} onclick={() => onanswer({ action: "nobody", grp: group.grp })}>
      {group.animal ? "Not a pet I know" : "Not someone I know"}
    </button>
  </div>
  {#if all}
    <div class="all">
      <p>{out.size ? `${count(out.size)} left out. The rest get the name.` : `Press any that are somebody else, then name the rest. ${HOW}`}</p>
      <Faces faces={all} marked={out} word="left out" onpress={(face) => (out = flip(out, face.id))} onlook={(face) => look(face.id)} />
    </div>
  {/if}
</article>

{#if looking}
  {@const other = group.faces.find((face) => face !== looking.id)}
  <Look
    faces={all}
    at={all.indexOf(looking)}
    ask="Is this the same {group.animal ?? 'person'}?"
    known={other ? { id: other, name: "The others" } : null}
    said={(face) => (out.has(face.id) ? false : null)}
    onsay={say}
    onend={close}
  />
{/if}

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

  .strip button {
    flex: none;
    min-height: 0;
    padding: 0;
    border: 0;
    border-radius: 12px;
    background: none;
  }

  .strip img {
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
