// Fingers on a photograph: two of them pinch it, one moves it or taps it. Told of the pointer
// events and says what they come to, so it can be asserted without a browser.

const SLOP = 8; // px a finger may wander and still be tapping
const TWICE_MS = 300; // between the two taps of a double one
const TWICE_PX = 40;
const HELD_MS = 60; // a finger still for this long before it lifts throws nothing

/**
 * @param {{
 *   onpinch: (by: number, at: {x: number, y: number}, dx: number, dy: number) => void,
 *   onpan: (dx: number, dy: number) => void,
 *   onthrow: (vx: number, vy: number) => void,
 *   ontap: (at: {x: number, y: number}, twice: boolean) => void,
 * }} to `at` is between the fingers before they moved by `dx`, `dy`; a throw is in px a ms.
 */
export function createTouch({ onpinch, onpan, onthrow, ontap }) {
  const fingers = new Map();
  let last = null; // where they were: `{x, y, gap}`
  let start = null;
  let gone = false; // no longer a tap
  let speed = { x: 0, y: 0, at: 0 };
  let tapped = null;

  function where() {
    const [a, b] = [...fingers.values()];
    if (!b) return a && { ...a, gap: 0 };
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, gap: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) };
  }

  function down({ pointerId, clientX: x, clientY: y, timeStamp }) {
    fingers.set(pointerId, { x, y });
    gone = fingers.size > 1;
    start = { x, y };
    speed = { x: 0, y: 0, at: timeStamp };
    last = where();
  }

  function move({ pointerId, clientX: x, clientY: y, timeStamp }) {
    if (!fingers.has(pointerId)) return;
    fingers.set(pointerId, { x, y });
    if (!gone) {
      if (Math.hypot(x - start.x, y - start.y) < SLOP) return;
      gone = true;
      last = where(); // or it would jump by as much as it was let wander
      speed.at = timeStamp;
      return;
    }
    const now = where();
    const [dx, dy] = [now.x - last.x, now.y - last.y];
    if (fingers.size > 1) onpinch(now.gap / last.gap, last, dx, dy);
    else {
      const took = Math.max(1, timeStamp - speed.at);
      speed = { x: speed.x * 0.3 + (dx / took) * 0.7, y: speed.y * 0.3 + (dy / took) * 0.7, at: timeStamp };
      onpan(dx, dy);
    }
    last = now;
  }

  function up({ pointerId, clientX: x, clientY: y, timeStamp }) {
    if (!fingers.delete(pointerId)) return;
    last = where();
    if (fingers.size) {
      speed = { x: 0, y: 0, at: timeStamp };
      return;
    }
    if (gone) {
      if (timeStamp - speed.at < HELD_MS && (speed.x || speed.y)) onthrow(speed.x, speed.y);
      return;
    }
    const twice = tapped !== null && timeStamp - tapped.at < TWICE_MS && Math.hypot(x - tapped.x, y - tapped.y) < TWICE_PX;
    tapped = twice ? null : { x, y, at: timeStamp };
    ontap({ x, y }, twice);
  }

  /** The browser has taken them for something of its own. */
  function cancel({ pointerId }) {
    fingers.delete(pointerId);
    gone = true;
    last = where();
  }

  return { down, move, up, cancel, moved: () => gone };
}
