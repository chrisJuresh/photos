<script>
  // The grid's chrome: what is on screen, how it is ordered, and how to narrow it.
  // Fixed, and glass, so what is behind it stays visible while its text stays legible.
  //
  // It knows no filter names: titles, labels, counts and sorts come from /api/facets.
  import { onMount } from "svelte";
  import { count } from "./api.js";
  import { DATES, dayLabel } from "./day.js";
  import FilterPanel from "./FilterPanel.svelte";
  import { chosen, offered } from "./filters.js";
  import { refract } from "./glass.js";
  import { rise } from "./menu.js";
  import { changed } from "./mix.js";
  import MixPanel from "./MixPanel.svelte";
  import { canTakeOut } from "./pictures.js";
  import Popover from "./Popover.svelte";
  import StackPanel from "./StackPanel.svelte";
  import WhoMenu from "./WhoMenu.svelte";
  import ThemeButton from "./ThemeButton.svelte";
  import { viewing } from "./viewing.js";
  import ZoomSlider from "./ZoomSlider.svelte";

  let {
    facets = null,
    // dimension name -> the values it filters on. Owned by App, like the stacking: this
    // proposes the next one and never mutates the one it was given.
    filters = {},
    sort = "newest",
    // Where the days' dates go, one of `DATES`; null where the order is not by date.
    dates = null,
    stacking = { on: false, level: null },
    // How large the photographs are drawn, one of zoom.js's `SIZES`.
    size,
    // The rows the answer holds and, while stacking is on, the photographs behind them;
    // `tiles` is null when a row is already a photograph.
    total = null,
    tiles = null,
    // How many of the rows are stacks and not one photograph.
    stacked = null,
    loading = false,
    // The day on screen, `{day, previous, next}`, or null for the grid.
    day = null,
    selecting = false,
    selectedTally = { stacks: 0, photos: 0 },
    onfilter = () => {},
    onsort = () => {},
    // The sliders behind Best photos and where they stand; null on any other sort.
    mixes = null,
    mix = {},
    onmix = () => {},
    ondates = () => {},
    onstack = () => {},
    onzoom = () => {},
    onclear = () => {},
    onday = () => {},
    onleaveday = () => {},
    onselecting = () => {},
    oncopy = () => {},
    ondeselect = () => {},
    // Puts everything selected in one stack; null when there is nothing to put together.
    onstackthese = null,
    // On the hosted site, takes everything selected out, or puts it back while that is what
    // is being seen.
    ontakeout = null,
    seeingOut = false,
    // Who is in the selection, as `who.js` has it, and what takes one of them off it.
    who = { all: [], one: null, theirs: false },
    onnot = () => {},
    fixing = false,
    ontriage = () => {},
    // On the hosted site, which has nothing to add to or to triage.
    onsignout = null,
  } = $props();

  let panel = $state(""); // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  let row = $state(null);
  let room = $state(0);
  // The control the open panel hangs from, which gets the keyboard back on Escape.
  let trigger = $state(null);

  const photos = $derived(tiles ?? total);
  const stacks = $derived(stacking.on ? (stacked ?? 0) : 0);
  const dimensions = $derived(offered(facets, filters));
  const sorts = $derived(facets?.sorts ?? []);
  const sortLabel = $derived(sorts.find((entry) => entry.value === sort)?.label ?? sort);
  const active = $derived(
    Object.values(filters).reduce((sum, values) => sum + values.length, 0),
  );

  const chips = $derived(chosen(dimensions, filters));

  function drop(chip) {
    onfilter(chip.dimension, filters[chip.dimension].filter((value) => value !== chip.value));
  }

  // The chips have a row of their own on most windows. While the filters are open that row
  // neither comes nor goes, or the panel would move under the pointer that is ticking it.
  let held = $state(false);
  const chipRow = $derived(panel === "filters" ? held : chips.length > 0);

  const WIDTHS = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 };

  // Under the control that opened it, as far right as still fits.
  const width = $derived(Math.min(WIDTHS[panel] ?? 0, room));
  const left = $derived(Math.max(0, Math.min((trigger?.offsetLeft ?? 0) - 13, room - width)));

  function toggle(name, event) {
    trigger = event.currentTarget;
    held = chips.length > 0;
    panel = panel === name ? "" : name;
  }

  function close() {
    panel = "";
    trigger?.focus({ preventScroll: true });
  }

  function onkeydown(event) {
    if (event.key === "Escape" && panel) close();
  }

  let middle = $state(0); // of the button the list of who is selected stands over

  function toggleWho(event) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    middle = left + width / 2;
    toggle("who", event);
  }

  function not(person) {
    panel = "";
    onnot(person);
  }

  // On window rather than on a backdrop, which would eat the click on a photograph.
  function onpointerdown(event) {
    if (panel && !event.target.closest(".popover, [aria-haspopup]")) panel = "";
  }

  // Tabbing out of a panel closes it.
  function onfocusin(event) {
    if (panel && !event.target.closest(".popover, [aria-haspopup]")) panel = "";
  }

  // The panels of the bar that has just been swapped for the other one go with it.
  $effect(() => {
    void day?.day;
    panel = "";
  });

  // Publish the header's real height, which is where the photographs start: the bar
  // grows when its controls wrap. Through the CSSOM, since the CSP has no unsafe-inline.
  onMount(() => {
    const observer = new ResizeObserver(([entry]) => {
      const height = Math.round(entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height);
      document.documentElement.style.setProperty("--header-h", height + "px");
    });
    observer.observe(row);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--header-h");
    };
  });
