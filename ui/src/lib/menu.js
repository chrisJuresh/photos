// Arrow keys inside a menu. A menu is one or more `[data-col]`s of `[data-item]`s; a
// column laid out sideways swaps which arrows walk it and which leave it.

const STEP = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };

/** @param {KeyboardEvent} event */
export function rove(event) {
  const target = /** @type {HTMLElement} */ (event.target);
  const menu = /** @type {HTMLElement} */ (event.currentTarget);
  const typing = target instanceof HTMLInputElement;
  // A search box keeps every key it has a use for; only Down leaves it.
  if (typing && event.key !== "ArrowDown") return;
  const col = target.closest("[data-col]") ?? menu.querySelector("[data-col]");
  if (!col) return;
  const items = itemsOf(col);
  const here = items.indexOf(target);

  /** @type {HTMLElement | undefined} */
  let next;
  if (event.key === "Home") next = items[0];
  else if (event.key === "End") next = items[items.length - 1];
  else {
    const [axis, delta] = STEP[event.key] ?? [];
    if (!axis) return;
    // Side by side within the column — a segmented control, a row of cards.
    const row = target.closest("[data-row]");
    if (row && axis === "x") next = itemsOf(row)[itemsOf(row).indexOf(target) + delta];
    else if (row) {
      const inside = itemsOf(row);
      next = items[items.indexOf(delta > 0 ? inside[inside.length - 1] : inside[0]) + delta];
    } else if (axis === (getComputedStyle(col).flexDirection === "row" ? "x" : "y")) {
      next = items[here + delta];
    } else {
      const cols = [...menu.querySelectorAll("[data-col]")];
      const other = cols[cols.indexOf(col) + delta];
      const inOther = other ? itemsOf(other) : [];
      next = inOther.find((item) => item.dataset.current === "true") ?? inOther[0];
    }
  }
  event.preventDefault();
  next?.focus();
}

/** @returns {HTMLElement[]} */
function itemsOf(node) {
  return [...node.querySelectorAll("[data-item]:not(:disabled)")];
}

/** Open and close: a short drop out of the control that asked for it. */
export function pop(node, { duration = 170 } = {}) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return {
    duration: still ? 0 : duration,
    css: (t) => {
      const away = (1 - t) ** 3;
      return `opacity: ${t}; transform: translateY(${-10 * away}px) scale(${1 - 0.04 * away})`;
    },
  };
}

/** The same from below, for what appears at the foot of the window. */
export function rise(node, { duration = 180 } = {}) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return {
    duration: still ? 0 : duration,
    css: (t) => `opacity: ${t}; transform: translateY(${8 * (1 - t) ** 3}px)`,
  };
}
