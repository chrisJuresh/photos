<script>
  // Faces to look over. Pressing one marks it; resting on one shows the photograph it is in.
  import { thumb } from "../lib/pictures.js";

  let { faces, marked = new Set(), onpress = () => {}, word = "marked", good = false } = $props();

  const REST_MS = 350;
  let shown = $state(null); // `{s, x, y}`
  let timer = 0;

  function rest(event, face) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    clearTimeout(timer);
    timer = setTimeout(() => {
      const right = box.right + 340 < document.documentElement.clientWidth;
      shown = {
        s: face.s,
        x: right ? box.right + 10 : box.left - 330,
        y: Math.max(10, Math.min(box.top - 60, window.innerHeight - 340)),
      };
    }, REST_MS);
  }

  function leave() {
    clearTimeout(timer);
    shown = null;
  }

  $effect(() => () => clearTimeout(timer));
</script>

<svelte:window onscroll={leave} />

<div class="faces" class:good>
  {#each faces as face, at (face.id)}
    <button
      class:marked={marked.has(face.id)}
      aria-pressed={marked.has(face.id)}
      aria-label="Face {at + 1}{marked.has(face.id) ? `, ${word}` : ''}"
      onclick={() => onpress(face)}
      onpointerenter={(event) => rest(event, face)}
      onpointerleave={leave}
    >
      <img src="/f/{face.id}" alt="" loading="lazy" draggable="false" />
    </button>
  {/each}
</div>

{#if shown}
  <img class="whole" src={thumb(shown.s)} alt="" style:left="{shown.x}px" style:top="{shown.y}px" />
{/if}

<style>
  .faces {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
    gap: 6px;
  }

  button,
  button:hover:not(:disabled) {
    aspect-ratio: 1;
    min-height: 0;
    padding: 0;
    overflow: hidden;
    border: 0;
    border-radius: 12px;
    background: var(--tile-empty);
  }

  button img {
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
    max-width: 320px;
    max-height: 320px;
    border-radius: 10px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
    pointer-events: none;
  }
</style>
