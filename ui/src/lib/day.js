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

/** The month a day is in, in two halves: "March" and "2024". Null is a photograph with no
 * date. `brief` cuts the month down.
 * @param {string | null} day */
export function monthName(day, brief = false) {
  if (!day) return { name: "No date", year: "" };
  const [year, month] = day.split("-").map(Number);
  return {
    name: (brief ? BRIEF : MONTH).format(new Date(year, month - 1)),
    year: String(year),
  };
}

const NAME = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "long" });
const SHORT = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short" });
const WEEKDAY = new Intl.DateTimeFormat(undefined, { weekday: "long" });

/** The two halves of a heading: "6 September" and "Sunday". `short` has the month cut down.
 * @param {string | null} day */
export function dayName(day, short = false) {
  if (!day) return { name: "No date", weekday: "" };
  const [year, month, date] = day.split("-").map(Number);
  const at = new Date(year, month - 1, date);
  return { name: (short ? SHORT : NAME).format(at), weekday: WEEKDAY.format(at) };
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
