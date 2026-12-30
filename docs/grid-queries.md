# Grid queries

For changes to `photolib/browse.py`, the query paths in `photolib/grid.py`, or the triage
screens. Timings are from the real catalog of about 24,500 tiles.

## Filters and sorts

- The vocabulary lives in `browse.py` alone. `/api/facets` serves every dimension, label and
  count, built once at startup, and the client hardcodes none of it. Adding a filter is a
  change to `browse.py`.
- A dimension marked `one` holds one choice, not ticks, and its first option is what the view
  does unasked. `kind` is the only one: videos are hidden, shown with the photographs, or alone.
- Facet counts are unconditional: what the library holds, not the current view.
- **Every filter has to leave the default sort on the `photo_sort` index.** A page is then
  9-15 ms. Other sorts cannot use it and cost about 250 ms. A test checks the query plan.
- Best and Worst photos order by `best`, which learned from the owner's Instagram, and place a
  stack by the cover it shows. Other sorts place it by its first member. The Best photos filter
  cuts the same score at fixed percentiles, measured for that version of the model. `taste`
  and `covers` only pick covers: fitted to Instagram `taste` picked them worse, so they are separate.
- `mix=moody:40,insta:0` on those two sorts is the Style sliders: a weighted sum of `best` and the
  columns of `style`, written out as the sort key (`mix.py`). Only sliders moved from where they
  start are in it, so no `mix` is Best photos as it is. Any other also takes points off what
  `quality` puts below the middle, or a style brings up black frames. Filters and counts ignore it.
- The People filter reads `people.subjects`, which `photolib.stacks` counts. Until it has run, a
  photograph is in none of its options.
- The Who filter is `names.WHOSE`: what the owner said of a face, else who it was matched to unless
  they said it is not them. The hosted site's `face` has only whose each is and which level of
  sure, sent as `known`.
- Asked for somebody by name, a view is in parts, the surest first (`names.TIERS`): every order is
  within a part, the cursor has `before_tier`, a tile past the first part has `t`, and the first
  page has `parts`. A stack is in the part of its surest member. The client shows the first part
  and folds the rest away.
- **`total` costs 230-400 ms whatever the filter**, so it is memoised per filter set
  (`GridServer.total`) and never recomputed per page.
- `day=YYYY-MM-DD` is one calendar day, a range on `photo_sort`. `/api/day` gives a day's count
  and its nearest non-empty neighbours, by `day=` or by a `photo=` taken on it.

## Stacks

- Membership is read from `stack`, never computed per query. A filter can shrink a stack and
  cannot split it. The table holds one grouping per level (`subject`, `row`, `day`), and
  `level=` picks one.
- `state.stack_fix` and `state.stack_cover` are the owner's corrections. They are applied when
  the assignment is read, so they beat every re-run of `photolib.stacks`.
- A tile with no row is a stack of one. Before the pass has run, that is every tile.
- A stacked view is assigned once, memoised per view and sort (`GridServer.assignment`), and a
  page is a slice of it. Both numbers in the count pane come from that pass.
- The cover is the owner's choice if it is in the view, and otherwise the member with the
  highest score. It is picked per view because which members are present depends on the filters.
  While the Style sliders are moved it is the best match for them instead, but only of those that
  are otherwise as fit to be on top (`browse.standing`): showing everybody, and not an edit. Best and
  Worst photos show the same one.

## Triage

- Screens aggregate over `triage_bucket`, not `origin`. After `origin` or `file` changes,
  rebuild it with `python -m photolib.pipeline.triage_survey`.
- An ordinary node of the directory tree is 23-54 ms. The root and the two large backup
  trees are 2-3 s, because they hold most of the 315,680 directories.
