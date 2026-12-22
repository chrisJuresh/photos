<script>
  // What the owner wants to know before wiping a card, and then the figures behind it.
  import { bytes, count } from "../lib/api.js";
  import { many, shortPath, things } from "./api.js";
  import Card from "./Card.svelte";

  let { batch, onread } = $props();

  const sum = $derived(batch.summary);
  const others = $derived(Object.values(sum.other).reduce((total, n) => total + n, 0));
  const kinds = $derived(Object.keys(sum.other).slice(0, 6).join(" "));
  const facts = $derived(
    [
      ["Added", things(sum.photos, sum.videos) || "Nothing new"],
      ["Copied into the library and checked", sum.bytes && bytes(sum.bytes)],
      ["Turned down, and remembered for next time", sum.discarded && count(sum.discarded)],
      ["Already in the library", sum.library && count(sum.library)],
      ["Turned down before", sum.turned_down && count(sum.turned_down)],
      ["Repeats of another here", sum.repeats && count(sum.repeats)],
      [`Not photos or videos (${kinds})`, others && count(others)],
    ].filter((fact) => fact[1]),
  );
</script>

{#snippet where()}<span class="where" title={batch.source}>{shortPath(batch.source)}</span>{/snippet}

<Card middle>
  <svg class="mark" class:bad={!sum.complete} viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="22" />
    {#if sum.complete}<path d="m15 25 6.5 6.5L34 18" />{:else}<path d="M24 14v13M24 33.5v.1" />{/if}
  </svg>
  {#if sum.complete}
    <h2>Everything is accounted for</h2>
    <p class="verdict">
      Every photo and video in {@render where()} is now either in the library or was turned down
      by you.
    </p>
  {:else if !sum.checked}
    <h2>Not checked</h2>
    <p class="verdict">
      {@render where()} was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.
    </p>
  {:else}
    <h2>Not everything is accounted for</h2>
    <p class="verdict">
      {many(sum.problem_count, "file")} in {@render where()}
      {sum.problem_count === 1 ? "is" : "are"} neither in the library nor turned down.
    </p>
    <ul>
      {#each sum.problems as problem (problem.name + problem.why)}
        <li><span class="mono">{problem.name}</span> <span class="dim">{problem.why}</span></li>
      {/each}
      {#if sum.problem_count > sum.problems.length}
        <li class="dim">and {count(sum.problem_count - sum.problems.length)} more</li>
      {/if}
    </ul>
  {/if}

  <dl>
    {#each facts as [label, value] (label)}
      <div><dt>{label}</dt><dd>{value}</dd></div>
    {/each}
  </dl>

  <footer>
    <button class="menu" onclick={onread}>Add more</button>
    <button
      class="menu go"
      onclick={() => {
        onread();
        location.assign("/");
      }}
    >
      {sum.photos || sum.videos ? "See them in the library" : "Go to the library"}
    </button>
  </footer>
</Card>

<style>
  .mark {
    display: block;
    width: 52px;
    margin: var(--s-2) auto var(--s-4);
    fill: none;
    stroke: var(--keep);
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .mark circle {
    fill: color-mix(in srgb, var(--keep) 14%, transparent);
    stroke: none;
  }

  .mark.bad {
    stroke: var(--drop);
  }

  .mark.bad circle {
    fill: color-mix(in srgb, var(--drop) 14%, transparent);
  }

  h2 {
    margin: 0;
    font-size: var(--fs-500);
    font-weight: 600;
    line-height: var(--lh-tight);
    letter-spacing: -0.01em;
  }

  .verdict {
    max-width: 46ch;
    margin: var(--s-2) auto 0;
    font-size: var(--fs-400);
    text-wrap: balance;
    color: color-mix(in srgb, var(--glass-text) 80%, transparent);
  }

  .where {
    display: inline-block; /* a path is not broken where there is room for it whole */
    color: var(--glass-text);
  }

  .dim,
  dt {
    color: color-mix(in srgb, var(--glass-text) 68%, transparent);
  }

  ul {
    max-height: 200px;
    margin: var(--s-4) 0 0;
    padding: 0;
    overflow-y: auto;
    text-align: left;
    list-style: none;
  }

  li,
  dl div {
    display: flex;
    justify-content: space-between;
    gap: var(--s-4);
    padding: 7px 0;
    border-top: 1px solid var(--glass-line);
  }

  dl {
    margin: var(--s-6) 0;
    border-bottom: 1px solid var(--glass-line);
  }

  dt {
    text-align: left;
  }

  dd {
    flex: none;
    margin: 0;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }

  footer {
    display: flex;
    justify-content: center;
    gap: var(--s-2);
  }
</style>
