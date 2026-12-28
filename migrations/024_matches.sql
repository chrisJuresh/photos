-- What `photolib.matches` finds: each photograph as a larger network sees it, and how much of one
-- can be found in another, for every two of one day that look at all alike. Regenerable.
CREATE TABLE main.match_look (
  sha256  TEXT PRIMARY KEY,
  version INTEGER NOT NULL,
  vector  BLOB NOT NULL       -- 1024 half floats, of length 1
) WITHOUT ROWID;

CREATE TABLE main.match_pair (
  one     TEXT NOT NULL,      -- the one taken first
  other   TEXT NOT NULL,
  version INTEGER NOT NULL,
  found   REAL NOT NULL,
  PRIMARY KEY (one, other)
) WITHOUT ROWID;
