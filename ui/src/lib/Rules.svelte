<script>
  // The saved rule set, in evaluation order, with what each rule actually takes.
  //
  // This is the whole undo affordance and it is deliberately the whole of it: a
  // decision reverses by deleting the row that made it, and the survey it was
  // costed against is untouched. Moving matters as much as deleting — ordering
  // is what expresses "exclude this tree, except that subtree".
  import { bytes, count } from "./api.js";
  import { sentence } from "./screens.js";

  let { rules = [], unmatched = null, busy = false, ondelete, onmove } = $props();
</script>

<section class="rules">
  <h2>Rules {#if rules.length}<span>{rules.length}</span>{/if}</h2>
  <p class="how">
    {rules.length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept."}
  </p>
  <ol>
    {#each rules as rule, index (rule.id)}
      <li>
        <span class="pos">{index + 1}</span>
        <span class="what" title={rule.predicate}>{sentence(rule.term)}</span>
        <span class="dec" class:exclude={rule.decision === "exclude"}>
          {rule.decision === "exclude" ? "Exclude" : "Keep"}
        </span>
        <span class="sub">{count(rule.paths)} files · {bytes(rule.bytes)}</span>
        <span class="tools">
          <button
            disabled={busy || index === 0}
            onclick={() => onmove(rule, index - 1)}
            aria-label="Move rule {index + 1} up"
            title="Move up"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" /></svg>
          </button>
          <button
            disabled={busy || index === rules.length - 1}
            onclick={() => onmove(rule, index + 1)}
            aria-label="Move rule {index + 1} down"
            title="Move down"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4" /></svg>
          </button>
          <button
            disabled={busy}
            onclick={() => ondelete(rule)}
            aria-label="Delete rule {index + 1}"
            title="Delete this rule"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" /></svg>
          </button>
        </span>
      </li>
    {/each}
    {#if unmatched}
      <li>
        <span class="pos"></span>
        <span class="what">Everything else</span>
        <span class="dec">Keep</span>
        <span class="sub">{count(unmatched.paths)} files · {bytes(unmatched.bytes)}</span>
      </li>
    {/if}
  </ol>
</section>

<style>
  h2 span {
    font-weight: 400;
    color: var(--text-2);
  }

  .how {
    margin: 0 0 var(--s-2);
    font-size: var(--fs-200);
    color: var(--text-2);
  }

  ol {
    list-style: none;
    margin: 0;
    padding: 0;
    font-size: var(--fs-200);
  }

  li {
    display: grid;
    grid-template-columns: 1.6em 1fr auto;
    column-gap: var(--s-2);
    align-items: center;
    padding: var(--s-2) 0;
    border-top: 1px solid var(--line-soft);
  }

  .pos {
    text-align: right;
    color: var(--text-2);
    font-variant-numeric: tabular-nums;
  }

  .what {
    word-break: break-word;
  }

  .dec {
    justify-self: end;
    color: var(--keep);
  }

  .dec.exclude {
    color: var(--drop);
  }

  .sub {
    grid-column: 2;
    color: var(--text-2);
    font-variant-numeric: tabular-nums;
  }

  .tools {
    display: flex;
    justify-self: end;
  }

  button {
    width: var(--ctl-sm);
    min-height: var(--ctl-sm);
    padding: 0;
    color: var(--text-2);
    background: none;
    border-color: transparent;
    border-radius: var(--r-pill);
  }

  button:hover:not(:disabled) {
    color: var(--text);
  }

  svg {
    width: 14px;
    height: 14px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.7;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
</style>
