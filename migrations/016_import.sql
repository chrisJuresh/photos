-- Adding photos: one folder or card at a time, from a scan to the vault.

-- Never deleted, so an id is never reused: `origin.path` is built from it.
CREATE TABLE main.import_batch (
  id         INTEGER PRIMARY KEY,
  source     TEXT NOT NULL,
  created_at TEXT NOT NULL,
  phase      TEXT NOT NULL,   -- scanning | review | adding | done | dropped
  progress   TEXT,            -- JSON, what the running job is doing
  summary    TEXT             -- JSON, once done
);

-- Every photo or video file found in the source.
CREATE TABLE main.import_item (
  id       INTEGER PRIMARY KEY,
  batch    INTEGER NOT NULL REFERENCES import_batch(id),
  path     TEXT NOT NULL,
  size     INTEGER NOT NULL,
  mtime_ns INTEGER NOT NULL,
  sha256   TEXT,
  -- NULL until hashed, then library | turned_down | repeat | new | unreadable | changed.
  -- Adding turns `new` into added | discarded | problem.
  status   TEXT,
  note     TEXT,              -- why, for the last three
  UNIQUE (batch, path)
);
CREATE INDEX main.import_item_sha ON import_item(sha256);

-- What the open batch's new and turned-down files look like. Emptied when it closes.
CREATE TABLE main.import_file (
  sha256    TEXT PRIMARY KEY,
  ext       TEXT NOT NULL,
  kind      TEXT NOT NULL,    -- as file.kind
  taken_at  TEXT, taken_src TEXT, taken_offset TEXT,
  reading   TEXT NOT NULL,    -- JSON, `exif.Reading`
  result    TEXT,             -- JSON, what `derive` measured, less the pixels
  thumbhash BLOB,
  width     INTEGER, height INTEGER,
  shot      TEXT,             -- the file that stands for this RAW+JPEG pair
  stack     TEXT,             -- the look-alike group, named by its earliest shot
  score     REAL,             -- the highest in the group is its best
  twin      TEXT,             -- a library photograph that looks nearly the same
  hint      TEXT,             -- screenshot | dark | blurry | damaged
  vector    BLOB, colour BLOB, layout BLOB,
  measures  TEXT              -- JSON, the rest of `look`
);

-- Keep or discard, written as each one is made. Adding turns these into
-- `triage_override` rows, which is where a turned-down photograph is remembered.
CREATE TABLE state.import_choice (
  sha256 TEXT PRIMARY KEY, choice TEXT NOT NULL, created_at TEXT NOT NULL
);
