// The import endpoints, and the words the pages share. A refusal arrives as a sentence for
// the owner, and is thrown as one.
import { count } from "../lib/api.js";
import { dayLabel } from "../lib/day.js";

async function call(path, payload) {
  let response;
  try {
    response = await fetch(`/api/import${path}`, payload === undefined ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error ?? `Something went wrong (${response.status}).`);
  return body;
}

const MANY = 2000; // photographs in one request, well inside the server's limit

export const imports = {
  status: () => call(""),
  drives: () => call("/drives"),
  shots: () => call("/shots"),
  pick: () => call("/pick", {}),
  scan: (source) => call("/scan", source === undefined ? {} : { source }),
  add: () => call("/add", {}),
  stop: () => call("/stop", {}),
  drop: () => call("/drop", {}),
  choose: async (choice, shas) => {
    for (let at = 0; at < shas.length; at += MANY) {
      await call("/choose", { [choice]: shas.slice(at, at + MANY) });
    }
  },
};

export const tile = (shot) => `/api/import/t/${shot.s}.webp`;
export const preview = (shot) => `/api/import/p/${shot.s}.webp`;

const HINTS = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?",
};
export const hintOf = (shot) => HINTS[shot.hint];

/** The heading a shot is under: a day, or that nobody knows. */
export const dayOf = (shot) => (shot.t && shot.sure ? shot.t.slice(0, 10) : "");
export const heading = (day) => (day ? dayLabel(day) : "No reliable date");

export function timeLeft(seconds) {
  if (seconds === null || seconds === undefined) return "";
  if (seconds < 60) return "less than a minute left";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `about ${minutes} min left`;
  return `about ${Math.floor(minutes / 60)} h ${minutes % 60} min left`;
}

/** A long path without its middle: the end of it is what says which folder it is. */
export function shortPath(path, most = 46) {
  if (path.length <= most) return path;
  const parts = path.split("\\");
  let tail = parts.pop();
  while (parts.length > 1 && `${parts[0]}\\…\\${parts.at(-1)}\\${tail}`.length <= most) {
    tail = `${parts.pop()}\\${tail}`;
  }
  return `${parts[0]}\\…\\${tail}`;
}

export const many = (n, one, more = one + "s") => `${count(n)} ${n === 1 ? one : more}`;

/** `12 photos and 1 video`, or nothing at all. */
export const things = (photos, videos) =>
  [photos && many(photos, "photo"), videos && many(videos, "video")].filter(Boolean).join(" and ");
