/** Where each picture is in an answer to `/cards/`: [from, to], or null for one that is not to be
 * had. `_cards` in `photolib/hosted.py` puts each after its length in four bytes.
 * @param {ArrayLike<number>} bytes
 * @returns {([number, number] | null)[]} */
export function apart(bytes) {
  /** @type {([number, number] | null)[]} */
  const out = [];
  for (let at = 0; at + 4 <= bytes.length; ) {
    const size = bytes[at] * 2 ** 24 + bytes[at + 1] * 2 ** 16 + bytes[at + 2] * 2 ** 8 + bytes[at + 3];
    at += 4;
    out.push(size && at + size <= bytes.length ? [at, at + size] : null);
    at += size;
  }
  return out;
}
