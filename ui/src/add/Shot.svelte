<script>
  // One photograph under review. Pressing it opens it; the corner button decides.
  import { thumbHashToDataURL } from "../lib/thumbhash.js";
  import { hintOf, tile } from "./api.js";

  let { shot, box, kept, best, focused, onopen, onflip, onmenu } = $props();
  const chips = $derived(
    [
      best && "Best",
      hintOf(shot),
      shot.k === "video" && "Video",
      shot.files.length > 1 && "RAW + JPEG",
    ].filter(Boolean),
  );
</script>

<div
  class="shot"
  class:out={!kept}
  class:focused
  role="presentation"
  oncontextmenu={onmenu}
  data-shot={shot.s}
  data-at={box.index}
  style:left="{box.x}px"
  style:top="{box.y}px"
  style:width="{box.w}px"
  style:height="{box.h}px"
  style:background-image={shot.th ? `url(${thumbHashToDataURL(shot.th)})` : null}
>
  <button class="open" tabindex="-1" onclick={onopen} aria-label={shot.files[0]}>
    <img src={tile(shot)} alt="" loading="lazy" decoding="async" draggable="false" />
  </button>
  <div class="chips">
    {#each chips as chip (chip)}
      <span class:best={chip === "Best"} class:hint={chip === hintOf(shot)}>{chip}</span>
    {/each}
  </div>
  <!-- What it is at rest, and what pressing it does while the photograph is pointed at. -->
  <button class="flip" tabindex="-1" onclick={onflip} title={kept ? "Discard (X)" : "Keep (K)"}>
    {#if kept}
      Discard
    {:else}
      <span class="rest">{shot.old ? "Turned down before" : "Discarded"}</span>
      <span class="keep">Keep</span>
    {/if}
  </button>
</div>

<style>
  .shot {
    position: absolute;
    overflow: hidden;
    background: var(--tile-empty) center / cover;
    border-radius: 3px;
  }

  .focused {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
  }

  .open {
    position: absolute;
    inset: 0;
    display: block;
    min-height: 0;
    padding: 0;
    background: none;
    border: 0;
    border-radius: inherit;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: opacity 140ms var(--ease);
  }

  .out {
    background-image: none !important;
  }

  .out img {
    opacity: 0.24;
    filter: grayscale(1);
  }

  .chips {
    position: absolute;
    left: 7px;
    bottom: 7px;
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    pointer-events: none;
  }

  .chips span,
  .flip {
    padding: 3px 8px;
    font: 500 var(--fs-100) / 1.35 var(--font);
    color: #fff;
    background: rgba(12, 12, 16, 0.72);
    border-radius: var(--r-pill);
  }

  .chips .best {
    color: #04170d;
    background: #62c994;
  }

  .chips .hint {
    color: #221503;
    background: #f0b64a;
  }

  .out .chips {
    opacity: 0.45;
  }

  .flip {
    position: absolute;
    top: 7px;
    right: 7px;
    min-height: 30px;
    padding: 0 13px;
    font-size: var(--fs-200);
    border: 0;
    opacity: 0;
  }

  .flip:hover:not(:disabled) {
    background: #000;
  }

  .shot:hover .flip,
  .focused .flip,
  .out .flip {
    opacity: 1;
  }

  .out .keep,
  .out:is(:hover, .focused) .rest {
    display: none;
  }

  .out:is(:hover, .focused) .keep {
    display: inline;
  }
</style>
