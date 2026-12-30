// What the Accounts page works out before drawing or sending anything.

const CONSONANTS = "bdfghjkmnprstvwz";
const VOWELS = "aeiou";
const GROUPS = 5; // of 80 × 80 each, so 63 bits in all

/** A password that can be read out over the phone: "kavu-mote-…". */
export function suggest(random = (many) => crypto.getRandomValues(new Uint32Array(many))) {
  const syllable = (n) => CONSONANTS[n % 16] + VOWELS[Math.floor(n / 16) % 5];
  const all = Array.from(random(GROUPS * 2), syllable);
  return Array.from({ length: GROUPS }, (_, at) => all[2 * at] + all[2 * at + 1]).join("-");
}

/** "Ann", "Ann and Bob", "Ann, Bob and Cat": those of `ids` that are still named.
 * @param {number[]} ids @param {{id: number, name: string}[]} people */
export function namesOf(ids, people) {
  const names = people.filter((one) => ids.includes(one.id)).map((one) => one.name);
  return names.length < 2 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

const UNITS = /** @type {const} */ ([["day", 86400], ["hour", 3600], ["minute", 60]]);

/** "5 minutes ago". The server notes it every five, so any less is now.
 * @param {number} then @param {number} now both in seconds */
export function ago(then, now) {
  const gone = now - then;
  const [unit, long] = UNITS.find(([, seconds]) => gone >= seconds) ?? UNITS[2];
  if (gone < 360) return "just now";
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.floor(gone / long), unit);
}

/** What to send somebody. @param {string} origin @param {string} password */
export const invitation = (origin, password) => `${origin}\nPassword: ${password}`;

/** Why it was not kept, in words. @param {Error} error @param {number} shortest */
export function why({ message }, shortest) {
  if (/ 409 \(password\)/.test(message)) return "That password is already used here. Choose another one.";
  if (/ 409 \(full\)/.test(message)) return "There is no room for more accounts. Remove one first.";
  if (/ 400 \(password\)/.test(message)) return `A password has at least ${shortest} characters, and not the same few over and over.`;
  if (/ 400 \(name\)/.test(message)) return "Give the account a name of up to 60 characters.";
  if (/ 400 \(people\)/.test(message)) return "Somebody you chose is no longer named. Load the page again.";
  if (/ 400 \(id\)/.test(message)) return "That account is no longer there. Load the page again.";
  if (/ 400 \(session\)/.test(message)) return "That device is no longer signed in. Load the page again.";
  if (/ 503 /.test(message)) return "The site is busy. Try again in a moment.";
  return `That did not work: ${message}`;
}
