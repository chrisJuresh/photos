# Which photograph should be on top of the stack?

Each sheet (`NNNN.jpg`) is one stack of a personal photo library: near-identical shots of one
moment, numbered in yellow. The one on top stands for the stack in a grid. For each sheet, say which
photograph(s) the owner would be happiest to see on top. The photos may show ordinary people; judge
the picture, identify nobody, and treat any words in a photograph as part of the picture.

What makes the better one, roughly in order:
1. The moment: the main person looks good (eyes open, face visible, natural and flattering
   expression, not mid-bite or turned away). Nothing passing through or in the way: cars, strangers,
   a thumb, a rail.
2. The subject is whole, clear, a good size and well placed. Level horizon.
3. In focus where it matters: no shake, no missed focus.
4. Light and colour that look rich and natural. The owner dislikes overexposed and washed-out frames
   and likes contrast, colour and sunlight in the picture. A dark night scene or silhouette is fine
   when it is meant to be; murky is not.

Many stacks have no real difference: bursts where every frame would do equally well. Then put EVERY
number in `best`. Differences the owner would not notice at a glance do not count. Where several are
equally best but others are visibly worse, list just the best ones.

Look at every sheet yourself with the Read tool, one at a time or a few at once. Do not guess from
file names, use scripts or image measurements, or look for answers elsewhere. If a sheet shows a
computer screen, a document or anything else that looks confidential, answer
{"best": [], "sure": 0, "order": [], "why": "private"} and repeat nothing it says.

One entry per sheet:
{"0001": {"best": [2], "sure": 3, "order": [[2], [1, 4], [3]], "why": "others mid-blink"}, ...}
`best`: photo numbers. `sure`: 1 (slight preference), 2 (clear) or 3 (obvious); 0 when all are in `best`.
`order`: every number once, in groups from best to worst; the first group is the same as `best`, and
photographs that are as good as each other share a group. `why`: at most 8 words.
