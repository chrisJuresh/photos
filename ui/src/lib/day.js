// A `YYYY-MM-DD` as a heading.

/** @param {string} day */
export function dayLabel(day, style = "long") {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date).toLocaleDateString(undefined, {
    weekday: style === "long" ? "long" : "short",
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
  });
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

/** What is on a day's tile. `year` only on the first of a month.
 * @param {string | null} day */
export function dateTile(day, month) {
  if (!day) return { month: "No date", year: "", date: "", weekday: "" };
  const at = dateOf(day);
  return {
    month: (month ? MONTH : BRIEF).format(at),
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

// Whether the grid is laid out by day when it is sorted by date. Remembered between visits,
// as the stacking is; on until it is turned off.
const KEY = "photos.days";

export function restoreByDay() {
  return localStorage.getItem(KEY) !== "off";
}

/** @param {boolean} on */
export function rememberByDay(on) {
  localStorage.setItem(KEY, on ? "on" : "off");
  return on;
}
