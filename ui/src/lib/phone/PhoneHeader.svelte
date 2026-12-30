<script>
  // The header at a phone's width: a title on the page, which goes with it, and the controls
  // in a pill by the thumb. What a control opens stands on the pill, so the next one is a tap
  // away and the photographs change behind it.
  import { onMount } from "svelte";
  import { slide } from "svelte/transition";
  import { count } from "../api.js";
  import { onBack } from "../back.js";
  import { DATES, dayLabel } from "../day.js";
  import FilterPanel from "../FilterPanel.svelte";
  import { chosen, offered } from "../filters.js";
  import { refract } from "../glass.js";
  import MixPanel from "../MixPanel.svelte";
  import { canTakeOut } from "../pictures.js";
  import StackPanel from "../StackPanel.svelte";
  import WhoList from "../WhoList.svelte";
  import { current, set } from "../theme.js";
  import { viewing } from "../viewing.js";
  import Icon from "./Icon.svelte";
  import PhoneKeep from "./PhoneKeep.svelte";
  import PhonePanel from "./PhonePanel.svelte";
  import PhoneZoom from "./PhoneZoom.svelte";

  let {
    facets = null,
    filters = {},
    sort = "newest",
    dates = null,
    stacking = { on: false, level: null },
    size,
    total = null,
    tiles = null,
    stacked = null,
    loading = false,
    day = null,
    selecting = false,
    selectedTally = { stacks: 0, photos: 0 },
    onfilter = () => {},
    onsort = () => {},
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
    onstackthese = null,
    ontakeout = null,
    seeingOut = false,
    who = { all: [], one: null, theirs: false },
    onnot = () => {},
    fixing = false,
    onsignout = null, // only on the hosted site
    onpeople = null, // the same
    keeping = null, // what is kept on this phone, where it can be: see `keeper.js`
    onkeep = () => {},
    onlookkeep = () => {},
    onupdate = () => {}, // or to do it now
  } = $props();

  let menu = $state(""); // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  let from = $state(0);
  let opener = null;
  let title = $state(null);
  let theme = $state(current());
  let leaving = $state(false); // the corner's icon has opened into its words

  const photos = $derived(tiles ?? total);
  const stacks = $derived(stacking.on ? (stacked ?? 0) : 0);
  const dimensions = $derived(offered(facets, filters));
  const chips = $derived(chosen(dimensions, filters));
  const picking = $derived(selecting && !day);
  const update = $derived(Boolean(keeping?.app && keeping.closed)); // for the app that this is, and not to get one
  const many = (n, one) => `${count(n)} ${n === 1 ? one : one + "s"}`;

  // Each order is followed by its opposite, so they are five things to sort by and two ways
  // round for each.
  const KINDS = { newest: "Date", largest: "File size", biggest: "Resolution", best: "Best photos", sharpest: "Sharpness" };
  const sorts = $derived(facets?.sorts ?? []);
  const kinds = $derived(
    sorts.flatMap((entry, at) =>
      at % 2 ? [] : [{ name: KINDS[entry.value] ?? entry.label, ways: sorts.slice(at, at + 2) }],
    ),
  );
  const kind = $derived(kinds.find(({ ways }) => ways.some((way) => way.value === sort)));
  const sortLabel = $derived(sorts.find((entry) => entry.value === sort)?.label ?? "");

  function drop(chip) {
    onfilter(chip.dimension, filters[chip.dimension].filter((value) => value !== chip.value));
  }

  function toggle(name, event) {
    opener = event.currentTarget;
    const { left, width } = opener.getBoundingClientRect();
    from = left + width / 2;
    menu = menu === name ? "" : name;
  }

  $effect(() => (menu ? onBack(() => (menu = "")) : undefined));
  $effect(() => (picking && !menu ? onBack(() => onselecting(false)) : undefined));

  function onkeydown(event) {
    if (event.key !== "Escape" || !menu) return;
    menu = "";
    opener?.focus({ preventScroll: true });
  }

  // The first tap only says what the icon is: a password is long to type again.
  function signOut() {
    if (leaving) onsignout();
    leaving = !leaving;
  }

  $effect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => (leaving = false), 5000);
    return () => clearTimeout(timer);
  });

  // A tap away from a menu puts it away and does nothing else; a scroll leaves it.
  function onclickcapture(event) {
    if (!event.target.closest(".out")) leaving = false;
    if (!menu || event.target.closest(".popover, .pill, .corner")) return;
    event.preventDefault();
    event.stopPropagation();
    menu = "";
  }

  $effect(() => {
    void day?.day;
    void picking;
    menu = "";
  });

  // A menu covers half of each year at the edge, and Sign out opens over them, so they step
  // out of the way.
  $effect(() => document.documentElement.style.setProperty("--rail", menu || leaving ? "hidden" : "visible"));

  // Where the photographs start and stop: under the title, and clear of the pill at the end.
  const ROOM = { "--header-h": "", "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))", "--rail-top": "24px", "--rail": "visible" };
  onMount(() => {
    const root = document.documentElement.style;
    const observer = new ResizeObserver(() =>
      root.setProperty("--header-h", `calc(${title.offsetHeight}px - var(--header-top))`),
    );
    observer.observe(title);
    for (const [name, value] of Object.entries(ROOM)) root.setProperty(name, value);
    return () => {
      observer.disconnect();
      for (const name in ROOM) root.removeProperty(name);
    };
  });
