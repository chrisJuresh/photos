<script>
  // Stacking: on or off, and how readily photographs join one.
  import { count } from "./api.js";

  let {
    stacking,
    // `{default, levels: [{value, label, hint}]}` from `/api/facets`; no levels, no control.
    offered = null,
    // `{stacks, photos}` picked by hand, which regrouping would empty.
    selected = { stacks: 0, photos: 0 },
    // Stacking is on and nothing in the view came out stacked.
    none = false,
    onstack = () => {},
  } = $props();

  const levels = $derived(offered?.levels ?? []);
  const level = $derived(stacking.level ?? offered?.default);

  // A change that would empty the selection, waiting for a yes.
  let pending = $state(null);

  function regroup(change) {
    const next = { ...stacking, ...change };
    if (selected.photos > 0) pending = next;
    else onstack(next);
  }

  function setLevel(value) {
    if (value !== level) regroup({ level: value === offered.default ? null : value });
  }
</script>

<div class="body" data-col>
  <button
    class="item switchrow"
    role="switch"
    aria-checked={stacking.on}
    data-item
    onclick={() => regroup({ on: !stacking.on })}
  >
    <span class="name">Stack similar photos</span>
    <span class="switch" class:on={stacking.on} aria-hidden="true"></span>
  </button>

  {#if stacking.on}
    {#if levels.length}
      <section>
        <h2 class="legend">Stack together</h2>
        <div class="segments" role="radiogroup" aria-label="Stack together" data-row>
          {#each levels as entry (entry.value)}
            <button
              class="segment"
              class:on={entry.value === level}
              role="radio"
              aria-checked={entry.value === level}
              data-item
              onclick={() => setLevel(entry.value)}
            >
              {entry.label}
            </button>
          {/each}
        </div>
        <p class="hint">{levels.find((entry) => entry.value === level)?.hint ?? ""}</p>
      </section>
    {/if}

    {#if none}<p class="quiet">Nothing here is similar enough to stack.</p>{/if}
  {/if}

  {#if pending}
    <section class="warn">
      <p>
        This clears your selection of {count(selected.photos)}
        {selected.photos === 1 ? "photo" : "photos"}.
      </p>
      <div class="answers">
        <button class="answer" data-item onclick={() => (pending = null)}>Keep it</button>
        <button
          class="answer go"
          data-item
          onclick={() => {
            const next = pending;
            pending = null;
            onstack(next);
          }}
        >
          Continue
        </button>
      </div>
    </section>
  {/if}
</div>

<style>
  .body {
    display: flex;
    flex-direction: column;
    gap: var(--s-3);
    padding: var(--s-2);
    overflow-y: auto;
  }

  .switchrow {
    min-height: 40px;
    font-weight: 550;
  }

  section,
  .quiet {
    margin: 0;
    padding: 0 10px;
  }

  section:last-child,
  .quiet:last-child {
    padding-bottom: 10px;
  }

  .hint {
    margin: var(--s-2) 0 0;
    font-size: 12px;
    opacity: 0.75;
  }

  .warn {
    padding-top: var(--s-3);
    border-top: 1px solid var(--glass-line);
  }

  .warn p {
    margin: 0 0 var(--s-2);
  }

  .answers {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--s-2);
  }

  .answer {
    border-color: transparent;
    border-radius: 10px;
    background: color-mix(in srgb, var(--glass-ink) 10%, transparent);
  }

  .answer.go,
  .answer.go:hover:not(:disabled) {
    color: var(--accent-ink);
    background: var(--accent);
  }
</style>
