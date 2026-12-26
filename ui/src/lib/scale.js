// The date menu's arithmetic, apart from the page so that it can be tested.
//
// `months` is `{day, top}` in sheet order, `top` being where the page scrolls to for that
// month to begin, and `end` how far down the last of them goes.

/** A row to a year, in sheet order: `{year, months}`, the twelve of them `{day, top, much}`
 * or null where nothing was taken. `much` is 0 to 1, how much of the sheet a month takes up
 * against the longest, by its logarithm: a holiday is a hundred times an ordinary month. */
export function years(months, end) {
  const dated = months
    .map(({ day, top }, at) => ({ day, top, tall: Math.max(1, (months[at + 1]?.top ?? end) - top) }))
    .filter((one) => one.day);
  const logs = dated.map((one) => Math.log(one.tall));
  const least = Math.min(...logs);
  const span = Math.max(...logs) - least || 1;
  const out = [];
  dated.forEach(({ day, top }, at) => {
    const year = day.slice(0, 4);
    if (out.at(-1)?.year !== year) out.push({ year, months: Array(12).fill(null) });
    out.at(-1).months[Number(day.slice(5, 7)) - 1] = { day, top, much: (logs[at] - least) / span };
  });
  return out;
}

/** The month at `column` of a year, or the nearest there is; its first on the sheet if
 * `column` is before January, which is the year's name. */
export function nearest(row, column) {
  const held = row.months.map((one, at) => ({ one, at })).filter(({ one }) => one);
  const away = column < 0 ? ({ one }) => one.top : ({ at }) => Math.abs(at - column);
  return held.reduce((a, b) => (away(b) < away(a) ? b : a)).one;
}
