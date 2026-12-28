-- How much the owner would like each photograph, as `photolib.best` scores it, for the Best
-- photos sort and filter. Regenerable. `taste` still picks the covers.
CREATE TABLE main.best (
  sha256  TEXT PRIMARY KEY,
  version INTEGER NOT NULL,
  score   REAL NOT NULL      -- higher is better, across the whole library
) WITHOUT ROWID;
