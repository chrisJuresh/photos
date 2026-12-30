<script>
  // What is kept on the phone: how much of the gallery, and how far along it is.
  import { onMount } from "svelte";
  import { bytes } from "../api.js";
  import { FULL } from "../kept.js";

  let { keeping, onkeep, onlook, onallow, onupdate } = $props();

  onMount(() => onlook());

  const WORDS = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [FULL]: ["Everything", "Zoomed all the way in as well"],
  };

  const choices = $derived([
    { edge: 0, name: "Nothing", hint: "Photos load as you look at them" },
    ...(keeping.offers ?? []).map((offer) => {
      const [name, hint] = WORDS[offer.edge] ?? [`Up to ${offer.edge} pixels`, "To zoom in further"];
      return { ...offer, name, hint };
    }),
  ]);
  const part = $derived(keeping.total ? Math.min(1, keeping.done / keeping.total) : 0);
  const far = $derived(`${bytes(keeping.done)} of ${bytes(keeping.total)}`);
  const goesOn = $derived(keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done.");
  const said = $derived(
    {
      working: keeping.total ? `${far}. ${goesOn}` : "Starting…",
      sealing: `Encrypting the photos already here: ${far}. ${goesOn}`,
      wifi: `${keeping.total ? `${far}. ` : ""}Goes on when you are on Wi-Fi.`,
      offline: "No connection. Checks again when there is one.",
      full: `This phone is full${keeping.total ? `, with ${far} here` : ""}. Choose a smaller size to free some space.`,
      kept: keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app.",
    }[keeping.state] ?? "",
  );
  const how = $derived(
    keeping.updating === "failed"
      ? "That did not work. Try again"
      : keeping.byItself
        ? `Installs version ${keeping.app}, then open it again`
        : `Downloads version ${keeping.app} in your browser`,
  );
</script>

<div class="keep" data-col>
  <div role="radiogroup" aria-label="Keep on this phone">
    {#each choices as choice (choice.edge)}
      <button
        class="item"
        class:on={choice.edge === keeping.level}
        role="radio"
        aria-checked={choice.edge === keeping.level}
        data-item
        onclick={() => choice.edge !== keeping.level && onkeep(choice.edge)}
      >
        <span class="name">{choice.name}<small>{choice.hint}</small></span>
        {#if choice.bytes}<span class="n">{bytes(choice.bytes)}</span>{/if}
        <span class="tickmark" aria-hidden="true"></span>
      </button>
    {/each}
  </div>
  {#if keeping.level && said}
    <div class="now" role="status">
      {#if keeping.state !== "kept" && keeping.state !== "full"}
        <div class="bar"><div style:width="{part * 100}%"></div></div>
      {/if}
      <p>{said}</p>
    </div>
  {/if}
  {#if keeping.app && keeping.closed}
    <button class="item own" data-item disabled={keeping.updating === "working"} onclick={() => onupdate()}>
      <span class="name">{keeping.updating === "working" ? "Updating…" : "Update this app"}<small>{how}</small></span>
    </button>
  {/if}
  {#if keeping.updates === false}
    <button class="item own" data-item onclick={() => onallow()}>
      <span class="name">Let this app update itself<small>Android asks you to allow it, once</small></span>
    </button>
  {/if}
  {#if keeping.latest}
    <p class="quiet">This app is up to date, at version {keeping.latest}.</p>
  {:else if keeping.app && !keeping.closed}
    <a class="item own" href="/app" download data-item>
      <span class="name">Get the Android app<small>It brings photos in with the app closed</small></span>
    </a>
  {/if}
  <p class="quiet">{keeping.sealed ? "Kept photos are encrypted, and open" : "Kept photos open"} without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p>
</div>

<style>
  .keep {
    padding: 0 12px 16px;
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  .keep .item {
    min-height: 58px;
  }

  .keep .own {
    margin-top: 8px;
  }

  a.item {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    font-size: var(--fs-300);
    color: var(--glass-text);
    text-decoration: none;
  }

  small {
    display: block;
    font-size: 13px;
    font-weight: 400;
    line-height: 17px;
    color: var(--faint);
  }

  .now {
    padding: 12px 12px 0;
    font-variant-numeric: tabular-nums;
  }

  .bar {
    height: 4px;
    margin-bottom: 8px;
    overflow: hidden;
    border-radius: 2px;
    background: var(--well);
  }

  .bar div {
    height: 100%;
    border-radius: 2px;
    background: var(--accent);
  }

  p {
    margin: 0;
    font-size: 14px;
    line-height: 19px;
  }

  .quiet {
    padding: 12px 12px 0;
  }
</style>
