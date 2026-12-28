-- How many people a photograph is of, passers-by left out, for the People filter. NULL until
-- `photolib.stacks` counts them from `who` or `found`.
ALTER TABLE main.people ADD COLUMN subjects INTEGER;
-- Holds the count without `found`, which is hundreds of times its size.
CREATE INDEX main.people_count ON people(sha256, subjects);
