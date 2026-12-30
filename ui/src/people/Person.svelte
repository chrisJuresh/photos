<script>
  // One named person: the faces taken for them, by how sure each is, to put right.
  import { onDestroy, tick, untrack } from "svelte";
  import { api, count } from "../lib/api.js";
  import Faces from "./Faces.svelte";
  import Look from "./Look.svelte";
  import { HOW, backTo, flip, review, still, tidy } from "./people.js";

  // `version` changes when something was answered or matched, and then the faces are read again.
  let { person, people, version, busy = false, onanswer, onfail } = $props();

  let faces = $state.raw(null);
  let rejected = $state.raw([]); // what was taken for them and is not
  let wrong = $state(new Set());
  let right = $state(new Set()); // of the rejected, those that are them after all
  let other = $state("");
  let name = $state("");
  let renaming = $state(false);

  $effect(() => {
    void version;
    const id = person.id;
    let live = true;
    api.faces({ person: id }).then(
      (found) => {
        if (!live) return;
        faces = found.faces;
        rejected = found.wrong;
        wrong = still(wrong, faces);
        right = still(right, rejected);
      },
      (err) => live && onfail(err),
    );
    return () => (live = false);
  });

  const parts = $derived(review(faces ?? []));
  const press = (face) => (wrong = flip(wrong, face.id));

  async function answer(payload) {
    if (await onanswer(payload)) {
      wrong = new Set();
      other = "";
    }
  }

  async function rename(event) {
    event.preventDefault();
    const next = tidy(name);
    if (!next || next === person.name) return (renaming = false);
    const known = people.find((one) => one.id !== person.id && one.name.toLowerCase() === next.toLowerCase());
    if (known && !confirm(`${known.name} is already here. Make ${person.name} and ${known.name} one person?`)) return;
    if (await onanswer({ action: "rename", person: person.id, name: next })) renaming = false;
  }

  function forget() {
    if (confirm(`Remove the name ${person.name}? Their photos stay. The faces go back to being unnamed.`)) {
      onanswer({ action: "forget", person: person.id });
    }
  }

  // The marked ones stay marked, to be put right next.
  const me = untrack(() => person.id); // this is made again for somebody else
  const confirmed = (these) => onanswer({ action: "yes", person: me, faces: these });

  // --- one at a time, each in its whole photograph --------------------------

  let looking = $state.raw(null); // `{faces, at}`, as they were when it was opened
  let sure = $state.raw(new Set()); // said there to be them, and not yet sent
  let due = $state(false);

  /** @param {any[]} these @param {any} [face] */
  function look(these, face) {
    looking = { faces: these, at: Math.max(0, face ? these.indexOf(face) : these.findIndex((one) => !wrong.has(one.id))) };
  }

  // A "no" is marked as a press marks it, as there is still who it is to be said. A "yes" leaves
  // nothing to ask, so it is kept without another press, all of them at once.
  function say(face, them) {
    const id = face.id;
    const known = rejected.some((one) => one.id === id);
    if (wrong.has(id) !== (!them && !known)) wrong = flip(wrong, id);
    if (right.has(id)) right = flip(right, id);
    const send = them && face.level !== "said";
    if (sure.has(id) !== send) sure = flip(sure, id);
  }

  async function keep() {
    const these = sure;
    if (these.size && (await confirmed([...these]))) sure = new Set([...sure].filter((id) => !these.has(id)));
  }

  $effect(() => {
    if (!due || busy) return;
    due = false;
    untrack(keep);
  });

  async function close(face) {
    looking = null;
    due = true;
    await tick();
    backTo(face);
  }

  onDestroy(() => {
    if (sure.size) confirmed([...sure]);
  });
</script>

<!-- A phone may never come back to a page it has left. -->
<svelte:document onvisibilitychange={() => document.hidden && (due = true)} />