</script>

<svelte:window {onkeydown} {onpointerdown} {onfocusin} />

{#snippet opener(name, on = false)}
  <button
    class="menu"
    class:open={panel === name}
    class:on
    aria-haspopup="dialog"
    aria-expanded={panel === name}
    onclick={(event) => toggle(name, event)}
  >
    {#if name === "sort"}
      {sortLabel}
    {:else if name === "mix"}
      Style
    {:else if name === "filters"}
      Filters{#if active}<span class="badge">{active}</span>{/if}
    {:else}
      {stacking.on ? "Stacks" : "Stacks off"}
    {/if}
    <svg class="caret" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" /></svg>
  </button>
{/snippet}

<div class="topbar" bind:this={row}>
  <!-- An answer rather than a control, on ground of its own beside the bar.
       It counts photographs whether or not they are stacked, and then the stacks. -->
  <div class="panes">
    <div class="glass lifts tally" class:paired={stacking.on} class:loading aria-busy={loading} use:refract>
      <span class="nums">
        <strong>{photos === null ? "…" : count(photos)}</strong>
        <span class="muted">{photos === 1 ? "photo" : "photos"}</span>
        {#if stacks}
          <span class="muted">·</span>
          <strong>{count(stacks)}</strong>
          <span class="muted">{stacks === 1 ? "stack" : "stacks"}</span>
        {/if}
      </span>
    </div>
  </div>

  <!-- The panels hang off this and not off the bar: a backdrop-filter is a backdrop root,
       so a panel inside the bar would blur the bar instead of the photographs. -->
  <div class="stack" bind:clientWidth={room}>
    <div class="glass lifts bar" class:chipped={chipRow} role="toolbar" aria-label="Grid controls" tabindex="-1" use:refract>
      {#if day}
        <div class="end">
          <button class="menu" onclick={() => onleaveday()}>
            <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>
            Back
          </button>
        </div>
        <div class="stepper">
          <button
            class="menu round"
            aria-label="Previous day"
            title={day.previous ? dayLabel(day.previous) : "No earlier photos"}
            disabled={!day.previous}
            onclick={() => onday(day.previous)}
          >
            <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>
          </button>
          <h1>{dayLabel(day.day)}</h1>
          <button
            class="menu round"
            aria-label="Next day"
            title={day.next ? dayLabel(day.next) : "No later photos"}
            disabled={!day.next}
            onclick={() => onday(day.next)}
          >
            <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7" /></svg>
          </button>
        </div>
        <div class="end last">
          {@render opener("stacks", !stacking.on)}
          <ZoomSlider {size} {onzoom} />
          <ThemeButton />
        </div>
      {:else}
        <div class="controls">
          {@render opener("sort")}
          {#if mixes}{@render opener("mix", changed(mix))}{/if}
          {@render opener("filters", active > 0)}
          {@render opener("stacks", !stacking.on)}

          <button
            class="menu"
            class:on={selecting}
            role="switch"
            aria-checked={selecting}
            title="Select photos by clicking them"
            onclick={() => onselecting(!selecting)}
          >
            Select
          </button>

          {#if chips.length || chipRow}
            <div class="chips" class:waiting={!chipRow}>
              {#each chips as chip (chip.dimension + " " + chip.value)}
                <button
                  class="fchip"
                  title="{chip.title}: {chip.label}"
                  aria-label="Remove {chip.title}: {chip.label}"
                  onclick={() => drop(chip)}
                >
                  <span class="what">{chip.label}</span><svg class="x" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7" /></svg>
                </button>
              {/each}
              {#if chips.length > 1}
                <button class="link" onclick={() => onclear()}>Clear all</button>
              {/if}
            </div>
          {/if}
        </div>
        <div class="app">
          {#if viewing}
            <button class="menu on viewing" title="Back to Accounts" onclick={() => onsignout()}>
              <span>Viewing as {viewing}</span><svg class="x" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7" /></svg>
            </button>
          {/if}
          <ZoomSlider {size} {onzoom} />
          <ThemeButton />
          <!-- Two jobs done now and then, kept out of the row used every day. -->
          <button
            class="menu round"
            class:open={panel === "more"}
            title="More"
            aria-label="More"
            aria-haspopup="dialog"
            aria-expanded={panel === "more"}
            onclick={(event) => toggle("more", event)}
          >
            <svg class="dots" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35" /><circle cx="8" cy="8" r="1.35" /><circle cx="13" cy="8" r="1.35" /></svg>
          </button>
        </div>
      {/if}
    </div>

    {#if panel === "sort"}
      <Popover label="Sort" {left} {width}>
        <div class="sorts" data-col role="radiogroup" aria-label="Sort">
          <!-- Each order is followed by its opposite, so they are ruled off in pairs. -->
          {#each sorts as entry, at (entry.value)}
            <button
              class="item"
              class:pair={at > 0 && at % 2 === 0}
              class:on={entry.value === sort}
              role="radio"
              aria-checked={entry.value === sort}
              data-item
              data-current={entry.value === sort}
              onclick={() => {
                onsort(entry.value);
                close();
              }}
            >
              <span class="name">{entry.label}</span>
              <span class="tickmark" aria-hidden="true"></span>
            </button>
          {/each}
        </div>
        {#if dates !== null}
          <div class="under" data-col>
            <h2 class="legend">Dates</h2>
            <div class="segments" role="radiogroup" aria-label="Dates" data-row>
              {#each DATES as entry (entry.value)}
                <button
                  class="segment"
                  class:on={entry.value === dates}
                  role="radio"
                  aria-checked={entry.value === dates}
                  data-item
                  onclick={() => ondates(entry.value)}
                >
                  {entry.label}
                </button>
              {/each}
            </div>
          </div>
        {/if}
      </Popover>
    {:else if panel === "mix" && mixes}
      <Popover label="Style" {left} {width}>
        <MixPanel groups={mixes} {mix} {onmix} />
      </Popover>
    {:else if panel === "filters"}
      <Popover label="Filters" {left} {width}>
        <FilterPanel {dimensions} {filters} {onfilter} />
      </Popover>
    {:else if panel === "stacks"}
      <Popover label="Stacks" {left} {width}>
        <StackPanel
          {stacking}
          offered={facets?.stacking}
          selected={selectedTally}
          none={!loading && total !== null && total === tiles}
          {onstack}
        />
      </Popover>
    {:else if panel === "more"}
      <Popover label="More" {left} {width}>
        <div class="sorts" data-col>
          {#if onsignout}
            {#if canTakeOut}
              <button class="item" data-item onclick={() => location.assign("/people")}>
                <span class="name">People</span>
              </button>
              <button class="item" data-item onclick={() => location.assign("/accounts")}>
                <span class="name">Accounts</span>
              </button>
            {/if}
            <button class="item" data-item onclick={() => onsignout()}>
              <span class="name">{viewing ? "Stop viewing" : "Sign out"}</span>
            </button>
          {:else}
            <button class="item" data-item onclick={() => location.assign("/add")}>
              <span class="name">Add photos</span>
            </button>
            <button class="item" data-item onclick={() => location.assign("/people")}>
              <span class="name">People</span>
            </button>
            <button class="item" data-item onclick={() => ontriage()}>
              <span class="name">Triage</span>
            </button>
            <button class="item" data-item onclick={() => location.assign("/out")}>
              <span class="name">Triaged out</span>
            </button>
          {/if}
        </div>
      </Popover>
    {/if}
  </div>
</div>

<!-- What can be done with the selection, where an open photograph keeps its actions. -->
{#if selecting && !day}
  <div class="glass foot lifts selected" use:refract in:rise={{ duration: 180 }} out:rise={{ duration: 120 }}>
    {#if selectedTally.photos}
      <span class="nums">
        <strong>{count(selectedTally.photos)}</strong>
        <span class="muted">{selectedTally.photos === 1 ? "photo" : "photos"}</span>
        {#if selectedTally.stacks}
          <span class="muted dot">·</span>
          <strong>{count(selectedTally.stacks)}</strong>
          <span class="muted">{selectedTally.stacks === 1 ? "stack" : "stacks"}</span>
        {/if}
      </span>
      {#if onstackthese}
        <button class="menu" class:go={!who.theirs} disabled={fixing} onclick={() => onstackthese()}>
          Stack these
        </button>
      {/if}
      {#if ontakeout}
        <button class="menu go" disabled={fixing} onclick={() => ontakeout()}>
          {seeingOut ? "Put back" : "Take out"}
        </button>
      {/if}
      {#if who.one}
        {@const { name, photos } = who.one}
        <button
          class="menu not"
          class:go={who.theirs}
          disabled={fixing}
          title="{name} is in none of the selected photos"
          onclick={() => not(who.one)}
        >
          <span class="name">Not {name}</span>
          {#if photos < selectedTally.photos}<span class="in">in {count(photos)}</span>{/if}
        </button>
      {/if}
      {#if who.all.length > 1}
        <button
          class="menu"
          class:round={who.one}
          class:open={panel === "who"}
          disabled={fixing}
          aria-label={who.one ? "Somebody else who is not in these" : null}
          aria-haspopup="dialog"
          aria-expanded={panel === "who"}
          onclick={toggleWho}
        >
          {#if !who.one}Wrong person{/if}
          <svg class="caret" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4" /></svg>
        </button>
      {/if}
      <button class="menu" onclick={() => oncopy()} title="Copy the ids of these photos, stack by stack">
        Copy ids
      </button>
      <button class="menu" onclick={() => ondeselect()}>Clear</button>
    {:else}
      <span class="nums muted">Click photos, or drag across them</span>
      <button class="menu" onclick={() => onselecting(false)}>Done</button>
    {/if}
  </div>
  {#if panel === "who" && who.all.length}
    <WhoMenu x={middle} people={who.all} disabled={fixing} onnot={not} />
  {/if}
{/if}

<style>
  /* The count and the bar are centred as one group, in what the scrollbar leaves of the
     window. The bar is as wide as `--header-side` on either side of it leaves, and that
     gives way before the bar is squeezed under `--bar-min`. The wrapper spans the window,
     so it lets clicks through to the tiles; only the panes take them. */
  .topbar {
    position: fixed;
    top: var(--header-top);
    left: var(--s-2);
    right: var(--s-2);
    z-index: 30;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    gap: var(--s-2);
    pointer-events: none;
  }

  .topbar > * {
    pointer-events: auto;
  }

  .stack {
    position: relative;
    z-index: 1;
    flex: 0 1 max(var(--bar-min), calc(100% - 2 * (var(--header-side) - var(--s-2))));
    min-width: 0;
  }

  .bar {
    display: flex;
    align-items: flex-start;
    gap: var(--s-2);
    /* Half of what a 30px pill leaves of the 56, so its round end keeps the same distance
       from the bar's all the way round. */
    padding: 13px;
    min-height: 56px;
  }

  /* More than one row, so the corner is a pill's and the inset around it; the tuned one
     would cut across the controls. */
  .chipped {
    --glass-radius: 28px;
    --glass-reach: var(--corner-reach, 1);
    --glass-roundness: var(--corner-round, 1);
  }

  /* What acts on the page rather than on what is in it, at the other end of the bar. The
     space between is the room a longer sort or a bigger count takes. */
  .app {
    display: flex;
    gap: var(--s-2);
    margin-left: auto;
  }

  /* Level with the middle of the bar's first row, which is 56px tall. */
  .panes {
    position: relative;
    z-index: 2; /* or the bar's shadow falls on it */
    flex: none;
    height: var(--glass-tally-h, 44px);
    margin-top: calc((56px - var(--glass-tally-h, 44px)) / 2);
  }

  /* No room beside the bar: it goes under, and the photographs start lower. */
  @media (max-width: 1010px) {
    .topbar {
      flex-direction: column;
      align-items: center;
    }

    .stack {
      flex: none;
      width: 100%;
    }

    .panes {
      order: 2;
      z-index: auto; /* an open panel hangs over it */
      height: 34px;
      margin: 0;
    }
  }

  /* The count's own ground and ink, rebound here for everything inside it. */
  .tally,
  .selected {
    --glass-tint: var(--glass-tint-tally);
    --glass-text: var(--glass-text-tally);
    display: flex;
    align-items: center;
    height: 100%;
    white-space: nowrap;
  }

  /* As wide as a library's worth of digits, so the bar beside it holds still while the
     filters change the count. */
  .tally {
    justify-content: center;
    min-width: 126px;
    padding: 0 var(--s-4);
  }

  .tally.paired {
    min-width: 216px;
  }

  .selected {
    position: fixed;
    left: 50%;
    bottom: 20px;
    translate: -50% 0;
    z-index: 30;
    gap: 6px;
    height: 44px;
    padding: 0 7px 0 var(--s-4);
    border-radius: var(--r-pill);
  }

  .not .name {
    max-width: 180px;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.5;
  }

  .not .in {
    margin-left: -3px;
    opacity: 0.75;
  }

  .selected .nums {
    margin-right: var(--s-2);
  }

  /* Two sizes of type, on one line. */
  .nums {
    display: flex;
    align-items: baseline;
    gap: 5px;
  }

  .selected strong {
    font-weight: 600;
  }

  .tally strong {
    font-size: var(--fs-400);
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  /* The pills wrap rather than run under the buttons after them; `--header-h` is
     measured, so the photographs follow. */
  .controls {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--s-2);
    flex: 1;
    min-width: 0;
  }

  .chips {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
    min-width: 0;
  }

  /* Equal ends, so the day is in the middle of the bar and not of what they leave. */
  .end {
    flex: 1 1 0;
    display: flex;
    gap: var(--s-2);
  }

  .end.last {
    justify-content: flex-end;
  }

  /* The day is read over whatever photograph is behind it, so it takes the count's ground. */
  .stepper {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    background: var(--glass-tint-tally);
    border-radius: var(--r-pill);
  }

  .bar .stepper button:not(:hover) {
    background: none;
    border-color: transparent;
  }

  /* As wide as the longest, so the arrows hold still from day to day. */
  .stepper h1 {
    margin: 0;
    min-width: 220px;
    font-size: var(--fs-400);
    font-weight: 600;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  /* Too little beside the pills, so the filters take a row of their own across the bar. */
  @media (max-width: 2300px) {
    .bar {
      flex-wrap: wrap;
    }

    .controls {
      display: contents;
    }

    .chips {
      order: 1;
      width: 100%;
      min-height: var(--ctl-sm);
    }

    .chips.waiting {
      display: none;
    }
  }

  /* One run of pills rather than a column at either end. */
  @media (max-width: 780px) {
    .bar {
      --glass-radius: 24px;
      --glass-reach: var(--corner-reach, 1);
      --glass-roundness: var(--corner-round, 1);
      justify-content: center;
      align-content: center;
      padding: var(--s-2);
    }

    .app {
      display: contents;
    }

    .chips {
      justify-content: center;
    }

    .stepper {
      order: 1;
      width: 100%;
    }
  }

  .bar button {
    color: var(--glass-text);
  }

  .dots {
    width: 16px;
    height: 16px;
    fill: currentColor;
  }

  .item.pair {
    position: relative;
    margin-top: 9px;
  }

  .item.pair::before {
    content: "";
    position: absolute;
    inset: -5px 10px auto;
    border-top: 1px solid var(--glass-line);
  }

  .sorts {
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding: var(--s-2);
    overflow-y: auto;
  }

  .under {
    padding: var(--s-3);
    border-top: 1px solid var(--glass-line);
  }

  /* In line with the words of the menu above. */
  .under .legend {
    padding-left: 6px;
  }

  /* ---------------------------------------------------------------- buttons */

  .caret {
    flex: none;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
    width: 9px;
    height: 6px;
    stroke-width: 1.5;
    opacity: 0.9;
    transition: transform 180ms var(--ease);
  }

  .open .caret {
    transform: rotate(180deg);
  }

  .fchip {
    gap: 6px;
    max-width: 24ch;
    min-height: var(--ctl-sm);
    padding: 0 var(--s-2) 0 10px;
    border-radius: var(--r-pill);
    font-size: var(--fs-200);
    font-weight: 400;
    background: color-mix(in srgb, var(--accent) 22%, var(--glass-ctl));
    border-color: color-mix(in srgb, var(--accent) 42%, transparent);
  }

  .viewing {
    gap: 8px;
    max-width: 260px;
  }

  .viewing span {
    overflow: hidden;
    line-height: 1.5; /* room for the g */
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .viewing .x {
    flex: none;
    width: 8px;
    height: 8px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
  }

  .fchip .what {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.4;
  }

  .fchip:hover:not(:disabled) {
    background: color-mix(in srgb, var(--accent) 30%, var(--glass-ctl));
    border-color: color-mix(in srgb, var(--accent) 58%, transparent);
  }

  .fchip .x {
    width: 8px;
    height: 8px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    opacity: 0.9;
  }

  .fchip:hover .x {
    opacity: 1;
  }

  /* Pages in flight: the word breathes, which moves nothing beside it. Not before a
     moment has passed, so a page that is already here says nothing. */
  .loading .muted {
    animation: breathe 700ms 160ms ease-in-out infinite alternate;
  }

  @keyframes breathe {
    to {
      opacity: 0.3;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .loading .muted {
      animation-duration: 2.5s;
    }
  }

  .chips .link {
    background: var(--glass-ctl);
  }

  .muted {
    color: color-mix(in srgb, var(--glass-text) 76%, transparent);
  }

  /* On clear glass and not on frosted: size and weight already set the words apart. */
  .tally .muted {
    color: color-mix(in srgb, var(--glass-text) 92%, transparent);
  }
</style>
