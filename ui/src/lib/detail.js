// Fetching a photograph at its own size, and what is said of it meanwhile. A picture the browser
// fetches for itself says nothing until it is here.

const FETCHED = 0.92; // of the ring: a large one takes a moment to be decoded after that

/**
 * The picture, or null where there is none that large.
 * @param {string} url
 * @param {(share: number | null) => void} onshare how much is here, or null where nobody says
 * @param {AbortSignal} signal
 */
export async function read(url, onshare, signal) {
  const got = await fetch(url, { signal });
  if (got.status === 404) return null;
  if (!got.ok) throw new Error(`${got.status}`);
  const total = Number(got.headers.get("Content-Length"));
  const parts = [];
  let here = 0;
  for (const reader = got.body.getReader(); ; ) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    here += value.length;
    onshare(total ? Math.min(1, here / total) * FETCHED : null);
  }
  return new Blob(parts, { type: "image/avif" });
}

/** What came: without a connection the phone answers with a smaller one that it kept.
 * @param {number} w @param {number} h @param {number} most the longer side of the size below */
export const arrived = (w, h, most) =>
  Math.max(w, h) > most ? { state: "full", pixels: w * h } : { state: "failed" };

/** @param {number} pixels */
export const megapixels = (pixels) => {
  const millions = pixels / 1e6;
  return `${millions < 9.95 ? Number(millions.toFixed(1)) : Math.round(millions)} MP`;
};

/** Whether fetching costs nobody anything. Only Android's browsers say what they are connected by;
 * of the rest a computer is taken to be on a line of its own, and an iPhone is not.
 * @param {{type?: string, saveData?: boolean} | undefined} connection
 * @param {boolean} computer */
export const unmetered = (connection, computer) =>
  !connection?.saveData && (connection?.type ? ["wifi", "ethernet"].includes(connection.type) : computer);
