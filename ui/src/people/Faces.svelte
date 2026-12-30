<script>
  // Faces to look over. Pressing one marks it. Resting on one shows the photograph it is in, and
  // holding one, or its corner with a mouse, opens that: `Look`.
  import { thumb } from "../lib/pictures.js";
  import Ring from "./Ring.svelte";

  let { faces, marked = new Set(), onpress = () => {}, onlook, word = "marked", good = false } = $props();

  const REST_MS = 350;
  const HOLD_MS = 380; // before a phone's own menu for a picture, which comes at 500
  const SLOP = 10; // px a finger may wander and still be holding
  let shown = $state(null); // `{s, box, x, y}`
  let size = $state.raw(null); // how large that is drawn
  let timer = 0;
  let from = null; // where a finger came down, until it moves, lifts or has held for long enough
  let held = false; // the click that may follow is not a press

  function rest(event, face) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    clearTimeout(timer);
    timer = setTimeout(() => {
      const right = box.right + 340 < document.documentElement.clientWidth;
      size = null;
      shown = {
        s: face.s,
        box: face.box,
        x: right ? box.right + 10 : box.left - 330,
        y: Math.max(10, Math.min(box.top - 60, window.innerHeight - 340)),
      };
    }, REST_MS);
  }

  function leave() {
    clearTimeout(timer);
    shown = null;
  }

  function hold(event, face) {
    held = false;
    if (event.pointerType === "mouse") return;
    clearTimeout(timer);
    from = { x: event.clientX, y: event.clientY };
    timer = setTimeout(() => {
      from = null;
      held = true;
      navigator.vibrate?.(12);
      onlook(face);
    }, HOLD_MS);
  }

  function lift() {
    if (from) clearTimeout(timer);
    from = null;
  }

  function wander(event) {
    if (from && Math.hypot(event.clientX - from.x, event.clientY - from.y) > SLOP) lift();
  }

  function press(face) {
    if (!held) onpress(face);
    held = false;
  }

  function look(face) {
    leave();
    onlook(face);
  }

  $effect(() => () => clearTimeout(timer));
</script>

<svelte:window onscroll={leave} />

<div class="faces" class:good>
  {#each faces as face, at (face.id)}
    <div class="one" id="face-{face.id}">
      <button
        class="face"
        class:marked={marked.has(face.id)}
        aria-pressed={marked.has(face.id)}
        aria-label="Face {at + 1}{marked.has(face.id) ? `, ${word}` : ''}"
        onclick={() => press(face)}
        onpointerenter={(event) => rest(event, face)}
        onpointerleave={(event) => event.pointerType === "mouse" && leave()}
        onpointerdown={(event) => hold(event, face)}
        onpointermove={wander}
        onpointerup={lift}
        onpointercancel={lift}
        oncontextmenu={(event) => (from || held) && event.preventDefault()}
      >
        <img src="/f/{face.id}" alt="" loading="lazy" draggable="false" />
      </button>
      <!-- Not a stop for the keyboard, which would have twice as many: there is "One by one". -->
      <button class="open" tabindex="-1" title="See the whole photo" aria-label="See the whole photo" onclick={() => look(face)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-6 6M10 19H5v-5M5 19l6-6" /></svg>
      </button>
    </div>
  {/each}
</div>

{#if shown}
  <div class="whole" style:left="{shown.x}px" style:top="{shown.y}px">
    <img
      src={thumb(shown.s)}
      alt=""
      onload={({ currentTarget: img }) => (size = { w: /** @type {any} */ (img).width, h: /** @type {any} */ (img).height })}
    />
    {#if size && shown.box}<Ring box={shown.box} w={size.w} h={size.h} />{/if}
  </div>
{/if}

<style>
  .faces {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
    gap: 6px;
  }

  .one {
    position: relative;
    aspect-ratio: 1;
    scroll-margin: 110px 0; /* clear of the bars at the top and the bottom */
  }

  .face,
  .face:hover:not(:disabled) {
    width: 100%;
    height: 100%;
    min-height: 0;
    padding: 0;
    overflow: hidden;
    border: 0;
    border-radius: 12px;
    background: var(--tile-empty);
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }

  .open,
  .open:hover:not(:disabled) {
    display: none;
    position: absolute;
    right: 5px;
    bottom: 5px;
    width: 28px;
    min-height: 28px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    color: #fff;
    background: rgba(0, 0, 0, 0.6);
  }

  .open:hover:not(:disabled) {
    background: rgba(0, 0, 0, 0.85);
  }

  .open svg {
    width: 15px;
    height: 15px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  @media (hover: hover) {
    .one:hover .open:not(:disabled) {
      display: inline-flex;
    }
  }

  .face img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: opacity 120ms var(--ease);
  }

  .marked {
    outline: 3px solid var(--drop);
    outline-offset: -3px;
  }

  .marked img {
    opacity: 0.35;
  }

  .good .marked {
    outline-color: var(--keep);
  }

  .good .marked img {
    opacity: 1;
  }

  .whole {
    position: fixed;
    z-index: 50;
    pointer-events: none;
  }

  .whole img {
    display: block;
    max-width: 320px;
    max-height: 320px;
    border-radius: 10px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  }
</style>
