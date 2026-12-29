<script>
  // What was triaged out, and which of it Claude may never look at. The server sends no picture
  // of a photo that is marked, so all this page has to draw one with is its ThumbHash.
  import { onMount } from "svelte";
  import TopBar from "../add/TopBar.svelte";
  import { api, count } from "../lib/api.js";
  import { thumbHashToDataURL } from "../lib/thumbhash.js";
  import { LISTS, badge, marked, pressed, shape } from "./out.js";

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
  let large = $state.raw(null); // the photo the pointer rests on, `{s, x, y}`
  let timer = 0;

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
    leave();
    scrollTo(0, 0);
    load();
  }

  async function press(event, at) {
    leave();
    const from = event.shiftKey ? anchor : null;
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

  function rest(event, photo) {
    if (event.pointerType !== "mouse" || photo.hidden || !photo.th) return;
    const box = event.currentTarget.getBoundingClientRect();
    clearTimeout(timer);
    timer = setTimeout(() => {
      const right = box.right + 540 < document.documentElement.clientWidth;
      large = {
        s: photo.s,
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

<svelte:window onscroll={leave} />

<TopBar title="Triaged out" />

<main>
  <nav aria-label="Which photos">
    {#each LISTS as one (one.list)}
      <button aria-pressed={one === shown} onclick={() => show(one)}>
        {one.title}{#if counts} <span>{count(counts[one.list])}</span>{/if}
      </button>
    {/each}
  </nav>
  <p>
    {shown.about}
    {#if shown.list === "rules" && counts?.no_preview}
      Another {count(counts.no_preview)} have no preview to show.
    {/if}
  </p>
  {#if shown.list !== "marked"}
    <p class="how">
      Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.
    </p>
  {/if}
  {#if failed}<p class="failed" role="alert">That did not work: {failed}</p>{/if}

  <div class="photos">
    {#each photos as photo, at (photo.s)}
      <button
        class="photo"
        class:hidden={photo.hidden}
        aria-pressed={photo.hidden}
        aria-label="{photo.name ?? 'Unnamed'}{photo.hidden ? ', hidden from Claude' : ''}"
        title={photo.name}
        style:--shape={shape(photo)}
        style:background-image={photo.hidden && photo.th ? `url(${thumbHashToDataURL(photo.th)})` : null}
        onclick={(event) => press(event, at)}
        onpointerenter={(event) => rest(event, photo)}
        onpointerleave={leave}
      >
        {#if photo.hidden}
          <span class="mark">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2" />
            </svg>
            Hidden from Claude
          </span>
        {:else if photo.th}
          <img src="/o/{photo.s}.webp" alt="" loading="lazy" decoding="async" draggable="false" />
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

{#if large}
  <img class="large" src="/o/{large.s}.webp?large" alt="" style:left="{large.x}px" style:top="{large.y}px" />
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
