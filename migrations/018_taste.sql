-- How good a cover each photograph would make, as `photolib.taste` scores it. Regenerable.
CREATE TABLE main.taste (
  sha256  TEXT PRIMARY KEY,
  version INTEGER NOT NULL,
  score   REAL NOT NULL      -- higher is better; compared only within a stack
) WITHOUT ROWID;
