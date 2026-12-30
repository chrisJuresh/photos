// The Android app, `android/`, which is this site in a window of its own. It keeps the photographs itself,
// where clearing the browser does not reach them, and fetches them whether or not it is open. So there it
// does what `keeper.js` does elsewhere, and answers `sw.js` with what is kept as if it were the server.
//
// It says how far it is with `photosapp`, as `{state, done, total}`, and passes on the back gesture, while
// anything is open over the grid, with `photosback`.

/** What the app offers the page, or null in a browser: the `Page` in `Shell.java`.
 * @type {{told: () => string, version?: () => number, level: () => string, keep: (level: string) => void, sync: () => void,
 *   lock: () => void, over: (count: number) => void} | null} */
export const native = /** @type {any} */ (globalThis).photosApp ?? null;

const open = [];

if (native) {
  addEventListener("photosback", () => {
    const close = open.pop();
    native.over(open.length);
    close?.();
  });
}

/** `onBack` in the app. @param {() => void} close */
export function onNativeBack(close) {
  const one = () => close(); // the same may be there twice
  open.push(one);
  native.over(open.length);
  return () => {
    const at = open.indexOf(one);
    if (at < 0) return;
    open.splice(at, 1);
    native.over(open.length);
  };
}
