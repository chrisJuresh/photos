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

export const NAME = 16; // px a year's name takes down the edge
const LETTER = 13; // and a month's, in the year that is open

/**
 * The years down an edge `tall` px long, in sheet order: `{year, y, tall, months}`. Each has
 * the same room, its name and then its twelve months evenly, so that a place in it is a time
 * of year. `months` are the ones there are, `{day, top, end, y, tall}`: `top` to `end` of the
 * page, which scrolls `reach`, is `y` to `y + tall` of the edge. `open` is a year given the
 * room to name its months.
 */
export function ladder(months, reach, tall, open = null) {
  const out = [];
  months.forEach(({ day, top }, at) => {
    if (!day) return;
    const year = day.slice(0, 4);
    if (out.at(-1)?.year !== year) out.push({ year, months: [] });
    out.at(-1).months.push({ day, top, end: Math.max(top, Math.min(reach, months[at + 1]?.top ?? reach)) });
  });
  if (!out.length) return out;
  const days = out.flatMap((rung) => rung.months);
  const newest = days[0].day > days.at(-1).day;
  const others = out.length - 1;
  const wide = out.some((rung) => rung.year === open)
    ? Math.max(tall / out.length, Math.min(NAME + 12 * LETTER, tall - others * NAME))
    : tall / out.length;
  let y = 0;
  for (const rung of out) {
    rung.y = y;
    rung.tall = open === null || rung.year === open || !others ? wide : (tall - wide) / others;
    y += rung.tall;
    const step = Math.max(0, rung.tall - NAME) / 12;
    for (const month of rung.months) {
      const from = Number(month.day.slice(5, 7)) - 1;
      month.y = rung.y + NAME + (newest ? 11 - from : from) * step;
      month.tall = step;
    }
  }
  return out;
}

/** How far down the edge the page is when it is scrolled to `top` and in the month of `day`;
 * two months can begin in one row, so `top` does not say which. Null if it is not there. */
export function placeOf(rungs, top, day) {
  const rung = rungs.find((one) => day?.startsWith(one.year));
  const month = rung?.months.find((one) => one.day.slice(0, 7) === day.slice(0, 7));
  if (!month) return null;
  const part = (top - month.top) / Math.max(1, month.end - month.top);
  return month.y + month.tall * Math.max(0, Math.min(1, part));
}

/** What is at `y` on the edge: `{day, top}`, where to scroll to and the month that is in. A
 * year's name is where the year starts, and a month nothing was taken in is the end of the
 * one before it. */
export function placeAt(rungs, y) {
  const rung = rungs.filter((one) => one.y <= y).at(-1) ?? rungs[0];
  const month = rung.months.filter((one) => one.y <= y).at(-1);
  if (!month || y < rung.y + NAME) return { day: rung.months[0].day, top: rung.months[0].top };
  const part = month.tall ? Math.min(1, (y - month.y) / month.tall) : 0;
  return { day: month.day, top: month.top + (month.end - month.top) * part };
}
