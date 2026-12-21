<script>
  // The grid's chrome: what is on screen, how it is ordered, and how to narrow it.
  // Fixed, and glass, so what is behind it stays visible while its text stays legible.
  //
  // It knows no filter names: titles, labels, counts and sorts come from /api/facets.
  import { onMount } from "svelte";
  import { count } from "./api.js";
  import { dayLabel } from "./day.js";
  import FilterPanel from "./FilterPanel.svelte";
  import { refract } from "./glass.js";
  import Popover from "./Popover.svelte";
  import StackPanel from "./StackPanel.svelte";
  import { current, set } from "./theme.js";

  let {
    facets = null,
    // dimension name -> the values it filters on. Owned by App, like the stacking: this
    // proposes the next one and never mutates the one it was given.
    filters = {},
    sort = "newest",
    stacking = { on: false, look: "solitaire", level: null },
    // The rows the answer holds and, while stacking is on, the photographs behind them;
    // `tiles` is null when a row is already a photograph.
    total = null,
    tiles = null,
    loading = false,
    // The day on screen, `{day, previous, next}`, or null for the grid.
    day = null,
    selecting = false,
    selectedTally = { stacks: 0, photos: 0 },
    onfilter = () => {},
    onsort = () => {},
    onstack = () => {},
    onclear = () => {},
    onday = () => {},
    onleaveday = () => {},
    onselecting = () => {},
    onshare = () => {},
    ondeselect = () => {},
    // Puts everything selected in one stack; null when there is nothing to put together.
    onstackthese = null,
    fixing = false,
    ontriage = () => {},
  } = $props();

  let panel = $state(""); // "" | "sort" | "filters" | "stacks"
  // Read off the document: main.js has already put the remembered theme on it.
  let theme = $state(current());
  let row = $state(null);
  let room = $state(0);
  // The control the open panel hangs from, which gets the keyboard back on Escape.
  let trigger = $state(null);

  const photos = $derived(tiles ?? total);
  // One with nothing to choose from is left out, unless the view is filtered by it.
  const dimensions = $derived(
    (facets?.dimensions ?? []).filter(
      (dimension) => dimension.options.length > 0 || filters[dimension.name]?.length,
    ),
  );
  const sorts = $derived(facets?.sorts ?? []);
  const sortLabel = $derived(sorts.find((entry) => entry.value === sort)?.label ?? sort);
  const active = $derived(
    Object.values(filters).reduce((sum, values) => sum + values.length, 0),
  );

  // Every value the view filters on, so each can be dropped without opening the panel.
  const chips = $derived(
    dimensions.flatMap((dimension) =>
      (filters[dimension.name] ?? []).map((value) => ({
        dimension: dimension.name,
        value,
        title: dimension.title,
        label:
          dimension.options.find((option) => option.value === value)?.label ?? String(value),
      })),
    ),
  );

  function drop(chip) {
    onfilter(chip.dimension, filters[chip.dimension].filter((value) => value !== chip.value));
  }

  const WIDTHS = { sort: 216, filters: 540, stacks: 304 };

  // Under the control that opened it, as far right as still fits.
  const width = $derived(Math.min(WIDTHS[panel] ?? 0, room));
  const left = $derived(Math.max(0, Math.min((trigger?.offsetLeft ?? 0) - 12, room - width)));

  function toggle(name, event) {
    trigger = event.currentTarget;
    panel = panel === name ? "" : name;
  }

  function close() {
    panel = "";
    trigger?.focus({ preventScroll: true });
  }

  function onkeydown(event) {
    if (event.key === "Escape" && panel) close();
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
    {:else if name === "filters"}
      Filters{#if active}<span class="badge">{active}</span>{/if}
    {:else}
      Stacks{#if stacking.on && total !== null}<span class="badge">{count(total)}</span>{/if}
    {/if}
    <svg class="caret" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" /></svg>
  </button>
{/snippet}

<div class="topbar" bind:this={row}>
  <!-- An answer rather than a control, on ground of its own in the margin beside the bar.
       It counts photographs whether or not they are stacked. -->
  <div class="panes">
    <div class="glass tally" use:refract>
      <strong>{photos === null ? "…" : count(photos)}</strong>
      <span class="muted">{photos === 1 ? "photo" : "photos"}</span>
      {#if loading}<span class="spin" aria-label="loading"></span>{/if}
    </div>
  </div>

  <!-- The panels hang off this and not off the bar: a backdrop-filter is a backdrop root,
       so a panel inside the bar would blur the bar instead of the photographs. -->
  <div class="stack" bind:clientWidth={room}>
    <div class="glass bar" role="toolbar" aria-label="Grid controls" tabindex="-1" use:refract>
      {#if day}
        <button class="menu" onclick={() => onleaveday()}>
          <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>
          Back
        </button>
        <div class="day">
          <button
            class="menu round"
            aria-label="Previous day"
            title={day.previous ? dayLabel(day.previous) : "No earlier photos"}
            disabled={!day.previous}
            onclick={() => onday(day.previous)}
          >
            <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>
          </button>
          <h1>
            <span class="long">{dayLabel(day.day)}</span>
            <span class="short">{dayLabel(day.day, "short")}</span>
          </h1>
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
        {@render opener("stacks", stacking.on)}
      {:else}
        <div class="controls">
          {@render opener("sort")}
          {@render opener("filters", active > 0)}
          {@render opener("stacks", stacking.on)}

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

          {#if chips.length}
            <div class="chips">
              {#each chips as chip (chip.dimension + " " + chip.value)}
                <button
                  class="fchip"
                  title="{chip.title}: {chip.label}"
                  aria-label="Remove {chip.title}: {chip.label}"
                  onclick={() => drop(chip)}
                >
                  <span class="what">{chip.label}</span><span class="x">×</span>
                </button>
              {/each}
              <button class="link" onclick={() => onclear()}>Clear all</button>
            </div>
          {/if}
        </div>
      {/if}

      <!-- The glyph is the ground you are not on, because that is what pressing it gives. -->
      <button
        class="menu round"
        onclick={() => (theme = set(theme === "dark" ? "light" : "dark"))}
        title={theme === "dark" ? "White background" : "Black background"}
        aria-label={theme === "dark" ? "White background" : "Black background"}
      >
        {theme === "dark" ? "☀" : "☾"}
      </button>

      {#if !day}
        <button class="menu" onclick={() => ontriage()}>Triage</button>
      {/if}
    </div>

    {#if panel === "sort"}
      <Popover label="Sort" {left} {width}>
        <div class="sorts" data-col role="radiogroup" aria-label="Sort">
          {#each sorts as entry (entry.value)}
            <button
              class="item"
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
      </Popover>
    {:else if panel === "filters"}
      <Popover label="Filters" {left} {width}>
        <FilterPanel {dimensions} {filters} {photos} {onfilter} {onclear} />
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
    {/if}
  </div>
</div>

<!-- What can be done with the selection, where an open photograph keeps its actions. -->
{#if selectedTally.stacks && !day}
  <div class="glass selected" use:refract>
    <span class="nums">
      <strong>{count(selectedTally.stacks)}</strong>
      <span class="muted">{selectedTally.stacks === 1 ? "stack" : "stacks"}</span>
      <strong>{count(selectedTally.photos)}</strong>
      <span class="muted">{selectedTally.photos === 1 ? "photo" : "photos"}</span>
    </span>
    {#if onstackthese}
      <button class="menu go" disabled={fixing} onclick={() => onstackthese()}>
        Stack these
      </button>
    {/if}
    <button class="menu" onclick={() => onshare()} title="Copy the selected ids">
      Share
    </button>
    <button class="menu" onclick={() => ondeselect()}>Clear</button>
  </div>
{/if}

<style>
  /* The wrapper is exactly the bar's box, so it swallows no click meant for a tile: the
     count and the panels hang out of it. The two side margins are equal, so the bar is
     centred, and give way before it is squeezed under `--bar-min`. `100%` and not
     `100vw`, which counts a scrollbar this is not laid out across. */
  .topbar {
    --bar-margin: max(
      var(--s-2),
      min(var(--header-side), calc((100% - var(--bar-min)) / 2))
    );
    position: fixed;
    top: var(--header-top);
    left: var(--bar-margin);
    right: var(--bar-margin);
    z-index: 30;
    display: flex;
    align-items: stretch;
  }

  .stack {
    position: relative;
    z-index: 1;
    flex: 1;
    min-width: 0;
  }

  .bar {
    display: flex;
    align-items: flex-start;
    gap: var(--s-3);
    padding: var(--s-3);
    min-height: 56px;
  }

  /* Out of the flow, so it cannot push the bar off centre. */
  .panes {
    position: absolute;
    right: calc(100% + var(--s-2));
    top: 7px;
    display: flex;
    align-items: center;
    gap: var(--s-2);
    height: var(--glass-tally-h, 42px);
  }

  /* No margin to hang them in: they go under the bar, and the photographs start lower. */
  @media (max-width: 860px) {
    .topbar {
      flex-direction: column;
      gap: var(--s-2);
    }

    .panes {
      position: static;
      order: 2;
      justify-content: center;
      height: 34px;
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

  .tally {
    gap: 6px;
    padding: 0 var(--s-4);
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

  .selected .nums {
    margin-right: var(--s-2);
    display: flex;
    align-items: baseline;
    gap: 5px;
  }

  .selected strong {
    font-weight: 600;
  }

  .selected strong + .muted {
    margin-right: 3px;
  }

  .tally strong {
    font-size: var(--fs-400);
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  /* No shadow until a photograph has scrolled under the bar: over the bare page it reads
     as a lid. Scroll-driven, so nothing runs on the main thread. */
  .tally,
  .selected,
  .bar {
    --glass-lift: 0;
    animation-name: lift;
    animation-timing-function: linear;
    animation-fill-mode: both;
    animation-timeline: scroll(root block);
    animation-range: var(--page-top) calc(var(--page-top) + var(--header-h));
  }

  @keyframes lift {
    from {
      --glass-lift: 0;
    }
    to {
      --glass-lift: 1;
    }
  }

  /* Without scroll timelines the shadow is always there rather than never. */
  @supports not (animation-timeline: scroll()) {
    .tally,
    .selected,
    .bar {
      --glass-lift: 1;
    }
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

  .day {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--s-2);
    min-width: 0;
  }

  .day h1 {
    margin: 0;
    min-width: 0;
    font-size: var(--fs-400);
    font-weight: 600;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  .day .long {
    display: inline-block;
    min-width: 214px;
  }

  .day .short {
    display: none;
  }

  @media (max-width: 600px) {
    .bar {
      gap: var(--s-2);
      padding: var(--s-2);
    }

    .day {
      gap: 2px;
    }

    .day .long {
      display: none;
    }

    .day .short {
      display: inline;
    }
  }

  .bar button {
    color: var(--glass-text);
  }

  .sorts {
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding: var(--s-2);
    overflow-y: auto;
  }

  /* ---------------------------------------------------------------- buttons */

  /* States are washes of `--glass-ink` over the fill `/tune` sets. */
  .menu {
    flex: none;
    gap: 7px;
    border-radius: var(--r-pill);
    padding: 0 var(--s-3);
    background: var(--glass-ctl);
    border-color: color-mix(in srgb, var(--glass-text) 14%, transparent);
  }

  .menu:hover:not(:disabled) {
    background: color-mix(in srgb, var(--glass-ink) 10%, var(--glass-ctl));
    border-color: color-mix(in srgb, var(--glass-text) 24%, transparent);
  }

  .menu.open,
  .menu.on,
  .menu.open:hover:not(:disabled),
  .menu.on:hover:not(:disabled) {
    background: color-mix(in srgb, var(--glass-ink) 18%, var(--glass-ctl));
    border-color: color-mix(in srgb, var(--glass-text) 36%, transparent);
  }

  .selected .go,
  .selected .go:hover:not(:disabled) {
    color: var(--accent-ink);
    background: var(--accent);
    border-color: transparent;
  }

  .round {
    width: var(--ctl);
    padding: 0;
    font-size: 14px;
  }

  .caret,
  .arrow {
    flex: none;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .caret {
    width: 9px;
    height: 6px;
    stroke-width: 1.5;
    opacity: 0.65;
    transition: transform 180ms var(--ease);
  }

  .open .caret {
    transform: rotate(180deg);
  }

  .arrow {
    width: 14px;
    height: 14px;
    stroke-width: 2;
  }

  .fchip {
    gap: 6px;
    max-width: 24ch;
    min-height: var(--ctl-sm);
    padding: 0 var(--s-2) 0 10px;
    border-radius: var(--r-pill);
    font-size: var(--fs-200);
    font-weight: 400;
    background: color-mix(in srgb, var(--accent) 22%, transparent);
    border-color: color-mix(in srgb, var(--accent) 42%, transparent);
  }

  .fchip .what {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.4;
  }

  .fchip:hover:not(:disabled) {
    background: color-mix(in srgb, var(--accent) 30%, transparent);
    border-color: color-mix(in srgb, var(--accent) 58%, transparent);
  }

  .fchip .x {
    color: color-mix(in srgb, var(--glass-text) 68%, transparent);
    font-size: 13px;
  }

  .fchip:hover .x {
    color: var(--glass-text);
  }

  /* A ring rather than a moving bar: it costs one composited transform per frame
     and nothing else while pages are in flight. */
  .spin {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 1.5px solid color-mix(in srgb, var(--glass-ink) 20%, transparent);
    border-top-color: var(--accent);
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .spin {
      animation-duration: 2.5s;
    }
  }

  .muted {
    color: color-mix(in srgb, var(--glass-text) 58%, transparent);
  }
</style>
