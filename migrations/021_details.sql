-- What each part of a photograph looks like, as `photolib.details` reads it, so that two
-- views of one thing can be told from two things that look alike. Regenerable.
CREATE TABLE main.detail (
  sha256  TEXT PRIMARY KEY,
  version INTEGER NOT NULL,
  parts   BLOB NOT NULL      -- one row of 32 signed bytes for each part of the frame
) WITHOUT ROWID;
