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
