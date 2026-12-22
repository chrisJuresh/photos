<script>
  // Adding photos: choose a folder, wait while it is looked through, review, add. The
  // server holds which of those it is, so this page can be closed and opened at any point.
  import { onMount } from "svelte";
  import { imports } from "./api.js";
  import Done from "./Done.svelte";
  import Review from "./Review.svelte";
  import Start from "./Start.svelte";
  import TopBar from "./TopBar.svelte";
  import Working from "./Working.svelte";

  let status = $state(null);
  let failed = $state("");
  // When the import whose summary has been read began, so the next visit starts afresh.
  // Not its id: a rebuilt catalog counts from 1 again, and would hide a summary unread.
  const SEEN = "photos.import.seen";
  let seen = $state(localStorage.getItem(SEEN));

  const batch = $derived(status?.batch ?? null);
  const phase = $derived(!batch || (batch.phase === "done" && seen === batch.created_at) ? "start" : batch.phase);

  async function refresh() {
    try {
      status = await imports.status();
      failed = "";
    } catch (err) {
      failed = err.message;
    }
  }

  async function act(work) {
    try {
      await work();
      await refresh();
    } catch (err) {
      await refresh();
      failed = err.message;
    }
  }

  // Quick while something is running, and still now and then when nothing is: the job may
  // have been started from another tab.
  // The tab says how it is going, since the page need not be looked at meanwhile.
  $effect(() => {
    const now = { scan: "Looking for photos", add: "Adding photos" }[status?.running];
    const then = { review: "Ready to review", done: "Photos added" }[phase];
    document.title = now ? `${now}…` : (then ?? "Add photos");
  });

  onMount(() => {
    let timer = 0;
    const tick = async () => {
      if (status === null || status.running || !failed) await refresh();
      timer = setTimeout(tick, status?.running ? 600 : 5000);
    };
    tick();
    return () => clearTimeout(timer);
  });

  function dismiss() {
    seen = batch.created_at;
    localStorage.setItem(SEEN, seen);
  }
</script>

{#if phase === "review" && !status.running}
  <Review {batch} onadd={() => act(imports.add)} oncancel={() => act(imports.drop)} error={status.error || failed} />
{:else}
  <TopBar />
  <main>
    {#if status === null}
      <p class="quiet">{failed || "Loading…"}</p>
    {:else if !status.ready}
      <p>The library needs updating before photos can be added. Close it, then run</p>
      <p><code>python -m photolib.migrate</code></p>
    {:else if phase === "start" && status.running !== "scan"}
      <Start onscan={(source) => act(() => imports.scan(source))} error={failed || status.error} />
    {:else if phase === "done" && !status.running}
      <Done {batch} onread={dismiss} />
    {:else}
      <Working
        batch={phase === "start" ? null : batch}
        running={status.running}
        error={failed || status.error}
        onstop={() => act(imports.stop)}
        oncontinue={() => act(() => (phase === "adding" ? imports.add() : imports.scan()))}
        oncancel={() => act(imports.drop)}
      />
    {/if}
  </main>
{/if}

<style>
  main {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: safe center;
    min-height: 100vh;
    padding: calc(var(--header-top) + var(--header-h) + var(--s-6)) var(--s-5) var(--s-7);
  }

  .quiet {
    color: var(--dim);
  }
</style>
