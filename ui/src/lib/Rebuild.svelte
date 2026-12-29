<script>
  // Applying the triage decisions to the grid, which is a few command-line steps
  // and a server that has to be told its counts are wrong. The button is here,
  // in the triage sidebar under the rule set, because it acts on the whole
  // saved set rather than on the screen you happen to be looking at.
  //
  // There is no progress bar and that is honest rather than lazy: `group` is
  // ~12 s of SQL that prints its report when it lands and nothing before it, so
  // what can truthfully be shown is which step is running, how long it has been
  // running, and the output as it arrives. A bar would be an animation of a
  // number nobody has.
  //
  // Closing the popup does not stop anything — the job is a thread in the
  // server, not a promise in this tab — so the poll keeps running while a run
  // is in flight and the button goes on saying so.
  import { onMount } from "svelte";
  import { api } from "./api.js";

  const STEPS = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails",
  };

  let { oncomplete } = $props();

  let status = $state(null);
  let open = $state(false);
  let failed = $state(null);
  // A native modal, for Escape, focus kept inside and focus handed back.
  let dialog = $state(null);
  // The `started_at` of the last completed run this tab has refreshed itself
  // for. Keyed on the run rather than on watching the transition, because the
  // transition is the case this misses: leaving triage unmounts this component,
  // so a rebuild started and then walked away from would finish with nobody
  // watching and the client would hold the old vocabulary for the rest of the
  // session. Coming back re-reads the status and catches up.
  let applied = $state(null);

  const running = $derived(status?.state === "running");
  // The snapshot the run took, as the argument the rollback command wants. The
  // popup shows the command rather than a Restore button on purpose: this is
  // the one action in the system that overwrites the file which cannot be
  // regenerated, and `photolib.restore_state` refuses to run while this server
  // is up.
  const snapshotName = $derived(status?.snapshot ? status.snapshot.split(/[\\/]/).pop() : null);
  const stopped = $derived(status?.steps.find((step) => step.state === "failed"));

  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  });

  async function poll() {
    try {
      const next = await api.rebuildStatus();
      status = next;
      failed = null;
      if (next.state === "done" && next.started_at !== applied) {
        applied = next.started_at;
        oncomplete?.();
      }
    } catch (err) {
      failed = String(err);
    }
  }

  // Once, so a run someone started in another tab — or one that finished before
  // this tab arrived — is on screen rather than discovered by pressing the
  // button and being refused.
  onMount(() => {
    poll();
  });

  // Keyed on the boolean and not on `status`, which changes on every poll: an
  // effect that re-ran per poll would tear down and rebuild the interval each
  // time and drift.
  $effect(() => {
    if (!running) return;
    const timer = setInterval(poll, 700);
    return () => clearInterval(timer);
  });

  async function start() {
    open = true;
    failed = null;
    try {
      status = await api.rebuild();
    } catch (err) {
      failed = String(err);
    }
  }
</script>

