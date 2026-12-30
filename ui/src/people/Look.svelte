<script>
  // A face in the whole photograph it is from, to say whether it is them, and then the next one.
  //
  // The photograph has all the room there is and the answers are under the thumb. Sideways goes to
  // the next without answering, down closes it, and a pinch or a double tap goes into it.
  import { onMount, untrack } from "svelte";
  import { fly } from "svelte/transition";
  import { count } from "../lib/api.js";
  import { onBack } from "../lib/back.js";
  import { unmetered } from "../lib/detail.js";
  import { TAPPED, WHOLE, closest, moved, turned, zoomed } from "../lib/magnify.js";
  import { full, hosted, large, thumb, wantsFull } from "../lib/pictures.js";
  import { createTouch } from "../lib/touch.js";
  import { closeTo, fitted, swiped } from "./look.js";
  import Ring from "./Ring.svelte";

  // `known` is a face that is them, `{id, name}`, and `said` what was already answered of one.
  let { faces, at = 0, ask, known = null, said = () => null, onsay, onend } = $props();

  const SEEN_MS = 170; // an answer is seen to be taken before the next one comes
  const FULL_MS = 200;

  let index = $state(untrack(() => at));
  let way = $state(1); // which side the next one comes in from
  let answers = $state.raw(new Map()); // given since this was opened
  let taking = $state(false);
  const face = $derived(faces[index]);
  const answer = $derived(answers.get(face.id) ?? said(face));

  // --- the photograph -------------------------------------------------------

  let stage = $state(null);
  let width = $state(0);
  let height = $state(0);
  let size = $state.raw(null); // its shape, `{w, h}`, once the small one is here
  let clear = $state(false); // the larger one is here
  let sharp = $state(false); // the one at its own size is wanted
  let view = $state.raw(WHOLE);
  let pull = $state.raw({ x: 0, y: 0 }); // how far a finger has it from its place
  let eased = $state(false);

  // One still on its way when the next was gone to says so all the same.
  function shaped({ currentTarget: img }) {
    if (img.isConnected) size = { w: img.naturalWidth, h: img.naturalHeight };
  }

  const room = $derived({ w: width, h: height });
  const box = $derived(size && width && height ? fitted(size, room) : null);
  const longest = $derived(box ? Math.max(box.w, box.h) * devicePixelRatio : 0);
  const most = $derived(box ? closest(box, 0, devicePixelRatio) : 1);
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const free = () =>
    !hosted || unmetered(/** @type {any} */ (navigator).connection, matchMedia("(pointer: fine)").matches);

  // As in the grid's viewer: at its own size only for somebody who goes into it.
  $effect(() => {
    if (sharp || view.scale <= 1 || !wantsFull(longest * view.scale)) return;
    const timer = setTimeout(() => (sharp = true), FULL_MS);
    return () => clearTimeout(timer);
  });

  // Turned on its side, a phone shows all of it again.
  $effect(() => {
    void room;
    view = WHOLE;
  });

  // The next one is most likely wanted. On mobile data only the small one is fetched ahead.
  $effect(() => {
    const next = faces[index + way];
    if (!clear || !next) return;
    new Image().src = thumb(next.s);
    if (free()) new Image().src = large(next.s, longest);
  });

  // --- going from one to the next -------------------------------------------

  let ended = false;
  function end() {
    if (ended) return;
    ended = true;
    onend(face);
  }

  function step(by) {
    const next = index + by;
    if (taking || next < 0 || next >= faces.length) return false; // an answer goes on by itself
    way = by;
    size = null;
    clear = sharp = eased = false;
    view = WHOLE;
    pull = { x: 0, y: 0 };
    index = next;
    return true;
  }

  let timer = 0;
  function say(them) {
    if (taking) return;
    answers = new Map(answers).set(face.id, them);
    onsay(face, them);
    taking = true;
    timer = setTimeout(() => {
      taking = false;
      if (!step(1)) end();
    }, SEEN_MS);
  }

  // --- fingers, and a mouse as one of them ----------------------------------

  let thrown;
  let corner = { x: 0, y: 0 }; // the stage's in the window
  const inside = ({ x, y }) => ({ x: x - corner.x, y: y - corner.y });

  const touch = createTouch({
    onpinch(by, from, dx, dy) {
      if (!box) return;
      pull = { x: 0, y: 0 };
      view = moved(zoomed(view, by, inside(from), box, room, most), dx, dy, box, room);
    },
    onpan(dx, dy) {
      if (!box) return;
      if (view.scale > 1) view = moved(view, dx, dy, box, room);
      // One way or the other, whichever it set out in.
      else if (pull.x || (!pull.y && Math.abs(dx) > Math.abs(dy))) pull = { x: pull.x + dx || 0.01, y: 0 };
      else pull = { x: 0, y: Math.max(0.01, pull.y + dy) };
    },
    onthrow: (x, y) => (thrown = { x, y }),
    ontap(from, twice) {
      if (!twice || !box) return;
      eased = true;
      view = view.scale > 1 ? WHOLE : zoomed(view, TAPPED, inside(from), box, room, most);
    },
  });

  function down(event) {
    if (event.button !== 0 || taking) return;
    const { left, top } = stage.getBoundingClientRect();
    corner = { x: left, y: top };
    stage.setPointerCapture(event.pointerId);
    eased = false;
    touch.down(event);
  }

  function up(event) {
    thrown = undefined;
    touch.up(event);
    letGo(swiped(pull, thrown));
  }

  function letGo(to) {
    if (!pull.x && !pull.y) return;
    if (to === "close") return end();
    if (to && step(to)) return;
    eased = true;
    pull = { x: 0, y: 0 };
  }

  function onwheel(event) {
    event.preventDefault();
    if (!box) return;
    const { left, top } = stage.getBoundingClientRect();
    eased = false;
    view = zoomed(view, turned(event), { x: event.clientX - left, y: event.clientY - top }, box, room, most);
  }

  function goIn() {
    if (!box) return;
    eased = true;
    view = view.scale > 1 ? WHOLE : closeTo(face.box, box, room, most);
  }

  function onkeydown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat && !event.key.startsWith("Arrow")) return;
    const key = event.key.toLowerCase();
    if (key === "arrowleft") step(-1);
    else if (key === "arrowright") step(1);
    else if (key === "y") say(true);
    else if (key === "n") say(false);
    else return;
    event.preventDefault();
  }

  // The finger that held a face is still down when this opens, and lifting it is a click on whatever
  // is then under it, which may be an answer.
  let begun = false;
  function unasked(event) {
    if (begun || event.detail === 0) return; // or by the keyboard
    event.preventDefault();
    event.stopPropagation();
  }

  let dialog = $state(null);
  onMount(() => {
    dialog.showModal();
    dialog.focus();
    const off = onBack(end);
    return () => {
      clearTimeout(timer);
      off();
    };
  });
