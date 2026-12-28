<script>
  // One screen's aggregate rows. Clicking a row is what builds the candidate
  // predicate and loads the contact sheet for it.
  import { bytes, count } from "./api.js";
  import { decisionOf, sentence } from "./screens.js";

  let {
    rows = [],
    screen,
    rules = [],
    root = null,
    picked = null,
    onpick,
    checked = new Set(),
    oncheck,
  } = $props();

  // No checkbox where a row cannot become a rule: screen 0 lists the rule set
  // itself and screen 5 is a sort. A box there would offer an action that has
  // nowhere to land.
  const boxes = $derived(screen.rule !== false);

  function label(row) {
    // The first screen's rows are the rules, keyed by their literal form.
    const term = screen.id === 0 && rules.find((rule) => rule.predicate === row.key)?.term;
    if (term) return sentence(term);
    return screen.label ? screen.label(row) : row.key;
  }

  // Which rows the saved rule set has already decided. Derived rather than
  // called from the markup: `toRule` allocates, a leaderboard is 200 rows, and
  // this only changes when the rows or the rule set do. Screen 5 sorts and
  // saves nothing, so it is skipped rather than asked a question with one
  // answer.
  const marks = $derived(
    new Map(
      rows.map((row) => [
        row.key,
        screen.rule === false ? null : decisionOf(rules, screen.toRule(row, root)),
      ]),
    ),
  );

  const TITLE = {
    exclude: "Excluded by a rule",
    include: "Kept by a rule",
  };
</script>

{#if rows.length}
  <table class="agg">
    <thead>
      <tr>
        {#if boxes}<th class="box"><span class="hide">select</span></th>{/if}
        <th>{screen.heading[0] ?? ""}</th>
        <th class="num">files</th>
        <th class="num">size</th>
        {#if screen.heading[1]}<th class="num">{screen.heading[1]}</th>{/if}
      </tr>
    </thead>
    <tbody>
      <!-- Not keyed: a rule can be in the set twice, and Svelte stops at a repeated key. -->
      {#each rows as row, i}
        {@const mark = marks.get(row.key)}
        <tr
          class:picked={picked === row.key}
          class:clickable={screen.sheet !== false}
          onclick={() => onpick(row)}
        >
          {#if boxes}
            {@const on = checked.has(row.key)}
            <td class="box">
              <!-- A button with role=checkbox rather than <input type=checkbox>, whose `checked`
                   attribute stops driving what is painted once it has been clicked.
                   Not `tick`: app.css's global `.tick` is the grid's, and pulls it out of the row.
                   stopPropagation keeps the row click out of the way. -->
              <button
                type="button"
                class="check"
                class:on
                role="checkbox"
                aria-checked={on}
                aria-label="Tick {label(row)}"
                title="Tick to exclude several at once. Shift-click ticks a range."
                onclick={(event) => {
                  event.stopPropagation();
                  oncheck(row, i, event.shiftKey);
                }}
              >
                {#if on}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.5 3.2 3L13 4.5" /></svg>{/if}
              </button>
            </td>
          {/if}
          <td class="key">
            <span class="mark {mark ?? ''}" title={TITLE[mark] ?? ""}>
              {#if mark}
                <svg viewBox="0 0 16 16" role="img" aria-label={TITLE[mark]}>
                  <path d={mark === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5"} />
                </svg>
              {/if}
            </span>
            <!-- A button so a row can be picked from the keyboard; its click reaches the row. -->
            {#if screen.sheet !== false}
              <button type="button" class="pick" aria-pressed={picked === row.key}>{label(row)}</button>
            {:else}
              {label(row)}
            {/if}
          </td>
          <td class="num">{count(row.paths)}</td>
          <td class="num">{bytes(row.bytes)}</td>
          {#if screen.heading[1]}<td class="num">{row.detail ?? ""}</td>{/if}
        </tr>
      {/each}
    </tbody>
  </table>
{/if}

<style>
  .agg {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--fs-200);
  }

  th {
    text-align: left;
    font-size: var(--fs-100);
    font-weight: 500;
    color: var(--text-2);
    border-bottom: 1px solid var(--line);
    padding: var(--s-1) 5px;
    position: sticky;
    top: calc(-1 * var(--s-4));
    background: var(--panel);
  }

  th::first-letter {
    text-transform: uppercase;
  }

  td {
    height: 28px;
    padding: 2px 5px;
    border-bottom: 1px solid var(--line-soft);
    vertical-align: middle;
  }

  .num {
    text-align: right;
    white-space: nowrap;
  }

  th.num {
    text-align: right;
  }

  .key {
    word-break: break-word;
  }

  .box {
    width: 24px;
    padding-right: 0;
  }

  /* Sized in full: app.css's `button` rule is for the chrome. */
  .check {
    display: flex;
    width: 16px;
    height: 16px;
    min-height: 0;
    padding: 0;
    color: var(--accent-ink);
    background: var(--sunken);
    border: 1.5px solid var(--line-strong);
    border-radius: 5px;
  }

  .check:hover:not(:disabled) {
    background: var(--sunken);
    border-color: var(--accent);
  }

  .check.on,
  .check.on:hover:not(:disabled) {
    background: var(--accent);
    border-color: var(--accent);
  }

  .pick,
  .pick:hover:not(:disabled),
  .pick:active:not(:disabled) {
    min-height: 0;
    padding: 0;
    font: inherit;
    text-align: left;
    justify-content: flex-start;
    background: none;
    border: 0;
    border-radius: 3px;
  }

  svg {
    width: 12px;
    height: 12px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* The header cell needs a name for the screen reader and no width from it. */
  .hide {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  /* Keeps its width when empty, so the names stay in one column. */
  .mark {
    display: inline-block;
    width: 1.4em;
    vertical-align: -1px;
  }

  .mark.exclude {
    color: var(--drop);
  }

  .mark.include {
    color: var(--keep);
  }

  tr.clickable {
    cursor: pointer;
  }

  tr.clickable:hover td {
    background: var(--raised);
  }

  tr.picked td {
    background: var(--picked);
  }

</style>
