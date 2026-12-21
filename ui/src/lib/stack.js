// How the grid draws stacks: whether it does, which look, and how eagerly photographs
// are gathered into one. A preference about the grid, so it is remembered between
// visits; the sort and the filters are a search and are not.

const KEY = "photos.stack";

export const LOOKS = [
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" },
  { value: "deck", label: "Deck" },
];

// `level` is null until one is chosen, meaning whichever the server defaults to.
const DEFAULT = { on: true, look: LOOKS[0].value, level: null };

/** A stored setting, checked field by field: anything on this origin can write it. */
export function read(text) {
  let stored = null;
  try {
    stored = JSON.parse(text ?? "");
  } catch {
    return { ...DEFAULT };
  }
  if (stored === null || typeof stored !== "object") return { ...DEFAULT };
  return {
    on: stored.on !== false,
    look: LOOKS.some((look) => look.value === stored.look) ? stored.look : DEFAULT.look,
    level: typeof stored.level === "string" && stored.level ? stored.level : null,
  };
}

export function restore() {
  return read(localStorage.getItem(KEY));
}

export function remember({ on, look, level }) {
  const state = { on, look, level };
  localStorage.setItem(KEY, JSON.stringify(state));
  return state;
}

/** Drop a remembered level the server no longer offers, back to its default. */
export function settle(stacking, levels) {
  if (stacking.level === null) return stacking;
  if (levels.some((entry) => entry.value === stacking.level)) return stacking;
  return { ...stacking, level: null };
}

/** What stacking adds to a photos request. */
export function params(stacking) {
  if (!stacking.on) return {};
  return { stack: "on", ...(stacking.level === null ? {} : { level: stacking.level }) };
}
