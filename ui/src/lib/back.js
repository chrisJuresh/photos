// The back gesture of a phone, for what is open over the grid. Without this it leaves the site,
// or closes the installed app.

import { native, onNativeBack } from "./native.js";

/** Have the next back run `close`. Returns what calls that off.
 * @param {() => void} close */
export function onBack(close) {
  if (native) return onNativeBack(close);
  const { CloseWatcher } = /** @type {any} */ (globalThis);
  // On a computer Escape would run it as well, which everything here answers already.
  if (!CloseWatcher || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {};
  const watcher = new CloseWatcher();
  watcher.onclose = close;
  return () => watcher.destroy();
}
