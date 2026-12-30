<script>
  // Triage is a mode of the grid, not a second app: one shell, one virtualised
  // sheet, one paging contract, one reveal. The sidebar and the rule bar are
  // what triage adds, and they are the surface that goes away when triage is
  // done.
  //
  // The grid is the mode this opens in, and it has no sidebar: its chrome is the
  // fixed header, which carries the filters, the sort, and the way into triage.
  import { onMount, tick, untrack } from "svelte";
  import { MediaQuery } from "svelte/reactivity";
  import { address, api, count, debounce, sequencer } from "./lib/api.js";
  import { PHOTOS_ROOT, SCREENS, decisionOf, folderOf, isUnder } from "./lib/screens.js";
  import { onBack } from "./lib/back.js";
  import Counts from "./lib/Counts.svelte";
  import ContextMenu from "./lib/ContextMenu.svelte";
  import { dayLabel, rememberDates, restoreDates } from "./lib/day.js";
  import Header from "./lib/Header.svelte";
  import PhoneHeader from "./lib/phone/PhoneHeader.svelte";
  import { canKeep, createKeeper } from "./lib/keeper.js";
  import { known, mixParam, rememberMix, restoreMix } from "./lib/mix.js";
  import { explain } from "./lib/notice.js";
  import Overlay from "./lib/Overlay.svelte";
  import { canTakeOut, hosted, large } from "./lib/pictures.js";
  import Probe from "./lib/Probe.svelte";
  import Rebuild from "./lib/Rebuild.svelte";
  import RuleBar from "./lib/RuleBar.svelte";
  import Rules from "./lib/Rules.svelte";
  import {
    grouping,
    nameOf,
    refresh,
    shareText,
    stackOf,
    sweep,
    tally,
    toggle,
  } from "./lib/select.js";
  import Ask from "./add/Ask.svelte";
  import Sheet from "./lib/Sheet.svelte";
  import { photoRect, printRects } from "./lib/sheet.js";
  import { params as stackParams, remember, restore, settle } from "./lib/stack.js";
  import Table from "./lib/Table.svelte";
  import Toast from "./lib/Toast.svelte";
  import { viewing } from "./lib/viewing.js";
  import Tree from "./lib/Tree.svelte";
  import Tuner from "./lib/Tuner.svelte";
  import * as fixes from "./lib/fixes.js";
  import { step } from "./lib/walk.js";
  import { choices, stillThere } from "./lib/who.js";
  import { rememberZoom, restoreZoom } from "./lib/zoom.js";

  // `/tune` is the grid with the material's controls bolted on: the same header
  // over the same photographs, which is the only place the material can honestly
  // be judged. Read once from the path rather than kept in state — there is no
  // way into or out of it except the address bar, deliberately.
  const tuning = location.pathname === "/tune";

  // A phone has a header of its own; every wider window has the one it always had.
  const phone = new MediaQuery("(max-width: 640px), (max-height: 480px) and (pointer: coarse)");
  const Chrome = $derived(phone.current ? PhoneHeader : Header);

  let mode = $state("grid");
  let index = $state(0);
  let root = $state(null); // screen 6's drill-down
  let rows = $state([]);
  let picked = $state(null);
  let candidate = $state(null);
  // Triage's ticked rows, by row key, and the box the last click landed on —
  // shift-click extends from it. A new Set on every change rather than a
  // mutation: $state does not proxy a Set, so reassignment is what makes the
  // boxes redraw.
  let checked = $state(new Set());
  let anchor = $state(null);
  let counts = $state(null);
  // The candidate `counts` was asked about, so a preview never shows another rule's figures.
  let counted = $state(null);
  let files = $state(null);
  let filesAt = $state(null);
  let filesStale = $state(false);
  let busy = $state(false);
  let saving = $state(false);
  let loadingRows = $state(false);
  // `total` is the rows the answer holds — covers while stacking is on — and
  // `tiles` the ones behind them, null when a row is already a tile.
  let sheet = $state({ loading: false, count: 0, exhausted: false, total: null, tiles: null, stacked: null });
  // `{text, retries}`, `retries` being what Try again runs: more than one load can fail
  // for the same reason.
  let failed = $state(null);
  // The same on the hosted site before there is a photograph on the screen, when it is all
  // there is to show: `{text, soon, retries}`.
  let stuck = $state(null);
  // `{text, undo}`: what was just done, which leaves by itself.
  let notice = $state(null);
  // Bumped by every write that changes the rule set, which is the tree's signal
  // to re-cost every node it has open. A counter rather than a reload call so the
  // tree keeps its own expansion state and App does not have to know it.
  let treeVersion = $state(0);

  // The People page's way of showing somebody's photographs. Out of the address once read, as
  // the filters are not in it.
  function asked() {
    const who = new URLSearchParams(location.search).get("person");
    if (!who || !/^[1-9][0-9]*$/.test(who)) return {};
    history.replaceState(null, "", location.pathname);
    return { person: [who] };
  }

  // --- the grid's own state ------------------------------------------------
  // The filter vocabulary, fetched once: the server builds it once per process
  // because it cannot change while a read-only process runs.
  let facets = $state(null);
  // dimension name -> the values it filters on. A dimension absent from here is
  // one nobody has touched, which is not the same as one narrowed to nothing —
  // and both mean "do not send it", so an untouched filter never reaches the URL.
  /** @type {Record<string, string[]>} */
  let filters = $state(asked());
  let sort = $state("newest");
  const dated = $derived(sort === "newest" || sort === "oldest");
  let mix = $state(restoreMix()); // how much each style counts in Best photos, remembered too
  const mixes = $derived(facets?.mix?.sorts.includes(sort) ? facets.mix.groups : null);
  let dates = $state(restoreDates()); // "above" their days, "beside" them, or "off"
  // Whether the frames verified to be the same photograph are drawn as one tile.
  // Restored from localStorage rather than defaulted, so the grid opens the way it
  // was left. This and `dates` are all of the header's state that is remembered, and the
  // reason they are is that each is a preference about the grid rather than a search in it.
  let stacking = $state(restore());
  let size = $state(restoreZoom()); // how large the photographs are drawn, remembered too
  // The open tile — its frames, the rect they came out of, and where it sits in
  // the sheet's page order — or null. Held here rather than in the sheet because
  // the sheet is not what is open: the overlay floats above it and leaves its
  // rows exactly as packed. The index is what the arrows walk along.
  let opened = $state(null);
  let sheetView = $state(null);
  // The day being looked at — `{day, count, previous, next, photo}`, `photo` being the
  // one it was opened from — or null. A day is a second sheet laid over the first, which
  // is hidden rather than emptied: going back is showing it again, where it was.
  let day = $state(null);
  let daySheet = $state(null);
  let dayState = $state({ loading: false, count: 0, exhausted: false, total: null, tiles: null, stacked: null });
  // The sheet on screen, and what it holds.
  const front = $derived(day ? daySheet : sheetView);
  const shown = $derived(day ? dayState : sheet);
  const nothingYet = $derived(mode === "grid" && !day && sheet.total === null ? stuck : null);
  // The right-click menu: `{item, tile, at, x, y}` or null.
  let menu = $state(null);
  // Select mode, and the tiles selected in it as `{key, ids}` in the order they
  // were selected. Held here rather than in the sheet for the same reason the
  // overrides are: a tile is recycled and the selection is not, so a tile cannot
  // be what holds it.
  let selecting = $state(false);
  let selected = $state([]);
  // The last tile touched, as an index into the sheet's page order, and what a
  // shift-click extends from. An index rather than an id because the range is
  // "everything between these two in the current sort", and the sheet's order
  // is that sort. Null until something has been touched.
  let selectAnchor = $state(null);
  // The drag in progress, or null: `{from, adding}` — the selected set as it
  // stood when the press landed, and the verdict the tile under the pointer
  // fixed for the whole of it. Both are re-applied on every move, which is what
  // makes the preview live and a tile the box has moved back off revert. One
  // object rather than two variables, so there is no half-set drag to describe.
  // Not `$state`: it decides what a move computes and nothing draws it.
  let dragging = null;

  const screen = $derived(SCREENS[index]);
  const showTable = $derived(screen.table !== false);
  // Whether the sidebar offers something to choose from — the aggregate table on
  // most screens, the directory tree on screen 8. Screen 7 has neither, and that
  // is what makes its sheet the remainder rather than what a picker chose, so the
  // sheet condition is about the picker and not about the table.
  const showPicker = $derived(showTable || screen.tree === true);
  const showSheet = $derived(screen.sheet !== false && (candidate !== null || !showPicker));
  // What the grid asks the server for, and what a filter change comes to. Built
  // once so the sheet key and the request cannot disagree about the view: a filter
  // that changes the answer always resets the sheet and one that does not never does.
  // The stacks are apart from it because they are the same photographs whichever way
  // they are stacked, and the sheet keeps the reader's place among them.
  const gridView = $derived({
    sort,
    ...(mixes && { mix: mixParam(known(mix, mixes)) }),
    ...Object.fromEntries(
      Object.entries(filters).filter(([, values]) => values.length > 0),
    ),
  });
  const gridQuery = $derived({ ...gridView, ...stackParams(stacking) });

  // A day is the whole day whatever the grid is filtered to, except that a view of video
  // stays one: the server's default is stills.
  const dayKinds = $derived(filters.kind?.length ? { kind: filters.kind } : {});
  const dayView = $derived({ sort: "oldest", day: day?.day, ...dayKinds });
  const dayQuery = $derived({ ...dayView, ...stackParams(stacking) });

  const look = $derived(stacking.on ? "deck" : "plain");

  // What the sheet needs to draw the tickboxes, and what the header's pane
  // reads. Derived rather than tracked alongside `selected`, so there is one
  // place a tile is selected and nothing to keep in step with it.
  const selectedKeys = $derived(selected.map((entry) => entry.key));
  const selectedTally = $derived(tally(selected));

  // A filter or a sort leaves a selection standing; regrouping does not, because the
  // stacks it named are gone.
  const grouped = $derived(grouping(stacking));

  $effect(() => {
    void grouped;
    untrack(() => {
      selected = [];
      if (notice?.undo) notice = null; // it would bring back stacks that are gone
    });
  });

  // The anchor goes on any change to the query, selection or no selection: it is
  // an index into the sheet's page order, and a new query is a new order. What
  // shift-click extends from is then the next tile touched, which is the only
  // honest answer once the run it named has been repacked.
  $effect(() => {
    void gridQuery;
    untrack(() => {
      selectAnchor = null;
    });
  });

  // Changing `placeKey` is what tells the sheet to start over. The screen is in it
  // because two screens can produce the same predicate and still be different
  // places to be. `sheetKey` is what was asked for, the stacks too.
  const keyOf = (view) =>
    mode === "grid"
      ? `grid:${JSON.stringify(view)}`
      : `triage:${index}:${JSON.stringify(candidate)}`;
  const placeKey = $derived(keyOf(gridView));
  const sheetKey = $derived(keyOf(gridQuery));

  // What a bulk exclude would actually write. Not simply the checked rows: one
  // the saved set already excludes is dropped here, because a second identical
  // rule decides nothing and the order is the thing you have to be able to read.
  // Derived so the button can say the honest number before you press it.
  const pending = $derived(
    screen.rule === false || checked.size === 0
      ? []
      : rows
          .filter((row) => checked.has(row.key))
          .map((row) => screen.toRule(row, root))
          .filter((term) => term && decisionOf(counts?.rules ?? [], term) !== "exclude"),
  );

  // Every folder the saved set already excludes, lowercased and without a
  // trailing separator — the form the tiles' folder chips compare against. Taken
  // from the rules rather than tracked separately, so a folder excluded from
  // screen 6's table and one excluded from a tile are the same fact.
  const excludedDirs = $derived(
    (counts?.rules ?? [])
      .filter((rule) => rule.decision === "exclude" && rule.term?.column === "dir_under")
      .map((rule) =>
        String(rule.term.value)
          .replace(/[\\/]+$/, "")
          .toLowerCase(),
      ),
  );

  const runCounts = sequencer();

  // `retry` is for a load that can simply be asked for again.
  function fail(err, retry = null) {
    const { text, again, soon } = explain(err, hosted);
    if (hosted && retry && again && mode === "grid" && !day && sheet.total === null) {
      // Whichever load it was, it is the photographs that are missing.
      const said = String(err).includes("/api/") ? "Your photos did not load" : text;
      stuck = { text: said, soon, retries: new Set(stuck?.retries).add(retry) };
      return;
    }
    const retries = new Set(failed?.retries);
    if (retry && again) retries.add(retry);
    failed = { text, retries };
  }

  function retryFailed() {
    const { retries } = failed;
    failed = null;
    for (const retry of retries) retry();
  }

  // What is on the screen stays until something arrives, so asking again does not flash.
  function retryStuck() {
    for (const retry of stuck.retries) retry();
  }

  $effect(() => {
    if (!nothingYet?.soon) return;
    const timer = setInterval(() => document.hidden || retryStuck(), 20_000);
    return () => clearInterval(timer);
  });

  async function guard(work, retry = null) {
    try {
      if (!failed?.retries.size) failed = null;
      return await work();
    } catch (err) {
      fail(err, retry);
      return null;
    }
  }

  function notify(text, { undo = null } = {}) {
    notice = { text, undo };
  }

  // The front sheet's pages. One that fails leaves the sheet as it was, so asking again is
  // a refresh; one that arrives, on a scroll say, has answered the complaint.
  const reload = () => front?.refresh();

  async function readPage(work) {
    const body = await work;
    if (failed?.retries.has(reload)) failed = null;
    return body;
  }

  function sheetState({ error, ...state }) {
    if (error) fail(error, reload);
    return state;
  }

  // --- the numbers ---------------------------------------------------------

  // ~270-360 ms of SQL over the full corpus, so this is debounced and
  // sequenced: a slow response must never overwrite a newer one, which is the
  // failure you only see when you type fast enough to overlap two of them.
  const recount = debounce(() => {
    busy = true;
    guard(async () => {
      const asked = candidate;
      const at = asked?.at === "end" || asked?.at === undefined ? undefined : 0;
      const { stale, value } = await runCounts(() => api.counts(asked, at));
      if (!stale) {
        counts = value;
        counted = asked;
      }
    }).finally(() => {
      busy = false;
    });
  }, 220);

  // ~25 s measured against the ~2.9 s on record, and it is the honest "how
  // many photographs survive". Never on a keystroke, never following the
  // candidate — it reports the saved rule set, which is also why it is not
  // re-fetched per screen: it does not vary by screen.
  async function recountFiles() {
    files = "loading";
    const value = await guard(() => api.files());
    files = value;
    filesStale = false;
    filesAt = new Date().toLocaleTimeString();
  }

  // --- loading a screen ----------------------------------------------------

  async function loadRows(live = false) {
    if (mode !== "triage" || !showTable) {
      rows = [];
      return;
    }
    loadingRows = true;
    const params = screen.name === "source_folder" && root ? { root } : {};
    if (live) params.live = "1";
    const body = await guard(() => api.screen(screen.name, params));
    rows = body?.rows ?? [];
    loadingRows = false;
  }

  // Changing screen starts over. `untrack` is load-bearing: `recount.now()`
  // reads `candidate` synchronously and this body *writes* it, so without it
  // the effect depends on the value it clears — picking a row set a candidate,
  // which re-ran this, which set it straight back to null.
  //
  // `mode` is in it because none of this is triage's to fetch until triage is on
  // screen, and the grid is what opens: `/api/triage/files` alone is ~2.9 s of
  // SQL that nobody looking at the grid asked for. Arriving at triage is what
  // runs it, which is why the effect reads the mode rather than the mount doing
  // it once.
  //
  // `files` is fetched once and then deliberately untouched: it reports the saved
  // rule set, so changing screen cannot change it, and re-fetching would spend
  // 25 s arriving back at the number already on screen.
  let filesFetched = false;

  $effect(() => {
    void index;
    void mode;
    untrack(() => {
      picked = null;
      candidate = null;
      root = null;
      clearChecked();
      if (mode !== "triage") return;
      loadRows();
      recount.now();
      if (!filesFetched) {
        filesFetched = true;
        recountFiles();
      }
    });
  });

  // Screen 6's drill-down reloads the table and nothing else. It is a separate
  // effect because drilling *into* a root also selects that root as a candidate,
  // and one combined effect would clear the candidate it had just been given.
  $effect(() => {
    void root;
    untrack(() => {
      if (mode !== "triage") return;
      clearChecked(); // the rows are a different level; the keys do not carry over
      loadRows();
    });
  });

  // The filter vocabulary. Once, on mount, and never again: it is the whole
  // library's shape, so nothing the reader does here can change it. Cheap enough
  // to fetch even if triage is where you end up — the server built it before it
  // began serving.
  async function loadFacets() {
    await guard(async () => {
      facets = await api.facets();
    }, loadFacets);
  }

  onMount(loadFacets);

  // A remembered level outlives the server that offered it. No `levels` at all is a
  // server that has no such choice, and then none is sent.
  $effect(() => {
    if (!facets) return;
    const levels = facets.stacking?.levels ?? [];
    untrack(() => {
      const settled = settle(stacking, levels);
      if (settled !== stacking) stacking = remember(settled);
    });
  });

  function setFilter(dimension, values) {
    filters = { ...filters, [dimension]: values };
  }

  // --- editing ------------------------------------------------------------

  function pick(row) {
    if (screen.sheet === false) return;
    // Screen 6's first level is a drill-down as well as a pick: it loads
    // the second level, and offers the root itself as a rule at the same time.
    if (screen.drill && !root) {
      picked = row.key;
      candidate = { ...screen.toRule(row, null), decision: "exclude", at: "end" };
      root = row.key;
      recount();
      return;
    }
    picked = row.key;
    candidate = { ...screen.toRule(row, root), decision: "exclude", at: "end" };
    recount();
  }

  // Shift-click extends from the last box clicked and applies *that* click's
  // outcome across the range — tick a box, shift-click twenty rows down, twenty
  // rows are ticked; do it from a ticked box and the range clears. The anchor is
  // a row key rather than an index so a reloaded table cannot silently reinterpret
  // it: if the key has gone, this is an ordinary single toggle.
  function check(row, i, shift) {
    const next = new Set(checked);
    const want = !next.has(row.key);
    const from = shift && anchor !== null ? rows.findIndex((r) => r.key === anchor) : -1;
    const [lo, hi] = from < 0 ? [i, i] : from < i ? [from, i] : [i, from];
    for (let at = lo; at <= hi; at++) {
      if (want) next.add(rows[at].key);
      else next.delete(rows[at].key);
    }
    checked = next;
    anchor = row.key;
  }

  function clearChecked() {
    checked = new Set();
    anchor = null;
  }

  function edit(next) {
    candidate = next;
    picked = null; // it no longer corresponds to a row
    recount();
  }

  function clearCandidate(alsoRoot = false) {
    candidate = null;
    picked = null;
    if (alsoRoot) root = null;
    recount.now();
  }

  // --- writes -------------------------------------------------------------

  // What every rule write has to do afterwards, in one place. The tree is the
  // reason it is one place: it re-costs on `treeVersion`, and a write that
  // forgot to bump it would leave folders on screen that the rules had already
  // taken — a stale tree reads as a real one.
  //
  // Not called by `override`: an override decides bytes, and the tree, like
  // every other screen's aggregate, is the rules' verdict alone.
  async function afterRuleWrite() {
    filesStale = true; // the distinct-content number now says so on its face
    treeVersion++;
    await loadRows();
    recount.now();
  }

  async function confirm() {
    if (!candidate) return;
    saving = true;
    const at = candidate.at === "end" ? undefined : 0;
    const ok = await guard(() =>
      api.addRule(
        {
          column: candidate.column,
          op: candidate.op,
          value: candidate.value,
          decision: candidate.decision ?? "exclude",
          note: `screen ${screen.id} ${screen.title}`,
        },
        at,
      ),
    );
    saving = false;
    if (!ok) return;
    candidate = null;
    picked = null;
    await afterRuleWrite();
  }

  // Triage's ticked rows, as one exclude rule per row at the end of the order.
  // Sequential and not parallel: rules evaluate top-down, first match wins, so
  // the order they land in is part of what they mean, and N concurrent POSTs
  // would decide it by arrival. A failure stops the run rather than pressing on —
  // what already landed stands, and every one of them undoes by deleting its row.
  async function excludeChecked() {
    const terms = pending;
    if (!terms.length) {
      clearChecked();
      return;
    }
    saving = true;
    for (const term of terms) {
      const ok = await guard(() =>
        api.addRule({
          column: term.column,
          op: term.op,
          value: term.value,
          decision: "exclude",
          note: `screen ${screen.id} ${screen.title}`,
        }),
      );
      if (!ok) break;
    }
    saving = false;
    clearChecked();
    candidate = null;
    picked = null;
    await afterRuleWrite();
  }

  // One exclude rule for one folder, subfolders included, at the end of the
  // order — the default settings, with no candidate step and no confirmation.
  // Exactly the write screen 6's rows make; what the tile chip and the tree's ✕
  // add is reaching it from a photograph and from the folder structure itself.
  // It undoes by deleting the rule, like every other decision here.
  //
  // `isUnder` and not `decisionOf` because a folder inside an already-excluded
  // tree needs no second rule either.
  async function excludeDir(folder) {
    if (!folder || isUnder(excludedDirs, folder)) return;
    saving = true;
    const ok = await guard(() =>
      api.addRule({
        column: "dir_under",
        op: "=",
        value: folder,
        decision: "exclude",
        note: `screen ${screen.id} ${screen.title}`,
      }),
    );
    saving = false;
    if (!ok) return;
    await afterRuleWrite();
  }

  // The tile's folder chip: the directory the file you are looking at sits in.
  // The only way to act on screen 5's "order the remainder for review, folder by
  // folder". The chip's own title names the folder before you press it, and the
  // tiles in it go red as the counts come back.
  const excludeFolder = (item) => excludeDir(folderOf(item.p ?? ""));

  // The tree's ✕. `row.key` is the directory, already in the form a `dir_under`
  // rule stores, and the row is gone from the tree once the counts come back.
  const excludeTreeFolder = (row) => excludeDir(row.key);

  async function removeRule(rule) {
    saving = true;
    await guard(() => api.deleteRule(rule.id));
    saving = false;
    await afterRuleWrite();
  }

  async function moveRule(rule, to) {
    saving = true;
    await guard(() => api.moveRule(rule.id, to));
    saving = false;
    await afterRuleWrite();
  }

  // A finished rebuild changed the tile set, so the one thing this client
  // fetched once and kept is now describing a library that has moved. The
  // server drops its own memos as part of the job; this drops the client's copy
  // of the only one it holds.
  async function afterRebuild() {
    await guard(async () => {
      facets = await api.facets();
    });
  }

  async function override(item, decision) {
    const body = await guard(() => api.override(item.s, decision));
    if (!body) return item.o ?? null;
    filesStale = true;
    recount();
    return body.decision;
  }

  // --- what is kept on a phone ---------------------------------------------
  //
  // The hosted site, on a phone, answers from the phone what it can: see `sw.js`. So the grid is
  // up before the server has been asked anything, and is read again if it then says otherwise.

  let keeping = $state(null);
  const asks = $derived(Boolean(keeping?.asks));
  $effect(() => {
    if (asks) return onBack(() => keeper.notNow());
  });
  const STARTING = 15_000; // ms in which nobody has got far enough to mind the page loading again
  let outdated = false;

  // Only a phone gets it, but wherever it is, however wide the window is now, it needs looking after.
  const install = phone.current && matchMedia("(pointer: coarse) and (hover: none)").matches;
  const keeper =
    hosted && !viewing && canKeep() && (install || navigator.serviceWorker.controller)
      ? createKeeper({ onState: (state) => (keeping = state), onSaid, views: viewsKept })
      : null;

  // The grid as somebody is likely to want it with no connection: the same requests, to the letter.
  function viewsKept() {
    const stacked = stackParams(stacking);
    const view = (sort) => ({
      sort,
      ...(facets?.mix?.sorts.includes(sort) && { mix: mixParam(known(mix, facets.mix.groups)) }),
    });
    return [
      () => address("/api/facets"),
      ...[
        { ...view("newest"), ...stacked },
        { ...view("oldest"), ...stacked },
        { ...view("best"), ...stacked },
        ...(stacking.on ? [view("newest")] : []),
      ].map((query) => (cursor) => address("/api/photos", pageOf(query, cursor))),
    ];
  }

  function onSaid({ signedOut, released, changed }) {
    if (signedOut) location.replace("/login");
    else if (released && performance.now() < STARTING && !opened && !menu && !selecting && !day && !window.scrollY) {
      location.reload();
    } else if (changed) {
      outdated = true;
      readAgain();
    }
  }

  // Not under an open photograph, whose place in the grid may change.
  async function readAgain() {
    if (!outdated || opened) return;
    outdated = false;
    if (day) sheetView?.refresh();
    front?.refresh();
    facets = (await api.facets().catch(() => null)) ?? facets;
  }

  $effect(() => {
    if (!opened) untrack(readAgain);
  });

  // Once the grid is up, or there is nothing to put up.
  let kept = false;
  $effect(() => {
    if (kept || !keeper || !facets || sheet.total === null) return;
    kept = true;
    keeper.start(install).catch(() => {}); // it is only not kept
  });

  async function signOut() {
    if (viewing) return location.assign("/accounts");
    const stay = Boolean(keeper?.halt());
    if ((await guard(() => api.signOut(stay))) === null) keeper?.resume();
  }

  // --- the sheet ----------------------------------------------------------

  // A small first page is on screen sooner, and the rest are read in fewer goes.
  const pageOf = (query, cursor) => ({ limit: cursor ? 1000 : 200, ...query, ...(cursor || {}) });

  async function fetchPage(cursor) {
    if (mode !== "grid") return api.page(candidate, cursor);
    // Which view asked, so a page that lands after the reader has moved on can be
    // told from one that is still being looked at — the same fact the sheet keeps
    // as its generation, read here because this is where it is needed.
    const view = sheetKey;
    // No `kind` unless the reader picked one: the server's default is still
    // photography, which is `image` and `raw_image` both and no video.
    const body = await readPage(api.photos(pageOf(gridQuery, cursor)));
    // A pick survives a filter; what it holds does not, because a filter removes
    // frames from a stack. So every page of the view re-reads the picks it
    // carries, which is what keeps the count and the report describing the view
    // their conditions line names. Only for the view that is still on screen: a
    // page from the one before it landing late would be answering about a page
    // nobody is looking at, exactly as the sheet's own generation says.
    if (selected.length && view === sheetKey) {
      selected = refresh(selected, body.photos.map(stackOf));
    }
    return body;
  }

  // What the overlay draws for one tile. `m` is the page's own answer to what a
  // stack holds and it is absent on a stack of one and on every tile while
  // stacking is off — so the tile stands in for itself there, which it can
  // because a tile already carries everything a frame is: its id, its hash and
  // its dimensions. That is why one rule covers both settings of a switch the
  // payload does not mention, and why walking works the same in both.
  const framesOf = (item) => item.m ?? [{ id: item.id, s: item.s, w: item.w, h: item.h }];

  // A tile in the grid opens, always.
  //
  // Triage is the other client of this sheet and keeps its single click: its
  // tiles are source files, revealed as origins, and most of them have no
  // substrate for an overlay to draw.
  function activate(item, tile, at, shift = false) {
    if (mode === "grid") {
      // In select mode a click selects and nothing else: no overlay, no
      // reveal. A cover carries its whole stack, which is what makes the export
      // say how the grid had grouped things rather than only which photographs
      // were picked.
      if (selecting && !day) {
        // Shift extends from the last tile touched to this one, in the order
        // the sheet holds them — which is the sort the grid is under — and
        // applies *this* click's outcome across the range: select from an
        // unselected tile, deselect from a selected one. The same gesture the
        // triage table's tickboxes have, over tiles instead of rows.
        if (shift && selectAnchor !== null) {
          const run = sheetView?.itemsBetween(selectAnchor, at) ?? [];
          selected = sweep(selected, run.map(stackOf), !isSelected(item));
        } else {
          selected = toggle(selected, stackOf(item));
        }
        selectAnchor = at;
        return;
      }
      open(item, tile, at);
      return;
    }
    guard(() => api.revealOrigin(item.id));
  }

  // The tile's own id is its cover's, so `cover` says which frame was being looked at.
  // `tile` is null for one that is off screen, and then nothing has anywhere to fly from.
  function open(item, tile, at) {
    opened = {
      name: item.k ?? null,
      frames: framesOf(item),
      cover: item.id,
      origin: tile && photoRect(tile),
      prints: tile ? printRects(tile) : new Map(),
      at,
      // sha256s taken out while it has been open, so a reset can bring them back.
      taken: [],
      // Whether the overlay is already up, so nothing has to arrive.
      still: false,
    };
  }

  const isSelected = (item) => selected.some((entry) => entry.key === nameOf(item));

  // The marquee, in three moments.
  //
  // The tile under the pointer when the press landed decides the whole drag:
  // from a selected tile it deselects everything it touches, from an unselected
  // one — and from empty canvas, which is the same thing said with no tile — it
  // selects. Fixed here, once, because a box whose meaning changed under the hand
  // while it was being extended would be unusable.
  function sweepStart(item, at) {
    dragging = { from: selected, adding: item === null || !isSelected(item) };
    if (at !== null) selectAnchor = at;
  }

  // Every move is the verdict re-applied to the set as it stood when the drag
  // began, so the set previews live and a tile the box has moved back off goes
  // back to what it was. The drag never touches a tile outside its own box:
  // this is an evidence-gathering tool and the reader sweeps several separate
  // runs into one report. Clearing is the button that says Clear.
  function sweepMove(covered) {
    selected = sweep(dragging.from, covered.map(stackOf), dragging.adding);
  }

  function sweepEnd() {
    dragging = null;
  }

  function deselectAll() {
    selected = [];
    selectAnchor = null;
  }

  // One picked by hand is one click to pick again; more than that can be brought back.
  function clearSelection() {
    const was = selected;
    deselectAll();
    if (was.length < 2) return;
    notify("Selection cleared", {
      undo: () => {
        selecting = true;
        selected = was;
      },
    });
  }

  // Selects, and turns selecting on where it was off.
  function pickTile(item, at) {
    selecting = true;
    selected = toggle(selected, stackOf(item));
    selectAnchor = at;
  }

  // A whole day, or whatever of it the filters let through: selected if any of it was not,
  // and otherwise deselected, unless `adding`.
  async function pickDay(at, adding = false) {
    const view = sheetKey;
    const { from, items } = (await sheetView?.dayAround(at)) ?? { from: at, items: [] };
    if (!items.length || view !== sheetKey) return;
    selecting = true;
    selected = sweep(selected, items.map(stackOf), adding || !items.every(isSelected));
    selectAnchor = from;
  }

  // A day's name opens the day, as Same day does; while selecting it selects it, like
  // everything else on the sheet.
  function pressDay(name, at) {
    if (selecting) pickDay(at);
    else if (name) openDay({ day: name }, at);
  }

  // Whether there is a tile that way. `step` is the whole of it: the sheet's
  // count and its `exhausted` are what say where the view really ends, as
  // against where the pages read so far happen to stop.
  const canStepBack = $derived(
    opened !== null && step(opened.at, -1, shown.count, shown.exhausted) !== null,
  );
  const canStepOn = $derived(
    opened !== null && step(opened.at, 1, shown.count, shown.exhausted) !== null,
  );

  // One step of the walk. The sheet scrolls to the tile — paging for it if the
  // reader has run off the end of what is loaded — and the overlay is re-opened
  // on what it landed on, which is what gives closing a rect to fly back to
  // and leaves the grid where the walk ended. The photograph itself is just there:
  // flying each one out of its tile emptied the pane at every press.
  //
  // Two gates, both here so a press has one place that decides its fate.
  // `walking` drops one that arrives while a step is still resolving: a step
  // waiting on a page is the slow one, and queueing those behind a held key
  // would spend fetches on tiles the reader has already gone past. `STEP_MS` is
  // the rate a *held* arrow may go — repeat arrives about thirty times a second,
  // and a step onto a tile already read resolves at once, so without it holding
  // the key would cross thirty photographs a second. It applies to `held` alone:
  // a press or a click the reader made is never too fast to mean something.
  const STEP_MS = 120;
  let walking = false;
  let stepped = 0;

  async function walk(delta, held = false) {
    const now = performance.now();
    if (!opened || walking || (held && now - stepped < STEP_MS)) return;
    const next = step(opened.at, delta, shown.count, shown.exhausted);
    if (next === null) return;
    stepped = now;
    walking = true;
    try {
      const landed = await front?.walkTo(next);
      if (!landed || !opened) return;
      open(landed.item, landed.tile, next);
      opened.still = true;
    } finally {
      walking = false;
    }
  }

  // The covers either side of the open tile, read before they are stepped to. After a
  // moment, so holding an arrow down does not ask for every photograph it passes.
  $effect(() => {
    const at = opened?.at;
    // Over the internet, only for somebody who is going from one to the next.
    if (at === undefined || (hosted && !opened.still)) return;
    const timer = setTimeout(() => {
      for (const near of [at + 1, at - 1]) {
        const item = near >= 0 && near < shown.count ? front?.tileAt(near)?.item : null;
        if (item && !(hosted && item.m)) new Image().src = large(item.s);
      }
    }, 200);
    return () => clearTimeout(timer);
  });

  // What the overlay asks for once its own way out has played — the cover is
  // back in its tile by the time this runs, which is why the overlay owns the
  // timing of it and this owns nothing but the state.
  //
  // Closing hands the keyboard back to the tile the reader actually reached,
  // which after a walk is not the one they opened. After the flush, because the
  // overlay's own pane holds focus until it is gone.
  async function closeOverlay() {
    const at = opened?.at ?? null;
    opened = null;
    await tick();
    if (at !== null) front?.focusTile(at);
  }

  // From the open tile or from the menu. What was open stays open behind Explorer.
  function revealFrame(frame) {
    guard(() => api.revealPhoto(frame.id));
  }

  // --- correcting a stack ---------------------------------------------------

  let fixing = $state(false);

  const correct = (fix) => change(() => api.fixStack(fix));

  // Make one change and show its result where the reader is. False if it failed.
  async function change(work) {
    if (fixing) return false;
    fixing = true;
    try {
      const done = await guard(async () => {
        await work();
        return true;
      });
      if (!done) return false;
      if (day) sheetView?.refresh(); // hidden, so it waits until it is shown
      await front?.refresh();
      return true;
    } finally {
      fixing = false;
    }
  }

  // The same, from the open stack, which stays open on what is left of it.
  async function correctOpened(action, frame) {
    const { frames, cover, taken } = opened;
    const fix =
      action === "cover"
        ? fixes.cover(frames, frame)
        : action === "remove"
          ? fixes.remove(frame)
          : fixes.reset(frames, taken);
    if (!(await correct(fix))) return;
    notify(action === "reset" && frames.length === 1 ? "Put back in its stack" : CORRECTED[action]);
    const left = action === "remove" ? frames.filter((one) => one.id !== frame.id) : frames;
    const keep = action === "cover" ? frame : (left.find((one) => one.id === cover) ?? left[0]);
    if (!(await reopen(keep))) return;
    opened.taken = action === "remove" ? [...taken, frame.s] : action === "reset" ? [] : taken;
  }

  // The open stack as it is now, by one of the photographs in it. False if that has gone.
  async function reopen(keep) {
    if (!opened) return false;
    const at = keep ? ((await front?.indexOf(keep.id)) ?? -1) : -1;
    if (!opened) return false;
    if (at < 0) {
      opened = null;
      return false;
    }
    const { item, tile } = front.tileAt(at);
    open(item, tile, at);
    opened.still = true;
    return true;
  }

  const CORRECTED = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset",
  };

  // --- taking photographs out, on the hosted site ----------------------------
  //
  // They leave the site at once, and the library itself when triage is next applied at home.
  // Until then they are under a filter of their own, where the same buttons put them back.

  const OUT = "out"; // `browse.OUT`
  const seeingOut = $derived(filters.kind?.includes(OUT) ?? false);

  async function takeOut(shas, out) {
    if (!(await change(() => api.takeOut(shas, out)))) return false;
    notify(`${count(shas.length)} ${shas.length === 1 ? "photo" : "photos"} ${out ? "taken out" : "put back"}`, {
      undo: () => takeOut(shas, !out),
    });
    await loadFacets();
    // With the last one put back there is no such filter to be in.
    const kinds = facets?.dimensions.find((one) => one.name === "kind")?.options ?? [];
    if (seeingOut && !kinds.some((one) => one.value === OUT)) setFilter("kind", []);
    return true;
  }

  async function takeOutSelected() {
    if (await takeOut(selected.flatMap((entry) => entry.shas), !seeingOut)) deselectAll();
  }

  async function takeOutOpened(frame) {
    const { frames, cover } = opened;
    if (!(await takeOut([frame.s], !seeingOut))) return;
    const left = frames.filter((one) => one.id !== frame.id);
    await reopen(left.find((one) => one.id === cover) ?? left[0]);
  }

  // --- somebody who is not in a photograph -----------------------------------
  //
  // The names come from `photolib.faces`, which is sometimes wrong. Whoever is in the selection is
  // offered by name, to be taken off it here rather than face by face on the People page.

  let named = $state.raw([]);
  let asking = false;
  const who = $derived(choices(selected.length ? named : [], filters));

  $effect(() => {
    void selected;
    if (!hosted || canTakeOut) untrack(askWho);
  });

  // One question at a time, and then about whatever is selected by then: a drag changes it at
  // every move. What fails only leaves nobody to offer.
  async function askWho() {
    if (asking) return;
    asking = true;
    let asked = null;
    try {
      while (asked !== selected) {
        asked = selected;
        named = asked.length ? (await api.whoIn(asked.flatMap((entry) => entry.shas))).people : [];
      }
    } catch {
      named = [];
    } finally {
      asking = false;
    }
  }

  async function notInSelected({ id, name }) {
    const photos = selected.flatMap((entry) => entry.shas);
    /** @type {{photos: number, undo: object}} */
    let said;
    if (!(await change(async () => (said = await api.notIn(id, photos))))) return;
    deselectAll();
    notify(`${name} taken off ${count(said.photos)} ${said.photos === 1 ? "photo" : "photos"}`, {
      undo: () => putBack(id, name, photos, said),
    });
    await loadFacets();
    const anyone = facets?.dimensions.find((one) => one.name === "person")?.options ?? [];
    const left = stillThere(filters, anyone.map((one) => one.value));
    if (left) setFilter("person", left);
  }

  // Those that were only matched are theirs again once they have been matched again, which takes
  // the server a while.
  async function putBack(id, name, photos, said) {
    if (!(await change(() => api.undoNotIn(said.undo)))) return;
    notify(`${name} put back`);
    await guard(async () => {
      let waited = false;
      for (;;) {
        const { people, matching } = await api.whoIn(photos);
        if (!matching || people.find((one) => one.id === id)?.photos >= said.photos) break;
        waited = true;
        await new Promise((done) => setTimeout(done, 1000));
      }
      if (waited) await front?.refresh();
    });
    await loadFacets();
  }

  async function stackSelected() {
    const [first] = selected[0].ids;
    const { photos } = selectedTally;
    if (!(await correct(fixes.join(selected)))) return;
    deselectAll();
    // No Undo: the server keeps no record of the corrections this one replaced.
    notify(`Stacked ${count(photos)} photos`);
    const at = (await sheetView?.indexOf(first)) ?? -1;
    if (at >= 0) sheetView.flash(at);
  }

  function openMenu(item, tile, at, x, y) {
    menu = { item, tile, at, x, y };
  }

  // Back to the photograph it was opened on, for the keyboard.
  function closeMenu() {
    const at = menu?.at ?? null;
    menu = null;
    if (at !== null) front?.focusTile(at);
  }

  // Bound to the photograph it opened on, because choosing closes the menu first.
  function actionsOn({ item, tile, at }) {
    return [
      { label: item.m?.length > 1 ? "Open stack" : "Open", run: () => open(item, tile, at) },
      ...(day ? [] : [{ label: "Same day", run: () => openDay({ photo: item.id }, at) }]),
      ...(hosted ? [] : [{ label: "Show in folder", run: () => revealFrame(item) }]),
      ...(day
        ? []
        : [{ label: isSelected(item) ? "Deselect" : "Select", run: () => pickTile(item, at) }]),
      ...(selecting && !day && dated && dates !== "off"
        ? [{ label: "Select whole day", run: () => pickDay(at, true) }]
        : []),
    ];
  }

  // The date under an open photograph. A failure is only a missing caption.
  const loadCaption = (id) => api.day({ photo: id, ...dayKinds }).catch(() => null);

  // --- one day -------------------------------------------------------------
  //
  // A day is a history entry of its own, so the browser's Back leaves it the way the
  // button does. Stepping to another day replaces that entry: however many days are
  // walked, one press goes back to the grid.

  const dayUrl = (value) => location.pathname + (value ? `?day=${value}` : "");

  async function loadDay(request, retry) {
    const found = await guard(() => api.day({ ...request, ...dayKinds }), retry);
    if (found && !found.day) notify("That photo has no date, so it is not in any day");
    return found?.day ? found : null;
  }

  // Where in the grid the day was entered from, to point at on the way back.
  let leftAt = null;

  /** `from` is a `photo`'s id, which is pointed at on arrival, or a `day`. */
  async function openDay(from, at) {
    const found = await loadDay(from, () => openDay(from, at));
    if (!found || day) return;
    const photo = from.photo ?? null;
    opened = null;
    leftAt = at;
    sheetView?.finishZoom(); // the browser notes how far down the page is, for the way back
    history.pushState({ photo, entered: true }, "", dayUrl(found.day));
    day = { ...found, photo };
  }

  async function stepDay(value) {
    const found = await loadDay({ day: value }, () => stepDay(value));
    if (!found || !day) return;
    history.replaceState({ ...history.state, photo: null }, "", dayUrl(found.day));
    day = { ...found, photo: null };
  }

  function leaveDay() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    // Opened from a link, so there is no grid behind it to go back to.
    history.replaceState(null, "", dayUrl(null));
    showGrid();
  }

  async function showGrid() {
    opened = null;
    menu = null;
    if (!day) return;
    day = null;
    await tick();
    if (leftAt !== null) sheetView?.flash(leftAt);
    leftAt = null;
  }

  // The address bar decides: the day it names, or the grid.
  async function followUrl() {
    const wanted = new URLSearchParams(location.search).get("day");
    const found = wanted ? await loadDay({ day: wanted }, followUrl) : null;
    if (!found) {
      showGrid();
      return;
    }
    opened = null;
    menu = null;
    day = { ...found, photo: history.state?.photo ?? null };
  }

  onMount(followUrl);

  // Bring the photograph a day was opened from into view and ring it. Once per arrival:
  // regrouping the day afterwards is no reason to jump back to it.
  $effect(() => {
    const photo = day?.photo;
    const view = daySheet;
    if (!photo || !view) return;
    untrack(async () => {
      const at = await view.indexOf(photo);
      if (at < 0 || day?.photo !== photo) return;
      await view.walkTo(at);
      view.flash(at);
    });
  });

  const fetchDay = (cursor) =>
    readPage(api.photos({ limit: 500, ...dayQuery, ...(cursor || {}) }));

  // The selected set as the report it exists to produce. Nothing leaves the
  // machine: this is the system clipboard, there is no endpoint behind it, and
  // the conditions line is what stops the reader being asked which grouping they
  // were looking at.
  async function copyIds() {
    const { photos } = selectedTally;
    try {
      await navigator.clipboard.writeText(shareText({ stacking, sort, filters }, selected));
      notify(`Copied the ${photos === 1 ? "id" : "ids"} of ${count(photos)} ${photos === 1 ? "photo" : "photos"}`);
    } catch {
      failed = { text: "Nothing was copied. Click the page, then try again.", retries: new Set() };
    }
  }

  // Escape goes back one step at a time. Captured, so a menu or an open photograph that
  // the same press is about to close is still there to be seen.
  function onkeydowncapture(event) {
    if (event.key !== "Escape" || mode !== "grid" || opened || menu) return;
    if (document.querySelector(".popover")) return;
    if (day) leaveDay();
    else if (selected.length) clearSelection();
    else selecting = false;
  }

  $effect(() => {
    document.title = day
      ? `${dayLabel(day.day)} · Photos`
      : mode === "triage"
        ? "Triage · Photos"
        : "Photos";
  });
