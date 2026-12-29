-- Pets among the faces. An animal is a row of `face` like a person's: its box is the whole of it,
-- its vector is `photolib.pets`'s own, and it is given to a `state.person` by the same answers.
ALTER TABLE main.face ADD COLUMN animal TEXT;  -- one of `photolib.pets.KINDS`; NULL for a person

CREATE TABLE main.pet_seen (
  sha256  TEXT PRIMARY KEY,   -- a photograph looked at, whatever was found
  version INTEGER NOT NULL
) WITHOUT ROWID;
