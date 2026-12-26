// The date menu's arithmetic and the years' beside it, apart from the page so that it can
// be tested.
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

const APART = 20; // px between two years down the edge

/** The years down an edge `tall` px long: `{year, top, y}`, each as far down it as it is
 * down the sheet, which scrolls `reach`, but never nearer than `APART` to the next. */
export function ladder(months, reach, tall) {
  const out = [];
  for (const { day, top } of months) {
    const year = day?.slice(0, 4);
    if (!year || out.at(-1)?.year === year) continue;
    out.push({ year, top, y: Math.min(1, top / reach) * tall });
  }
  const apart = Math.min(APART, tall / Math.max(1, out.length - 1));
  for (let at = 1; at < out.length; at++) out[at].y = Math.max(out[at].y, out[at - 1].y + apart);
  let end = tall;
  for (let at = out.length - 1; at >= 0; at--, end -= apart) out[at].y = Math.min(out[at].y, end);
  return out;
}

/** Where the page scrolls to for a place on that edge, evenly between one year and the next. */
export function placeAt(rungs, reach, tall, y) {
  const next = rungs.findIndex((rung) => rung.y > y);
  const from = next < 0 ? rungs.at(-1) : (rungs[next - 1] ?? { top: 0, y: 0 });
  const to = next < 0 ? { top: reach, y: tall } : rungs[next];
  if (to.y <= from.y) return from.top;
  return from.top + ((to.top - from.top) * (y - from.y)) / (to.y - from.y);
}