</script>

<svelte:window onpopstate={followUrl} {onkeydowncapture} />

{#if nothingYet}
  <main class="stuck">
    {#if nothingYet.soon}
      <h1>Your photos aren’t here yet</h1>
      <p>They appear as soon as the upload from your computer finishes. You can leave this page open.</p>
    {:else}
      <h1>{nothingYet.text}</h1>
      <button class="go" onclick={retryStuck}>Try again</button>
    {/if}
    <button class="out" onclick={signOut}>{viewing ? "Stop viewing" : "Sign out"}</button>
  </main>
{:else if mode === "grid"}
  <Chrome
    {facets}
    {filters}
    {sort}
    dates={dated ? dates : null}
    {stacking}
    total={shown.total}
    tiles={shown.tiles}
    stacked={shown.stacked}
    loading={shown.loading}
    {day}
    onday={stepDay}
    onleaveday={leaveDay}
    {selecting}
    {selectedTally}
    onfilter={setFilter}
    onsort={(next) => (sort = next)}
    {mixes}
    {mix}
    onmix={(next) => (mix = rememberMix(next))}
    ondates={(next) => (dates = rememberDates(next))}
    onstack={(next) => (stacking = remember(next))}
    {size}
    onzoom={(next) => (size = rememberZoom(next))}
    onclear={() => (filters = {})}
    onselecting={(next) => {
      selecting = next;
      if (!next) clearSelection();
    }}
    oncopy={copyIds}
    onstackthese={!hosted && stacking.on && selected.length > 1 ? stackSelected : null}
    ontakeout={canTakeOut ? takeOutSelected : null}
    {seeingOut}
    {who}
    onnot={notInSelected}
    {fixing}
    ondeselect={clearSelection}
    ontriage={() => (mode = "triage")}
    onsignout={hosted ? signOut : null}
    onpeople={canTakeOut ? () => location.assign("/people") : null}
    {keeping}
    onkeep={(level) => keeper.keep(level)}
    onlookkeep={() => keeper.look()}
    onallow={() => keeper.allow()}
    onupdate={() => keeper.update()}
  />
{/if}

{#if asks}
  <Ask
    title="Turn on automatic updates"
    yes="Continue"
    no="Not now"
    onyes={() => keeper.allow()}
    onno={() => keeper.notNow()}
    onaway={() => keeper.away()}
  >
    <p class="asks">
      Android needs you to allow this once. On the next screen, turn on “Allow from this source”, then come back. New
      versions of this app then install themselves.
    </p>
  </Ask>
{/if}

{#if tuning}
  <Tuner />
{/if}

<div class="shell" class:bare={mode === "grid"}>
  {#if mode === "triage"}
    <aside class="side">
      <!-- The sidebar only exists in triage, so it needs one control: the way
           back. Going the other way is the header's Triage button. -->
      <button class="back" onclick={() => (mode = "grid")}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
        Photos
      </button>

      <h2>Sort out by</h2>
      <nav>
        {#each SCREENS as entry, i}
          <button
            class="nav"
            class:on={i === index}
            aria-current={i === index ? "page" : undefined}
            onclick={() => (index = i)}
          >
            <span class="n">{entry.id}</span>{entry.title}
          </button>
        {/each}
      </nav>

      {#if screen.picker}<h2>{screen.picker}</h2>{/if}

      {#if showTable}
        {#if (screen.drill && root) || screen.relive}
          <div class="tablehead">
            {#if screen.drill && root}
              <button onclick={clearCandidate.bind(null, true)}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
                All folders
              </button>
              <span class="muted">in {root}</span>
            {:else}
              <button onclick={() => loadRows(true)} title="Takes a few seconds">{screen.relive}</button>
              {#if rows[0]?.scope === "whole inventory"}
                <span class="muted">These include files already excluded.</span>
              {/if}
            {/if}
          </div>
        {/if}
        {#if loadingRows}
          <div class="muted pad">Loading…</div>
        {/if}
        <Table
          {rows}
          {screen}
          {root}
          {checked}
          rules={counts?.rules ?? []}
          {picked}
          onpick={pick}
          oncheck={check}
        />
      {/if}

      {#if screen.tree}
        <Tree
          root={PHOTOS_ROOT}
          version={treeVersion}
          {excludedDirs}
          {picked}
          busy={saving}
          onload={(path) => guard(() => api.tree(path))}
          onpick={pick}
          onexclude={excludeTreeFolder}
        />
      {/if}

      <Rules
        rules={counts?.rules ?? []}
        unmatched={counts?.unmatched ?? null}
        busy={saving}
        ondelete={removeRule}
        onmove={moveRule}
      />

      <Rebuild oncomplete={afterRebuild} />
    </aside>
  {/if}

  <div class="main">
    {#if mode === "triage"}
      <h1>{screen.title}</h1>
      <p class="blurb">{screen.blurb}</p>

      <Counts {counts} {files} {filesAt} stale={filesStale} {busy} onfiles={recountFiles} />

      {#if screen.name === "dimensions"}
        <Probe />
      {/if}

      {#if checked.size}
        <div class="bulkbar">
          <strong>{count(checked.size)} ticked</strong>
          <span>
            {#if !pending.length}
              Already excluded.
            {:else}
              Saves {count(pending.length)} exclude {pending.length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.{pending.length < checked.size
                ? ` ${count(checked.size - pending.length)} already excluded.`
                : ""}
            {/if}
          </span>
          <button class="go" onclick={excludeChecked} disabled={saving || !pending.length}>
            {saving ? "Saving…" : `Exclude ${count(pending.length)}`}
          </button>
          <button onclick={clearChecked} disabled={saving}>Clear ticks</button>
        </div>
      {/if}

      <RuleBar
        {candidate}
        {screen}
        {saving}
        counts={counted === candidate ? counts : null}
        {busy}
        onedit={edit}
        onconfirm={confirm}
        onclear={clearCandidate}
      />

      {#if showSheet}
        <div class="sheetbar">
          <span>
            {#if sheet.exhausted && !sheet.count}
              No kept files match.
            {:else}
              {count(sheet.total ?? sheet.count)} files{sheet.loading ? " · loading…" : ""}
            {/if}
          </span>
          <span class="hint">
            Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.
          </span>
        </div>
      {:else}
        <div class="empty">
          {#if screen.sheet === false}
            <h2>Nothing to look at here</h2>
            <p>The list on the left shows what each exclude rule takes out.</p>
          {:else}
            <h2>{screen.prompt} on the left</h2>
            <p>
              Its files appear here{screen.rule === false
                ? "."
                : ", with what excluding them would do. Nothing is saved until you say so."}
            </p>
          {/if}
        </div>
      {/if}
    {/if}

    {#if showSheet || mode === "grid"}
      <!-- A sheet is made for one mode or the other and cannot change over. -->
      {#key mode}
        <Sheet
          bind:this={sheetView}
          key={placeKey}
          grouped={mode === "grid" ? grouped : ""}
          {fetchPage}
          total={mode === "grid" ? null : (counts?.page_paths ?? null)}
          triage={mode === "triage"}
          {excludedDirs}
          selecting={mode === "grid" && selecting}
          {selectedKeys}
          look={mode === "grid" ? look : "plain"}
          tall={mode === "grid" ? size : undefined}
          active={!day}
          dated={mode === "grid" && dated ? sort : null}
          {dates}
          onDay={pressDay}
          onMenu={mode === "grid" ? openMenu : null}
          onActivate={activate}
          onOverride={override}
          onExcludeFolder={excludeFolder}
          onSweepStart={sweepStart}
          onSweepMove={sweepMove}
          onSweepEnd={sweepEnd}
          onState={(state) => (sheet = { ...sheet, ...sheetState(state) })}
        />
      {/key}
    {/if}

    {#if mode === "grid" && shown.total === 0 && !shown.loading}
      <div class="nothing">
        {#if day}
          <h2>No photos from this day</h2>
          <button onclick={leaveDay}>All photos</button>
        {:else if Object.values(filters).some((values) => values.length)}
          <h2>No photos match these filters</h2>
          <button onclick={() => (filters = {})}>Clear filters</button>
        {:else}
          <h2>No photos here yet</h2>
          {#if !hosted}<button onclick={() => location.assign("/add")}>Add photos</button>{/if}
        {/if}
      </div>
    {/if}

    {#if day}
      <Sheet
        bind:this={daySheet}
        key={JSON.stringify(dayView)}
        {grouped}
        fetchPage={fetchDay}
        {look}
        tall={size}
        onMenu={openMenu}
        onActivate={activate}
        onState={(state) => (dayState = { ...dayState, ...sheetState(state) })}
      />
    {/if}
  </div>
</div>

{#if opened}
  <Overlay
    frames={opened.frames}
    cover={opened.cover}
    origin={opened.origin}
    prints={opened.prints}
    name={hosted ? null : opened.name}
    still={opened.still}
    {fixing}
    onfix={correctOpened}
    caption={loadCaption}
    onsameday={day ? null : (id) => openDay({ photo: id }, opened.at)}
    back={canStepBack}
    forward={canStepOn}
    onstep={walk}
    onreveal={hosted ? null : revealFrame}
    ontakeout={canTakeOut ? takeOutOpened : null}
    {seeingOut}
    onclose={closeOverlay}
  />
{/if}

{#if menu}
  <ContextMenu x={menu.x} y={menu.y} items={actionsOn(menu)} onclose={closeMenu} />
{/if}

<!-- Always here, because a live region that arrives with its words is not read out. -->
<div
  class="status"
  class:beside={mode === "triage"}
  class:above={mode === "grid" && (opened || (selecting && !day))}
  aria-live="polite"
>
  {#if failed}
    <Toast
      error
      text={failed?.text}
      action={failed?.retries.size ? { label: "Try again", run: retryFailed } : null}
      onclose={() => (failed = null)}
    />
  {/if}
  {#if notice}
    {#key notice}
      <Toast
        text={notice?.text}
        action={notice?.undo ? { label: "Undo", run: notice.undo } : null}
        onclose={() => (notice = null)}
      />
    {/key}
  {/if}
</div>

<style>
  .asks {
    margin: 0;
    line-height: 1.5;
  }

  /* As the sign-in page is: a column in the middle, and nothing else. */
  .stuck {
    position: fixed;
    inset: 0;
    z-index: 40;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
    max-width: 368px;
    margin: 0 auto;
    padding: 24px;
  }

  .stuck h1 {
    margin: 0;
    font-size: 32px;
    font-weight: 700;
    letter-spacing: -0.028em;
    line-height: 38px;
    text-wrap: balance;
  }

  .stuck p {
    text-wrap: pretty;
    margin: 12px 0 0;
    font-size: 16px;
    line-height: 24px;
    color: var(--text-2);
  }

  .stuck button {
    height: 48px;
    border: 0;
    border-radius: 24px;
    font-size: 16px;
  }

  .stuck .go {
    margin-top: 28px;
    font-weight: 600;
    color: var(--accent-ink);
    background: var(--accent);
  }

  .stuck .out {
    align-self: flex-start;
    margin: 16px 0 0 -16px;
    padding: 0 16px;
    color: var(--text-2);
    background: none;
  }

  .nothing {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--s-4);
    padding-top: 26vh;
  }

  .nothing h2 {
    margin: 0;
    font-size: var(--fs-400);
    font-weight: 500;
    color: var(--text-2);
  }

  .nothing button {
    padding: 0 var(--s-4);
    border-radius: var(--r-pill);
  }

  svg {
    flex: none;
    width: 14px;
    height: 14px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.7;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .back,
  .tablehead button,
  .bulkbar button {
    border-radius: var(--r-pill);
  }

  .back {
    gap: var(--s-1);
    padding-left: var(--s-2);
  }

  nav {
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .nav {
    justify-content: flex-start;
    gap: var(--s-3);
    min-height: 28px;
    text-align: left;
    font-weight: 400;
    padding: 0 var(--s-2);
    background: none;
    border-color: transparent;
  }

  .nav .n {
    width: 1em;
    text-align: right;
    color: var(--text-2);
    font-variant-numeric: tabular-nums;
  }

  .nav:hover:not(.on) {
    background: var(--raised);
  }

  .nav.on,
  .nav.on:hover {
    background: var(--picked);
    border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  }

  .tablehead {
    display: flex;
    gap: var(--s-2);
    align-items: center;
    margin-bottom: var(--s-2);
    flex-wrap: wrap;
  }

  /* The other write beside the rule bar, so it sits with it and not by the ticks. */
  .bulkbar {
    display: flex;
    gap: var(--s-3);
    align-items: center;
    flex-wrap: wrap;
    max-width: 880px;
    padding: var(--s-2) var(--s-3);
    margin-bottom: var(--s-3);
    border: 1px solid color-mix(in srgb, var(--accent) 55%, transparent);
    border-radius: var(--r-3);
    background: var(--picked);
  }

  .bulkbar span {
    flex: 1;
  }

  .bulkbar .go:not(:disabled) {
    color: var(--accent-ink);
    background: var(--accent);
    border-color: transparent;
  }

  .sheetbar {
    display: flex;
    gap: var(--s-4);
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    padding: var(--s-1) 0 var(--s-2);
    font-size: var(--fs-200);
  }

  .hint {
    color: var(--text-2);
  }

  .empty {
    padding: 16vh var(--s-4) 0;
    text-align: center;
  }

  .empty h2 {
    margin: 0 0 var(--s-2);
    font-size: var(--fs-400);
    font-weight: 600;
  }

  .empty p {
    margin: 0;
    color: var(--text-2);
  }

  .pad {
    padding: var(--s-1) 0;
  }

  .muted {
    color: var(--text-2);
  }
</style>
