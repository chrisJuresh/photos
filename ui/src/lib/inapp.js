// The pictures kept by the Android app, `android/`, in its own storage, where clearing the browser does not
// reach them. It fetches them open or not, and answers `sw.js` with them as if it were the server. One of the two
// stores of `keeper.js`, which says what a store is; `inbrowser.js` is the other.
//
// It does the same sums as that one, in Java: `tests/test_keeping.py` has both do the same things.

import { edgeOf, nameOf } from "./kept.js";
import { native } from "./native.js";
import { dropSize, sizesKept } from "./packs.js";

/** @type {import("./keeper.js").Store} */
export const inApp = {
  goesOn: true,
  can: () => true,
  app: () => native.version?.() ?? 1, // which the first does not say
  updates: () => native.updates?.() ?? null,
  allow: () => native.allow?.(),
  /** One without `update` gives the phone's browser any address that is not the site's own, as it is without the "s". The
   * server sends that on to the one with it. An address of Chrome's own never reaches the app. */
  update() {
    if (!native.update) location.assign(`${location.origin.replace("https:", "http:")}/app`);
    else native.update?.();
  },
  byItself: () => Boolean(native.update),
  level: () => edgeOf(native.level()),
  choose: (edge) => native.keep(nameOf(edge)),
  lock: () => native.lock(),

  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(who) {
    if (!native.version && who && this.level()) native.keep("0");
  },

  /** It says how far it is with `photosapp`, as `{state, done, total}`, and `{updating}` of `update`. */
  follow(show) {
    window.addEventListener("photosapp", (event) => show(/** @type {CustomEvent} */ (event).detail));
    show(JSON.parse(native.told()));
  },

  async settle() {
    native.sync();
    for (const edge of await sizesKept()) await dropSize(edge); // from before the page knew of the app
    return null;
  },
};
