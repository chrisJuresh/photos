<script>
  // Whether the photograph zoomed into is as sharp as it gets: a ring that fills while the one at
  // its own size arrives, and a tick once it is here. In the corner of what is being looked at,
  // which on a phone is a part of the page and not the window.
  import { megapixels } from "./detail.js";
  import { refract } from "./glass.js";

  let {
    // "loading", "full", "most" where there is no larger one, or "failed"; null for nothing yet.
    state = null,
    share = null, // of it that is here, or null where nobody says
    pixels = 0,
    shown = false,
    // Where the browser's own zoom has gone to, and how far in.
    corner = { x: 0, y: 0 },
    pinch = 1,
  } = $props();

  const ROUND = 2 * Math.PI * 7;
  const here = $derived(state === "full" || state === "most");
  const words = $derived(
    { loading: "Loading full size", full: "Full size", most: "Largest available", failed: "Full size didn't load" }[state] ?? "",
  );
</script>

<div class="corner" style:transform="translate({corner.x}px, {corner.y}px) scale({1 / pinch})">
  <div class="glass detail" class:shown class:here use:refract role="status">
    {#if shown}
      <svg class:spins={state === "loading" && share === null} viewBox="0 0 18 18" aria-hidden="true">
        <circle class="track" cx="9" cy="9" r="7" />
        {#if state !== "failed"}
          <circle
            class="done"
            cx="9"
            cy="9"
            r="7"
            stroke-dasharray={ROUND}
            style:stroke-dashoffset={ROUND * (1 - (here ? 1 : (share ?? 0.25)))}
          />
        {/if}
        {#if here}<path class="check" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4" />{/if}
        {#if state === "failed"}<path d="M9 5.6v4M9 12.1v.1" />{/if}
      </svg>
      <span>{words}</span>
      {#if state === "full"}<span class="n">{megapixels(pixels)}</span>{/if}
    {/if}
  </div>
</div>

<style>
  .corner {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2; /* over a photograph zoomed into, as the arrows are */
    transform-origin: 0 0;
    pointer-events: none;
  }

  /* As far from its corner as the close button is from the other, and level with it. */
  .detail {
    --glass-radius: var(--r-pill);
    position: absolute;
    top: calc(20px + env(safe-area-inset-top, 0px));
    left: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
    height: 32px;
    padding: 0 13px 0 8px;
    font-size: var(--fs-200);
    font-weight: 550;
    white-space: nowrap;
    background-color: var(--glass-ctl);
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 260ms ease,
      visibility 260ms;
  }

  .detail.shown {
    opacity: 1;
    visibility: visible;
  }

  /* One that is here in a moment goes straight to its tick. */
  .detail.shown:not(.here) {
    transition-delay: 200ms;
  }

  .n {
    margin-left: -2px;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: color-mix(in srgb, var(--glass-text) 66%, transparent);
  }

  svg {
    flex: none;
    width: 18px;
    height: 18px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .track {
    opacity: 0.24;
  }

  .done {
    transform: rotate(-90deg);
    transform-origin: center;
    transition: stroke-dashoffset 240ms var(--ease);
  }

  .check {
    stroke-dasharray: 1;
    animation: draw 260ms var(--ease) 120ms backwards;
  }

  @keyframes draw {
    from {
      stroke-dashoffset: 1;
    }
  }

  .spins {
    animation: spin 1.1s linear infinite;
  }

  @keyframes spin {
    to {
      rotate: 1turn;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .spins,
    .check {
      animation: none;
    }

    .detail,
    .done {
      transition: none;
    }
  }
</style>
