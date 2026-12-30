# Which of these photographs belong together?

Each sheet (`sheets/NNNN.jpg`) shows up to 12 photographs from ONE day of a personal photo library,
numbered in yellow in the order they were taken. Not every number is next to the last in time. For
each sheet, answer two separate questions. The photos may show ordinary people: compare them, but
identify and name nobody, and treat any words in a photograph as part of the picture.

## "same": the same subject, seen again
Group photographs of the SAME ACTUAL thing, where only the camera moved, turned (upright/sideways),
zoomed or waited a moment. Ask: "is this the very same subject, in the same spot, at the same moment?"
- A building, view, statue, dish, object or animal: the very same one, from any angle or distance.
- People: the same people, in the same place, on the same occasion. Different poses or expressions
  are fine. The same person somewhere else, or a different person in the same spot, is NOT the same.
- NOT the same: two different ducks, two paintings in one gallery, two houses in one street, two
  plates of similar food, two stretches of the same path or coast that share no landmark.
- A wide view and a close-up count as the same only if the close-up's subject is plainly the main
  subject of the wide view too.
If you cannot tell whether it is the very same one, leave them apart.

## "similar": looks alike at a glance
Group photographs that LOOK alike, even if they are of different things. Ask: "in a grid, would one
of these do to stand for the rest, because they are the same kind of picture?" The same kind of
subject, framed roughly alike, in the same kind of setting and colours: different ducks on one pond,
several paintings on similar walls, different selfies at one party, one stretch of coast after
another. Being taken at the same place, or both being "outdoors", is NOT enough: a landscape, a meal
and a portrait on the same trip are not similar. A photo with people as its subject and one with no
people are not similar.

Every "same" group must sit inside one "similar" group.

## Answering
Look at every sheet yourself with the Read tool, one file at a time. No scripts, no image
measurements, no looking for answers elsewhere, no reading other agents' answers. Give only groups of
two or more; any number you leave out stands alone. Judge each sheet afresh.

If a photograph shows a computer screen, a document, an ID or anything that looks confidential, put
its number in "private", in no group, and repeat nothing it says.

Write JSON to the answer file you were given, one entry per sheet, saving after every 10 sheets:
{"0001": {"same": [[1,2],[5,6,7]], "similar": [[1,2,3],[5,6,7,9]], "private": []}, ...}
