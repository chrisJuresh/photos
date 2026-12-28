-- Who is in each photograph, for keeping a stack to the same people. One row per
-- photograph looked at, so "nobody" is not "not looked at yet". Regenerable.
CREATE TABLE main.people (
  sha256  TEXT PRIMARY KEY,
  version INTEGER NOT NULL,
  found   BLOB NOT NULL,     -- `photolib.people.FOUND` records, empty with nobody
  -- Who a reviewer saw, `<set>:<letters>`: a letter is one person within that set, a small
  -- one somebody who may not count. It beats `found` where a whole stack has the same set.
  who     TEXT
) WITHOUT ROWID;

-- The same for a photograph being added, until it is in the library.
ALTER TABLE main.import_file ADD COLUMN people BLOB;
