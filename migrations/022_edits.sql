-- Which photographs were made from another one: an edit, a white frame, a copy off Instagram.
-- `photolib.edits` works it out from the previews and the file names. Regenerable.
CREATE TABLE main.edit (
  sha256   TEXT PRIMARY KEY,
  version  INTEGER NOT NULL,
  made     INTEGER NOT NULL,  -- 0 as the camera left it, 1 edited or downloaded, 2 framed as well
  original TEXT               -- the photograph it was made from, NULL where there is none here
) WITHOUT ROWID;
