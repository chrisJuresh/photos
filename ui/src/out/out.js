// What the Triaged out page works out before drawing or sending anything.

export const LISTS = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." },
];

/** What one press is about: the photo, or with Shift everything from the last one pressed. */
export function pressed(photos, at, from = null) {
  if (from === null) return [photos[at].s];
  return photos.slice(Math.min(at, from), Math.max(at, from) + 1).map((photo) => photo.s);
}

/** The selected IDs with these put in, or taken out if every one of them was. */
export function chosen(selected, files) {
  if (files.every((s) => selected.includes(s))) return selected.filter((s) => !files.includes(s));
  return [...new Set([...selected, ...files])];
}

/** Where a photo's picture is. `show` is for one hidden from Claude that the owner asked to see. */
export function picture({ s, hidden }, { large = false, show = false } = {}) {
  const asked = [large && "large", hidden && show && "show"].filter(Boolean).join("&");
  return `/o/${s}.webp${asked ? `?${asked}` : ""}`;
}

/** The photos once `files` were hidden or allowed again. */
export function marked(photos, files, hidden) {
  const done = new Set(files);
  return photos.map((photo) => (done.has(photo.s) && photo.hidden !== hidden ? { ...photo, hidden } : photo));
}

/** How wide a tile is for its height, kept to what can be pressed and does not fill a row. */
export const shape = ({ w, h }) => (w && h ? Math.min(2.2, Math.max(0.55, w / h)) : 1);

export const badge = ({ k }) => (k === "video" ? "Video" : k === "raw_image" ? "RAW" : "");