<header>
  {#if renaming}
    <form onsubmit={rename}>
      <!-- svelte-ignore a11y_autofocus -->
      <input aria-label="Name" list="known" maxlength="60" autocomplete="off" autofocus bind:value={name} />
      <button disabled={busy}>Save</button>
      <button type="button" onclick={() => (renaming = false)}>Cancel</button>
    </form>
  {:else}
    <h1>{person.name}</h1>
    <button onclick={() => location.assign(`/?person=${person.id}`)}>
      See {count(person.photos)} {person.photos === 1 ? "photo" : "photos"}
    </button>
    <button onclick={() => ((name = person.name), (renaming = true))}>Rename</button>
    <button disabled={busy} onclick={forget}>Remove name</button>
  {/if}
</header>

{#if faces === null}
  <p>Loading…</p>
{:else if !parts.length}
  <p>No faces are {person.name}’s any more.</p>
{:else}
  <nav aria-label="How sure">
    {#each parts as part (part.level)}
      <button onclick={() => document.getElementById(part.level)?.scrollIntoView({ behavior: "smooth" })}>
        {part.title} <span>{count(part.faces.length)}</span>
      </button>
    {/each}
    {#if rejected.length}
      <button onclick={() => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })}>
        Not {person.name} <span>{count(rejected.length)}</span>
      </button>
    {/if}
  </nav>
  <p>Press the ones that are not {person.name}. {HOW}</p>
{/if}

{#each parts as part (part.level)}
  {@const unmarked = part.faces.filter((face) => !wrong.has(face.id)).map((face) => face.id)}
  <section id={part.level}>
    <div class="head">
      <h2>{part.title}</h2>
      <button onclick={() => look(part.faces)}>One by one</button>
      {#if part.level !== "said"}
        <button disabled={busy || !unmarked.length} onclick={() => confirmed(unmarked)}>
          {unmarked.length < part.faces.length ? "The unmarked ones are right" : "These are all right"}
        </button>
      {/if}
    </div>
    <p>{part.about}</p>
    <Faces faces={part.faces} marked={wrong} word="not them" onpress={press} onlook={(face) => look(part.faces, face)} />
  </section>
{/each}

{#if rejected.length}
  <section id="rejected">
    <div class="head">
      <h2>Not {person.name}</h2>
      {#if right.size}
        <button disabled={busy} onclick={() => confirmed([...right])}>
          {right.size === 1 ? "This one is" : `These ${count(right.size)} are`} {person.name}
        </button>
      {/if}
    </div>
    <p>Taken for {person.name} until you said otherwise. Press any that are {person.name} after all.</p>
    <Faces faces={rejected} marked={right} word="them after all" good onpress={(face) => (right = flip(right, face.id))} onlook={(face) => look(rejected, face)} />
  </section>
{/if}

{#if looking}
  <Look
    faces={looking.faces}
    at={looking.at}
    ask="Is this {person.name}?"
    known={person.face ? { id: person.face, name: person.name.split(" ")[0] } : null}
    said={(face) => (wrong.has(face.id) ? false : sure.has(face.id) || face.level === "said" ? true : face.level ? null : right.has(face.id))}
    onsay={say}
    onend={close}
  />
{/if}

{#if wrong.size}
  <form
    class="foot"
    onsubmit={(event) => {
      event.preventDefault();
      if (tidy(other)) answer({ action: "name", name: tidy(other), faces: [...wrong] });
    }}
  >
    <strong>{count(wrong.size)}</strong>
    <button type="button" class="go" disabled={busy} onclick={() => answer({ action: "not", person: person.id, faces: [...wrong] })}>
      Not {person.name}
    </button>
    <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" bind:value={other} />
    <button disabled={busy || !tidy(other)}>Save</button>
    <button type="button" onclick={() => (wrong = new Set())}>Clear</button>
  </form>
{/if}

<style>
  header,
  .head,
  form {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--s-2);
  }

  h1 {
    margin: 0 var(--s-3) 0 0;
    font-size: 26px;
    letter-spacing: -0.02em;
  }

  h2 {
    margin: 0 var(--s-2) 0 0;
    font-size: var(--fs-500);
  }

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: var(--s-2);
    margin: var(--s-5) 0 var(--s-3);
  }

  nav button {
    border-radius: var(--r-pill);
  }

  nav span {
    margin-left: 5px;
    color: var(--text-2);
  }

  section {
    margin-top: var(--s-6);
    scroll-margin-top: calc(var(--header-top) + var(--header-h) + var(--s-4));
  }

  p {
    margin: var(--s-1) 0 var(--s-3);
    color: var(--text-2);
  }

  .foot {
    position: fixed;
    left: 50%;
    bottom: 20px;
    translate: -50% 0;
    z-index: 30;
    max-width: calc(100% - 24px);
    padding: 7px 7px 7px var(--s-4);
    border: 1px solid var(--line-strong);
    border-radius: 24px;
    background: var(--panel);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  }

  .foot button,
  .foot input {
    border-radius: var(--r-pill);
  }

  .foot input {
    width: 150px;
    padding: 0 var(--s-3);
  }

  @media (max-width: 720px) {
    .foot {
      width: calc(100% - 24px);
    }

    .foot .go {
      flex: 1;
    }

    .foot input {
      flex: 1 0 60%; /* a line of its own, with its button */
      order: 1;
    }

    .foot button:nth-of-type(2) {
      order: 1;
    }
  }

  .go {
    color: var(--accent-ink);
    background: var(--accent);
    border-color: transparent;
  }
</style>
