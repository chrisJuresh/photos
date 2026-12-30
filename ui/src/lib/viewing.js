// The owner looking at the hosted site as an account does, at `/as/<account>/`: `_as` in `photolib/hosted.py`.
// The session is still the owner's, so all that the page asks for has to go there too, or it would
// be given the owner's photographs.

/** What goes before every address there, or "". @param {string} [path] */
export const rootOf = (path = "") => /^\/as\/[0-9a-f]{16}(?=\/)/.exec(path)?.[0] ?? "";

export const root = rootOf(globalThis.location?.pathname);

/** What the owner calls the account, or "". */
export const viewing = globalThis.document?.documentElement?.dataset.as ?? "";
