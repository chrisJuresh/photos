// The year scale's arithmetic, apart from the page so that it can be tested.
//
// `months` is `{day, top}` in sheet order, `reach` how far the page scrolls and `tall` how
// long the scale is. A month's `top` is where the page has to scroll to for it to begin.

const LABEL = 18; // px between two years' names
const DOT = 8; // and between two marks

const down = (top, reach, tall) => Math.min(1, top / reach) * tall;

/** What is drawn: `{day, top, y, year}`, `year` null for a month that is only a dot. A year
 * is named at its first month here, or the first that keeps clear of the year before. */
export function marks(months, reach, tall) {
  if (tall <= 0) return [];
  const out = [];
  let named = -Infinity;
  let last = -Infinity;
  let before = "";
  for (const { day, top } of months) {
    if (!day) continue;
    const y = down(top, reach, tall);
    const year = day.slice(0, 4);
    if (year !== before && y - named >= LABEL) {
      // The dots just above would show through the name.
      while (out.length && out.at(-1).year === null && y - out.at(-1).y < LABEL / 2) out.pop();
      out.push({ day, top, y, year });
      named = last = y;
      before = year;
    } else if (y - last >= DOT && y - named >= LABEL / 2 + 2) {
      out.push({ day, top, y, year: null });
      last = y;
    }
  }
  return out;
}

/** The month at `y`: the one a year's name stands at if `y` is on the name, and otherwise
 * the one that takes up that part of the scale. */
export function monthAt(months, drawn, reach, tall, y) {
  const name = drawn.find((mark) => mark.year !== null && Math.abs(mark.y - y) <= LABEL / 2);
  if (name) return { day: name.day, top: name.top };
  let found = months[0] ?? null;
  for (const month of months) {
    if (down(month.top, reach, tall) > y) break;
    found = month;
  }
  return found;
}
