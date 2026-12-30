-- What the vision model of `photolib.covers` said of a stack it was shown whole: how good each
-- photograph would be on top of it, beside the others. Regenerable.
CREATE TABLE main.chosen (
  stack   TEXT NOT NULL,      -- the sha256 of its photographs' own, sorted and put together
  sha256  TEXT NOT NULL,
  version INTEGER NOT NULL,
  score   REAL NOT NULL,      -- higher is better; compared only within the stack
  PRIMARY KEY (stack, sha256)
) WITHOUT ROWID;
