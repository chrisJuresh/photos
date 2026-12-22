<script>
  // A scan or an add in progress, and the same page when one stopped part of the way.
  import { bytes, count } from "../lib/api.js";
  import { timeLeft } from "./api.js";

  let { batch, running, error, onstop, oncontinue, oncancel } = $props();

  const STEPS = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived",
  };
  const COUNTS = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"],
  ];

  const adding = $derived(running === "add" || batch?.phase === "adding");
  const steps = $derived(
    adding ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"],
  );
  const progress = $derived(batch?.progress ?? null);
  const at = $derived(steps.indexOf(progress?.step));
  const inBytes = $derived(progress?.step === "reading" || progress?.step === "copying");
  const amount = (value) => (inBytes ? bytes(value) : count(value));
  const share = $derived(progress?.total ? Math.min(progress.done / progress.total, 1) : null);
</script>

<section>
  <header>
    <h2>{adding ? "Adding your photos" : "Looking for new photos"}</h2>
    {#if batch}<p class="source mono">{batch.source}</p>{/if}
  </header>

  {#if running === "drop"}
    <p>Cancelling…</p>
  {:else}
    <ol>
      {#each steps as step, i (step)}
        <li class:done={i < at} class:now={i === at}>
          <span class="mark" aria-hidden="true">{i < at ? "✓" : ""}</span>
          <span class="what">{STEPS[step]}</span>
          {#if i === at && progress.total}
            <span class="figures">{amount(progress.done)} of {amount(progress.total)}</span>
          {/if}
        </li>
        {#if i === at && running}
          <div class="track" class:unknown={share === null}>
            <div class="fill" style:width="{(share ?? 0.3) * 100}%"></div>
          </div>
          <p class="left">{timeLeft(progress.left)}&nbsp;</p>
        {/if}
      {/each}
    </ol>

    {#if batch && !adding && batch.files}
      <dl>
        <div><dt>{count(batch.files)}</dt><dd>found, {bytes(batch.bytes)}</dd></div>
        {#each COUNTS as [key, label] (key)}
          {#if batch.counts[key] || key === "new"}
            <div class={key}><dt>{count(batch.counts[key] ?? 0)}</dt><dd>{label}</dd></div>
          {/if}
        {/each}
      </dl>
    {/if}

    {#if running}
      <footer>
        <p class="dim">You can leave this page. It carries on while the library is open.</p>
        <button onclick={onstop}>Stop</button>
      </footer>
    {:else}
      <p class="stopped" role="alert">
        {error || "This was interrupted. Everything done so far is kept."}
      </p>
      <footer>
        <button class="primary" onclick={oncontinue}>Continue</button>
        {#if !adding}<button onclick={oncancel}>Cancel this import</button>{/if}
      </footer>
    {/if}
  {/if}
</section>

<style>
  section {
    width: min(620px, 100%);
    padding: var(--s-6);
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: var(--r-4);
  }

  h2 {
    margin: 0;
    font-size: var(--fs-500);
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .source {
    margin: var(--s-1) 0 0;
    color: var(--dim);
    overflow-wrap: anywhere;
  }

  ol {
    margin: var(--s-5) 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    gap: var(--s-2);
    min-height: 30px;
    color: var(--dim);
  }

  li.done {
    color: var(--text-2);
  }

  li.now {
    font-weight: 600;
    color: var(--text);
  }

  .mark {
    width: 18px;
    color: var(--keep);
  }

  .now .mark::before {
    content: "";
    display: block;
    width: 8px;
    height: 8px;
    margin-left: 2px;
    background: var(--accent);
    border-radius: 50%;
  }

  .what {
    flex: 1;
  }

  .figures,
  .left {
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: var(--text-2);
  }

  .left {
    margin: var(--s-1) 0 var(--s-2) 26px;
    font-size: var(--fs-200);
    color: var(--dim);
  }

  .track {
    height: 6px;
    margin: var(--s-1) 0 0 26px;
    overflow: hidden;
    background: var(--line);
    border-radius: var(--r-pill);
  }

  .fill {
    height: 100%;
    background: var(--accent);
    border-radius: inherit;
    transition: width 600ms linear;
  }

  .unknown .fill {
    animation: sweep 1.4s ease-in-out infinite alternate;
  }

  @keyframes sweep {
    to {
      transform: translateX(233%);
    }
  }

  dl {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--s-4);
    margin: 0;
    padding: var(--s-4) 0;
    border-top: 1px solid var(--line);
  }

  dt {
    font-size: var(--fs-500);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  dd {
    margin: 0;
    font-size: var(--fs-200);
    color: var(--text-2);
  }

  .new dt {
    color: var(--accent);
  }

  .unreadable dt,
  .stopped {
    color: var(--error);
  }

  .stopped {
    margin: 0 0 var(--s-4);
  }

  footer {
    display: flex;
    align-items: center;
    gap: var(--s-2);
  }

  .dim {
    flex: 1;
    margin: 0;
    font-size: var(--fs-200);
    color: var(--dim);
  }

  footer button {
    min-height: 34px;
    padding: 0 var(--s-4);
    border-radius: var(--r-pill);
  }

  .primary,
  .primary:hover:not(:disabled) {
    color: var(--accent-ink);
    background: var(--accent);
    border-color: transparent;
  }

  @media (prefers-reduced-motion: reduce) {
    .unknown .fill {
      animation: none;
    }
  }
</style>
