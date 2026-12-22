// The eight screens, in archive/PLAN.md's order, which is cheapest and most decisive
// first so the working set collapses fast.
//
// A screen is mostly data: which server aggregate feeds its table, and what
// clicking one of its rows means as a candidate rule. The two exceptions carry
// a flag rather than a special case in App.svelte:
//
//   screen 0 has no contact sheet   — it lists rules, not files
//   screen 5 has no rule            — messaging apps strip EXIF, so a missing
//                                     camera tag is not evidence of anything

export const PHOTOS_ROOT = "G:\\photos";

/** @typedef {{column: string, op: string, value: any, decision?: string}} Rule */

export const SCREENS = [
  {
    id: 0,
    name: "no_image_content",
    title: "Excluded so far",
    blurb: "What each exclude rule takes out. Delete a rule to undo it.",
    sheet: false,
    rule: false,
    heading: ["rule", ""],
    picker: "By rule",
    toRule: () => null,
  },
  {
    id: 1,
    name: "containers",
    title: "Folder names",
    blurb: "Apps and tools fill folders such as caches and downloaded packages. A rule here matches every folder with that name.",
    heading: ["folder name", "folders"],
    // The leaderboard is the survey-time rollup over the WHOLE inventory and
    // does not move as you type. Re-costing it live is 1.9-3.2 s because the
    // top 50 segments span 1,953,553 of the 2,894,845 rows in the segment
    // index, so it is offered as a button and never as a default.
    relive: "Count only what is still kept",
    picker: "Folders by name",
    prompt: "Pick a folder name",
    toRule: (row) => ({ column: "dir_segment", op: "=", value: row.key }),
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (row) => (row.key === "" ? "(no extension)" : row.key),
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (row) => ({ column: "ext", op: "=", value: row.key }),
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (row) =>
      row.key === "unknown"
        ? "unknown"
        : row.key.startsWith(">")
          ? `over ${row.key.slice(1)} px`
          : `${row.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (row) => {
      if (row.key === "unknown") return { column: "long_edge", op: "is null", value: null };
      if (row.key === ">1024") return { column: "long_edge", op: ">", value: 1024 };
      return { column: "long_edge", op: "<=", value: Number(row.key.replace("<=", "")) };
    },
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (row) => ({ column: "dims", op: "=", value: row.key }),
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: false,
    heading: ["camera", ""],
    label: (row) => (row.key === "exif camera" ? "with camera info" : "without camera info"),
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (row) => ({
      column: "camera",
      op: "=",
      value: row.key === "exif camera" ? 1 : 0,
    }),
  },
  {
    id: 6,
    name: "source_folder",
    title: "Source folder",
    blurb: "Your top folders, then the folders inside each one.",
    heading: ["folder", ""],
    drill: true,
    picker: "Folders",
    prompt: "Pick a folder",
    toRule: (row, root) => ({
      column: "dir_under",
      op: "=",
      value: root ? `${PHOTOS_ROOT}\\${root}\\${row.key}` : `${PHOTOS_ROOT}\\${row.key}`,
    }),
  },
  {
    id: 7,
    name: "undecided",
    title: "Everything still undecided",
    blurb: "Everything your rules still keep, as thumbnails. Look through it before you apply.",
    table: false,
    heading: [],
    toRule: () => null,
  },
  {
    id: 8,
    name: "directory_tree",
    title: "Directory tree",
    blurb: "Folders that still hold kept files, biggest first. Excluding one takes its subfolders too.",
    // The tree is this screen's picker, so there is no aggregate table and the
    // contact sheet waits for a folder to be clicked rather than paging the
    // whole remainder the way screen 7 does.
    table: false,
    tree: true,
    heading: [],
    // Whatever the tree hands back is already the lowercased form a `dir_under`
    // rule stores, so the row's own path is the value unchanged.
    picker: "Folder tree",
    prompt: "Pick a folder",
    toRule: (row) => ({ column: "dir_under", op: "=", value: row.key }),
  },
];

/**
 * The directory one path sits in, or '' if excluding it would be too much.
 *
 * Too much is anything not strictly below `PHOTOS_ROOT`: a tile sitting directly
 * in `G:\photos` would otherwise offer "exclude the entire library" as a
 * one-click button on a photograph, which is not a thing a corner chip should be
 * able to do. Both separators are looked for because a path is only guaranteed
 * to be what the walk recorded.
 */
export function folderOf(path) {
  const at = Math.max(path.lastIndexOf("\\"), path.lastIndexOf("/"));
  if (at <= 0) return "";
  const dir = path.slice(0, at);
  const root = PHOTOS_ROOT.toLowerCase();
  return dir.toLowerCase().startsWith(root + "\\") ? dir : "";
}

/**
 * Is `dir` one of `dirs`, or below one of them?
 *
 * `dirs` are already lowercased and stripped of a trailing separator; `dir` is
 * lowercased here. This *is* coverage rather than the exact identity
 * `decisionOf` settles for, and affordably so: a `dir_under` rule is a subtree
 * by definition, and there are a handful of them against one string compare
 * each.
 */
export function isUnder(dirs, dir) {
  const key = dir.toLowerCase();
  return dirs.some((d) => key === d || key.startsWith(d + "\\"));
}

export function describe(rule) {
  if (!rule) return "everything still kept";
  if (rule.op === "is null") return `${rule.column} is null`;
  return `${rule.column} ${rule.op} ${JSON.stringify(rule.value)}`;
}

const PIXELS = { width: "wide", height: "tall", long_edge: "on the long side" };

/** A rule in words, for a person. `describe` is the literal form. */
export function sentence(rule) {
  const { column, op, value } = rule;
  if (column in PIXELS) {
    if (op === "is null") return "Files with no known size";
    const size = op === "<=" ? `${value} px or less` : op === ">" ? `over ${value} px` : `${value} px`;
    return `Images ${size} ${PIXELS[column]}`;
  }
  if (op === "is null") return "Files of unknown kind";
  const list = Array.isArray(value) ? value.join(", ") : value;
  if (column === "dir_segment") return `Every folder named “${value}”`;
  if (column === "dir_under") return `Everything in ${value}`;
  if (column === "ext") return value === "" ? "Files with no extension" : `All ${list} files`;
  if (column === "root") return `Everything in the top folder ${list}`;
  if (column === "kind") return `Files of kind ${list}`;
  if (column === "dims") return `Images exactly ${value}`;
  return Number(value) ? "Files with camera info" : "Files without camera info";
}

// Values compare case-insensitively because the engine lowercases them before
// it compares: `ext = '.PNG'` and `ext = '.png'` are one rule, not two. `is
// null` carries null on both sides, which is screen 3's `unknown` band.
function sameValue(a, b) {
  if (typeof a === "string" && typeof b === "string") return a.toLowerCase() === b.toLowerCase();
  return a === b;
}

/**
 * The saved rule set's decision on one item, or null if no rule names it.
 *
 * Screen 1's leaderboard is the survey-time rollup over the whole inventory, so
 * a segment you excluded five minutes ago is still on it with its original
 * numbers — without this there is nothing on the row to say you already decided
 * it. The other screens list only what is still kept, so what shows there is
 * mostly `include` and the absence of a mark.
 *
 * This is exact predicate identity and deliberately not coverage: a row whose
 * whole tree some *other* rule already took is not marked, because answering
 * that is screen 1's 1.9-3.2 s live re-cost and this is meant to cost nothing.
 *
 * @param {Array<{term?: Rule, decision: string}>} rules
 * @param {Rule | null} term
 */
export function decisionOf(rules, term) {
  if (!term) return null;
  const found = rules.find(
    (rule) =>
      rule.term &&
      rule.term.column === term.column &&
      rule.term.op === term.op &&
      sameValue(rule.term.value, term.value),
  );
  return found ? found.decision : null;
}
