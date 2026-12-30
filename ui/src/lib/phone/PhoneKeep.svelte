<script>
  // What the phone icon opens. What there is to see to comes first: a later version of the app. Then what is kept on
  // this phone and how far that is. How much to keep is seldom changed, so it is a tap further on, unless nothing is
  // kept yet; and what would delete photographs from the phone asks first, as it can take a day to fetch them again.
  import { onMount, tick } from "svelte";
  import { bytes } from "../api.js";
  import { onBack } from "../back.js";
  import { FULL } from "../kept.js";
  import Icon from "./Icon.svelte";

  let { keeping, onkeep, onlook, onupdate } = $props();

  let node = $state(null);
  let choosing = $state(false); // another size, where there is one already
  let less = $state(null); // the smaller one that was chosen, until there is a yes

  onMount(() => onlook());

  const NOTHING = { edge: 0, name: "Nothing", hint: "Photos load as you look at them" };
  const WORDS = {
    384: ["Small photos", "Sharp in the grid"],
    768: ["Medium photos", "Sharp with the grid zoomed in"],
    1536: ["Large photos", "Sharp on the full screen"],
    [FULL]: ["Full size", "Sharp zoomed all the way in"],
  };
  const EDGES = [384, 768, 1536, FULL]; // for as long as the server has not said

  const sized = ({ edge, bytes: size = 0 }) => {
    const [name, hint] = WORDS[edge] ?? [`Up to ${edge} pixels`, "To zoom in further"];
    return { edge, bytes: size, name, hint };
  };
  const choices = $derived([NOTHING, ...(keeping.offers ?? EDGES.map((edge) => ({ edge }))).map(sized)]);
  const chosen = $derived(sized({ edge: keeping.level }));

  const onlyWifi = $derived(keeping.closed || Boolean(/** @type {any} */ (navigator).connection?.type)); // an iPhone does not say what it is on
  const part = $derived(keeping.total ? Math.min(1, keeping.done / keeping.total) : 0);
  const far = $derived(keeping.total ? `${bytes(keeping.done)} of ${bytes(keeping.total)}` : "");
  const goesOn = $derived(keeping.closed ? "Goes on with the app closed." : "Leave this open until it is done.");
  const said = $derived(
    {
      working: far ? ["Downloading", far, goesOn] : ["Starting…", "", goesOn],
      sealing: ["Encrypting", far, `These are the photos already here. ${goesOn}`],
      wifi: ["Waiting for Wi-Fi", far, keeping.closed ? "Goes on by itself on Wi-Fi." : "Goes on when this is open on Wi-Fi."],
      offline: ["No connection", far, keeping.closed ? "Goes on by itself once there is one." : "Goes on when this is open and there is one."],
      full: ["This phone is full", far, "Choose a smaller size, or make room on the phone."],
      kept: ["All here", "", keeping.closed ? "New photos are added on Wi-Fi." : "New photos are added when you open this."],
    }[keeping.state],
  );

  /** How much a smaller size takes off the phone. The smallest are fetched first. Null if it is not known how much
   * is here, and while they are encrypted `done` is of something else. */
  const lost = (choice) =>
    keeping.total && keeping.state !== "sealing" ? Math.max(0, keeping.done - (choice.bytes ?? 0)) : null;

  // What had the focus goes with what is left.
  async function go(change) {
    change();
    await tick();
    node?.querySelector("[data-first]")?.focus({ preventScroll: true });
  }

  const back = () => go(() => (less ? (less = null) : (choosing = false)));

  function keep(edge) {
    less = null;
    choosing = false;
    onkeep(edge);
  }

  const choose = (choice) =>
    go(() => {
      if (choice.edge === keeping.level) choosing = false;
      else if (choice.edge < keeping.level && lost(choice) !== 0) less = choice;
      else keep(choice.edge);
    });

  $effect(() => (choosing ? onBack(back) : undefined));
  $effect(() => (less ? onBack(back) : undefined));
</script>

<svelte:window ononline={() => onlook()} />

