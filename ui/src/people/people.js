// What the People page works out before drawing or sending anything.

/** How many groups are offered at a time: a library has thousands, most of them seen once. */
export const PAGE = 40;

/** The groups worth naming first, the pets, and everybody else. The server has them in order. */
export function split(groups) {
  return {
    likely: groups.filter((group) => group.friend && !group.animal),
    pets: groups.filter((group) => group.friend && group.animal),
    others: groups.filter((group) => !group.friend),
  };
}

/** The name as the server will keep it, or "" where there is none. */
export const tidy = (name) => name.trim().split(/\s+/).join(" ");

/** The answer that names a group: all of it, or the faces left when some were taken out. */
export function naming(name, group, faces, out) {
  if (!out.size) return { action: "name", name: tidy(name), grp: group.grp };
  return { action: "name", name: tidy(name), faces: faces.filter((face) => !out.has(face.id)).map((face) => face.id) };
}

// The levels of `photolib.names.level`, the one with most mistakes first.
export const LEVELS = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." },
];

/** A person's faces by how sure each is, without the levels that have none. */
export function review(faces) {
  return LEVELS.map((part) => ({ ...part, faces: faces.filter((face) => face.level === part.level) }))
    .filter((part) => part.faces.length);
}

/** The marks whose faces are still among these. */
export function still(marks, faces) {
  return new Set(faces.map((face) => face.id).filter((face) => marks.has(face)));
}

/** How a face's whole photograph is seen, for whoever is reading. */
export const HOW = globalThis.matchMedia?.("(hover: none)").matches
  ? "Hold one to see its whole photo."
  : "Rest on one to see its whole photo.";

/** Back to a face in the page, once its photograph is closed. */
export function backTo(face) {
  const one = document.getElementById(`face-${face.id}`);
  one?.scrollIntoView({ block: "nearest" });
  one?.querySelector("button")?.focus({ preventScroll: true });
}

/** A set with one thing put in or taken out. A new one, as `$state` does not see into a Set. */
export function flip(set, value) {
  const next = new Set(set);
  if (!next.delete(value)) next.add(value);
  return next;
}
