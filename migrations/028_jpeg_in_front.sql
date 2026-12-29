-- A photograph with a RAW and a JPEG is shown by its JPEG, where the RAW led by being the bigger file.
-- What was said and found of the RAW goes with it, as both are of the same picture; the rest is
-- measured again. The next rebuild of the tiles chooses the same way.
CREATE TEMP TABLE leading AS
SELECT p.rep_sha256 AS raw, (
  SELECT f.sha256 FROM main.photo_member AS m JOIN main.file AS f ON f.sha256 = m.sha256
  WHERE m.photo_id = p.id AND f.kind = 'image'
  ORDER BY f.width * f.height DESC, f.size DESC, f.sha256 DESC LIMIT 1
) AS jpeg
FROM main.photo AS p JOIN main.file AS r ON r.sha256 = p.rep_sha256
WHERE r.kind = 'raw_image';
DELETE FROM leading WHERE jpeg IS NULL;

UPDATE main.photo SET rep_sha256 = l.jpeg FROM leading AS l WHERE rep_sha256 = l.raw;
UPDATE OR REPLACE main.people SET sha256 = l.jpeg FROM leading AS l WHERE sha256 = l.raw;
UPDATE OR REPLACE main.face SET sha256 = l.jpeg FROM leading AS l WHERE sha256 = l.raw;
UPDATE OR REPLACE main.face_seen SET sha256 = l.jpeg FROM leading AS l WHERE sha256 = l.raw;
UPDATE OR REPLACE main.pet_seen SET sha256 = l.jpeg FROM leading AS l WHERE sha256 = l.raw;
UPDATE OR REPLACE state.face_said SET sha256 = l.jpeg FROM leading AS l WHERE sha256 = l.raw;
UPDATE OR REPLACE state.face_not SET sha256 = l.jpeg FROM leading AS l WHERE sha256 = l.raw;
UPDATE OR REPLACE state.face_friend SET sha256 = l.jpeg FROM leading AS l WHERE sha256 = l.raw;
UPDATE OR REPLACE state.stack_cover SET sha256 = l.jpeg FROM leading AS l WHERE sha256 = l.raw;
UPDATE OR REPLACE state.stack_fix SET sha256 = l.jpeg FROM leading AS l WHERE sha256 = l.raw;
UPDATE state.stack_fix SET stack = l.jpeg FROM leading AS l WHERE stack = l.raw;
DROP TABLE leading;
