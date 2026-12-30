// The pictures a phone keeps are encrypted there, each by itself, with a key that the server gives whoever is
// signed in (`/api/key`) and that signing out deletes. `Sealed.java` does the same in the Android app.

const NONCE = 12;

/** @param {string} hex */
export const keyOf = (hex) =>
  crypto.subtle.importKey("raw", Uint8Array.from(hex.match(/../g) ?? [], (one) => parseInt(one, 16)), "AES-GCM", false, ["encrypt", "decrypt"]);

/** A picture opens only as the one it is, at the size it is. */
const how = (nonce, edge, s) => ({ name: "AES-GCM", iv: nonce, additionalData: new TextEncoder().encode(`${edge}/${s}`) });

/** @param {CryptoKey} key @param {string} edge the size by its name @param {string} s @param {BufferSource} picture */
export async function seal(key, edge, s, picture) {
  const nonce = crypto.getRandomValues(new Uint8Array(NONCE));
  const body = new Uint8Array(await crypto.subtle.encrypt(how(nonce, edge, s), key, picture));
  const out = new Uint8Array(NONCE + body.length);
  out.set(nonce);
  out.set(body, NONCE);
  return out;
}

/** Throws for anything that `seal` did not make of this picture with this key.
 * @param {CryptoKey} key @param {string} edge @param {string} s @param {ArrayBuffer} sealed */
export async function unseal(key, edge, s, sealed) {
  return crypto.subtle.decrypt(how(new Uint8Array(sealed, 0, NONCE), edge, s), key, new Uint8Array(sealed, NONCE));
}
