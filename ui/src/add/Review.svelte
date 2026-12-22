<script>
  // Everything new, in the order it was taken. It all starts as kept: this page is for
  // taking things out. Each decision is sent as it is made, so there is nothing to save.
  import { onMount, tick } from "svelte";
  import { bytes, count } from "../lib/api.js";
  import { refract } from "../lib/glass.js";
  import ContextMenu from "../lib/ContextMenu.svelte";
  import { heading, imports, things } from "./api.js";
  import Ask from "./Ask.svelte";
  import { bestOf, groupsOf, inView, lay, move, VIEWS } from "./review.js";
  import Shot from "./Shot.svelte";
  import TopBar from "./TopBar.svelte";
  import Viewer from "./Viewer.svelte";

  let { batch, onadd, oncancel, error = "" } = $props();

  const NEAR = 900; // pixels drawn past each edge of the window

  let shots = $state.raw([]);
  let kept = $state({});
  let loaded = $state(false);
  let failed = $state("");
  let view = $state("all");
  // Chosen with the view and then left alone, so a photograph never vanishes on a key press.
  let members = $state.raw([]);
  let cursor = $state(0);
  let moved = $state(false); // no ring until a key has been used
  let large = $state(false);
  let asking = $state(""); // "add", "cancel" or "keys"
  let undos = $state.raw([]);
  let menu = $state.raw(null); // `{x, y, shot}` under a right click

  let width = $state(0);
  let scroll = $state(0);
  let tall = $state(800);
  let head = $state(56);

  const groups = $derived(groupsOf(shots));
  const best = $derived(
    new Set([...groups.values()].filter((group) => group.length > 1).map((group) => bestOf(group).s)),
  );
  const plan = $derived(lay(members, width));
  const rows = $derived(
    plan.rows.filter((row) => row.top + row.height > scroll - NEAR && row.top < scroll + tall + NEAR),
  );
  const totals = $derived.by(() => {
    const sum = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const shot of shots) {
      if (kept[shot.s]) {
        sum.keeping += 1;
        sum.bytes += shot.bytes;
        if (shot.k === "video") sum.videos += 1;
      } else if (!shot.old) sum.discarding += 1;
    }
    return sum;
  });
  const keeping = $derived(things(totals.keeping - totals.videos, totals.videos));
  const tallies = $derived(
    Object.keys(VIEWS).map((key) => [key, inView(key, shots, kept).length]),
  );

  async function load() {
    try {
      shots = (await imports.shots()).shots;
      kept = Object.fromEntries(shots.map((shot) => [shot.s, shot.keep]));
      show(view);
      loaded = true;
    } catch (err) {
      failed = err.message;
    }
  }
  onMount(load);

  function show(next) {
    view = next;
    members = inView(next, shots, kept);
    cursor = 0;
    moved = false;
    scrollTo(0, 0);
  }

  // One at a time and in order, so an undo cannot overtake what it undoes.
  let queue = Promise.resolve();
  function send(changes) {
    for (const [shot, keep] of changes) kept[shot] = keep;
    queue = queue.then(async () => {
      try {
        for (const keep of [true, false]) {
          const named = changes.filter((change) => change[1] === keep).map((change) => change[0]);
          if (named.length) await imports.choose(keep ? "keep" : "discard", named);
        }
        failed = "";
      } catch (err) {
        await load(); // what the server has, not what was hoped for
        failed = `That was not saved. ${err.message}`;
      }
    });
  }

  /** `wanted` is a list of `[shot, keep]`. */
  function decide(wanted) {
    const changes = wanted.filter(([shot, keep]) => kept[shot.s] !== keep).map(([shot, keep]) => [shot.s, keep]);
    if (!changes.length) return false;
    undos = [...undos, changes.map(([shot, keep]) => [shot, !keep])];
    send(changes);
    return true;
  }

  function undo() {
    const last = undos.at(-1);
    if (!last) return;
    undos = undos.slice(0, -1);
    send(last);
    const at = members.findIndex((shot) => shot.s === last[0][0]);
    if (at >= 0) go(at);
  }

  const all = (g, keep) => decide(groups.get(g).map((shot) => [shot, keep]));
  function onlyBest(g) {
    const winner = bestOf(groups.get(g));
    decide(groups.get(g).map((shot) => [shot, shot === winner]));
  }

  function actionsOn(shot) {
    const one = [
      { label: "Open", run: () => (large = true) },
      { label: kept[shot.s] ? "Discard" : "Keep", run: () => decide([[shot, !kept[shot.s]]]) },
    ];
    if (groups.get(shot.g).length < 2) return one;
    return [
      ...one,
      { label: "Keep only the best alike", run: () => onlyBest(shot.g) },
      { label: "Keep all alike", run: () => all(shot.g, true) },
      { label: "Discard all alike", run: () => all(shot.g, false) },
    ];
  }

  async function go(index) {
    cursor = Math.min(Math.max(index, 0), members.length - 1);
    moved = true;
    await tick();
    const row = plan.rows.find((line) => line.tiles?.some((tile) => tile.index === cursor));
    if (!row) return;
    const top = head + 30;
    if (row.top < scrollY) scrollTo({ top: row.top - 12 });
    else if (row.top + row.height + top > scrollY + innerHeight - 90) {
      scrollTo({ top: row.top + row.height + top - innerHeight + 90 });
    }
  }

  function press(event) {
    if (asking || menu || !members.length || event.altKey || event.metaKey) return;
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    const shot = members[cursor];
    if (event.ctrlKey) {
      if (key !== "z") return;
      undo();
    } else if (key.startsWith("Arrow")) {
      if (large && (key === "ArrowUp" || key === "ArrowDown")) return;
      if (!moved && !large) go(firstOnScreen());
      else go(move(plan.rows, cursor, key));
    } else if (key === "Enter" || key === " ") {
      if (event.target.closest?.("button, a") && !large) return;
      large = !large;
      moved = true;
    } else if (key === "Escape") large = false;
    else if (key === "?") asking = "keys";
    else if (key === "u") undo();
    else if (key === "a") all(shot.g, true);
    else if (key === "b") onlyBest(shot.g);
    else if (key === "k") decide([[shot, true]]);
    else if ((key === "x" || key === "Delete") && event.shiftKey) all(shot.g, false);
    else if (key === "x" || key === "Delete") {
      const out = kept[shot.s];
      decide([[shot, !out]]);
      if (out && large) go(cursor + 1);
    } else return;
    event.preventDefault();
  }

  function countOf(indices) {
    const videos = indices.filter((index) => members[index].k === "video").length;
    return things(indices.length - videos, videos);
  }

  function firstOnScreen() {
    const row = plan.rows.find((line) => line.tiles?.some((t) => t.index !== undefined) && line.top >= scrollY);
    return row?.tiles.find((t) => t.index !== undefined).index ?? 0;
  }

  const label = (panel) => {
    const twin = groups.get(panel.g).some((shot) => shot.twin);
    if (panel.size === 1) return "Like one you have";
    return `${panel.size} alike${twin ? ", and like one you have" : ""}`;
  };
