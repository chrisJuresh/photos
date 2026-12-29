<script>
  // Everything new, in the order it was taken. It all starts as kept: this page is for
  // taking things out. Each decision is sent as it is made, so there is nothing to save.
  import { onMount, tick } from "svelte";
  import { bytes, count } from "../lib/api.js";
  import { refract } from "../lib/glass.js";
  import ContextMenu from "../lib/ContextMenu.svelte";
  import { heading, imports, shortPath, things } from "./api.js";
  import Ask from "./Ask.svelte";
  import { apart, bestOf, groupsOf, inView, lay, leap, move, VIEWS } from "./review.js";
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
  let cursor = $state(0); // what a key acts on
  let ring = $state(false); // drawn round it once a key has been used
  let aimed = false; // whether the pointer or a key has chosen it yet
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
    Object.keys(VIEWS).map((key) => [
      key,
      shots.reduce((sum, shot) => sum + (VIEWS[key].has(shot, groups, kept) ? 1 : 0), 0),
    ]),
  );

  async function load() {
    try {
      shots = apart((await imports.shots()).shots);
      kept = Object.fromEntries(shots.map((shot) => [shot.s, shot.keep]));
      if (loaded) members = inView(view, shots, kept);
      else await show(places.view ?? view);
      loaded = true;
    } catch (err) {
      failed = err.message;
    }
  }

  // How far down each view was left, so that looking at another, or at the library, does
  // not lose the place in a long card.
  const PLACES = "photos.import.places";
  let places = {};
  const leave = () => {
    if (!loaded) return;
    places = { ...places, of: batch.created_at, view, [view]: scrollY };
    sessionStorage.setItem(PLACES, JSON.stringify(places));
  };
  onMount(() => {
    const saved = JSON.parse(sessionStorage.getItem(PLACES) ?? "{}");
    if (saved.of === batch.created_at) places = saved;
    load();
  });

  async function show(next) {
    leave();
    const top = next === view && loaded ? 0 : (places[next] ?? 0);
    view = next;
    members = inView(next, shots, kept, groups);
    cursor = 0;
    ring = aimed = false;
    await tick();
    scrollTo(0, top);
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
    if (large && members.includes(winner)) go(members.indexOf(winner));
  }

  function open(index) {
    cursor = index;
    aimed = large = true;
  }

  function actionsOn(shot) {
    const one = [
      { label: "Open", run: () => open(members.indexOf(shot)) },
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
    ring = aimed = true;
    if (!large) /** @type {HTMLElement} */ (document.activeElement)?.blur(); // one place at a time
    await tick();
    const row = rowOf(cursor);
    if (!row) return;
    const top = head + 30;
    if (row.top < scrollY) scrollTo({ top: row.top - 12 });
    else if (row.top + row.height + top > scrollY + innerHeight - 90) {
      scrollTo({ top: row.top + row.height + top - innerHeight + 90 });
    }
  }

  const rowOf = (index) => plan.rows.find((line) => line.tiles?.some((tile) => tile.index === index));

  /** Whether a key would act on something that can be seen. */
  function seen() {
    const row = rowOf(cursor);
    const top = row && row.top + head + 30 - scrollY;
    return aimed && row && top + row.height > head && top < innerHeight;
  }

  /** The photograph pointed at is the one the keys mean, until an arrow moves on from it. A
   * page scrolling under a still pointer is not pointing. */
  function point(event) {
    if (!event.movementX && !event.movementY) return;
    const shot = event.target.closest("[data-shot]");
    if (!shot) return;
    cursor = Number(shot.dataset.at);
    aimed = true;
    ring = false;
  }

  function press(event) {
    if (asking || menu || !members.length || event.altKey || event.metaKey) return;
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    const shot = members[cursor];
    if (event.ctrlKey) {
      if (key !== "z") return;
      undo();
    } else if (key === "Escape") large = false;
    else if (key === "?") asking = "keys";
    else if (key === "u") undo();
    else if ((key === "Enter" || key === " ") && event.target.closest?.("button:focus-visible:not([data-shot] *)")) {
      return; // the button it is on
    } else if (!KEYS.has(key)) return;
    else if (!large && !seen()) go(firstOnScreen());
    else if (large && (key === "ArrowUp" || key === "ArrowDown")) {
      go(leap(members, cursor, key === "ArrowDown" ? 1 : -1));
    } else if (key.startsWith("Arrow")) go(move(plan.rows, cursor, key));
    else if (key === "Enter" || key === " ") {
      large = !large;
      ring = true;
    }
    else if (key === "a") all(shot.g, true);
    else if (key === "b") onlyBest(shot.g);
    else if (key === "k") decide([[shot, true]]);
    else if ((key === "x" || key === "Delete") && event.shiftKey) all(shot.g, false);
    else if (key === "x" || key === "Delete") {
      const out = kept[shot.s];
      decide([[shot, !out]]);
      if (out && large) go(cursor + 1);
    }
    if (!large && !event.ctrlKey && key.length === 1) ring = aimed;
    event.preventDefault();
  }
  const KEYS = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter", " ", "a", "b", "k", "x", "Delete"]);

  function countOf(indices) {
    const videos = indices.filter((index) => members[index].k === "video").length;
    return things(indices.length - videos, videos);
  }

  function firstOnScreen() {
    const row = plan.rows.find((line) => line.tiles?.some((t) => t.index !== undefined) && line.top >= scrollY);
    return row?.tiles.find((t) => t.index !== undefined).index ?? 0;
  }

  /** What a panel says of its look-alikes, and which of its buttons would change nothing. */
  function about(panel) {
    const group = groups.get(panel.g);
    const keeping = group.filter((shot) => kept[shot.s]);
    const some = panel.size < group.length ? `${panel.size} of ${group.length} alike` : `${group.length} alike`;
    return {
      several: group.length > 1,
      says: group.length > 1 ? some : "Like one you have",
      twin: group.length > 1 && group.some((shot) => shot.twin) ? "and like one you have" : "",
      keeping: keeping.length < group.length ? `keeping ${keeping.length ? count(keeping.length) : "none"}` : "",
      best: keeping.length === 1 && keeping[0] === bestOf(group),
      all: keeping.length === group.length,
      none: !keeping.length,
    };
  }
</script>

<svelte:window bind:scrollY={scroll} bind:innerHeight={tall} onkeydown={press} onpagehide={leave} />

<TopBar wide bind:height={head}>
  {#each tallies as [key, size] (key)}
    {#if size || key === "all" || key === view}
      <button class="menu" class:on={view === key} aria-pressed={view === key} onclick={() => show(key)}>
        {VIEWS[key].label} <span class="size">{count(size)}</span>
      </button>
    {/if}
  {/each}
</TopBar>

<main style:padding-top="{head + 30}px">
  <div class="canvas" role="presentation" onpointermove={point} bind:clientWidth={width} style:height="{plan.height}px">
    {#each rows as row (row.top)}
      {#if row.tiles}
        <div class="row" style:top="{row.top}px" style:height="{row.height}px">
          {#each row.panels as panel (panel.x)}
            <div
              class="panel"
              class:first={panel.label}
              class:last={panel.last}
              style:left="{panel.x}px"
              style:width="{panel.w}px"
              style:height="{panel.h}px"
            >
              {#if panel.label}
                {@const group = about(panel)}
                <span class="label">
                  <strong>{group.says}</strong>
                  {#if panel.w > 480}{[group.twin, group.keeping].filter(Boolean).join(", ")}{/if}
                </span>
                {#if group.several}
                  <button
                    class="best"
                    title="Keep the sharpest and best exposed, and discard the rest (B)"
                    disabled={group.best}
                    onclick={() => onlyBest(panel.g)}>Keep best</button
                  >
                  <button title="Keep all (A)" disabled={group.all} onclick={() => all(panel.g, true)}>Keep all</button>
                  <button title="Discard all (Shift X)" disabled={group.none} onclick={() => all(panel.g, false)}
                    >Discard all</button
                  >
                {/if}
              {/if}
            </div>
          {/each}
          {#each row.tiles as box (box.twin ? `twin ${box.x}` : members[box.index].s)}
            {#if box.twin}
              <figure style:left="{box.x}px" style:top="{box.y}px" style:width="{box.w}px" style:height="{box.h}px">
                <img src="/t/{box.twin.s}.webp?now" alt="" draggable="false" />
                <figcaption>In your library</figcaption>
              </figure>
            {:else}
              {@const shot = members[box.index]}
              <Shot
                {shot}
                {box}
                kept={kept[shot.s]}
                best={best.has(shot.s)}
                focused={ring && cursor === box.index}
                onopen={() => open(box.index)}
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

{#if loaded || failed}
<div class="tray">
  {#if failed || error}<p class="error" role="alert">{failed || error}</p>{/if}
  <div class="glass popover bar" use:refract>
    <p class="tally" aria-live="polite" style:--digits="{count(shots.length).length}ch">
      Keeping <strong>{count(totals.keeping)}</strong>
      <span class="dot">·</span>
      Discarding <strong class:some={totals.discarding}>{count(totals.discarding)}</strong>
    </p>
    <button class="menu plain" onclick={() => (asking = "cancel")}>Cancel import</button>
    <button class="menu plain" title="Keyboard shortcuts (?)" onclick={() => (asking = "keys")}>Keys</button>
    <button class="menu" title="Undo (U)" onclick={undo} disabled={!undos.length}>Undo</button>
    <button class="menu go" onclick={() => (asking = "add")} disabled={!loaded}>
      {keeping ? `Add ${keeping}` : "Finish"}
    </button>
  </div>
</div>
{/if}

{#if menu}
  <ContextMenu x={menu.x} y={menu.y} items={actionsOn(menu.shot)} onclose={() => (menu = null)} />
{/if}

{#if large && members[cursor]}
  {@const group = groups.get(members[cursor].g)}
  <Viewer
    {members}
    index={cursor}
    {kept}
    best={best.has(members[cursor].s)}
    {group}
    ongo={(by) => go(cursor + by)}
    onflip={() => decide([[members[cursor], !kept[members[cursor].s]]])}
    onbest={() => onlyBest(members[cursor].g)}
    onclose={() => (large = false)}
  />
{/if}

{#if asking === "add"}
  <Ask
    title={keeping ? `Add ${keeping}?` : "Finish without adding any?"}
    yes={keeping ? `Add ${keeping}` : "Finish"}
    onno={() => (asking = "")}
    onyes={async () => {
      asking = "";
      await queue;
      onadd();
    }}
  >
    <ul>
      {#if keeping}<li>{bytes(totals.bytes)} will be copied into the library.</li>{/if}
      {#if totals.discarding}
        <li>The {count(totals.discarding)} discarded will be remembered as turned down.</li>
      {/if}
      <li>Nothing in <span title={batch.source}>{shortPath(batch.source)}</span> is changed.</li>
    </ul>
  </Ask>
{:else if asking === "cancel"}
  <Ask title="Cancel this import?" yes="Cancel import" lasting onno={() => (asking = "")} onyes={oncancel}>
    <p>What you decided here is forgotten. The library and the photos stay as they are.</p>
  </Ask>
{:else if asking === "keys"}
  <Ask title="Keys" yes="Got it" no="" onno={() => (asking = "")} onyes={() => (asking = "")}>
    <dl>
      {#each [["Arrows", "move"], ["Enter", "open or close the large view"], ["↑ ↓", "in the large view, the last or next set of look-alikes"], ["X", "discard, or take it back"], ["K", "keep"], ["B", "keep only the best of the look-alikes"], ["A", "keep all of the look-alikes"], ["Shift X", "discard all of the look-alikes"], ["U", "undo"]] as [key, does] (key)}
        <dt>{#each key.split(" ") as cap (cap)}<kbd>{cap}</kbd>{/each}</dt>
        <dd>{does}</dd>
      {/each}
    </dl>
    <p class="hint">They act on the photo you are pointing at, or the one with the ring.</p>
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
    gap: var(--s-1);
    padding: 0 6px 0 12px;
    overflow: hidden;
    background: var(--panel);
    border: solid var(--line);
    border-width: 0 1px;
    white-space: nowrap;
  }

  /* A group too long for one row is one panel all the same, drawn a row at a time. */
  .panel.first {
    border-top-width: 1px;
    border-top-left-radius: var(--r-3);
    border-top-right-radius: var(--r-3);
  }

  .panel.last {
    border-bottom-width: 1px;
    border-bottom-left-radius: var(--r-3);
    border-bottom-right-radius: var(--r-3);
  }

  .panel > * {
    align-self: flex-start;
    height: 40px;
    line-height: 40px;
  }

  .label {
    flex: 1;
    overflow: hidden;
    font-variant-numeric: tabular-nums;
    color: var(--text-2);
    text-overflow: ellipsis;
  }

  .label strong {
    margin-right: var(--s-1);
    font-weight: 600;
    color: var(--text);
  }

  .panel button {
    height: 30px;
    margin-top: 5px;
    padding: 0 var(--s-3);
    font-size: var(--fs-200);
    line-height: 1;
    color: var(--text-2);
    background: none;
    border-color: transparent;
    border-radius: var(--r-pill);
  }

  .panel button.best {
    color: var(--text);
    background: var(--raised);
    border-color: var(--line-strong);
  }

  .panel button:hover:not(:disabled) {
    color: var(--text);
    background: var(--btn-hover);
  }

  .panel button:focus-visible {
    outline-offset: -2px;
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
    width: max-content;
    max-width: calc(100% - 2 * var(--page-inset));
  }

  .bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--s-2);
    padding: 10px 10px 10px 22px;
    white-space: nowrap;
  }

  .tally {
    margin: 0 var(--s-4) 0 0;
    font-size: var(--fs-400);
  }

  /* Room for the most it can say, so the buttons hold still while it counts. */
  .tally strong {
    display: inline-block;
    min-width: var(--digits);
  }

  .tally .some {
    color: var(--drop);
  }

  .dot {
    margin: 0 2px;
    opacity: 0.5;
  }

  .bar button {
    min-height: 38px;
    padding: 0 var(--s-4);
  }

  .bar .go {
    padding: 0 var(--s-5);
    font-size: var(--fs-400);
  }

  .glass.bar .plain {
    padding: 0 var(--s-3);
    font-weight: 400;
    color: color-mix(in srgb, var(--glass-text) 84%, transparent);
    background: none;
    border-color: transparent;
  }

  .glass.bar .plain:hover {
    color: var(--glass-text);
    background: color-mix(in srgb, var(--glass-ink) 10%, transparent);
  }

  .error {
    margin: 0;
    padding: var(--s-2) var(--s-4);
    color: #fff;
    background: #b23a24;
    border-radius: var(--r-pill);
  }

  ul {
    display: grid;
    gap: var(--s-1);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  ul,
  .hint {
    color: color-mix(in srgb, var(--glass-text) 80%, transparent);
  }

  .hint {
    margin: var(--s-4) 0 0;
    font-size: var(--fs-200);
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
