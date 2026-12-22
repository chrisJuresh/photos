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

const MONTH = new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" });

/** The month a day is in, by name; null is a photograph with no date.
 * @param {string | null} day */
export function monthLabel(day) {
  if (!day) return "No date";
  const [year, month] = day.split("-").map(Number);
  return MONTH.format(new Date(year, month - 1));
}