</script>

<!-- On the window, as an arrow that has come to the end no longer has the focus, nor has anything here. -->
<svelte:window {onkeydown} />

{#snippet cross()}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></svg>{/snippet}

<dialog
  bind:this={dialog}
  aria-label={ask}
  tabindex="-1"
  onpointerdowncapture={() => (begun = true)}
  onclickcapture={unasked}
  onclose={end}
  oncancel={(event) => {
    event.preventDefault();
    if (view.scale > 1) goIn();
    else end();
  }}
>
  <header>
    <button class="round" title="Close (Esc)" aria-label="Close" onclick={end}>{@render cross()}</button>
    <span aria-live="polite">{count(index + 1)} of {count(faces.length)}</span>
  </header>

  <div class="middle">
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="stage"
      class:eased={eased && !calm()}
      bind:this={stage}
      bind:clientWidth={width}
      bind:clientHeight={height}
      onpointerdown={down}
      onpointermove={(event) => touch.move(event)}
      onpointerup={up}
      onpointercancel={(event) => (touch.cancel(event), letGo(0))}
      {onwheel}
    >
      {#key face.id}
        <div class="place" in:fly={{ x: 56 * way, duration: calm() ? 0 : 180 }}>
          <div
            class="photo"
            style:left="{box?.x ?? 0}px"
            style:top="{box?.y ?? 0}px"
            style:width="{box?.w ?? 0}px"
            style:height="{box?.h ?? 0}px"
            style:transform="translate({view.x + pull.x}px, {view.y + pull.y}px) scale({view.scale})"
          >
            <img
              src={thumb(face.s)}
              alt="Everything around this face"
              draggable="false"
              onload={shaped}
            />
            {#if box}
              <img class="over" class:here={clear} src={large(face.s, longest)} alt="" draggable="false" onload={({ currentTarget: img }) => /** @type {any} */ (img).isConnected && (clear = true)} />
              {#if sharp}
                <img class="over" src={full(face.s)} alt="" draggable="false" onload={({ currentTarget: img }) => /** @type {any} */ (img).classList.add("here")} />
              {/if}
              {#if face.box}<Ring box={face.box} w={box.w} h={box.h} scale={view.scale} />{/if}
            {/if}
          </div>
        </div>
      {/key}
    </div>
    <button class="round turn" title="Before (←)" aria-label="The one before" disabled={index === 0} onclick={() => step(-1)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>
    </button>
    <button class="round turn next" title="Next (→)" aria-label="The next one" disabled={index === faces.length - 1} onclick={() => step(1)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7" /></svg>
    </button>
  </div>

  <footer>
    <div class="ask">
      <button class="face" disabled={!face.box} title={face.box ? "Go in to this face" : null} aria-label="Go in to this face" onclick={goIn}>
        <img src="/f/{face.id}" alt="" draggable="false" />
        <span>This photo</span>
      </button>
      <strong>{ask}</strong>
      {#if known && known.id !== face.id}
        <div class="face">
          <img src="/f/{known.id}" alt="" draggable="false" />
          <span>{known.name}</span>
        </div>
      {:else}
        <div class="face"></div>
      {/if}
    </div>
    <div class="answers">
      <button class="no" title="No (N)" aria-pressed={answer === false} onclick={() => say(false)}>{@render cross()}No</button>
      <button class="yes" title="Yes (Y)" aria-pressed={answer === true} onclick={() => say(true)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.7 4.7L19 7.5" /></svg>Yes
      </button>
    </div>
  </footer>
</dialog>

<style>
  dialog {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: env(safe-area-inset-top, 0px) 0 env(safe-area-inset-bottom, 0px);
    overflow: hidden;
    color: var(--text);
    background: var(--bg);
    border: 0;
    outline: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }

  dialog[open] {
    display: flex;
    flex-direction: column;
    animation: appear 160ms var(--ease);
  }

  @keyframes appear {
    from {
      opacity: 0;
    }
  }

  header {
    display: grid;
    grid-template-columns: 44px 1fr 44px;
    align-items: center;
    padding: 6px;
    text-align: center;
    font-variant-numeric: tabular-nums;
    color: var(--text-2);
  }

  svg {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .round {
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: none;
  }

  .middle {
    position: relative;
    flex: 1;
    min-height: 0;
  }

  .stage {
    position: absolute;
    inset: 0;
    overflow: hidden;
    touch-action: none;
  }

  .place {
    position: absolute;
    inset: 0;
  }

  .photo {
    position: absolute;
    background: var(--tile-empty);
  }

  .eased .photo {
    transition: transform 220ms var(--ease);
  }

  .photo img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .photo .over {
    opacity: 0;
  }

  .photo .over:global(.here) {
    opacity: 1;
  }

  /* With a mouse. A finger pulls the photograph instead. */
  .turn {
    display: none;
  }

  footer {
    display: flex;
    flex-direction: column;
    gap: var(--s-3);
    padding: var(--s-3) var(--s-4) var(--s-4);
  }

  .ask {
    display: grid;
    grid-template-columns: 72px minmax(0, 1fr) 72px;
    align-items: center;
    gap: var(--s-2);
  }

  .ask strong {
    overflow-wrap: anywhere;
    text-align: center;
    font-size: var(--fs-500);
    line-height: var(--lh-tight);
    text-wrap: balance;
  }

  .face,
  .face:hover:not(:disabled) {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    min-width: 0;
    padding: 0;
    border: 0;
    font: var(--fs-100) / 1.2 var(--font);
    color: var(--text-2);
    background: none;
  }

  .face:disabled {
    opacity: 1;
  }

  .face img {
    width: 64px;
    height: 64px;
    object-fit: cover;
    border-radius: 16px;
    background: var(--tile-empty);
  }

  .face span {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .answers {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--s-2);
  }

  .answers button {
    min-height: 54px;
    border-radius: var(--r-pill);
    font-size: var(--fs-400);
    font-weight: 600;
    touch-action: manipulation;
  }

  .no svg {
    color: var(--drop);
  }

  .yes svg {
    color: var(--keep);
  }

  .answers [aria-pressed="true"],
  .answers [aria-pressed="true"]:hover:not(:disabled) {
    border-color: transparent;
    color: #fff;
    background: var(--drop);
  }

  .answers .yes[aria-pressed="true"],
  .answers .yes[aria-pressed="true"]:hover:not(:disabled) {
    background: var(--keep);
  }

  .answers [aria-pressed="true"] svg {
    color: inherit;
  }

  /* Side by side where there is the width for it: a computer, and a phone on its side. */
  @media (min-width: 640px) {
    footer {
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: var(--s-6);
    }

    .ask {
      grid-template-columns: 72px minmax(0, auto) 72px;
      gap: var(--s-4);
    }

    .answers {
      grid-template-columns: 132px 132px;
    }
  }

  @media (max-height: 480px) {
    header {
      position: absolute;
      z-index: 1;
      left: 0;
      grid-template-columns: 44px auto;
    }

    footer {
      padding: var(--s-2) var(--s-4);
    }

    .face img {
      width: 44px;
      height: 44px;
      border-radius: 12px;
    }

    .answers button {
      min-height: 46px;
    }
  }

  @media (hover: hover) and (min-width: 640px) {
    .stage {
      inset: 0 72px;
    }

    .turn {
      display: inline-flex;
      position: absolute;
      top: calc(50% - 22px);
      left: 14px;
    }

    .next {
      left: auto;
      right: 14px;
    }

    .turn:disabled {
      opacity: 0.2;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    dialog[open] {
      animation: none;
    }
  }
</style>