</script>

<svelte:window bind:scrollY={scroll} bind:innerHeight={tall} onkeydown={press} />

<TopBar wide bind:height={head}>
  {#each tallies as [key, size] (key)}
    {#if size || key === "all" || key === view}
      <button class="menu" class:on={view === key} onclick={() => show(key)}>
        {VIEWS[key].label} <span class="size">{count(size)}</span>
      </button>
    {/if}
  {/each}
</TopBar>

<main style:padding-top="{head + 30}px">
  <div class="canvas" bind:clientWidth={width} style:height="{plan.height}px">
    {#each rows as row (row.top)}
      {#if row.tiles}
        <div class="row" style:top="{row.top}px" style:height="{row.height}px">
          {#each row.panels as panel (panel.x)}
            <div class="panel" style:left="{panel.x}px" style:width="{panel.w}px" style:height="{panel.h}px">
              {#if panel.label}
                <span class="label">{label(panel)}</span>
                {#if panel.size > 1}
                  <button onclick={() => onlyBest(panel.g)}>Keep best</button>
                  <button onclick={() => all(panel.g, true)}>Keep all</button>
                  <button onclick={() => all(panel.g, false)}>Discard all</button>
                {/if}
              {/if}
            </div>
          {/each}
          {#each row.tiles as box (box.twin ? `twin ${box.x}` : members[box.index].s)}
            {#if box.twin}
              <figure style:left="{box.x}px" style:top="{box.y}px" style:width="{box.w}px" style:height="{box.h}px">
                <img src="/t/{box.twin.s}.webp" alt="" draggable="false" />
                <figcaption>In your library</figcaption>
              </figure>
            {:else}
              {@const shot = members[box.index]}
              <Shot
                {shot}
                {box}
                kept={kept[shot.s]}
                best={best.has(shot.s)}
                focused={moved && cursor === box.index}
                onopen={() => {
                  cursor = box.index;
                  large = true;
                }}
                onflip={() => decide([[shot, !kept[shot.s]]])}
                onmenu={(event) => {
                  event.preventDefault();
                  cursor = box.index;
                  menu = { x: event.clientX, y: event.clientY, shot };
                }}
              />
            {/if}
          {/each}
        </div>
      {:else}
        <h2 style:top="{row.top}px">
          {heading(row.day)}
          <span>{countOf(row.indices)}</span>
        </h2>
      {/if}
    {/each}
  </div>
  {#if loaded && !members.length}
    <p class="empty">
      {view === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now."}
    </p>
  {/if}
</main>

<div class="tray">
  {#if failed || error}<p class="error" role="alert">{failed || error}</p>{/if}
  <div class="glass popover bar" use:refract>
    <p class="tally" aria-live="polite">
      Keeping <strong>{count(totals.keeping)}</strong>
      <span class="dot">·</span>
      Discarding <strong class:some={totals.discarding}>{count(totals.discarding)}</strong>
    </p>
    <button class="menu" onclick={undo} disabled={!undos.length}>Undo</button>
    <button class="menu" onclick={() => (asking = "keys")}>Keys</button>
    <button class="menu" onclick={() => (asking = "cancel")}>Cancel import</button>
    <button class="menu go" onclick={() => (asking = "add")} disabled={!loaded}>
      {keeping ? `Add ${keeping}` : "Finish"}
    </button>
  </div>
</div>

{#if menu}
  <ContextMenu x={menu.x} y={menu.y} items={actionsOn(menu.shot)} onclose={() => (menu = null)} />
{/if}

{#if large && members[cursor]}
  <Viewer
    {members}
    index={cursor}
    {kept}
    best={best.has(members[cursor].s)}
    groupSize={groups.get(members[cursor].g).length}
    ongo={(by) => go(cursor + by)}
    onflip={() => decide([[members[cursor], !kept[members[cursor].s]]])}
    onbest={() => onlyBest(members[cursor].g)}
    onclose={() => (large = false)}
  />
{/if}

{#if asking === "add"}
  <Ask
    title={keeping ? `Add ${keeping}?` : "Finish without adding any?"}
    yes={keeping ? "Add to library" : "Finish"}
    onno={() => (asking = "")}
    onyes={async () => {
      asking = "";
      await queue;
      onadd();
    }}
  >
    <p>
      {#if keeping}{bytes(totals.bytes)} will be copied into the library.{/if}
      {#if totals.discarding}
        The {count(totals.discarding)} discarded will be remembered as turned down.
      {/if}
      Nothing in <span class="mono">{batch.source}</span> is changed.
    </p>
  </Ask>
{:else if asking === "cancel"}
  <Ask title="Cancel this import?" yes="Cancel import" onno={() => (asking = "")} onyes={oncancel}>
    <p>What you decided here is forgotten. The library and the photos stay as they are.</p>
  </Ask>
{:else if asking === "keys"}
  <Ask title="Keys" yes="Got it" back={false} onno={() => (asking = "")} onyes={() => (asking = "")}>
    <dl>
      {#each [["Arrows", "move"], ["Enter", "open or close the large view"], ["X", "discard, or take it back"], ["K", "keep"], ["B", "keep only the best of the look-alikes"], ["A", "keep all of the look-alikes"], ["Shift X", "discard all of the look-alikes"], ["U", "undo"]] as [key, does] (key)}
        <dt>{#each key.split(" ") as cap (cap)}<kbd>{cap}</kbd>{/each}</dt>
        <dd>{does}</dd>
      {/each}
    </dl>
  </Ask>
{/if}

<style>
  main {
    padding-inline: var(--page-inset);
    padding-bottom: 110px;
  }

  .canvas {
    position: relative;
  }

  .row {
    position: absolute;
    left: 0;
    right: 0;
  }

  h2 {
    position: absolute;
    left: 2px;
    margin: 0;
    padding-top: 22px;
    font-size: var(--fs-400);
    font-weight: 600;
  }

  h2 span {
    margin-left: var(--s-2);
    font-size: var(--fs-300);
    font-weight: 400;
    color: var(--dim);
  }

  .panel {
    position: absolute;
    top: 0;
    display: flex;
    align-items: center;
    align-content: flex-start;
    gap: 2px;
    height: 38px;
    padding: 0 6px 0 12px;
    overflow: hidden;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 12px;
    white-space: nowrap;
  }

  .panel > * {
    align-self: flex-start;
    height: 36px;
    line-height: 36px;
  }

  .label {
    flex: 1;
    overflow: hidden;
    font-weight: 500;
    color: var(--text-2);
    text-overflow: ellipsis;
  }

  .panel button {
    height: 26px;
    min-height: 0;
    margin-top: 5px;
    padding: 0 9px;
    font-size: var(--fs-200);
    line-height: 26px;
    color: var(--text-2);
    background: none;
    border: 0;
    border-radius: var(--r-pill);
  }

  .panel button:hover {
    color: var(--text);
    background: var(--btn-hover);
  }

  figure {
    position: absolute;
    margin: 0;
    padding: 5px;
    border: 1.5px dashed var(--dim);
    border-radius: 6px;
  }

  figure img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 2px;
  }

  figcaption {
    position: absolute;
    left: 11px;
    bottom: 11px;
    padding: 3px 8px;
    font: 500 var(--fs-100) / 1.35 var(--font);
    color: #fff;
    background: rgba(12, 12, 16, 0.72);
    border-radius: var(--r-pill);
  }

  .size {
    font-variant-numeric: tabular-nums;
    opacity: 0.6;
  }

  .empty {
    padding: 18vh 0;
    text-align: center;
    color: var(--dim);
  }

  .tray {
    position: fixed;
    bottom: 18px;
    left: 50%;
    translate: -50% 0;
    z-index: 30;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--s-2);
  }

  .bar {
    display: flex;
    align-items: center;
    gap: var(--s-2);
    padding: 10px 10px 10px 22px;
    white-space: nowrap;
  }

  .tally {
    margin: 0 var(--s-4) 0 0;
    font-size: var(--fs-400);
  }

  .tally .some {
    color: var(--drop);
  }

  .dot {
    margin: 0 2px;
    opacity: 0.5;
  }

  .bar .go {
    min-height: 38px;
    padding: 0 var(--s-5);
    font-size: var(--fs-400);
  }

  .error {
    margin: 0;
    padding: var(--s-2) var(--s-4);
    color: #fff;
    background: #b23a24;
    border-radius: var(--r-pill);
  }

  dl {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: var(--s-2) var(--s-4);
    margin: 0;
  }

  dt {
    display: flex;
    gap: var(--s-1);
  }

  kbd {
    min-width: 24px;
    padding: 2px 7px;
    font: 500 var(--fs-200) / 1.5 var(--font);
    text-align: center;
    background: color-mix(in srgb, var(--glass-ink) 8%, transparent);
    border: 1px solid color-mix(in srgb, var(--glass-text) 22%, transparent);
    border-radius: 5px;
  }

  dd {
    margin: 0;
    color: color-mix(in srgb, var(--glass-text) 76%, transparent);
  }
</style>