{#snippet head(title)}
  <div class="head">
    {#if choosing}<button class="back" aria-label="Back" onclick={back}><Icon name="back" /></button>{/if}
    <h2>{title}</h2>
  </div>
{/snippet}

{#snippet sizes()}
  <div role="radiogroup" aria-label="How much to keep on this phone">
    {#each choices as choice (choice.edge)}
      {@const on = choice.edge === keeping.level}
      <button
        class="item"
        class:on
        role="radio"
        aria-checked={on}
        data-item
        data-first={on || undefined}
        disabled={!keeping.offers && !on && choice.edge > 0}
        onclick={() => choose(choice)}
      >
        <span class="name">{choice.name}<small>{choice.hint}</small></span>
        {#if choice.bytes}<span class="n">{bytes(choice.bytes)}</span>{/if}
        <span class="tickmark" aria-hidden="true"></span>
      </button>
    {/each}
  </div>
  {#if keeping.unasked}<p class="quiet foot" role="status">The sizes did not load. That needs a connection.</p>{/if}
{/snippet}

<div class="keep" data-col bind:this={node}>
  {#if less}
    {@render head(less.edge ? "Remove the larger photos?" : "Remove all kept photos?")}
    <p class="says">
      {#if lost(less)}This takes {bytes(lost(less))} off this phone.{/if}
      To have them here again, you download them again. Your gallery still has every photo.
    </p>
    <div class="answers" data-row>
      <button class="answer" data-item data-first onclick={back}>Keep them</button>
      <button class="answer remove" data-item onclick={() => go(() => keep(less.edge))}>Remove</button>
    </div>
  {:else if choosing}
    {@render head("How much to keep")}
    {@render sizes()}
  {:else}
    {#if keeping.app && keeping.closed}
      <section class="card update" aria-labelledby="update">
        <h2 id="update">Update the app</h2>
        <p>Version {keeping.app} is out. This is version {keeping.have}.</p>
        <button
          class="answer go"
          data-item
          aria-disabled={keeping.updating === "working"}
          onclick={() => keeping.updating !== "working" && onupdate()}
        >
          {{ working: "Updating…", failed: "Try again" }[keeping.updating] ?? "Update"}
        </button>
        <p class="quiet" role="status">
          {#if keeping.updating === "failed"}
            <strong>That did not work.</strong> Nothing has changed.
          {:else if keeping.byItself}
            The app closes to update. Then open it again.
          {:else}
            It downloads in your browser. Open the file to install it.
          {/if}
        </p>
      </section>
    {/if}

    {#if keeping.level}
      {@render head("Photos on this phone")}
      {#if said}
        {@const [title, sum, hint] = said}
        <div class="card" class:full={keeping.state === "full"}>
          <p class="now" role="status">
            {#if keeping.state === "kept"}<Icon name="select" />{/if}
            <strong>{title}</strong>
          </p>
          {#if keeping.state !== "kept"}
            <div class="bar" class:still={!["working", "sealing"].includes(keeping.state)}>
              <div style:width="{part * 100}%"></div>
            </div>
          {/if}
          {#if sum}<p class="sum">{sum}</p>{/if}
          <p class="quiet">{hint}</p>
        </div>
      {/if}
      <button class="item" data-item data-first onclick={() => go(() => (choosing = true))}>
        <span class="name">{chosen.name}<small>{chosen.hint}</small></span>
        <span class="link">Change</span>
      </button>
    {:else}
      {@render head("Keep photos on this phone")}
      <p class="says">They open at once, with no connection needed.{#if onlyWifi}{" "}They download on Wi-Fi only.{/if}</p>
      {@render sizes()}
    {/if}

    {#if keeping.app && !keeping.closed}
      <button class="item" data-item disabled={keeping.updating === "working"} onclick={() => onupdate()}>
        <span class="name">
          Android app
          <small>{keeping.updating === "failed" ? "That did not work. Try again" : "Downloads photos while closed"}</small>
        </span>
        <span class="link">Get</span>
      </button>
    {/if}
    <p class="quiet foot">
      {keeping.sealed ? "Kept photos are encrypted. Signing out locks them" : "Signing out locks kept photos"} until you sign in again.
      {#if keeping.latest}<br />App version {keeping.latest}, up to date.{/if}
    </p>
  {/if}
</div>

<style>
  .keep {
    padding: 0 12px 16px;
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  /* `button` and `div`, or the pane's own rules win. */
  .keep button.item {
    min-height: 56px;
  }

  .keep div.head {
    justify-content: flex-start;
    padding-inline: 12px;
  }

  .head .back {
    width: 44px;
    height: 44px;
    margin: -10px 0 -10px -16px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: none;
  }

  small {
    display: block;
    font-size: 13px;
    font-weight: 400;
    line-height: 17px;
    color: var(--faint);
  }

  p {
    margin: 0;
    font-size: 14px;
    line-height: 19px;
  }

  .says {
    padding: 0 12px 10px;
    color: var(--faint);
  }

  .card {
    margin-bottom: 4px;
    padding: 12px;
    border-radius: 22px;
    font-variant-numeric: tabular-nums;
    background: var(--well);
  }

  .update {
    margin-top: 12px;
  }

  .update h2 {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;
    font-size: 18px;
    font-weight: 650;
    letter-spacing: -0.018em;
    line-height: 26px;
  }

  /* The mark that is on the icon, to say what it was about. */
  .update h2::before {
    content: "";
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--alert);
  }

  .answer {
    min-height: 46px;
    border: 0;
    border-radius: 23px;
    font-size: 16px;
    font-weight: 600;
    background: var(--well);
  }

  .update strong {
    color: var(--glass-text);
  }

  .answer.go,
  .answer.go:is(:hover, :active):not(:disabled) {
    width: 100%;
    margin: 12px 0 8px;
    color: var(--accent-ink);
    background: var(--accent);
  }

  /* Under way, and not something that cannot be had. */
  .answer.go[aria-disabled="true"]:not(:disabled) {
    color: var(--glass-text);
    background: var(--well);
  }

  .answer.remove,
  .answer.remove:is(:hover, :active):not(:disabled) {
    color: #fff;
    background: var(--alert);
  }

  .answers {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    padding-top: 6px;
  }

  .now {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    line-height: 22px;
  }

  .now :global(svg) {
    color: var(--accent);
  }

  .bar {
    height: 6px;
    margin: 10px 0 8px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--well);
  }

  .bar div {
    height: 100%;
    border-radius: 3px;
    background: var(--accent);
  }

  .bar.still div {
    background: var(--faint);
  }

  .full .bar div {
    background: var(--alert);
  }

  .link {
    font-size: 15px;
    font-weight: 600;
    color: var(--accent);
  }

  .foot {
    padding: 10px 12px 0;
  }
</style>
