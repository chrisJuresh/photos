// Zooming into a photograph that is being looked at: how large it is drawn and how far it has
// been moved. Pure, so it can be asserted without a browser.

/** As it fits the window. `x` and `y` are how far its middle has moved from there. */
export const WHOLE = { scale: 1, x: 0, y: 0 };

const CLOSEST = 8; // times the size that fits
const DOTS = 2; // or this many of the screen's pixels to one of the photograph's, if that is closer
const PER_PIXEL = 0.002; // of the wheel; a notch is 100, which is about a fifth larger
const PER_PINCH = 0.01; // what a trackpad's pinch reports is smaller
const LINE = 33; // pixels, for a browser that counts the wheel in lines

/** How far in it goes. `long` is its longer side in its own pixels, or 0 while that is not known. */
export const closest = (box, long, density) =>
  Math.max(CLOSEST, (DOTS * long) / (Math.max(box.w, box.h, 1) * density));

/** How much larger a double tap makes it. */
export const TAPPED = 2.5;

/** What one turn of the wheel multiplies the size by. @param {WheelEvent} event */
export const turned = ({ deltaY, deltaMode, ctrlKey }) =>
  Math.exp(-deltaY * (deltaMode === 1 ? LINE : 1) * (ctrlKey && Math.abs(deltaY) < 50 ? PER_PINCH : PER_PIXEL));

// Its edge comes no further in than the window's, and one narrower than the window stays put.
// `off` is how far the middle of its place is from the middle of the window.
function within(at, size, room, off) {
  const spare = Math.max(0, (size - room) / 2);
  return Math.min(Math.max(at, Math.min(0, -spare - off)), Math.max(0, spare - off));
}

/** Moved by `dx`, `dy`. `box` is its place in the window, `room`. */
export function moved(view, dx, dy, box, room) {
  if (view.scale <= 1) return WHOLE;
  return {
    scale: view.scale,
    x: within(view.x + dx, box.w * view.scale, room.w, box.x + box.w / 2 - room.w / 2),
    y: within(view.y + dy, box.h * view.scale, room.h, box.y + box.h / 2 - room.h / 2),
  };
}

/** `by` times as large, with what is under `point` staying there. */
export function zoomed(view, by, point, box, room, most) {
  const scale = Math.min(Math.max(view.scale * by, 1), most);
  const grown = scale / view.scale;
  const x = point.x - (box.x + box.w / 2);
  const y = point.y - (box.y + box.h / 2);
  return moved({ ...view, scale }, (x - view.x) * (1 - grown), (y - view.y) * (1 - grown), box, room);
}
