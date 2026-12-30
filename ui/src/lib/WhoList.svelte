<script>
  // Everybody named who is in the selected photographs, each to be taken off them by a press.
  // The face is the one there that was taken for them, so a mistake can be seen. The hosted site has
  // none until the next backup has sent them.
  import { count } from "./api.js";

  let { people, disabled = false, onnot } = $props();
</script>

<div class="who" data-col>
  <h2 class="legend">Who is not in these?</h2>
  {#each people as person (person.id)}
    <button class="item" data-item {disabled} onclick={() => onnot(person)}>
      {#if person.face}<img src="/f/{person.face}" alt="" draggable="false" />{/if}
      <span class="name">Not {person.name}</span>
      <span class="n">{count(person.photos)} {person.photos === 1 ? "photo" : "photos"}</span>
    </button>
  {/each}
</div>

<style>
  .who {
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-height: 0;
    padding: var(--s-2);
    overflow-y: auto;
  }

  .legend {
    margin: 0;
    padding: 6px 10px 8px;
  }

  .item {
    flex: none;
    min-height: 44px;
  }

  .item:has(img) {
    padding-left: 6px;
  }

  img {
    flex: none;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    object-fit: cover;
    background: var(--tile-empty);
  }
</style>
