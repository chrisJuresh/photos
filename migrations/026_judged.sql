-- What the vision model of `photolib.judge` answered about two photographs of one day, as log-odds.
-- Regenerable.
CREATE TABLE main.judged (
  one     TEXT NOT NULL,      -- the lesser of the two
  other   TEXT NOT NULL,
  version INTEGER NOT NULL,
  same    REAL NOT NULL,      -- of the very same subject
  alike   REAL NOT NULL,      -- that, or another of its kind
  PRIMARY KEY (one, other)
) WITHOUT ROWID;
