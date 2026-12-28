<script>
  import { LOOKS, choose, chosen } from "./looks.svelte.js";
</script>

<div class="switch" role="radiogroup" aria-label="Slider look">
  {#each LOOKS as { value, label }, at (value)}
    <button role="radio" aria-checked={chosen.look === value} class:on={chosen.look === value} onclick={() => choose(value)}>
      <b>{at + 1}</b>{label}
    </button>
  {/each}
</div>

<style>
  .switch {
    position: fixed;
    left: 50%;
    bottom: 20px;
    translate: -50% 0;
    z-index: 35;
    display: flex;
    gap: 4px;
    padding: 5px;
    background: rgba(18, 18, 22, 0.92);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 999px;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
  }

  .switch button {
    min-height: 32px;
    padding: 0 14px 0 11px;
    gap: 7px;
    color: #c9cad2;
    background: none;
    border: 0;
    border-radius: 999px;
    white-space: nowrap;
  }

  .switch button b {
    font-weight: 500;
    opacity: 0.5;
  }

  .switch button:hover {
    background: rgba(255, 255, 255, 0.08);
  }

  .switch button.on {
    color: #111;
    background: #f2f2f5;
  }

  @media (max-width: 700px) {
    .switch button {
      padding: 0 12px;
      font-size: 0;
    }

    .switch button b {
      font-size: 13px;
    }
  }
</style>
