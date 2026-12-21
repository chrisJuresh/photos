<script>
  // Stacking: on or off, how a stack is drawn, and how readily photographs join one.
  import { count } from "./api.js";
  import { LOOKS } from "./stack.js";

  let {
    stacking,
    // `{default, levels: [{value, label}]}` from `/api/facets`; no levels, no control.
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
    if (selected.stacks > 0) pending = next;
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
    <section>
      <h2>Look</h2>
      <div class="looks" role="radiogroup" aria-label="Look" data-row>
        {#each LOOKS as look (look.value)}
          <button
            class="look"
            class:on={stacking.look === look.value}
            role="radio"
            aria-checked={stacking.look === look.value}
            data-item
            onclick={() => onstack({ ...stacking, look: look.value })}
          >
            <span class="mini {look.value}" aria-hidden="true"><i></i><i></i><i></i></span>
            {look.label}
          </button>
        {/each}
      </div>
    </section>

    {#if levels.length}
      <section>
        <h2>Stack together</h2>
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

  .switch {
    flex: none;
    position: relative;
    width: 36px;
    height: 22px;
    border-radius: var(--r-pill);
    background: color-mix(in srgb, var(--glass-ink) 20%, transparent);
    transition: background 180ms var(--ease);
  }

  .switch::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
    transition: transform 220ms var(--spring);
  }

  .switch.on {
    background: var(--accent);
  }

  .switch.on::after {
    transform: translateX(14px);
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

  h2 {
    margin: 0 0 var(--s-2);
    font-size: var(--fs-200);
    font-weight: 500;
    line-height: var(--lh-tight);
    color: color-mix(in srgb, var(--glass-text) 62%, transparent);
  }

  .looks {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--s-2);
  }

  .look {
    flex-direction: column;
    gap: 6px;
    min-width: 0;
    padding: 0 0 9px;
    border: 1px solid transparent;
    border-radius: 12px;
    font-size: var(--fs-200);
    font-weight: 500;
    background: color-mix(in srgb, var(--glass-ink) 6%, transparent);
  }

  .look:hover:not(:disabled) {
    border-color: transparent;
    background: color-mix(in srgb, var(--glass-ink) 11%, transparent);
  }

  .look.on,
  .look.on:hover:not(:disabled) {
    border-color: var(--accent);
    background: color-mix(in srgb, var(--accent) 16%, transparent);
  }

  /* Three little prints set out the way the look sets them out. */
  .mini {
    position: relative;
    width: 100%;
    height: 58px;
  }

  .mini i {
    position: absolute;
    left: calc(50% - 21px);
    top: 17px;
    width: 42px;
    height: 29px;
    border-radius: 2.5px;
    border: 1px solid rgba(255, 255, 255, 0.75);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    transition: transform 320ms var(--spring);
  }

  .mini i:nth-child(1) {
    background: linear-gradient(#5b6fb5, #d99a8b 60%, #4a3f63 61%);
  }

  .mini i:nth-child(2) {
    background: linear-gradient(#6f95c9, #ecc09a 60%, #5a5273 61%);
  }

  .mini i:nth-child(3) {
    background: linear-gradient(#88b4dd, #ffdcae 60%, #6b6486 61%);
  }

  .pile i:nth-child(1) {
    transform: translate(-3px, 2px) rotate(-10deg);
  }

  .pile i:nth-child(2) {
    transform: translate(3px, -3px) rotate(8deg);
  }

  .fan i:nth-child(1) {
    transform: translate(9px, 0) rotate(17deg);
  }

  .fan i:nth-child(2) {
    transform: translate(4px, -1px) rotate(8deg);
  }

  .fan i:nth-child(3) {
    transform: translate(-3px, 1px);
  }

  .sheaf i:nth-child(1) {
    transform: translateY(-9px) scale(0.84);
  }

  .sheaf i:nth-child(2) {
    transform: translateY(-4px) scale(0.92);
  }

  .segments {
    display: flex;
    padding: 3px;
    border-radius: 11px;
    background: color-mix(in srgb, var(--glass-ink) 8%, transparent);
  }

  .segment {
    flex: 1;
    min-width: 0;
    min-height: 28px;
    padding: 0 var(--s-1);
    border: 0;
    border-radius: 8px;
    font-size: var(--fs-200);
    background: none;
  }

  .segment.on,
  .segment.on:hover:not(:disabled) {
    color: var(--accent-ink);
    background: var(--accent);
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

  @media (prefers-reduced-motion: reduce) {
    .switch,
    .switch::after,
    .mini i {
      transition: none;
    }
  }
</style>
