// How large the grid draws its photographs: the usual height of a row, in px. Remembered
// between visits, as the stacking is.

import { TARGET_H } from "./layout.js";

// Each about a third more than the last, so that every press looks like the same amount.
export const SIZES = [95, 125, 165, TARGET_H, 290, 380];

const KEY = "photos.zoom";

/** The size `by` steps from this one, or null past either end.
 * @param {number} size
 * @param {number} by */
export function beyond(size, by) {
  return SIZES[SIZES.indexOf(size) + by] ?? null;
}

export function restoreZoom() {
  const kept = Number(localStorage.getItem(KEY));
  return SIZES.includes(kept) ? kept : TARGET_H;
}

/** @param {number} size */
export function rememberZoom(size) {
  localStorage.setItem(KEY, String(size));
  return size;
}
