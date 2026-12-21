<script>
  import { bytes, count } from "../lib/api.js";
  import { many } from "./api.js";

  let { batch, onread } = $props();

  const sum = $derived(batch.summary);
  const added = $derived(
    [sum.photos && many(sum.photos, "photo"), sum.videos && many(sum.videos, "video")]
      .filter(Boolean)
      .join(" and "),
  );
  const others = $derived(Object.values(sum.other).reduce((total, n) => total + n, 0));
  const kinds = $derived(Object.keys(sum.other).slice(0, 6).join(" "));
</script>

<section>
  <h2>{added ? `${added} added` : "Nothing new was added"}</h2>
  <ul>
    {#if sum.bytes}<li>{bytes(sum.bytes)} copied into the library and checked</li>{/if}
    {#if sum.discarded}<li>{count(sum.discarded)} turned down, and remembered for next time</li>{/if}
    {#if sum.library}<li>{many(sum.library, "file was", "files were")} already in the library</li>{/if}
    {#if sum.turned_down}
      <li>{many(sum.turned_down, "file", "files")} you turned down before</li>
    {/if}
    {#if sum.repeats}<li>{many(sum.repeats, "file was a repeat", "files were repeats")} of another here</li>{/if}
    {#if others}
      <li>{many(others, "other file is", "other files are")} not photos or videos ({kinds})</li>
    {/if}
  </ul>

  {#if sum.complete}
    <div class="verdict good">
      <strong>Everything is accounted for.</strong>
      Every photo and video in <span class="mono">{batch.source}</span> is now either in the library
      or was turned down by you.
    </div>
  {:else if !sum.checked}
    <div class="verdict bad">
      <strong>Not checked.</strong>
      <span class="mono">{batch.source}</span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.
    </div>
  {:else}
    <div class="verdict bad">
      <strong>Not everything is accounted for.</strong>
      {many(sum.problem_count, "file")} in <span class="mono">{batch.source}</span>
      {sum.problem_count === 1 ? "is" : "are"} neither in the library nor turned down:
    </div>
    <div class="problems">
      {#each sum.problems as problem (problem.name + problem.why)}
        <p><span class="mono">{problem.name}</span> <span class="why">{problem.why}</span></p>
      {/each}
      {#if sum.problem_count > sum.problems.length}
        <p class="why">and {count(sum.problem_count - sum.problems.length)} more</p>
      {/if}
    </div>
  {/if}

  <footer>
    <a class="primary" href="/" onclick={onread}>See them in the library</a>
    <button onclick={onread}>Add more</button>
  </footer>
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

  ul {
    margin: var(--s-3) 0 var(--s-5);
    padding: 0;
    list-style: none;
    color: var(--text-2);
  }

  li {
    padding: 3px 0;
  }

  .verdict {
    padding: var(--s-4);
    overflow-wrap: anywhere;
    background: color-mix(in srgb, var(--tone) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--tone) 45%, transparent);
    border-radius: var(--r-3);
  }

  .verdict strong {
    display: block;
    font-size: var(--fs-400);
    color: var(--tone);
  }

  .good {
    --tone: var(--keep);
  }

  .bad {
    --tone: var(--drop);
  }

  .problems {
    max-height: 240px;
    margin-top: var(--s-3);
    overflow-y: auto;
  }

  .problems p {
    margin: 0;
    padding: var(--s-2) 0;
    border-bottom: 1px solid var(--line);
    overflow-wrap: anywhere;
  }

  .why {
    color: var(--dim);
  }

  footer {
    display: flex;
    gap: var(--s-2);
    margin-top: var(--s-5);
  }

  .primary {
    display: inline-flex;
    align-items: center;
    padding: 0 var(--s-4);
    font-weight: 500;
    color: var(--accent-ink);
    text-decoration: none;
    background: var(--accent);
    border-radius: var(--r-2);
  }
</style>
