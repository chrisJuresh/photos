<script>
  // One photograph as large as the window allows, beside the one in the library it
  // resembles if there is one, with its neighbours in a strip below. The keys are
  // Review's: this only draws.
  import { bytes } from "../lib/api.js";
  import { refract } from "../lib/glass.js";
  import { dayOf, heading, hintOf, preview, tile } from "./api.js";

  let { members, index, kept, best, group, ongo, onflip, onbest, onclose } = $props();

  const STRIP = 15; // photographs along the foot
  const shot = $derived(members[index]);
  // One of the group having a match in the library is shown beside all of them, or the
  // photograph would change size part of the way through a comparison.
  const twin = $derived(shot.twin ?? group.find((other) => other.twin)?.twin);

  // The strip stays where it is for as long as one group is being looked through.
  const strip = $derived.by(() => {
    const from = members.findIndex((item) => item.g === shot.g);
    const size = members.filter((item) => item.g === shot.g).length;
    const middle = size > STRIP ? index : from + Math.floor((size - 1) / 2);
    const first = Math.max(0, Math.min(middle - Math.floor(STRIP / 2), members.length - STRIP));
    return members.slice(first, first + STRIP).map((item, n) => ({ item, at: first + n }));
  });

  // The neighbours and the rest of the group are already here, one over another, so going
  // from one to the next is a change of picture and nothing else.
  const near = $derived(
    members
      .map((item, at) => ({ item, at }))
      .filter(({ item, at }) => Math.abs(at - index) < 2 || (item.g === shot.g && Math.abs(at - index) < 12)),
  );

  let width = $state(0);
  let height = $state(0);
  /** The size it is drawn at. Shots of one shape land on exactly the same pixels. */
  function fit(item) {
    if (!item.w || !item.h) return { w: width, h: height };
    const scale = Math.min(width / item.w, height / item.h);
    return { w: Math.round(item.w * scale), h: Math.round(item.h * scale) };
  }

  let dialog = $state(null);
  $effect(() => {
    dialog.showModal();
    dialog.focus();
  });

  // The strip is wider than a narrow window: the one on show stays in the middle of it.
  let row = $state(null);
  $effect(() => {
    void index;
    row?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
</script>

<dialog
  class="viewer"
  aria-label={shot.files[0]}
  tabindex="-1"
  bind:this={dialog}
  oncancel={(event) => {
    event.preventDefault();
    onclose();
  }}
  onwheel={(event) => event.preventDefault()}
>
  <header>
    <strong>{heading(dayOf(shot))}</strong>
    <span class="dim">
      {shot.sure ? shot.t.slice(11, 16) + " · " : ""}{shot.files.join(" + ")} · {bytes(shot.bytes)}
    </span>
    {#if hintOf(shot)}<span class="hint">{hintOf(shot)}</span>{/if}
    <span class="space"></span>
    <span class="dim">{index + 1} of {members.length}</span>
    <button class="glass puck" use:refract title="Close (Esc)" aria-label="Close" onclick={onclose}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></svg>
    </button>
  </header>

  <div class="stage">
    <button
      class="glass puck"
      use:refract
      onclick={() => ongo(-1)}
      disabled={index === 0}
      title="Previous (←)"
      aria-label="Previous"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>
    </button>
    <figure class:out={!kept[shot.s]}>
      <div class="box" bind:clientWidth={width} bind:clientHeight={height}>
        {#each near as { item, at } (item.s)}
          {@const size = fit(item)}
          <!-- The thumbnail is already here, and stands in until the preview is. -->
          <img
            class:now={at === index}
            src={preview(item)}
            alt=""
            decoding="sync"
            draggable="false"
            style:width="{size.w}px"
            style:height="{size.h}px"
            style:background-image="url({tile(item)})"
          />
        {/each}
      </div>
      {#if twin}<figcaption>New</figcaption>{/if}
    </figure>
    {#if twin}
      {@const size = fit(twin)}
      <figure>
        <div class="box">
          <img
            class="now"
            src="/d/{twin.s}.webp?now"
            alt=""
            draggable="false"
            style:width="{size.w}px"
            style:height="{size.h}px"
          />
        </div>
        <figcaption>
          Already in your library{twin.t ? `, ${heading(twin.t.slice(0, 10))}` : ""}
        </figcaption>
      </figure>
    {/if}
    <button
      class="glass puck"
      use:refract
      onclick={() => ongo(1)}
      disabled={index === members.length - 1}
      title="Next (→)"
      aria-label="Next"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7" /></svg>
    </button>
  </div>

  <footer>
    <div class="strip" bind:this={row}>
      {#each strip as { item, at } (item.s)}
        <button
          class="small"
          class:now={at === index}
          class:out={!kept[item.s]}
          class:linked={at > 0 && members[at - 1].g === item.g}
          onclick={() => ongo(at - index)}
          aria-label={item.files[0]}
        >
          <img src={tile(item)} alt="" draggable="false" />
        </button>
      {/each}
    </div>
    <div class="glass acts" use:refract>
      {#if group.length > 1}
        <span class="which">
          {#if best}<span class="best">Best</span> of {group.length}{:else}{group.indexOf(shot) + 1} of {group.length}{/if} alike
        </span>
      {/if}
      <span class="state" class:gone={!kept[shot.s]}>{kept[shot.s] ? "Keeping" : "Discarded"}</span>
      <button class="menu flip" onclick={onflip}>
        {kept[shot.s] ? "Discard" : "Keep"} <kbd>{kept[shot.s] ? "X" : "K"}</kbd>
      </button>
      {#if group.length > 1}
        <button class="menu" onclick={onbest}>Keep only the best <kbd>B</kbd></button>
      {/if}
    </div>
  </footer>
</dialog>

<style>
  .viewer {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    overflow: hidden;
    color: var(--text);
    background: var(--bg);
    border: 0;
    outline: none;
  }

  .viewer[open] {
    display: flex;
    flex-direction: column;
    animation: appear 140ms var(--ease);
  }

  @keyframes appear {
    from {
      opacity: 0;
    }
  }

  header {
    display: flex;
    align-items: center;
    gap: var(--s-3);
    height: 72px;
    padding: 0 14px 0 var(--s-5);
    white-space: nowrap;
  }

  header strong {
    font-weight: 600;
  }

  .space {
    flex: 1;
  }

  .dim {
    overflow: hidden;
    font-variant-numeric: tabular-nums;
    text-overflow: ellipsis;
    color: var(--text-2);
  }

  .hint {
    padding: 3px 9px;
    font-size: var(--fs-200);
    font-weight: 500;
    line-height: 1.35;
    color: #221503;
    background: #f0b64a;
    border-radius: var(--r-pill);
  }

  /* The arrows and the cross of an opened photograph in the grid. */
  .puck {
    --glass-lift: 0;
    --glass-radius: 50%;
    flex: none;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
  }

  .viewer .puck:hover:not(:disabled) {
    background-color: color-mix(in srgb, var(--glass-ink) 10%, var(--glass-tint));
  }

  .puck:disabled {
    opacity: 0.25;
  }

  .puck svg {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.4;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .stage {
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 0 14px;
  }

  figure {
    flex: 1;
    align-self: stretch;
    min-width: 0;
    display: flex;
    flex-direction: column;
    margin: 0;
  }

  .box {
    position: relative;
    flex: 1;
    min-height: 0;
  }

  .box img {
    position: absolute;
    inset: 0;
    margin: auto;
    object-fit: contain;
    background: center / 100% 100% no-repeat;
    border-radius: 3px;
    visibility: hidden;
  }

  .box img.now {
    visibility: visible;
  }

  /* Still clear enough to change your mind about. */
  figure.out img {
    opacity: 0.55;
    filter: grayscale(0.8);
  }

  figcaption {
    padding-top: var(--s-2);
    text-align: center;
    color: var(--text-2);
  }

  footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--s-3);
    padding: var(--s-3) var(--s-5) 18px;
  }

  .strip {
    display: flex;
    justify-content: safe center;
    align-items: center;
    gap: 10px;
    max-width: 100%;
    height: 62px;
    padding: 0 var(--s-1);
    overflow-x: auto;
    scrollbar-width: none;
  }

  .small {
    position: relative;
    flex: none;
    height: 54px;
    min-height: 0;
    padding: 0;
    background: none;
    border: 0;
    border-radius: 3px;
  }

  .small img {
    display: block;
    height: 100%;
    max-width: 100px;
    object-fit: cover;
    border-radius: inherit;
  }

  /* Look-alikes sit closer together than strangers do. */
  .small.linked {
    margin-left: -8px;
  }

  .small.out img {
    opacity: 0.25;
    filter: grayscale(1);
  }

  .small.now {
    outline: 2px solid var(--accent);
    outline-offset: 1px;
    z-index: 1;
  }

  .acts {
    --glass-lift: 0;
    --glass-radius: var(--r-pill);
    display: flex;
    align-items: center;
    gap: var(--s-2);
    min-height: 52px;
    padding: 0 7px 0 var(--s-5);
    white-space: nowrap;
  }

  .acts button {
    min-height: 38px;
  }

  .which {
    min-width: 88px;
    font-variant-numeric: tabular-nums;
    color: color-mix(in srgb, var(--glass-text) 76%, transparent);
  }

  .best,
  .state {
    font-weight: 600;
    color: var(--keep);
  }

  /* Wide enough for either word, so the buttons hold still. */
  .state {
    min-width: 72px;
  }

  .state.gone {
    color: var(--drop);
  }

  .acts .flip {
    min-width: 104px;
  }

  kbd {
    padding: 1px 5px;
    font: var(--fs-100) / 1.4 var(--font);
    color: color-mix(in srgb, var(--glass-text) 70%, transparent);
    border: 1px solid color-mix(in srgb, var(--glass-text) 24%, transparent);
    border-radius: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    .viewer[open] {
      animation: none;
    }
  }
</style>