<section class="apply">
  <button class="go" onclick={start} disabled={running}>
    {running ? "Applying…" : "Apply to grid"}
  </button>
  {#if status && status.state !== "idle"}
    <button class="link" class:bad={status.state === "failed"} onclick={() => (open = true)}>
      {running ? "Show progress" : status.state === "failed" ? "It failed. Details" : "Last run"}
    </button>
  {/if}
  <p class="note">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p>
</section>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
  bind:this={dialog}
  aria-labelledby="apply-title"
  onclose={() => (open = false)}
  onclick={(event) => event.target === dialog && (open = false)}
>
  <div class="body">
    <h2 id="apply-title">
      {status?.state === "done"
        ? "Applied"
        : status?.state === "failed"
          ? "Could not apply"
          : "Applying to the grid"}
    </h2>

    {#if failed}
      <p class="bad">{failed}</p>
    {/if}

    <p aria-live="polite">
      {#if status?.state === "failed"}
        {stopped ? `Stopped at “${STEPS[stopped.name] ?? stopped.name}”.` : "Nothing was run."}
        Your rules and decisions are safe.
      {:else if status?.state === "done"}
        The grid now matches your rules.
      {:else if running}
        This can take a few minutes. You can close this and it carries on.
      {/if}
    </p>
    {#if status?.state === "failed"}
      <p class="muted">{status.error}</p>
    {/if}

    <ol>
      {#each status?.steps ?? [] as step}
        <li class={step.state}>
          <span class="mark">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              {#if step.state === "done"}
                <path d="m3 8.5 3.2 3L13 4.5" />
              {:else if step.state === "failed"}
                <path d="m4 4 8 8M12 4l-8 8" />
              {:else}
                <circle cx="8" cy="8" r={step.state === "running" ? 4 : 2} />
              {/if}
            </svg>
          </span>
          <span>{STEPS[step.name] ?? step.name}<span class="hide">, {step.state}</span></span>
          <span class="time">{step.seconds === null ? "" : step.seconds + " s"}</span>
          {#if step.log.length}
            <details open={step.state === "failed"}>
              <summary>Output</summary>
              <pre>{step.log.join("\n")}</pre>
            </details>
          {/if}
        </li>
      {/each}
    </ol>

    {#if snapshotName}
      <details class="rollback">
        <summary>How to undo</summary>
        <p class="muted">
          This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.
        </p>
        <pre>python -m photolib.restore_state --list</pre>
        <pre>python -m photolib.restore_state {snapshotName}</pre>
      </details>
    {/if}

    <div class="foot">
      <span class="muted">{status?.seconds ?? 0} s</span>
      <!-- svelte-ignore a11y_autofocus -->
      <button autofocus onclick={() => (open = false)}>Close</button>
    </div>
  </div>
</dialog>

<style>
  /* Stays at the foot of the sidebar however long the lists above it grow. */
  .apply {
    position: sticky;
    bottom: calc(-1 * var(--s-4));
    z-index: 2;
    display: flex;
    flex-wrap: wrap;
    gap: var(--s-2);
    align-items: center;
    margin: var(--s-4) calc(-1 * var(--s-4)) calc(-1 * var(--s-4));
    padding: var(--s-3) var(--s-4);
    background: var(--panel);
    border-top: 1px solid var(--line);
  }

  button {
    border-radius: var(--r-pill);
  }

  .go {
    padding: 0 var(--s-4);
    font-weight: 600;
  }

  .go:not(:disabled),
  .go:hover:not(:disabled) {
    color: var(--accent-ink);
    background: var(--accent);
    border-color: transparent;
  }

  .link {
    background: none;
    border-color: transparent;
    color: var(--text-2);
  }

  .note {
    flex-basis: 100%;
    margin: 0;
    font-size: var(--fs-200);
    color: var(--text-2);
  }

  dialog {
    width: min(520px, calc(100vw - var(--s-6)));
    max-height: min(80vh, 760px);
    padding: 0;
    color: var(--text);
    background: var(--panel);
    border: 1px solid var(--line-strong);
    border-radius: var(--r-3);
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5);
  }

  dialog::backdrop {
    background: rgba(0, 0, 0, 0.55);
  }

  /* Fills the dialog, so a click that reaches the dialog itself was on the backdrop. */
  .body {
    padding: var(--s-5);
  }

  /* Over app.css's `.side h2`: the dialog sits in the sidebar but is not a section of it. */
  .body h2 {
    margin: 0;
    padding: 0;
    border: 0;
    font-size: var(--fs-400);
  }

  p {
    margin: var(--s-2) 0 0;
    line-height: var(--lh);
  }

  ol {
    list-style: none;
    margin: var(--s-4) 0 0;
    padding: 0;
  }

  li {
    display: grid;
    grid-template-columns: 16px 1fr auto;
    gap: 0 var(--s-2);
    align-items: center;
    padding: var(--s-2) 0;
    border-top: 1px solid var(--line-soft);
  }

  li.pending {
    color: var(--text-2);
  }

  .mark {
    display: flex;
  }

  .running .mark {
    color: var(--accent);
  }

  .done .mark {
    color: var(--keep);
  }

  .failed .mark {
    color: var(--drop);
  }

  svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .time {
    font-size: var(--fs-200);
    color: var(--text-2);
    font-variant-numeric: tabular-nums;
  }

  li details {
    grid-column: 2 / -1;
  }

  summary {
    cursor: pointer;
    font-size: var(--fs-200);
    color: var(--text-2);
  }

  pre {
    font-family: var(--mono);
    font-size: var(--fs-100);
    white-space: pre-wrap;
    word-break: break-word;
    max-height: 12em;
    overflow: auto;
    background: var(--sunken);
    border-radius: var(--r-1);
    padding: var(--s-2);
    margin: var(--s-2) 0 0;
    color: var(--text-2);
  }

  .rollback {
    margin-top: var(--s-3);
  }

  .foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: var(--s-4);
  }

  .muted {
    color: var(--text-2);
  }

  .bad,
  .link.bad {
    color: var(--error);
  }

  .hide {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
</style>
