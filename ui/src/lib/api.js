// Every call the client makes, in one place, plus the two guards that keep a
// 250 ms endpoint usable behind a text field.

import { STAY } from "./kept.js";
import { holdBack } from "./pictures.js";
import { root } from "./viewing.js";

// Only undefined and null are dropped, never the empty string. `ext = ''` is a
// real predicate covering 641,764 paths in this corpus — the files with no
// extension — and treating "" as absent would make screen 2's largest row the
// one row you cannot click.
//
// An array becomes one repeated parameter per value, which is the form
// `photolib.browse` reads for a filter: a camera name or a source root can
// contain anything, so joining them on a comma would make the separator part of
// a value. An empty array contributes nothing, so an untouched filter is absent
// from the URL rather than present and empty.
/** @param {Record<string, any>} params */
function query(params) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      for (const item of value) search.append(key, String(item));
    } else {
      search.set(key, String(value));
    }
  }
  const text = search.toString();
  return text ? "?" + text : "";
}

/** Where a read goes. @param {string} path @param {Record<string, any>} [params] */
export const address = (path, params = {}) => path + query(params);

async function get(path, params = {}) {
  const response = await fetch(root + address(path, params));
  if (response.status === 401) location.replace("/login"); // the hosted site's, once its session is over
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(`${path} ${response.status}${body.error ? " (" + body.error + ")" : ""}`);
  }
  const body = await response.json();
  // Before anything can ask for a picture of what is in it. `/api/out` says it photo by photo.
  if (Array.isArray(body.hidden)) holdBack(body.hidden);
  return body;
}

async function post(path, payload) {
  const response = await fetch(root + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (response.status === 204) return null;
  if (response.status === 401) location.replace("/login");
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`${path} ${response.status}${body.error ? " (" + body.error + ")" : ""}`);
  }
  return body;
}

// A candidate rule as the query string the read endpoints parse. `is null`
// carries no value and `in` arrives comma-joined, which is what triage_api's
// own parser expects — the split happens server side.
export function candidateParams(rule) {
  if (!rule) return {};
  return {
    column: rule.column,
    op: rule.op,
    value: Array.isArray(rule.value) ? rule.value.join(",") : rule.value,
    decision: rule.decision,
  };
}

export const api = {
  // --- reads
  photos: (params) => get("/api/photos", params),

  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => get("/api/facets"),

  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (params) => get("/api/day", params),

  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (rule, at) => get("/api/triage/counts", { ...candidateParams(rule), at }),

  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => get("/api/triage/files"),

  screen: (name, params = {}) => get("/api/triage/screen", { name, ...params }),

  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (path) => get("/api/triage/tree", { path }),

  page: (rule, cursor, limit = 500) =>
    get("/api/triage/page", { ...candidateParams(rule), limit, ...(cursor || {}) }),

  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => get("/api/triage/probe"),

  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (rule, at) => post("/api/triage/rules/add", { ...rule, at }),
  deleteRule: (id) => post("/api/triage/rules/delete", { id }),
  moveRule: (id, at) => post("/api/triage/rules/move", { id, at }),
  override: (sha256, decision) => post("/api/triage/override", { sha256, decision }),

  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => get("/api/people"),
  faces: (params) => get("/api/people/faces", params),
  name: (answer) => post("/api/people", answer),

  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (photos) => post("/api/people/in", { photos }),
  notIn: (person, photos) => post("/api/people/photos", { action: "not", person, photos }),
  undoNotIn: (undo) => post("/api/people/photos", undo),

  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (params) => get("/api/out", params),
  hide: (photos, hidden) => post("/api/out", { photos, hidden }),

  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (fix) => post("/api/stack", fix),

  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (photos, out) => post("/api/take-out", { photos, out }),

  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => get("/api/accounts"),
  accountPhotos: (person) => get("/api/accounts/count", { person }),
  account: (change) => post("/api/accounts", change),

  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (stay) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch"); // and nothing is locked for it
    const page = document.documentElement;
    page.classList.add("leaving"); // at once: a browser can take seconds to clear its cache before it answers
    try {
      const response = await fetch("/logout", { method: "POST", headers: stay ? { [STAY]: "1" } : {} });
      if (!response.ok) throw new Error(`/logout ${response.status}`);
      location.replace("/login");
    } catch (error) {
      page.classList.remove("leaving");
      throw error;
    }
  },

  // --- the two surfaces that leave the process
  revealPhoto: (id) => post("/api/reveal", { id }),
  revealOrigin: (origin) => post("/api/reveal", { origin }),

  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const response = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    });
    const body = await response.json().catch(() => ({}));
    if (response.status !== 202 && response.status !== 409) {
      throw new Error(`/api/triage/rebuild ${response.status}`);
    }
    return body;
  },

  rebuildStatus: () => get("/api/triage/rebuild"),
};

/** Drops any response that a newer request has already overtaken. */
export function sequencer() {
  let issued = 0;
  let settled = 0;
  return async function run(work) {
    const mine = ++issued;
    const value = await work();
    if (mine <= settled) return { stale: true, value: undefined };
    settled = mine;
    return { stale: false, value };
  };
}

/** Trailing-edge debounce. The counts endpoint is 250 ms; typing is faster. */
export function debounce(fn, ms) {
  let timer = 0;
  const wrapped = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
  wrapped.cancel = () => clearTimeout(timer);
  wrapped.now = (...args) => {
    clearTimeout(timer);
    fn(...args);
  };
  return wrapped;
}

const UNITS = ["B", "KB", "MB", "GB", "TB"];

/** Decimal GB, as archive/PLAN.md's tables use. */
export function bytes(value) {
  let size = Number(value) || 0;
  let unit = 0;
  while (size >= 1000 && unit < UNITS.length - 1) {
    size /= 1000;
    unit++;
  }
  return `${size < 10 && unit > 0 ? size.toFixed(2) : Math.round(size).toLocaleString()} ${UNITS[unit]}`;
}

export function count(value) {
  return (Number(value) || 0).toLocaleString();
}
