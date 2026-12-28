-- Every face in the library, and who it is; and everybody a photograph is of whose face does not
-- show, as a row with an empty vector. `photolib.faces` finds and groups them, `photolib.names`
-- holds what the owner says. Everything in `main` here is regenerable; `state` is not.
--
-- A face is named by its photograph and its spot: where its middle is, in thousandths of the frame,
-- as x * 1001 + y. That outlives a rebuild and a regrouping, so an answer in `state` does too.
CREATE TABLE main.face_seen (
  sha256  TEXT PRIMARY KEY,   -- a photograph looked at, whatever was found, so nobody is an answer
  version INTEGER NOT NULL
) WITHOUT ROWID;

CREATE TABLE main.face (
  id     INTEGER PRIMARY KEY AUTOINCREMENT,  -- never used twice
  sha256 TEXT NOT NULL,
  spot   INTEGER NOT NULL,
  x REAL NOT NULL, y REAL NOT NULL, w REAL NOT NULL, h REAL NOT NULL,  -- shares of the frame
  score  REAL NOT NULL,       -- how sure the detector was
  clear  REAL NOT NULL,       -- how much there is to go by: see `photolib.faces.load_describer`
  vector BLOB NOT NULL,       -- half floats, each model's of length 1, one after the other; empty for a body
  crop   BLOB NOT NULL,       -- a small square WebP
  grp    INTEGER,             -- the id of one face in its group; NULL where there is too little to go by
  person INTEGER,             -- the `state.person` it is taken for, NULL where nobody said
  sure   REAL,                -- how alike that person it is
  friend INTEGER NOT NULL DEFAULT 0,  -- 1 where its group looks like somebody the owner knows
  UNIQUE (sha256, spot)
);
CREATE INDEX main.face_grp ON face(grp);
CREATE INDEX main.face_person ON face(person, sha256);

CREATE TABLE state.person (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,  -- never used twice
  name       TEXT NOT NULL UNIQUE COLLATE NOCASE,
  created_at TEXT NOT NULL
);

-- What the owner said about one face. It beats `face.person`.
CREATE TABLE state.face_said (
  sha256     TEXT NOT NULL,
  spot       INTEGER NOT NULL,
  person     INTEGER,             -- who it is; NULL for nobody to be named
  one        INTEGER NOT NULL,    -- 1 if said of this face, 0 if of the group it was in
  created_at TEXT NOT NULL,
  PRIMARY KEY (sha256, spot)
) WITHOUT ROWID;
CREATE INDEX state.face_said_person ON face_said(person, sha256);

-- Who a face is not, so that it is not taken for them again.
CREATE TABLE state.face_not (
  sha256     TEXT NOT NULL,
  spot       INTEGER NOT NULL,
  person     INTEGER NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (sha256, spot, person)
) WITHOUT ROWID;

-- What the owner said in August 2026 of the people an older model found: 1 a friend, 0 a stranger.
-- They had no names then. It decides which unnamed groups are offered first.
CREATE TABLE state.face_friend (
  sha256 TEXT NOT NULL,
  spot   INTEGER NOT NULL,
  friend INTEGER NOT NULL,
  PRIMARY KEY (sha256, spot)
) WITHOUT ROWID;
