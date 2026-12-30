<script module>
  // Which filter was open last, so the panel reopens where it was left.
  let last = "";
</script>

<script>
  // The filters: what there is to filter by on one side, its values on the other. What they
  // are called and what they hold comes from `/api/facets`.
  import { count } from "./api.js";
  import { isOn, pick } from "./filters.js";
  import { canTakeOut, hosted } from "./pictures.js";

  let {
    dimensions = [],
    filters = {},
    onfilter = () => {},
  } = $props();

  // A list longer than this is searched rather than read.
  const LONG = 20;

  // Which filters are about the same thing: when, what is in it, what with, the file, the
  // library's own bookkeeping. One that is not here goes on with the group before it.
  const GROUPS = {
    kind: 0, year: 1, month: 1, taste: 2, person: 2, people: 2, camera: 3, lens: 3, ext: 3, root: 3,
    orient: 4, res: 4, size: 4, gps: 5, pair: 5, dup: 5, dated: 5,
  };
  const starts = (at) => {
    const [before, here] = [GROUPS[dimensions[at - 1]?.name], GROUPS[dimensions[at].name]];
    return before !== undefined && here !== undefined && before !== here;
  };

  let at = $state(last);
  let search = $state("");

  const chosen = (name) => filters[name] ?? [];
  const open = $derived(
    dimensions.find((dimension) => dimension.name === at) ??
      dimensions.find((dimension) => chosen(dimension.name).length > 0) ??
      dimensions.find(({ one, options }) => !one && options.length > 3) ?? // a list worth a look
      dimensions[0],
  );
  const words = $derived(search.trim().toLowerCase().split(/\s+/));
  const options = $derived(
    (open?.options ?? []).filter((option) =>
      words.every((word) => option.label.toLowerCase().includes(word)),
    ),
  );

  function show(name) {
    at = last = name;
    search = "";
  }

  // The first Escape is the search's, the next the panel's.
  function onkeydown(event) {
    if (event.key !== "Escape" || !search) return;
    event.preventDefault();
    event.stopPropagation();
    search = "";
  }
</script>

<div class="panel">
  <div class="kinds" data-col role="tablist" aria-label="Filter by">
    {#each dimensions as dimension, at (dimension.name)}
      {@const picked = chosen(dimension.name).length}
      <button
        class="item kind"
        class:here={dimension === open}
        class:starts={starts(at)}
        role="tab"
        aria-selected={dimension === open}
        data-item
        data-current={dimension === open}
        onclick={() => show(dimension.name)}
      >
        <span class="name">{dimension.title}</span>
        {#if picked}<span class="badge">{picked}</span>{/if}
      </button>
    {/each}
  </div>

  {#if open}
    <div class="values" data-col role="tabpanel" aria-label={open.title}>
      <header>
        <h2>{open.title}</h2>
        {#if open.name === "person" && !hosted}
          <button class="link" onclick={() => location.assign("/people")}>Name people</button>
        {:else if open.name === "person" && canTakeOut}
          <button class="link" onclick={() => location.assign("/accounts")}>Share</button>
        {/if}
        {#if chosen(open.name).length}
          <button class="link" onclick={() => onfilter(open.name, [])}>Clear</button>
        {/if}
      </header>

      {#if open.options.length > LONG}
        <input
          type="search"
          data-item
          placeholder="Search"
          {onkeydown}
          aria-label="Search {open.title}"
          autocomplete="off"
          spellcheck="false"
          bind:value={search}
        />
      {/if}

      <div class="list" role={open.one ? "radiogroup" : null} aria-label={open.one ? open.title : null}>
        {#each options as option (option.value)}
          {@const on = isOn(open, filters, option.value)}
          <button
            class="item"
            class:on
            role={open.one ? "radio" : "checkbox"}
            aria-checked={on}
            data-item
            title={option.label}
            onclick={() => onfilter(open.name, pick(open, filters, option.value))}
          >
            <span class={open.one ? "tickmark" : "box"} aria-hidden="true"></span>
            <span class="name">{option.label}</span>
            {#if option.count !== null}<span class="n">{count(option.count)}</span>{/if}
          </button>
        {:else}
          <p class="quiet">{search ? `Nothing matches “${search.trim()}”` : "Nothing here"}</p>
        {/each}
      </div>
    </div>
  {/if}
</div>

<style>
  .panel {
    display: grid;
    grid-template-columns: 172px minmax(0, 1fr);
    /* As tall as the filters, which stay the same while it is open: the values take no
       part in it, so the pane does not jump as one list replaces another. */
    grid-template-rows: minmax(0, 1fr);
    min-height: 0;
    flex: 0 1 auto;
  }

  .kinds {
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-height: 0;
    padding: var(--s-2) var(--s-2) var(--s-4);
    overflow-y: auto;
    scrollbar-width: none;
    /* Fades where there is more to scroll to. */
    mask-image: linear-gradient(#000 calc(100% - 20px), transparent);
    border-right: 1px solid var(--glass-line);
  }

  .kind {
    flex: none;
    min-height: 28px;
    color: color-mix(in srgb, var(--glass-text) 86%, transparent);
  }

  .kind.starts {
    margin-top: 9px;
  }

  .kind.here {
    color: var(--glass-text);
    font-weight: 550;
    background: color-mix(in srgb, var(--glass-ink) 11%, transparent);
  }

  .values {
    display: flex;
    flex-direction: column;
    min-height: 0;
    contain: size;
    contain-intrinsic-height: 432px; /* the twelve months */
    padding: var(--s-2) 0 0; /* the heading level with the first filter beside it */
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 28px;
    padding: 0 var(--s-4) 0 18px;
    margin-bottom: var(--s-1);
  }

  h2 {
    margin: 0;
    font-size: var(--fs-400);
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: var(--lh-tight);
  }

  input {
    flex: none;
    margin: var(--s-1) var(--s-4) var(--s-2);
    padding: 0 var(--s-3);
    color: var(--glass-text);
    background: color-mix(in srgb, var(--glass-ink) 8%, transparent);
    border-color: transparent;
    border-radius: 10px;
  }

  input::placeholder {
    color: color-mix(in srgb, var(--glass-text) 80%, transparent);
  }

  input:focus {
    border-color: color-mix(in srgb, var(--accent) 80%, transparent);
  }

  .list {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 0 var(--s-2) var(--s-2);
    scrollbar-width: thin;
    scrollbar-color: color-mix(in srgb, var(--glass-ink) 28%, transparent) transparent;
  }

  .list .quiet {
    padding: var(--s-2) 10px;
    margin: 0;
  }

  /* No room for two columns: the filters become a strip above their values. */
  @media (max-width: 560px) {
    .panel {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto minmax(0, 1fr);
    }

    .kinds {
      flex-direction: row;
      gap: 2px;
      padding: var(--s-2) 28px var(--s-2) var(--s-2);
      overflow-x: auto;
      mask-image: linear-gradient(90deg, #000 calc(100% - 28px), transparent);
      border-right: 0;
      border-bottom: 1px solid var(--glass-line);
    }

    .kind {
      width: auto;
      min-height: 30px;
      margin-top: 0;
    }
  }
</style>
