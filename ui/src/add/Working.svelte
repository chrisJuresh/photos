<script>
  // A scan or an add in progress, and the same page when one stopped part of the way.
  // Everything keeps its place from the first moment to the last, so nothing moves but the
  // bar, the figures and the mark beside the step.
  import { bytes, count } from "../lib/api.js";
  import { shortPath, timeLeft } from "./api.js";
  import Card from "./Card.svelte";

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
  const progress = $derived(steps.includes(batch?.progress?.step) ? batch.progress : null);
  // Nothing has been said for the first second or two, and it is the first step by then.
  const at = $derived(progress ? steps.indexOf(progress.step) : 0);
  const inBytes = $derived(progress?.step === "reading" || progress?.step === "copying");
  const amount = (value) => (inBytes ? bytes(value) : count(value));
  const share = $derived(progress?.total ? Math.min(progress.done / progress.total, 1) : null);
  // The first few are slow to start and make a guess that is minutes out.
  const left = $derived(share > 0.05 ? timeLeft(progress.left) : "");
  const counts = $derived(COUNTS.filter(([key]) => key === "new" || batch?.counts[key]));
  const stopped = $derived(error || "This was interrupted. Everything done so far is kept.");
</script>

<Card title={running === "drop" ? "Cancelling the import…" : adding ? "Adding your photos" : "Looking for new photos"}>
  <p class="source dim" title={batch?.source}>{batch ? shortPath(batch.source, 72) : ""}&nbsp;</p>

  {#if running !== "drop"}
    {#key at}
      <div
        class="track"
        class:unknown={running && !share}
        role="progressbar"
        aria-label={STEPS[steps[at]]}
        aria-valuenow={share === null ? undefined : Math.round(share * 100)}
      >
        <div class="fill" style:width="{(share || (running ? 0.3 : 0)) * 100}%"></div>
      </div>
    {/key}
    <p class="figures dim">
      <span>{progress?.total ? `${amount(progress.done)} of ${amount(progress.total)}` : ""}&nbsp;</span>
      <span>{running ? left : ""}</span>
    </p>

    <ol>
      {#each steps as step, i (step)}
        <li class:done={i < at} class:now={i === at} class:still={!running} aria-current={i === at ? "step" : undefined}>
          <span class="mark" aria-hidden="true">
            {#if i < at}<svg viewBox="0 0 16 16"><path d="m3.5 8.5 3 3 6-7" /></svg>{/if}
          </span>
          {STEPS[step]}
        </li>
      {/each}
    </ol>

    {#if !adding}
      <dl>
        <div><dt>{batch?.files ? count(batch.files) : "–"}</dt><dd>found{batch?.files ? `, ${bytes(batch.bytes)}` : ""}</dd></div>
        {#each counts as [key, label] (key)}
          <div class={key}><dt>{batch?.files ? count(batch.counts[key] ?? 0) : "–"}</dt><dd>{label}</dd></div>
        {/each}
      </dl>
    {/if}

    {#if running}
      <footer>
        <p class="dim">You can leave this page. It carries on while the library is open.</p>
        <button class="menu" onclick={onstop}>Stop</button>
      </footer>
    {:else}
      <footer>
        <p class:error={!/^(Stopped|This was)/.test(stopped)} role="alert">{stopped}</p>
        {#if !adding}<button class="menu" onclick={oncancel}>Cancel import</button>{/if}
        <button class="menu go" onclick={oncontinue}>Continue</button>
      </footer>
    {/if}
  {/if}
</Card>

<style>
  .dim {
    font-size: var(--fs-200);
    color: color-mix(in srgb, var(--glass-text) 66%, transparent);
  }

  .source {
    margin: var(--s-1) 0 var(--s-5);
  }

  .track {
    height: 6px;
    overflow: hidden;
    background: color-mix(in srgb, var(--glass-text) 12%, transparent);
    border-radius: var(--r-pill);
  }

  .fill {
    height: 100%;
    background: var(--accent);
    border-radius: inherit;
    transition: width 600ms linear;
  }

  .unknown .fill {
    animation: sweep 1.6s ease-in-out infinite alternate;
  }

  @keyframes sweep {
    to {
      transform: translateX(233%);
    }
  }

  .figures {
    display: flex;
    justify-content: space-between;
    margin: var(--s-2) 0 var(--s-4);
    font-variant-numeric: tabular-nums;
  }

  ol {
    margin: 0 0 var(--s-5);
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    gap: var(--s-3);
    min-height: 30px;
    color: color-mix(in srgb, var(--glass-text) 62%, transparent);
    transition: color 200ms var(--ease);
  }

  li.done {
    color: color-mix(in srgb, var(--glass-text) 82%, transparent);
  }

  li.now {
    font-weight: 600;
    color: var(--glass-text);
  }

  .mark {
    flex: none;
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
  }

  .mark svg {
    width: 16px;
    fill: none;
    stroke: var(--keep);
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  li:not(.done) .mark::before {
    content: "";
    width: 6px;
    height: 6px;
    background: currentColor;
    border-radius: 50%;
    opacity: 0.4;
  }

  li.now .mark::before {
    width: 8px;
    height: 8px;
    background: var(--accent);
    opacity: 1;
    animation: breathe 1.6s ease-in-out infinite alternate;
  }

  li.now.still .mark::before {
    animation: none;
  }

  @keyframes breathe {
    to {
      opacity: 0.4;
    }
  }

  dl {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: var(--s-4);
    margin: 0;
    padding: var(--s-4) 0 var(--s-5);
    border-top: 1px solid var(--glass-line);
  }

  dt {
    font-size: var(--fs-500);
    font-weight: 600;
    line-height: var(--lh-tight);
    font-variant-numeric: tabular-nums;
  }

  dd {
    margin: 2px 0 0;
    font-size: var(--fs-200);
    color: color-mix(in srgb, var(--glass-text) 66%, transparent);
  }

  .new dt {
    color: var(--accent);
  }

  .unreadable dt,
  footer .error {
    color: var(--error);
  }

  footer {
    display: flex;
    align-items: center;
    gap: var(--s-2);
  }

  footer p {
    flex: 1;
    margin: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .unknown .fill,
    li.now .mark::before {
      animation: none;
    }
  }
</style>
