// What the Android app, `android/`, offers the page it shows, which is this site's own in a window of the app's.
// Only `inapp.js`, which keeps the photographs there, and `back.js` differ for it.
//
// The app on a phone may be much older than the page: it is installed by hand, and the page comes with each
// release. So these stay as they are. One that is added is asked for with `?.`, as an older app has none.
//
// The app passes on the back gesture, while anything is open over the grid, with `photosback`.

/** `Page` in `Shell.java`, or null in a browser.
 * @type {{told: () => string, version?: () => number, updates?: () => boolean, allow?: () => void, update?: () => void, level: () => string, keep: (level: string) => void, sync: () => void,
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
