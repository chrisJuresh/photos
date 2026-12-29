<script>
  // What was triaged out, and which of it Claude may never look at. A hidden photo is drawn from
  // its ThumbHash, unless the owner has switched on seeing them. That is never remembered, and is
  // over as soon as the window is left, as Claude may be asked to look at the screen next.
  import { onMount } from "svelte";
  import TopBar from "../add/TopBar.svelte";
  import ContextMenu from "../lib/ContextMenu.svelte";
  import { api, count } from "../lib/api.js";
  import { thumbHashToDataURL } from "../lib/thumbhash.js";
  import { LISTS, badge, chosen, marked, picture, pressed, shape } from "./out.js";

  const REST_MS = 350;

  const asked = () => {
    const list = new URLSearchParams(location.search).get("list");
    return LISTS.find((one) => one.list === list) ?? LISTS[0];
  };

  let shown = $state.raw(asked());
  let photos = $state.raw([]);
  let next = $state.raw(null);
  let counts = $state.raw(null);
  let loading = $state(false);
  let failed = $state("");
  let anchor = null;
  let end = $state(null);
  let turn = 0; // a list that arrives after another was asked for is dropped
  let large = $state.raw(null); // the photo the pointer rests on, `{src, x, y}`
  let timer = 0;
  let uncensored = $state(false);
  let picking = $state(false);
  let selected = $state.raw([]);
  let copied = $state("");
  let menu = $state.raw(null); // `{x, y, s}`
  // What a rule took out is hidden for good, so there is nothing else a press could do.
  const selecting = $derived(picking || shown.list === "rules");

  async function load(more = false) {
    if (more && (loading || !next)) return;
    const mine = more ? turn : ++turn;
    loading = true;
    failed = "";
    try {
      const found = await api.out({ list: shown.list, ...(more ? next : {}) });
      if (mine !== turn) return;
      photos = more ? [...photos, ...found.photos] : found.photos;
      next = found.next;
      if (found.counts) counts = found.counts;
    } catch (err) {
      if (mine === turn) failed = err.message;
    } finally {
      if (mine === turn) loading = false;
    }
  }

  function show(one) {
    history.replaceState(null, "", one === LISTS[0] ? "/out" : `/out?list=${one.list}`);
    shown = one;
    photos = [];
    next = null;
    anchor = null;
    selected = [];
    leave();
    scrollTo(0, 0);
    load();
  }

  async function press(event, at) {
    leave();
    const from = event.shiftKey ? anchor : null;
    if (selecting) {
      selected = chosen(selected, pressed(photos, at, from));
      anchor = at;
      return;
    }
    // Shift does to the rest what was done to the one pressed before.
    const hidden = from === null ? !photos[at].hidden : photos[from].hidden;
    const files = pressed(photos, at, from);
    anchor = at;
    try {
      const done = await api.hide(files, hidden);
      photos = marked(photos, done.photos, done.hidden);
      counts = { ...counts, marked: done.marked };
      failed = "";
    } catch (err) {
      failed = err.message;
    }
  }

  async function copy(ids) {
    try {
      await navigator.clipboard.writeText(ids.join("\n"));
      copied = ids.length === 1 ? "ID copied" : `${count(ids.length)} IDs copied`;
      setTimeout(() => (copied = ""), 2000);
    } catch (err) {
      failed = err.message;
    }
  }

  function select(on) {
    picking = on;
    selected = [];
    anchor = null;
  }

  function censor() {
    uncensored = false;
    leave();
  }

  function rest(event, photo) {
    if (event.pointerType !== "mouse" || (photo.hidden && !uncensored) || !photo.th) return;
    const box = event.currentTarget.getBoundingClientRect();
    clearTimeout(timer);
    timer = setTimeout(() => {
      const right = box.right + 540 < document.documentElement.clientWidth;
      large = {
        src: picture(photo, { large: true, show: uncensored }),
        x: right ? box.right + 10 : Math.max(10, box.left - 530),
        y: Math.max(10, Math.min(box.top - 80, window.innerHeight - 540)),
      };
    }, REST_MS);
  }

  function leave() {
    clearTimeout(timer);
    large = null;
  }

  onMount(() => {
    document.title = "Triaged out";
    load();
    return leave;
  });

  // Made again after each page, so that one too short to push the end off the window asks for more.
  $effect(() => {
    void photos;
    if (!end || !next) return;
    const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && load(true), { rootMargin: "1200px" });
    watch.observe(end);
    return () => watch.disconnect();
  });
