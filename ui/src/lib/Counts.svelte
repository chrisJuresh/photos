<script>
  // Two counts that disagree on purpose, so they are labelled apart. A rule decides paths, and a
  // file is kept if any of its paths is.
  //
  //   counts  every copy, quick, recomputed while a rule is edited
  //   files   each file once, slow, on demand, and only of the saved rules
  import { bytes, count } from "./api.js";

  let { counts = null, files = null, filesAt = null, stale = false, busy = false, onfiles } = $props();

  const counting = $derived(files === "loading");
</script>

{#snippet figure(tone, label, n, size)}
  <div class="figure">
    <dt class={tone}>{label}</dt>
    <dd>
      <strong>{n === undefined ? "…" : count(n)}</strong>
      <span>{n === undefined ? "" : bytes(size)}</span>
    </dd>
  </div>
{/snippet}

<div class="counts">
  <section class:busy>
    <h3>All files</h3>
    <dl>
      {@render figure("keep", "Kept", counts?.kept_paths, counts?.kept_bytes)}
      {@render figure("drop", "Excluded", counts?.excluded_paths, counts?.excluded_bytes)}
    </dl>
  </section>

  <section>
    <h3>Counting duplicates once</h3>
    <div class="once">
      <dl class:outdated={stale || counting}>
        {@render figure("keep", "Kept", files?.kept_files, files?.kept_bytes)}
        {@render figure("drop", "Excluded", files?.excluded_files, files?.excluded_bytes)}
      </dl>
      <button onclick={onfiles} disabled={counting}>{counting ? "Counting…" : "Recount"}</button>
    </div>
    <p class:stale>
      {#if counting}
        This can take half a minute.
      {:else if stale}
        Rules changed since this count. Recounting can take half a minute.
      {:else if files}
        Saved rules only, counted at {filesAt}.
      {:else}
        Not counted yet.
      {/if}
    </p>
  </section>
</div>

<style>
  .counts {
    display: flex;
    gap: var(--s-7);
    flex-wrap: wrap;
    margin: var(--s-4) 0;
  }

  section + section {
    border-left: 1px solid var(--line);
    padding-left: var(--s-6);
  }

  h3 {
    margin: 0 0 var(--s-2);
    font-size: var(--fs-200);
    font-weight: 500;
    color: var(--text-2);
  }

  dl,
  .once {
    display: flex;
    gap: var(--s-6);
    margin: 0;
    align-items: center;
  }

  .figure {
    min-width: 9em;
  }

  dt {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: var(--fs-200);
  }

  dt::before {
    content: "";
    width: 7px;
    height: 7px;
    border-radius: var(--r-pill);
    background: var(--keep);
  }

  dt.drop::before {
    background: var(--drop);
  }

  dd {
    display: flex;
    align-items: baseline;
    gap: var(--s-2);
    margin: 0;
  }

  strong {
    font-size: var(--fs-500);
    font-weight: 600;
  }

  dd span,
  p {
    font-size: var(--fs-200);
    color: var(--text-2);
  }

  p {
    margin: var(--s-1) 0 0;
  }

  button {
    border-radius: var(--r-pill);
  }

  /* Dimmed while a newer figure is on its way or owed, so it never reads as current. */
  .busy dl,
  .outdated {
    opacity: 0.45;
  }

  .stale {
    color: var(--drop);
  }
</style>
