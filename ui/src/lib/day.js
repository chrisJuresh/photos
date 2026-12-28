// A `YYYY-MM-DD` as a heading.

// Made once each: making one takes longer than a hundred dates do.
const [LONG, SHORT] = /** @type {const} */ (["long", "short"]).map(
  (style) =>
    new Intl.DateTimeFormat(undefined, { weekday: style, day: "numeric", month: style, year: "numeric" }),
);

/** @param {string} day */
export function dayLabel(day, style = "long") {
  return (style === "long" ? LONG : SHORT).format(dateOf(day));
}

const MONTH = new Intl.DateTimeFormat(undefined, { month: "long" });
const BRIEF = new Intl.DateTimeFormat(undefined, { month: "short" });
const DATE = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short" });
const WEEKDAY = new Intl.DateTimeFormat(undefined, { weekday: "short" });

/** @param {string} day */
function dateOf(day) {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date);
}

/** The month a day is in, in two halves: "Mar" and "2024". Null is a photograph with no
 * date.
 * @param {string | null} day */
export function monthName(day) {
  if (!day) return { name: "No date", year: "" };
  return { name: BRIEF.format(dateOf(day)), year: day.slice(0, 4) };
}

/** The words of a date that stands beside its day. `year` only on the first of a month.
 * @param {string | null} day */
export function dateParts(day, month) {
  if (!day) return { month: "No date", year: "", date: "", weekday: "" };
  const at = dateOf(day);
  return {
    month: BRIEF.format(at),
    year: month ? day.slice(0, 4) : "",
    date: String(at.getDate()),
    weekday: WEEKDAY.format(at),
  };
}

/** What a day's heading says in `width` px: pairs of a word that matters and the one after
 * it that does not. "Jan 16" and "Mon", always in that form. The first day of a month says
 * so instead of the month being named twice: "December" and "2022", then "29" and "Thu".
 * @param {string | null} day
 * @returns {[string, string][]} */
export function heading(day, month, width) {
  if (!day) return [["No date", ""]];
  const at = dateOf(day);
  const year = day.slice(0, 4);
  const date = DATE.format(at);
  const weekday = WEEKDAY.format(at);
  if (month && width >= 164) {
    const name = (width >= 202 ? MONTH : BRIEF).format(at);
    return [[name, year], [String(at.getDate()), weekday]];
  }
  if (width < 112) return [[date, ""]];
  return [[date, month ? year : weekday]];
}

// Where the dates go when the grid is sorted by date. Remembered between visits, as the
// stacking is.
export const DATES = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" },
];

const KEY = "photos.days";

/** "above" unless another was chosen. It was once a switch, whose "off" still counts. */
export function restoreDates() {
  const kept = localStorage.getItem(KEY);
  return DATES.some(({ value }) => value === kept) ? kept : "above";
}

/** @param {string} where */
export function rememberDates(where) {
  localStorage.setItem(KEY, where);
  return where;
}