</script>

<svelte:window onscroll={leave} onblur={censor} />
<svelte:document onvisibilitychange={() => document.hidden && censor()} />

<TopBar title="Triaged out" />

<main>
  <nav aria-label="Which photos">
    {#each LISTS as one (one.list)}
      <button aria-pressed={one === shown} onclick={() => show(one)}>
        {one.title}{#if counts} <span>{count(counts[one.list])}</span>{/if}
      </button>
    {/each}
    <div class="tools">
      {#if shown.list !== "rules"}
        <button aria-pressed={picking} onclick={() => select(!picking)}>Select</button>
      {/if}
      <button aria-pressed={uncensored} onclick={() => (uncensored ? censor() : (uncensored = true))}>
        {uncensored ? "Blur hidden photos" : "Show hidden photos"}
      </button>
    </div>
  </nav>
  <p>
    {shown.about}
    {#if shown.list === "rules" && counts?.no_preview}
      Another {count(counts.no_preview)} have no preview to show.
    {/if}
  </p>
  {#if selecting}
    <p class="how">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>
  {:else if shown.list === "picked"}
    <p class="how">
      Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.
    </p>
  {/if}
  {#if uncensored}
    <p class="how">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>
  {/if}
  {#if failed}<p class="failed" role="alert">That did not work: {failed}</p>{/if}

  <div class="photos">
    {#each photos as photo, at (photo.s)}
      <button
        class="photo"
        class:hidden={photo.hidden}
        class:selected={selected.includes(photo.s)}
        aria-pressed={selecting ? selected.includes(photo.s) : photo.hidden}
        aria-label="{photo.name ?? 'Unnamed'}{photo.hidden ? ', hidden from Claude' : ''}"
        title={photo.name}
        style:--shape={shape(photo)}
        style:background-image={photo.hidden && !uncensored && photo.th ? `url(${thumbHashToDataURL(photo.th)})` : null}
        onclick={(event) => press(event, at)}
        onpointerenter={(event) => rest(event, photo)}
        onpointerleave={leave}
        oncontextmenu={(event) => {
          event.preventDefault();
          leave();
          menu = { x: event.clientX, y: event.clientY, s: photo.s };
        }}
      >
        {#if photo.hidden && !uncensored}
          <span class="mark">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2" />
            </svg>
            {#if shown.list !== "rules"}Hidden from Claude{/if}
          </span>
        {:else if photo.th}
          <img src={picture(photo, { show: uncensored })} alt="" loading="lazy" decoding="async" draggable="false" />
          {#if photo.hidden && shown.list !== "rules"}<span class="told">Hidden from Claude</span>{/if}
        {:else}
          <span class="none">{photo.name ?? "No preview"}</span>
        {/if}
        {#if badge(photo)}<span class="badge">{badge(photo)}</span>{/if}
      </button>
    {/each}
  </div>
  {#if loading}
    <p>Loading…</p>
  {:else if !photos.length && !failed}
    <p>{shown.list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here."}</p>
  {/if}
  <div bind:this={end}></div>
</main>

{#if menu}
  {#key menu}
    <ContextMenu
      x={menu.x}
      y={menu.y}
      items={[{ label: "Copy ID", run: ((s) => () => copy([s]))(menu.s) }]}
      onclose={() => (menu = null)}
    />
  {/key}
{/if}

{#if selected.length || copied}
  <div class="foot" role="status">
    {#if copied}
      <strong>{copied}</strong>
    {:else}
      <strong>{count(selected.length)} selected</strong>
      <button class="go" onclick={() => copy(selected)}>Copy {selected.length === 1 ? "ID" : "IDs"}</button>
      <button onclick={() => (selected = [])}>Clear</button>
    {/if}
  </div>
{/if}

{#if large}
  <img class="large" src={large.src} alt="" style:left="{large.x}px" style:top="{large.y}px" />
{/if}

<style>
  main {
    padding: calc(var(--header-top) + var(--header-h) + var(--s-6)) var(--page-inset) 80px;
  }

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: var(--s-2);
  }

  nav button {
    border-radius: var(--r-pill);
  }

  nav button[aria-pressed="true"] {
    color: var(--accent-ink);
    background: var(--accent);
    border-color: transparent;
  }

  nav span {
    margin-left: 5px;
    opacity: 0.7;
  }

  p {
    margin: var(--s-3) 0 0;
    color: var(--text-2);
  }

  .how {
    margin-top: var(--s-1);
  }

  .failed {
    color: var(--error);
  }

  .photos {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: var(--s-4);
  }

  /* So that the last row is not stretched across the window. */
  .photos::after {
    content: "";
    flex: 1000 0 0;
  }

  .photo,
  .photo:hover:not(:disabled) {
    position: relative;
    flex: var(--shape) 0 calc(170px * var(--shape));
    height: 170px;
    min-width: 0;
    padding: 0;
    overflow: hidden;
    border: 0;
    border-radius: 8px;
    background: var(--tile-empty) center / cover;
    content-visibility: auto;
    contain-intrinsic-height: 170px;
  }

  .photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .photo:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: -3px;
  }

  .told {
    position: absolute;
    top: 8px;
    left: 8px;
    padding: 2px 8px;
    border-radius: var(--r-pill);
    font-size: 12px;
    color: #fff;
    background: rgba(0, 0, 0, 0.7);
  }

  .tools {
    display: flex;
    flex-wrap: wrap;
    gap: var(--s-2);
    margin-left: auto;
  }

  .photo.selected {
    outline: 3px solid var(--accent);
    outline-offset: -3px;
  }

  .photo.selected > :global(*) {
    opacity: 0.6;
  }

  .foot {
    position: fixed;
    left: 50%;
    bottom: 20px;
    translate: -50% 0;
    z-index: 30;
    display: flex;
    align-items: center;
    gap: var(--s-2);
    min-height: 46px;
    padding: 7px 7px 7px var(--s-4);
    border: 1px solid var(--line-strong);
    border-radius: 24px;
    background: var(--panel);
    white-space: nowrap;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  }

  .foot strong:last-child {
    padding-right: var(--s-3);
  }

  .foot button {
    border-radius: var(--r-pill);
  }

  .foot .go {
    color: var(--accent-ink);
    background: var(--accent);
    border-color: transparent;
  }

  .mark {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--s-1);
    padding: var(--s-1);
    font-size: var(--fs-200);
    text-align: center;
    color: #fff;
    background: rgba(0, 0, 0, 0.45);
  }

  .mark svg {
    width: 26px;
    height: 26px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
  }

  .none {
    padding: var(--s-2);
    font-size: var(--fs-100);
    overflow-wrap: anywhere;
    color: var(--text-2);
  }

  .badge {
    position: absolute;
    left: 6px;
    bottom: 6px;
    padding: 1px 6px;
    border-radius: var(--r-1);
    font-size: var(--fs-100);
    color: #fff;
    background: rgba(0, 0, 0, 0.6);
  }

  .large {
    position: fixed;
    z-index: 50;
    max-width: 520px;
    max-height: 520px;
    border-radius: 10px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
    pointer-events: none;
  }

  @media (max-width: 720px) {
    .photo,
    .photo:hover:not(:disabled) {
      flex-basis: calc(120px * var(--shape));
      height: 120px;
      contain-intrinsic-height: 120px;
    }
  }
</style>
