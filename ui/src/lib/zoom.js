// How large the grid draws its photographs: how tall a row may be, in px. Remembered
// between visits, as the stacking is.

import { LARGEST_H, TARGET_H } from "./layout.js";

// Where the header's minus and plus stop. Each is about a third more than the last, so that
// every press looks like the same amount. The slider between them stops anywhere.
export const SIZES = [95, 125, 165, TARGET_H, 290, LARGEST_H];

// The sizes the photographs come to rest at: those, and one between each two. The
// photographs of a phone's rows, being few, are often that far from what was asked for anyway.
export const RUNGS = SIZES.flatMap((size, i) => (i ? [Math.round(Math.sqrt(SIZES[i - 1] * size)), size] : [size]));

/** The nearest of them.
 * @param {number} size */
export function settled(size) {
  const off = (one) => Math.abs(Math.log(one / size));
  return RUNGS.reduce((best, one) => (off(one) < off(best) ? one : best));
}

const LEAST = SIZES[0];
const MOST = SIZES[SIZES.length - 1];

const KEY = "photos.zoom";

/** The next stop up from this size (`by` 1) or down (-1), or null past either end. It goes from
 * what the photographs are at, or a press would only bring the slider to where they are already.
 * @param {number} size
 * @param {number} by
 * @param {number[]} [stops] */
export function beyond(size, by, stops = SIZES) {
  const from = settled(size);
  return (by > 0 ? stops.find((one) => one > from) : stops.filter((one) => one < from).at(-1)) ?? null;
}

/** How far along the slider a size is, 0 to 100. By ratio and not by px, so that a drag
 * changes the photographs as fast at one end as at the other.
 * @param {number} size */
export function placeOf(size) {
  return (100 * Math.log(size / LEAST)) / Math.log(MOST / LEAST);
}

/** The size at a place on it.
 * @param {number} place */
export function sizeAt(place) {
  return Math.round(LEAST * (MOST / LEAST) ** (place / 100));
}

export function restoreZoom() {
  const kept = Number(localStorage.getItem(KEY));
  return kept >= LEAST && kept <= MOST ? kept : TARGET_H;
}

/** @param {number} size */
export function rememberZoom(size) {
  localStorage.setItem(KEY, String(size));
  return size;
}
