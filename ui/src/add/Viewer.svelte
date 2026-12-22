<script>
  // One photograph as large as the window allows, beside the one in the library it
  // resembles if there is one, with its neighbours in a strip below. The keys are
  // Review's: this only draws.
  import { bytes } from "../lib/api.js";
  import { dayOf, heading, hintOf, preview, tile } from "./api.js";

  let { members, index, kept, best, groupSize, ongo, onflip, onbest, onclose } = $props();

  const shot = $derived(members[index]);
  const strip = $derived(
    members
      .map((item, at) => ({ item, at }))
      .slice(Math.max(0, Math.min(index - 7, members.length - 15)), Math.max(15, index + 8)),
  );
  // The neighbour is asked for before it is wanted.
  const ahead = $derived(members[index + 1]);

  // The strip is wider than a narrow window: the one on show stays in the middle of it.
  let row = $state(null);
  $effect(() => {
    void index;
    row?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
</script>

<div class="viewer" role="dialog" aria-label={shot.files[0]}>
  <header>
    <div>
      <strong>{heading(dayOf(shot))}</strong>
      <span class="dim">
        {shot.sure ? shot.t.slice(11, 16) + " · " : ""}{shot.files.join(" + ")} · {bytes(shot.bytes)}
      </span>
    </div>
    {#if groupSize > 1}
      <span class="tag" class:best>{best ? `Best of ${groupSize} alike` : `One of ${groupSize} alike`}</span>
    {/if}
    {#if hintOf(shot)}<span class="tag hint">{hintOf(shot)}</span>{/if}
    <span class="space"></span>
    <span class="dim">{index + 1} of {members.length}</span>
    <button onclick={onclose}>Close</button>
  </header>

  <div class="stage" class:pair={shot.twin}>
    <button class="arrow" onclick={() => ongo(-1)} disabled={index === 0} aria-label="Previous">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>
    </button>
    <figure class:out={!kept[shot.s]}>
      {#key shot.s}<img src={preview(shot)} alt="" draggable="false" />{/key}
      {#if shot.twin}<figcaption>New</figcaption>{/if}
    </figure>
    {#if shot.twin}
      <figure>
        <img src="/d/{shot.twin.s}.webp" alt="" draggable="false" />
        <figcaption>
          Already in your library{shot.twin.t ? `, ${heading(shot.twin.t.slice(0, 10))}` : ""}
        </figcaption>
      </figure>
    {/if}
    <button class="arrow" onclick={() => ongo(1)} disabled={!ahead} aria-label="Next">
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
    <div class="acts">
      <span class="state" class:gone={!kept[shot.s]}>{kept[shot.s] ? "Keeping" : "Discarded"}</span>
      <button onclick={onflip}>{kept[shot.s] ? "Discard" : "Keep"} <kbd>{kept[shot.s] ? "X" : "K"}</kbd></button>
      {#if groupSize > 1}<button onclick={onbest}>Keep only the best <kbd>B</kbd></button>{/if}
    </div>
  </footer>
  {#if ahead}<link rel="preload" as="image" href={preview(ahead)} />{/if}
</div>

<style>
  .viewer {
    position: fixed;
    inset: 0;
    z-index: 40;
    display: flex;
    flex-direction: column;
    background: var(--bg);
  }

  header {
    display: flex;
    align-items: center;
    gap: var(--s-3);
    padding: var(--s-3) var(--s-5);
  }

  .space {
    flex: 1;
  }

  .dim {
    color: var(--dim);
  }

  header strong {
    margin-right: var(--s-2);
    font-weight: 600;
  }

  .tag {
    padding: 2px 10px;
    font-size: var(--fs-200);
    color: var(--text-2);
    border: 1px solid var(--line-strong);
    border-radius: var(--r-pill);
  }

  .tag.best {
    color: var(--keep);
    border-color: currentColor;
  }

  .tag.hint {
    color: #221503;
    background: #f0b64a;
    border-color: transparent;
  }

  .stage {
    flex: 1;
    min-height: 0;
    display: flex;
    justify-content: center;
    gap: var(--s-3);
  }

  figure {
    position: relative;
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--s-2);
    margin: 0;
  }

  figure img {
    min-height: 0;
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    border-radius: 3px;
  }

  /* Still clear enough to change your mind about. */
  figure.out img {
    opacity: 0.55;
    filter: grayscale(0.8);
  }

  figcaption {
    color: var(--text-2);
  }

  .arrow {
    align-self: center;
    width: 44px;
    height: 44px;
    margin: 0 var(--s-3);
    padding: 0;
    color: var(--text-2);
    border-radius: 50%;
  }

  .arrow svg {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  header button,
  .acts button {
    padding: 0 var(--s-4);
    border-radius: var(--r-pill);
  }

  footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--s-3);
    padding: var(--s-3) var(--s-5) var(--s-4);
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
    display: flex;
    align-items: center;
    gap: var(--s-2);
  }

  .state {
    min-width: 76px;
    font-weight: 600;
    text-align: right;
    margin-right: var(--s-2);
    color: var(--keep);
  }

  .state.gone {
    color: var(--drop);
  }

  kbd {
    padding: 1px 5px;
    font: var(--fs-100) / 1.4 var(--font);
    color: var(--dim);
    border: 1px solid var(--line-strong);
    border-radius: 4px;
  }
</style>
