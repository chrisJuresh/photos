// What went wrong, in words for whoever is looking at the photographs. The errors come
// from `api.js` as "/api/photos 500 (field)", or from `fetch` when nothing answered.

// By the start of the route, so the longer ones come first.
const WHAT = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/take-out", "That was not saved."],
  ["/api/people", "That was not saved."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."],
];

const GONE = "That photo is no longer in the library.";
const MISPLACED = "The file for that photo is not where it should be.";

// Refusals that say more than their route does.
const REFUSED = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": GONE,
  "/api/reveal 404": GONE,
  "/api/reveal 403": MISPLACED,
  "/api/reveal 409": MISPLACED,
};

/**
 * `text` is what to show. `again` is whether the same request could go better a second
 * time, which a refusal never does. `soon` is whether it will by itself: the hosted site has
 * no photographs until the first upload is whole. `online` is that site, which whoever is
 * looking cannot restart.
 * @param {unknown} err
 */
export function explain(err, online = false) {
  const said = String(err);
  const [, route, status] = said.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (route) {
    const text = WHAT.find(([start]) => route.startsWith(start))?.[1] ?? "That did not work.";
    if (Number(status) < 500) return { text: REFUSED[`${route} ${status}`] ?? text, again: false };
    const soon = online && said.includes("503 (library)");
    return { text: online ? text : `${text} If it keeps happening, restart Photos.`, again: true, soon };
  }
  if (/failed to fetch|networkerror|load failed/i.test(said)) {
    const text = online
      ? "The site could not be reached. Check your connection."
      : "Photos has stopped answering. Start it again, then try again.";
    return { text, again: true };
  }
  return { text: "That did not work.", again: false };
}
