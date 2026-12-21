-- Stacking starts over: one descriptor row per photograph and one assignment per
-- level, in place of the pairwise-match and face-clustering tables, which cost 1 GB
-- and two hours to fill and grouped no better. See photolib/stacks.py.

DROP TABLE main.stack_member;
DROP TABLE main.pair_match;
DROP TABLE main.candidate_pair;
DROP TABLE main.face_person;
DROP TABLE main.face;
DROP TABLE main.frame_body;

-- What a photograph looks like, beside its `fingerprint` vector. Regenerable.
CREATE TABLE main.look (
  sha256     TEXT PRIMARY KEY,
  version    INTEGER NOT NULL,
  colour     BLOB NOT NULL,   -- 16x16 Lab a/b histogram, square-rooted, <f2
  layout     BLOB NOT NULL,   -- 8x8 Lab thumbnail, normalised for exposure, <f2
  focus      REAL NOT NULL,   -- log detail in the sharpest tenth of the frame
  brightness REAL NOT NULL,   -- mean luma, 0-1
  contrast   REAL NOT NULL,   -- standard deviation of luma, 0-1
  blown      REAL NOT NULL,   -- share of the frame clipped to white
  crushed    REAL NOT NULL,   -- share of the frame clipped to black
  vivid      REAL NOT NULL,   -- mean chroma, 0-1
  faces      INTEGER NOT NULL,-- faces big enough to be the subject
  frontal    REAL NOT NULL,   -- how squarely they face the camera, 0-1, mean
  face_focus REAL             -- log detail inside those faces, NULL with none
) WITHOUT ROWID;

-- Which stack each tile is in at each level, and how good a cover it would make.
CREATE TABLE main.stack (
  level  TEXT NOT NULL,       -- tight | balanced | loose
  sha256 TEXT NOT NULL,       -- photo.rep_sha256
  stack  TEXT NOT NULL,       -- the earliest member's sha256
  score  REAL NOT NULL,       -- the highest in the stack is its cover
  PRIMARY KEY (level, sha256)
) WITHOUT ROWID;

-- The owner's corrections. They beat the computed stacks at every level and
-- survive every re-run, so they live with the triage decisions.
CREATE TABLE state.stack_fix (
  sha256 TEXT PRIMARY KEY, stack TEXT NOT NULL, created_at TEXT NOT NULL
);
CREATE TABLE state.stack_cover (
  sha256 TEXT PRIMARY KEY, created_at TEXT NOT NULL
);
