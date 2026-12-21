// The import endpoints. A refusal arrives as a sentence for the owner, and is thrown as one.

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

export function dayLabel(day) {
  if (!day) return "No reliable date";
  return new Date(`${day}T12:00:00`).toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}

export function timeLeft(seconds) {
  if (seconds === null || seconds === undefined) return "";
  if (seconds < 60) return "less than a minute left";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `about ${minutes} min left`;
  return `about ${Math.floor(minutes / 60)} h ${minutes % 60} min left`;
}

export const many = (n, one, more = one + "s") => `${n.toLocaleString()} ${n === 1 ? one : more}`;
