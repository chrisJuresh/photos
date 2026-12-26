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

/**
 * The years down an edge `tall` px long, in sheet order, with the months of the `open` one
 * under its name (the first year's, if that is not there):
 * `{rungs: [{year, y, tall, slots}], pitch, named}`.
 *
 * Two distances make all of it: `pitch` from a name to a letter and from letter to letter,
 * and a wider one from a year to the next. They give way as the edge gets shorter, and what
 * they do not fill is left at both ends. Without room for letters `named` is false.
 *
 * `slots` are the twelve months in sheet order, null where nothing was taken: `{day, top, end,
 * y, tall}`, `top` to `end` of the page, which scrolls `reach`, being `y` to `y + tall` of
 * the edge.
 */
export function ladder(months, reach, tall, open = null) {
  const years = [];
  months.forEach(({ day, top }, at) => {
    if (!day) return;
    const year = day.slice(0, 4);
    if (years.at(-1)?.year !== year) years.push({ year, held: [] });
    years.at(-1).held.push({ day, top, end: Math.max(top, Math.min(reach, months[at + 1]?.top ?? reach)) });
  });
  if (!years.length) return { rungs: [], pitch: 0, named: false };
  const days = years.flatMap((one) => one.held);
  const newest = days[0].day > days.at(-1).day;

  // Whole pixels, so that every letter is as sharp as the next.
  const count = years.length;
  let pitch = Math.max(12, Math.min(16, Math.floor((tall - count * 24) / 12)));
  let apart = Math.min(36, Math.floor((tall - 12 * pitch) / count));
  const named = apart >= 14;
  if (!named) {
    pitch = 14;
    apart = Math.min(36, tall / count);
  }
  const wide = named ? (years.find((one) => one.year === open) ?? years[0]) : null;
  const all = count * apart + (named ? 12 * pitch : 0) - Math.max(0, apart - pitch);
  let y = Math.max(0, Math.floor((tall - all) / 2));
  const rungs = years.map((one) => {
    const rung = { year: one.year, y, tall: apart + (one === wide ? 12 * pitch : 0), slots: Array(12).fill(null) };
    const step = one === wide ? pitch : Math.max(0, apart - pitch) / 12;
    for (const month of one.held) {
      const from = Number(month.day.slice(5, 7)) - 1;
      const slot = newest ? 11 - from : from;
      rung.slots[slot] = { ...month, y: y + pitch + slot * step, tall: step };
    }
    y += rung.tall;
    return rung;
  });
  return { rungs, pitch, named };
}

/** What is at `y` on the edge: `{day, top}`, where to scroll to and the month that is in. A
 * year's name is where the year starts, and a month nothing was taken in is the end of the
 * one before it. */
export function placeAt({ rungs }, y) {
  const rung = rungs.filter((one) => one.y <= y).at(-1) ?? rungs[0];
  const held = rung.slots.filter(Boolean);
  const month = held.filter((one) => one.y <= y).at(-1);
  if (!month) return { day: held[0].day, top: held[0].top };
  const part = month.tall ? Math.min(1, (y - month.y) / month.tall) : 0;
  return { day: month.day, top: month.top + (month.end - month.top) * part };
}
