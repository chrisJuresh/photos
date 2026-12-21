// The owner's corrections to a stack, as the bodies `POST /api/stack` takes. Photographs
// are named by sha256 there, because an id does not survive a rebuild.

/** Put every selected photograph in one stack: the biggest of those selected. All of
 * them are named, its own members too, so they stay together at every level. */
export function join(selected) {
  const into = selected.reduce((a, b) => (b.shas.length > a.shas.length ? b : a));
  return { action: "join", photos: selected.flatMap((entry) => entry.shas), stack: into.key };
}

export function cover(frames, frame) {
  const over = frames.filter((other) => other.id !== frame.id).map((other) => other.s);
  return { action: "cover", photos: [frame.s], over };
}

export function remove(frame) {
  return { action: "remove", photos: [frame.s] };
}

/** Forget every correction to these frames, and to any just taken out from among them. */
export function reset(frames, taken = []) {
  return { action: "reset", photos: [...frames.map((frame) => frame.s), ...taken] };
}

/** Whether a stack's name says its one photograph was taken out of another. */
export function takenOut(name) {
  return name?.endsWith("-alone") ?? false;
}
