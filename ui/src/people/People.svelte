<script>
  // Naming the people in the photographs. The faces are already grouped: one name covers a
  // group, and whoever else looks like them is filled in a moment later.
  import { onMount } from "svelte";
  import TopBar from "../add/TopBar.svelte";
  import { api, count } from "../lib/api.js";
  import { hosted } from "../lib/pictures.js";
  import Group from "./Group.svelte";
  import { PAGE, split } from "./people.js";
  import Person from "./Person.svelte";

  const FEW = 4; // pets offered before the people

  let data = $state.raw(null);
  let failed = $state("");
  let busy = $state(false);
  let version = $state(0);
  let at = $state(Number(new URLSearchParams(location.search).get("who")) || null);
  let shown = $state(PAGE);
  let strangers = $state(false);
  let morePets = $state(false);

  const person = $derived(data?.people.find((one) => one.id === at) ?? null);
  const parts = $derived(split(data?.groups ?? []));
  const offered = $derived(strangers ? [...parts.likely, ...parts.others] : parts.likely);

  const fail = (err) => (failed = err.message);

  let running = Promise.resolve(false);
  let timer = 0;
  async function refresh() {
    clearTimeout(timer);
    try {
      data = await api.people();
      version++;
    } catch (err) {
      fail(err);
    }
    if (data?.matching) timer = setTimeout(refresh, 1200);
  }

  // True once it is kept. The faces it moved are read again before the next one is taken.
  // One given while another is being kept is a second press of the same, unless it says it can `wait`.
  function answer(payload, wait = false) {
    if (busy) return wait ? running.then(() => answer(payload, true)) : Promise.resolve(false);
    return (running = send(payload));
  }

  async function send(payload) {
    busy = true;
    failed = "";
    try {
      const { person: about } = await api.name(payload);
      await refresh();
      if (payload.action === "rename") show(about, true);
      return true;
    } catch (err) {
      fail(err);
      return false;
    } finally {
      busy = false;
    }
  }

  function show(id, instead = false) {
    const url = id ? `/people?who=${id}` : "/people";
    if (instead) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
    at = id;
    scrollTo(0, 0);
  }

  onMount(() => {
    refresh();
    // On the hosted site: signed out of in another tab, as `sw.js` tells every page.
    const told = ({ data }) => data.signedOut && location.replace("/login");
    navigator.serviceWorker?.addEventListener("message", told);
    return () => {
      clearTimeout(timer);
      navigator.serviceWorker?.removeEventListener("message", told);
    };
  });

  $effect(() => {
    document.title = person ? `${person.name} · People` : "People";
  });
</script>

<svelte:window onpopstate={() => (at = Number(new URLSearchParams(location.search).get("who")) || null)} />

<TopBar title="People" />
<datalist id="known">
  {#each data?.people ?? [] as one (one.id)}<option value={one.name}></option>{/each}
</datalist>

<main>
  {#if failed}<p class="failed" role="alert">That did not work: {failed}</p>{/if}
  {#if data?.failed}<p class="failed" role="alert">Matching the other faces failed. The names you gave are kept.</p>{/if}

  {#if data === null}
    {#if !failed}<p>Loading…</p>{/if}
  {:else if !data.ready && hosted}
    <p>The faces are not here yet. The next backup of the library brings them.</p>
  {:else if !data.ready}
    <p>No faces have been looked for yet. Close the library, then run</p>
    <p><code>python -m photolib.faces</code></p>
  {:else if person}
    <button class="back" onclick={() => show(null)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>Everyone
    </button>
    {#key person.id}
      <Person {person} people={data.people} {version} {busy} onanswer={answer} onfail={fail} />
    {/key}
  {:else}
    {#if data.people.length}
      <section class="named" aria-label="Named">
        {#each data.people as one (one.id)}
          <button onclick={() => show(one.id)}>
            {#if one.face}<img src="/f/{one.face}" alt="" draggable="false" />{:else}<span class="blank"></span>{/if}
            <strong>{one.name}</strong>
            <span>{count(one.photos)} {one.photos === 1 ? "photo" : "photos"}</span>
            {#if one.unsure}<span class="unsure">{count(one.unsure)} to check</span>{/if}
          </button>
        {/each}
      </section>
    {/if}

    {#if parts.pets.length}
      <section class="pets">
        <h1>Pets</h1>
        <p>Animals are harder to tell apart than people, so look these over before naming one.</p>
        {#each parts.pets.slice(0, morePets ? undefined : FEW) as group (group.grp)}
          <Group {group} {busy} onanswer={answer} onfail={fail} />
        {/each}
        {#if parts.pets.length > FEW && !morePets}
          <div class="end"><button onclick={() => (morePets = true)}>Show all {count(parts.pets.length)}</button></div>
        {/if}
      </section>
    {/if}

    <section>
      <h1>{data.people.length ? "Who else is here" : "Who is here"}</h1>
      <p>
        {#if data.matching}
          Finding more photos of the people you named…
        {:else if parts.likely.length}
          {count(parts.likely.length)} {parts.likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.
        {:else}
          Everybody you seem to know has a name.
        {/if}
        {#if hosted}
          More photos of whoever you name here are found at home, after the next Apply to grid and backup there.
        {/if}
      </p>
      {#each offered.slice(0, shown) as group (group.grp)}
        <Group {group} {busy} onanswer={answer} onfail={fail} />
      {/each}
      <div class="end">
        {#if offered.length > shown}
          <button onclick={() => (shown += PAGE)}>Show more</button>
        {/if}
        {#if parts.others.length && !strangers}
          <button onclick={() => (strangers = true)}>Include {count(parts.others.length)} who look like strangers</button>
        {/if}
      </div>
    </section>
  {/if}
</main>

<style>
  main {
    width: min(1080px, 100% - 2 * var(--s-4));
    margin: 0 auto;
    padding: calc(var(--header-top) + var(--header-h) + var(--s-6)) 0 110px;
  }

  h1 {
    margin: 0;
    font-size: 26px;
    letter-spacing: -0.02em;
  }

  p {
    margin: var(--s-1) 0 var(--s-4);
    color: var(--text-2);
  }

  .failed {
    color: var(--error);
  }

  .named {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(116px, 1fr));
    gap: var(--s-4) var(--s-2);
    margin-bottom: var(--s-7);
  }

  .named button,
  .named button:hover:not(:disabled) {
    flex-direction: column;
    gap: 5px;
    padding: var(--s-2) 0;
    border: 0;
    font-weight: 400;
    background: none;
  }

  .named img,
  .blank {
    width: 92px;
    height: 92px;
    margin-bottom: 4px;
    border-radius: 50%;
    background: var(--tile-empty);
    transition: scale 160ms var(--ease);
  }

  .named button:hover img {
    scale: 1.04;
  }

  .named strong {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.3;
    font-weight: 600;
  }

  .named span {
    font-size: var(--fs-200);
    color: var(--text-2);
  }

  .named .unsure {
    color: var(--accent);
  }

  .pets {
    margin-bottom: var(--s-7);
  }

  .back {
    margin: 0 0 var(--s-4) -8px;
    padding: 0 var(--s-3) 0 6px;
    border: 0;
    color: var(--text-2);
    background: none;
  }

  .back svg {
    width: 14px;
    height: 14px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .end {
    display: flex;
    justify-content: center;
    gap: var(--s-2);
    padding-top: var(--s-5);
  }
</style>