</script>

<svelte:window {onkeydown} {onclickcapture} />

{#snippet opens(name, icon, label, badge = 0)}
  <button
    class="tool"
    class:on={menu === name}
    aria-label={label}
    aria-haspopup="dialog"
    aria-expanded={menu === name}
    onclick={(event) => toggle(name, event)}
  >
    <Icon name={icon} />
    {#if badge}<span class="badge">{badge}</span>{/if}
  </button>
{/snippet}

{#snippet does(icon, label, run, disabled = false)}
  <button class="tool" aria-label={label} {disabled} onclick={run}><Icon name={icon} /></button>
{/snippet}

{#snippet views()}
  {@render opens("stacks", "stacks", "Stacks")}
  {@render opens("zoom", "zoom", "Zoom")}
  {@render does(
    theme === "dark" ? "sun" : "moon",
    theme === "dark" ? "White background" : "Black background",
    () => (theme = set(theme === "dark" ? "light" : "dark")),
  )}
{/snippet}

<header class="title" class:three={onpeople && keeping && !day} bind:this={title}>
  <h1 class:loading aria-busy={loading}>
    {day ? dayLabel(day.day, "short") : photos === null ? "Photos" : many(photos, "photo")}
  </h1>
  <p>
    {[viewing && `Viewing as ${viewing}`, day ? photos !== null && many(photos, "photo") : sortLabel, stacks > 0 && many(stacks, "stack")]
      .filter(Boolean)
      .join(" · ")}
  </p>
  {#if onpeople && !day}
    <button class="corner" class:away={leaving} class:beside={keeping} aria-label="People" onclick={() => onpeople()}>
      <Icon name="person" />
    </button>
  {/if}
  {#if keeping && !day}
    <button
      class="corner"
      class:away={leaving}
      class:marked={update}
      aria-label={update ? "Photos on this phone. The app has an update" : "Photos on this phone"}
      aria-haspopup="dialog"
      aria-expanded={menu === "keep"}
      onclick={(event) => toggle("keep", event)}
    >
      <Icon name="keep" />
    </button>
  {/if}
  {#if onsignout && !day}
    <button class="out" class:open={leaving} aria-label={viewing ? "Stop viewing" : "Sign out"} aria-expanded={leaving} onclick={signOut}>
      <Icon name="out" /><span class="words"><span>{viewing ? "Stop viewing" : "Sign out"}</span></span>
    </button>
  {/if}
  {#if chips.length && !day}
    <div class="chips">
      {#each chips as chip (chip.dimension + " " + chip.value)}
        <button aria-label="Remove {chip.title}: {chip.label}" onclick={() => drop(chip)}>
          <span>{chip.label}</span>
          <svg viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7" /></svg>
        </button>
      {/each}
    </div>
  {/if}
</header>

<!-- Which photographs and in what order, then how they are shown, then what to do with them.
     The last is under the thumb, and what is seldom touched is not. -->
<div class="glass pill" class:picking role="toolbar" aria-label="Grid controls" tabindex="-1" use:refract>
  {#if picking}
    {@render does("close", "Stop selecting", () => onselecting(false))}
    <span class="tally">
      {#if selectedTally.photos}
        <strong>{many(selectedTally.photos, "photo")}</strong>
        {#if selectedTally.stacks}<small>{many(selectedTally.stacks, "stack")}</small>{/if}
      {:else}
        <strong>Tap photos</strong>
      {/if}
    </span>
    {#if selectedTally.photos}
      {#if who.all.length}{@render opens("who", "person", "Who is not in these photos")}{/if}
      <button class="word" onclick={() => oncopy()}>Copy ids</button>
      {#if onstackthese}
        <button class="word go" disabled={fixing} onclick={() => onstackthese()}>Stack</button>
      {/if}
      {#if ontakeout}
        <button class="word go" disabled={fixing} onclick={() => ontakeout()}>
          {seeingOut ? "Put back" : "Take out"}
        </button>
      {/if}
    {/if}
  {:else if day}
    {@render does("close", "Back to all photos", () => onleaveday())}
    {@render does("back", "Previous day", () => onday(day.previous), !day.previous)}
    {@render does("next", "Next day", () => onday(day.next), !day.next)}
    {@render views()}
  {:else}
    {@render opens("filters", "filter", "Filters", chips.length)}
    {@render opens("sort", "sort", "Sort")}
    {#if mixes}{@render opens("mix", "mix", "Style")}{/if}
    {@render views()}
    {@render does("select", "Select", () => onselecting(true))}
  {/if}
</div>

{#snippet segments(label, entries, value, onpick)}
  <div class="segments" role="radiogroup" aria-label={label} data-row>
    {#each entries as entry (entry.value)}
      <button
        class="segment"
        class:on={entry.value === value}
        role="radio"
        aria-checked={entry.value === value}
        data-item
        onclick={() => onpick(entry.value)}
      >
        {entry.label}
      </button>
    {/each}
  </div>
{/snippet}

{#if menu === "filters"}
  <PhonePanel label="Filters" {from}>
    <div class="head">
      <h2>Filters</h2>
      {#if chips.length}
        <span class="match">{photos === null ? "" : many(photos, "photo")}</span>
        <button class="clear" onclick={() => onclear()}>Clear all</button>
      {:else if canTakeOut}
        <button class="clear" onclick={() => location.assign("/accounts")}>Accounts</button>
      {/if}
    </div>
    <div class="filters"><FilterPanel {dimensions} {filters} {onfilter} /></div>
  </PhonePanel>
{:else if menu === "sort"}
  <PhonePanel label="Sort" {from}>
    <div class="head"><h2>Sort by</h2></div>
    <div class="sorts" data-col>
      <div role="radiogroup" aria-label="Sort by">
        {#each kinds as entry (entry.name)}
          <button
            class="item"
            class:on={entry === kind}
            role="radio"
            aria-checked={entry === kind}
            data-item
            onclick={() => entry !== kind && onsort(entry.ways[0].value)}
          >
            <span class="name">{entry.name}</span>
            <span class="tickmark" aria-hidden="true"></span>
          </button>
        {/each}
      </div>
      {#if kind}
        <section>{@render segments("Order", kind.ways, sort, onsort)}</section>
      {/if}
      {#if dates !== null}
        <section transition:slide={{ duration: 200 }}>
          <h3 class="legend">Dates</h3>
          {@render segments("Dates", DATES, dates, ondates)}
        </section>
      {/if}
    </div>
  </PhonePanel>
{:else if menu === "mix" && mixes}
  <PhonePanel label="Style" {from}>
    <div class="styles"><MixPanel groups={mixes} {mix} {onmix} /></div>
  </PhonePanel>
{:else if menu === "stacks"}
  <PhonePanel label="Stacks" {from}>
    <div class="stacks">
      <StackPanel
        {stacking}
        offered={facets?.stacking}
        selected={selectedTally}
        none={!loading && total !== null && total === tiles}
        {onstack}
      />
    </div>
  </PhonePanel>
{:else if menu === "keep" && keeping}
  <PhonePanel label="Photos on this phone" {from}>
    <PhoneKeep {keeping} {onkeep} onlook={onlookkeep} {onupdate} />
  </PhonePanel>
{:else if menu === "who" && who.all.length}
  <PhonePanel label="Who is not in these photos" {from}>
    <WhoList
      people={who.all}
      disabled={fixing}
      onnot={(person) => {
        menu = "";
        onnot(person);
      }}
    />
  </PhonePanel>
{:else if menu === "zoom"}
  <PhonePanel label="Zoom" {from} slim><PhoneZoom {size} {onzoom} /></PhonePanel>
{/if}

<style>
  button {
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }

  /* ------------------------------------------------------------------ the title */

  .title {
    position: absolute;
    top: 0;
    left: var(--page-inset);
    right: var(--page-right);
    padding: calc(28px + env(safe-area-inset-top, 0px)) 0 8px;
    --clear: 0px; /* what the corner's marks keep from where the photographs end */
  }

  /* The first year stands beside them: as far from the last mark as that is from the other. */
  :global(:root.years) .title {
    --clear: 22px;
  }

  h1 {
    margin: 0;
    font-size: 32px;
    font-weight: 700;
    letter-spacing: -0.028em;
    line-height: 38px;
    font-variant-numeric: tabular-nums;
  }

  /* Beside three marks. */
  @media (max-width: 389px) {
    .three h1 {
      font-size: 28px;
    }
  }

  .title p {
    margin: 2px 0 0;
    font-size: 15px;
    letter-spacing: -0.005em;
    line-height: 20px;
    color: var(--text-2);
  }

  /* Centred on the title's first line. At rest the mark ends where the photographs do, or clear
     of the years, and is quieter than anything beside it; open, the pill ends as
     far from the screen's edge as the title starts from the other. */
  .out {
    position: absolute;
    top: calc(25px + env(safe-area-inset-top, 0px));
    right: calc(var(--clear) - 13px);
    display: flex;
    gap: 0;
    align-items: center;
    height: 44px;
    padding: 0 9px;
    border: 0;
    border-radius: 22px;
    font-size: 15px;
    font-weight: 550;
    color: color-mix(in srgb, var(--text-2) 75%, var(--bg));
    background: none;
    transition:
      right 220ms var(--ease),
      padding 220ms var(--ease),
      color 160ms var(--ease),
      background 160ms var(--ease);
  }

  /* As quiet as the mark beside it, 28px from it, and out of the way of its words. */
  .corner,
  .corner:is(:hover, :active):not(:disabled) {
    position: absolute;
    top: calc(25px + env(safe-area-inset-top, 0px));
    right: calc(var(--clear) + 27px);
    width: 40px;
    height: 44px;
    padding: 0;
    border: 0;
    color: color-mix(in srgb, var(--text-2) 75%, var(--bg));
    background: none;
    transition:
      right 220ms var(--ease),
      opacity 160ms var(--ease);
  }

  .corner.beside,
  .corner.beside:is(:hover, :active):not(:disabled) {
    right: calc(var(--clear) + 67px);
  }

  /* There is a later version of the app. The ring keeps it apart from the phone it is on. */
  .corner.marked,
  .corner.marked:is(:hover, :active):not(:disabled) {
    color: var(--text);
  }

  .corner.marked::after {
    content: "";
    position: absolute;
    top: 4px;
    right: 3px;
    width: 12px;
    height: 12px;
    border: 2px solid var(--bg);
    border-radius: 50%;
    box-sizing: content-box;
    background: var(--alert);
  }

  .corner.away {
    opacity: 0;
    pointer-events: none;
  }

  .out:is(:hover, :active):not(.open, :disabled) {
    background: none;
  }

  .out.open,
  .out.open:is(:hover, :active):not(:disabled) {
    right: calc(var(--page-inset) - var(--page-right));
    padding: 0 15px 0 12px;
    color: var(--text);
    background: color-mix(in srgb, var(--text) 13%, var(--bg));
  }

  .words {
    display: grid;
    grid-template-columns: 0fr;
    opacity: 0;
    transition:
      grid-template-columns 220ms var(--ease),
      opacity 160ms var(--ease);
  }

  .words span {
    min-width: 0;
    overflow: hidden;
    padding-left: 0;
    line-height: 1.5; /* room for the g */
    white-space: nowrap;
  }

  .open .words {
    grid-template-columns: 1fr;
    opacity: 1;
  }

  .open .words span {
    padding-left: 8px;
  }

  @media (prefers-reduced-motion: reduce) {
    .out,
    .corner,
    .corner:is(:hover, :active):not(:disabled),
    .words {
      transition: none;
    }
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 14px 0 4px;
  }

  .chips button {
    gap: 8px;
    max-width: 100%;
    min-height: 34px;
    padding: 0 12px 0 14px;
    border-color: transparent;
    border-radius: var(--r-pill);
    font-size: 14px;
    background: var(--picked);
  }

  .chips span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.4;
  }

  .chips svg {
    flex: none;
    width: 8px;
    height: 8px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    opacity: 0.7;
  }

  .loading {
    animation: breathe 700ms 160ms ease-in-out infinite alternate;
  }

  @keyframes breathe {
    to {
      opacity: 0.4;
    }
  }

  /* ------------------------------------------------------------------- the pill */

  /* Frosted more than the desktop's bar: its marks are close together, and the photographs
     behind it are drawn small. */
  .pill {
    --glass-blur: 18px;
    --glass-tint: color-mix(in srgb, var(--glass-tint-tally) 60%, var(--bg));
    --glass-text: var(--glass-text-tally);
    --glass-radius: 26px;
    position: fixed;
    left: 50%;
    bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 4px;
    height: 52px;
    padding: 0 4px;
    translate: -50% 0;
  }

  .pill.picking {
    width: calc(100% - 24px);
    max-width: 480px;
  }

  .pill button {
    border: 0;
    color: var(--glass-text);
    background: none;
  }

  .tool {
    position: relative;
    flex: none;
    width: 44px;
    height: 44px;
    padding: 0;
    border-radius: 50%;
    transition:
      color 140ms var(--ease),
      background 140ms var(--ease);
  }

  .pill .tool:active:not(:disabled) {
    background: color-mix(in srgb, var(--glass-ink) 14%, transparent);
  }

  .pill .tool.on {
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 16%, transparent);
  }

  .badge {
    position: absolute;
    top: 4px;
    right: 4px;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    line-height: 16px;
  }

  .tally {
    flex: 1;
    min-width: 0;
    padding-left: 2px;
    line-height: 17px;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  .tally strong {
    display: block;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .tally small {
    font-size: 12px;
    color: color-mix(in srgb, var(--glass-text) 78%, transparent);
  }

  .pill .word {
    flex: none;
    height: 40px;
    margin-right: 2px;
    padding: 0 15px;
    border-radius: 20px;
    font-size: 15px;
    font-weight: 500;
  }

  .pill .word.go {
    font-weight: 600;
    color: var(--accent-ink);
    background: var(--accent);
  }

  /* ------------------------------------------------------------------ the menus */

  .match {
    flex: 1;
    padding-left: 10px;
    font-size: 15px;
    line-height: 24px;
    color: var(--faint);
    font-variant-numeric: tabular-nums;
  }

  .head .clear {
    min-height: 40px;
    margin: -8px -12px;
    padding: 0 12px;
    border: 0;
    border-radius: 20px;
    font-size: 15px;
    font-weight: 500;
    color: var(--accent);
    background: none;
  }

  .sorts {
    padding: 0 12px 12px;
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  .sorts section {
    padding-top: 12px;
  }

  .sorts section + section {
    padding-top: 16px;
  }

  /* Low enough to see the photographs change above it. */
  .styles {
    display: flex;
    flex-direction: column;
    min-height: 0;
    height: min(46dvh, 400px);
  }

  .styles :global(header) {
    padding: 16px 24px 4px;
  }

  .styles :global(h2) {
    font-size: 18px;
    font-weight: 650;
  }

  .styles :global(.scroll) {
    padding: 8px 24px 16px;
  }

  .styles :global(.legend) {
    padding-inline: 0;
  }

  .styles :global(label),
  .styles :global(.track) {
    min-height: 40px;
  }

  /* The switch's row is this one's heading. */
  .stacks :global(.body) {
    gap: 0;
    padding: 10px 12px 12px;
  }

  .stacks :global(.switchrow) {
    min-height: 48px;
    font-size: 18px;
    font-weight: 650;
    letter-spacing: -0.018em;
  }

  .stacks :global(section) {
    padding: 8px 0 0;
  }

  .stacks :global(.quiet) {
    padding: 12px 12px 6px;
  }

  /* The kinds of filter as a row of pills to swipe, whichever way up the phone is. */
  .filters {
    display: flex;
    flex-direction: column;
    min-height: 0;
    height: min(52dvh, 432px);
  }

  .filters :global(.panel) {
    flex: 1;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }

  .filters :global(.kinds) {
    flex-direction: row;
    gap: 6px;
    padding: 4px 40px 10px 12px;
    overflow-x: auto;
    overscroll-behavior: contain;
    mask-image: linear-gradient(90deg, #000 calc(100% - 40px), transparent);
    border: 0;
  }

  .filters :global(.kind),
  .filters :global(.kind:hover:not(:disabled)) {
    width: auto;
    min-height: 38px;
    margin: 0;
    padding: 0 14px;
    border-radius: 19px;
    font-size: 15px;
    font-weight: 450;
    color: var(--glass-text);
    background: var(--well);
  }

  .filters :global(.kind.here),
  .filters :global(.kind.here:hover:not(:disabled)) {
    font-weight: 600;
    background: var(--raised);
  }

  :global(:root[data-theme="light"]) .filters :global(.kind.here) {
    box-shadow:
      0 0 0 0.5px rgba(0, 0, 0, 0.07),
      0 1px 5px rgba(0, 0, 0, 0.16);
  }

  /* The pill lit above says which this is, and Clear all is at the top. */
  .filters :global(.values) {
    padding: 0;
    contain-intrinsic-height: 0;
  }

  .filters :global(.values header) {
    display: none;
  }

  .filters :global(.list) {
    padding: 0 12px 20px;
    scrollbar-width: none;
    mask-image: linear-gradient(#000 calc(100% - 28px), transparent);
  }

  .filters :global(.list .item) {
    gap: 12px;
  }

  .filters :global(.box) {
    width: 22px;
    height: 22px;
    border-radius: 50%;
  }

  .filters :global(.on .box::after) {
    width: 5px;
    height: 10px;
  }

  .filters :global(input[type="search"]) {
    min-height: 42px;
    margin: 0 12px 8px;
    padding: 0 16px;
    border-radius: 21px;
    font-size: 16px;
    background: var(--well);
  }
</style>
