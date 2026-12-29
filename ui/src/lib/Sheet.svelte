<script>
  // A thin wrapper around sheet.js. Svelte owns this element's existence and
  // nothing inside it: every tile is created, recycled and positioned by the
  // imperative core, which is the code step 6 measured. `key` changing is the
  // signal to start over on a new predicate.
  import { onMount, untrack } from "svelte";
  import { createBearings } from "./bearings.js";
  import DatePane from "./DatePane.svelte";
  import { dayLabel, dateParts, heading } from "./day.js";
  import { TARGET_H } from "./layout.js";
  import { createSheet } from "./sheet.js";
  import { averageColour, thumbHashToDataURL } from "./thumbhash.js";
  import { hosted } from "./pictures.js";
  import { PHOTOS_ROOT, folderOf, isUnder } from "./screens.js";
  import { nameOf } from "./select.js";
  import { settled } from "./zoom.js";

  let {
    key = "",
    // How the stacks are made. Another one is the same photographs in other stacks, so the
    // sheet reads itself again where it is and does not start over.
    grouped = "",
    fetchPage,
    total = null,
    triage = false,
    // How stacks are drawn, one of `DECKS`' names; "plain" draws none.
    look = "plain",
    // How tall a row may be, which is how far in the grid is zoomed.
    tall = TARGET_H,
    // Whether this sheet has the window. An inactive one is hidden and keeps its place.
    active = true,
    // "newest" or "oldest" where the order is by capture time, so that a place in it is a
    // date. Null otherwise.
    dated = null,
    // Where their dates then go: "above" the days, "beside" them, or "off", which is also
    // without the years down the edge.
    dates = "above",
    // The saved rule set's `dir_under` excludes, lowercased. The folder chip is
    // drawn from them and not from its own state, so a folder excluded from
    // screen 6's table reddens the tiles in it too.
    excludedDirs = [],
    // Grid select mode: whether the tickboxes are shown at all, and the names of
    // the stacks that are selected. Owned by App, exactly as the rule set is — a
    // tile displays them and does not hold them, which is what lets a recycled
    // tile come back selected, and a name rather than a cover id is what lets one
    // come back selected under a different filter.
    selecting = false,
    selectedKeys = [],
    onActivate = () => {},
    // A right-click on a tile: `(item, tile, index, x, y)`.
    onMenu = null,
    // A day's heading, or the tick on it, was pressed: `(day, first index, whole)`.
    onDay = () => {},
    onOverride = async () => null,
    onExcludeFolder = () => {},
    onState = () => {},
    // The marquee, in three moments. `onSweepStart` is handed the tile the drag
    // pressed on — null on empty canvas — because that tile decides whether the
    // whole drag selects or deselects; `onSweepMove` every tile the box now
    // covers, which is a preview and a commit at once; `onSweepEnd` the release.
    onSweepStart = () => {},
    onSweepMove = () => {},
    onSweepEnd = () => {},
  } = $props();

  let canvas = $state(null);
  let sentinel = $state(null);
  let entry = $state(null);
  let instance = null;
  let started = "";
  let stacked = "";

  // Selectedness is looked up once per bind, so the set is built once per change
  // rather than scanned per tile — ~150 mounted tiles against a selected set that
  // is however long the reader made it.
  const lookup = $derived(new Set(selectedKeys));

  // The chip cycles through the three states an override can be in. `clear`
  // deletes the row rather than storing a third value, so "the rules decide
  // this one" stays the absence of a decision instead of becoming one.
  const NEXT = { null: "exclude", exclude: "include", include: "clear" };

  // The full path is 60-100 characters of which the last 40 identify the file.
  // Truncating in JS rather than with a bidi CSS trick, which mangles the
  // leading backslash of a Windows path.
  function shortPath(path) {
    const relative = path.toLowerCase().startsWith(PHOTOS_ROOT.toLowerCase())
      ? path.slice(PHOTOS_ROOT.length + 1)
      : path;
    return relative.length > 64 ? "…" + relative.slice(-64) : relative;
  }

  function extend(el) {
    const label = document.createElement("div");
    label.className = "tile-path";
    el.appendChild(label);
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.type = "button";
    el.appendChild(chip);
    // Constant, so it is set once per element ever created rather than on every
    // bind. Only the state and the title vary per item.
    const dir = document.createElement("button");
    dir.className = "dirchip";
    dir.type = "button";
    dir.textContent = "Exclude folder"; // read out; app.css draws the icon
    el.appendChild(dir);
  }

  function fill(el, item) {
    const label = el.querySelector(".tile-path");
    if (label) label.textContent = item.p ? shortPath(item.p) : "";
    const dir = el.querySelector(".dirchip");
    if (dir) {
      const folder = folderOf(item.p ?? "");
      const done = folder !== "" && isUnder(excludedDirs, folder);
      // Disabled rather than hidden when it is already excluded: the tile is
      // still there to be looked at, and the red chip is how you find out why.
      dir.hidden = folder === "";
      dir.disabled = done;
      dir.dataset.state = done ? "exclude" : "none";
      dir.title = done
        ? `Already excluded: ${folder}`
        : `Exclude everything in ${folder}, subfolders too`;
    }
    const chip = el.querySelector(".chip");
    if (chip) {
      chip.dataset.state = item.o || "none";
      chip.textContent =
        item.o === "exclude" ? "Excluded" : item.o === "include" ? "Kept" : "Exclude this file";
      chip.title =
        item.o === "exclude"
          ? "You excluded this file. Click to keep it"
          : item.o === "include"
            ? "You kept this file. Click to let the rules decide"
            : "The rules decide this file. Click to exclude it";
    }
  }

  const order = $derived(dates === "off" ? null : dated);
  const beside = $derived(dates === "beside");

  // ------------------------------------------------- finding the way around

  const bearings = createBearings();
  let behind = true; // the sheet may have rows `bearings` has not
  let ended = false;

  function takeBearings() {
    if (behind && canvas.clientWidth > 0) {
      const high = settled(tall); // as the sheet has it
      bearings.update(instance.itemsBetween(0, Infinity), canvas.clientWidth, look, ended, order, beside, high);
      behind = false;
    }
    return bearings;
  }

  // The canvas starts as far down the page as the header reaches, so the page's own scroll
  // position is the canvas's y just under the header.
  const dayAt = (y) => (active ? takeBearings().dayAt(y) : undefined);

  let months = $state.raw([]); // for the years down the edge; none until the whole view has been read

  // Page by page between frames, rather than the whole library under the first scroll.
  function survey() {
    behind = true;
    if (!order) return;
    requestIdleCallback(() => {
      if (canvas && order) months = takeBearings() && ended ? bearings.months() : [];
    });
  }

  let goal = null; // the x that Up and Down keep to

  // Keys while a tile has the focus. With none focused they are the browser's, and scroll.
  function onkeydown(event) {
    const tile = event.target.closest(".tile");
    if (!tile || event.ctrlKey || event.altKey || event.metaKey) return;
    const at = Number(tile.dataset.index);
    if (event.key === "Tab" && event.shiftKey) {
      // Out of the sheet, not back to the way in.
      entry.tabIndex = -1;
      setTimeout(() => (entry.tabIndex = 0));
      return;
    }
    if (event.key === "Enter" || (event.key === " " && selecting)) {
      event.preventDefault();
      if (!event.repeat) onActivate(instance.at(at).item, tile, at, event.shiftKey);
      return;
    }
    const next = takeBearings().step(at, event.key, window.innerHeight - canvas.offsetTop, goal);
    if (!next) return;
    event.preventDefault();
    goal = next.goal;
    if (next.at !== at) goTo(next.at);
  }

  async function goTo(at) {
    reveal(at);
    if (!instance.at(at).tile) await instance.walkTo(at);
    instance.focus(at);
  }

  // Scroll a row into the window, clear of the header and of select mode's bar, and no
  // further than that takes.
  function reveal(at) {
    const { top: photos, height: tall, lead } = bearings.rowOf(at);
    const top = photos - lead; // with the day's name in sight
    const height = tall + lead;
    const foot = selecting ? 78 : 14;
    const least = top + height + canvas.offsetTop + foot - window.innerHeight;
    if (window.scrollY > top) window.scrollTo(0, top);
    else if (window.scrollY < least) window.scrollTo(0, least);
  }

  // Tab reaches `entry`, which hands over to the first photograph in the window: one stop
  // and not one per tile. Not the canvas itself, which the browser would scroll to.
  function onentry() {
    instance.finishZoom();
    const at = takeBearings().firstBelow(window.scrollY);
    if (at >= 0) goTo(at);
  }

  function onfocusin(event) {
    const tile = event.target.closest(".tile");
    const item = tile && instance.at(Number(tile.dataset.index)).item;
    if (!item) return;
    const day = item.d ? dayLabel(item.d) : "No date";
    tile.setAttribute("role", "button");
    tile.setAttribute("aria-label", item.n > 1 ? `${day}, stack of ${item.n}` : day);
  }

  function steer() {
    entry.tabIndex = 0;
    entry.addEventListener("focus", onentry);
    canvas.addEventListener("keydown", onkeydown);
    canvas.addEventListener("pointerdown", () => (goal = null));
    canvas.addEventListener("focusin", onfocusin);
  }

  // The grid's tickbox. Added to every tile ever created rather than when select
  // mode turns on: `extend` runs once at creation and a tile outlives the
  // toggle, so what the toggle moves is a class on the canvas and nothing else.
  function extendTick(el) {
    const box = document.createElement("span");
    box.className = "tick";
    el.appendChild(box);
  }

  // Read from the selected set rather than from the tile, which is what lets a
  // tile stay selected through recycling: one scrolled out is released, and the
  // one that comes back is bound here against the set as it stands now.
  function fillTick(el, item) {
    el.dataset.selected = lookup.has(nameOf(item)) ? "on" : "off";
  }

  // --------------------------------------------------------------- headings

  // The buttons are not in the tab order, for the reason the tiles are not: a photograph's
  // own menu opens its day, and selects it while selecting.
  function makeHead() {
    const el = document.createElement("div");
    el.className = "day";
    el.setAttribute("role", "heading");
    el.setAttribute("aria-level", "2");
    const name = document.createElement("button");
    name.type = "button";
    name.className = "day-name";
    name.tabIndex = -1;
    const all = document.createElement("button");
    all.type = "button";
    all.className = "day-all";
    all.tabIndex = -1;
    el.append(name, all);
    return el;
  }

  function fillBeside(name, day, month, leads) {
    const says = dateParts(day, month);
    name.replaceChildren(
      ...["date", "weekday", "month", "year"].map((kind) => {
        const span = document.createElement("span");
        span.className = kind;
        span.textContent = says[kind];
        return span;
      }),
    );
    name.classList.toggle("first", month);
    name.classList.toggle("leads", leads);
  }

  let folded = $state(null); // the next part that is folded away
  let parts = $state.raw([]); // of somebody's photographs, as the first page says: `{t, title, about, photos}`

  function fillPart(name, part) {
    const says = parts.find((one) => one.t === part);
    const title = document.createElement("strong");
    title.textContent = says?.title ?? "";
    const about = document.createElement("span");
    about.textContent = says?.about ?? "";
    name.replaceChildren(title, ` ${says?.photos.toLocaleString() ?? ""}`, about);
    name.title = "";
  }

  function fillHead(el, { day, month, w, beside, leads, part = 0 }, held) {
    el.classList.toggle("beside", beside === true);
    el.classList.toggle("part", part > 0);
    const [name, all] = el.children;
    name.disabled = part > 0;
    if (part) return fillPart(name, part);
    if (beside) fillBeside(name, day, month, leads);
    else name.replaceChildren(
      ...heading(day, month, w).flatMap(([word, after], at) => {
        const strong = document.createElement("strong");
        strong.textContent = word;
        return [at ? " · " : "", strong, after && " " + after];
      }),
    );
    const full = day ? dayLabel(day) : "No date";
    name.title = selecting || !day ? "" : `See only ${full}`;
    const taken = selecting ? held.filter((item) => lookup.has(nameOf(item))).length : 0;
    const state = !taken ? "none" : taken === held.length ? "all" : "some";
    all.dataset.state = state;
    all.title = state === "all" ? "Deselect the whole day" : "Select the whole day";
    all.setAttribute("aria-label", `Select the whole day, ${full}`);
    all.setAttribute("aria-pressed", state === "some" ? "mixed" : String(state === "all"));
  }

  onMount(() => {
    instance = createSheet(canvas, sentinel, {
      fetchPage: async (cursor) => {
        const body = await fetchPage(cursor);
        if (!cursor) parts = body.parts ?? [];
        return body;
      },
      thumbHash: thumbHashToDataURL,
      average: averageColour,
      readAhead: !triage,
      sparing: hosted,
      sharp: !triage, // most of what triage lists has no large picture
      extend: triage ? extend : extendTick,
      fill: triage ? fill : fillTick,
      look: untrack(() => look),
      tall: untrack(() => tall),
      order: untrack(() => order),
      beside: untrack(() => beside),
      folded: (part) => (folded = part),
      makeHead,
      fillHead,
      head: ({ day, at, part }, event) => {
        if (!part && event.target.closest(".day-all, .day-name")) onDay(day, at);
      },
      laid: survey,
      menu: onMenu
        ? (item, event, tile, at) => {
            event.preventDefault();
            onMenu(item, tile, at, event.clientX, event.clientY);
          }
        : null,
      onState: (state) => {
        ended = state.exhausted ?? ended;
        survey();
        onState(state);
      },
      sweepStart: (item, at) => onSweepStart(item, at),
      sweepMove: (swept) => onSweepMove(swept),
      sweepEnd: () => onSweepEnd(),
      activate: async (item, event, tile, at) => {
        // A disabled button dispatches no click at all, so the already-excluded
        // case never arrives here and cannot fall through to the reveal either.
        if (event.target.closest(".dirchip")) {
          onExcludeFolder(item);
          return;
        }
        if (!event.target.closest(".chip")) {
          // The element too, for the rect the overlay flies out of, and the index it
          // walks on from.
          onActivate(item, tile, at, event.shiftKey);
          return;
        }
        const decision = NEXT[item.o ?? "null"];
        item.o = await onOverride(item, decision);
        fill(tile, item);
      },
    });
    started = key;
    stacked = grouped;
    instance.setSweeping(selecting);
    instance.setActive(active);
    if (!triage) steer();
    return () => instance?.destroy();
  });

  // Whether a press rubber-bands. The same fact the `.selecting` class on the
  // canvas carries — the tickboxes are shown by CSS and the gesture is armed
  // here, from one prop, so the two cannot disagree about which mode is on.
  //
  // Said twice on purpose, and the mount is the one that cannot go: `instance`
  // is a plain `let` rather than `$state`, so this effect does not re-run when
  // it is assigned. Its first pass has nothing to arm, and a sheet that mounts
  // with select mode already on — leaving triage and coming back, say — would
  // then never be armed at all, because `selecting` is not about to change.
  $effect(() => {
    instance?.setSweeping(selecting);
  });

  // Waking before anything else, so a predicate that changed while this sheet was
  // hidden resets it now and not under the sheet that had the window. `reset` drops the
  // total along with the rows it sized, so the total is applied last. In grid mode
  // there is none to apply: the page envelope carries it.
  $effect(() => {
    const next = key;
    const stacks = grouped;
    const size = total;
    const awake = active;
    const drawn = look;
    const high = tall;
    const sorted = order;
    const aside = beside;
    if (!instance) return;
    instance.setActive(awake);
    if (!awake) return;
    behind = true;
    if (next !== started) {
      started = next;
      months = [];
      instance.setLook(drawn, high);
      instance.reset(sorted, aside);
    } else {
      instance.setLook(drawn, high, sorted, aside);
      if (stacks !== stacked) instance.regroup();
    }
    stacked = stacks;
    if (size !== null) instance.setTotal(size);
  });

  // What App asks of a sheet by index: all questions put at a moment, none of them state.

  export function finishZoom() {
    instance?.finishZoom();
  }

  /** @param {number} at */
  export function walkTo(at) {
    return instance?.walkTo(at);
  }

  /** The view again as the server now answers it, without moving. */
  export function refresh() {
    return instance?.refresh();
  }

  /** One item, and its element if it is on screen.
   * @param {number} at */
  export function tileAt(at) {
    return instance?.at(at);
  }

  /** @param {number} at */
  export function focusTile(at) {
    instance?.focus(at);
  }

  /** Which tile draws a photograph, reading pages until it turns up; -1 if none does.
   * @param {number} id */
  export async function indexOf(id) {
    return (await instance?.indexOf(id)) ?? -1;
  }

  /** @param {number} at */
  export function flash(at) {
    instance?.flash(at);
  }

  /** The tiles from `a` to `b` inclusive, in sheet order — shift-click's range.
   * @param {number} a
   * @param {number} b */
  export function itemsBetween(a, b) {
    return instance?.itemsBetween(a, b) ?? [];
  }

  /** Everything from the day a tile is in, reading pages until it is whole.
   * @param {number} at */
  export async function dayAround(at) {
    return (await instance?.dayAround(at)) ?? { from: at, day: null, items: [] };
  }

  // Redraw the folder chips after a write. `fill` runs when a tile is bound, so
  // without this the tiles already on screen keep the state they were mounted
  // with. Compared as a value rather than by identity because the counts refresh
  // on every keystroke and hands back a new array each time, and re-binding
  // ~150 tiles for an unchanged rule set is pure work.
  let dirsBound = "";
  $effect(() => {
    const dirs = excludedDirs.join("\n");
    if (!instance || dirs === dirsBound) return;
    dirsBound = dirs;
    instance.refill();
  });

  // The same for the selected set: a tile already on screen that has just been
  // selected has to say so, rather than waiting to be scrolled away and recycled
  // back in.
  //
  // By identity and not by value, which is the opposite of the rule above and
  // for the reason that rule gives: the folder list is rebuilt on every
  // keystroke whether or not it changed, and this one is derived from `selected`,
  // which is only reassigned when the set actually changes. So identity is already
  // the exact signal — and a marquee makes the difference matter, because a
  // sweep can leave thousands of keys and joining them into a string to compare
  // is then real work on every frame of a drag.
  let keysBound = null;
  let modeBound = false;
  $effect(() => {
    const keys = selectedKeys;
    const mode = selecting; // a heading says other things while selecting
    if (!instance || (keys === keysBound && mode === modeBound)) return;
    keysBound = keys;
    modeBound = mode;
    instance.refill();
  });
</script>

<svelte:window onresize={() => (behind = true)} />

{#if order}
  <DatePane {dayAt} {months} hidden={!active} />
{/if}

<div class="entry" hidden={!active} bind:this={entry}></div>

<main class="canvas" class:selecting hidden={!active} bind:this={canvas}>
  <div class="sentinel" bind:this={sentinel}></div>
</main>

{#if folded !== null && active}
  {@const next = parts.find((one) => one.t === folded)}
  {@const rest = parts.filter((one) => one.t > folded)}
  <div class="fold">
    <button onclick={() => instance.unfold()}>
      Show {next?.photos.toLocaleString()} more: <strong>{next?.title.toLowerCase()}</strong>
    </button>
    <span>{next?.about}</span>
    {#if rest.length}
      <small>Then {rest.map((one) => `${one.photos.toLocaleString()} ${one.title.toLowerCase()}`).join(", ")}</small>
    {/if}
  </div>
{/if}

<style>
  .fold {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--s-2);
    padding: 40px var(--s-4) 64px;
    text-align: center;
    color: var(--dim);
  }

  /* Fixed, so that focusing it scrolls nothing. */
  .entry {
    position: fixed;
    top: 0;
    outline: none;
  }
</style>
