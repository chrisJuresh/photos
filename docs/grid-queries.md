# Grid queries

For changes to `photolib/browse.py`, the query paths in `photolib/grid.py`, or the triage
screens. Timings are from the real catalog of about 24,500 tiles.

## Filters and sorts

- The vocabulary lives in `browse.py` alone. `/api/facets` serves every dimension, label and
  count, built once at startup, and the client hardcodes none of it. Adding a filter is a
  change to `browse.py`.
- Facet counts are unconditional: what the library holds, not the current view.
- **Every filter has to leave the default sort on the `photo_sort` index.** A page is then
  9-15 ms. Other sorts cannot use it and cost about 250 ms. A test checks the query plan.
- **`total` costs 230-400 ms whatever the filter**, so it is memoised per filter set
  (`GridServer.total`) and never recomputed per page.

## Stacks

- Membership is read from `stack_member`, never computed per query. A filter can shrink a
  stack and cannot split it.
- That table holds several assignments. `browse.STACK_SETTING` is the six-column key the
  grid reads by default; `strictness=` and `linkage=` pick another, and are refused unless
  `photolib.membership` has written it. Joining on fewer than six columns mixes assignments.
- A tile with no row, such as one dated only by the filesystem, is a stack of one. Before
  the pass has run, that is every tile.
- A stacked view is assigned once (0.4-0.7 s), memoised per view and sort
  (`GridServer.assignment`), and a page is a slice of it. Both numbers in the count pane come
  from that pass.
- **The cover is resolved per query**, because which members are present depends on the
  filters: the members with the most people in them, then of those the sharpest frame of the
  middle-exposure third. A frame with no quality reading is only drawn if nothing else can
  be. Ranking is most of a stacked page's cost, and it scales with the frames on the page.
- The website never opens `labels.sqlite3`, so people marked as strangers still count
  towards a cover. `photolib.membership` does subtract them when it splits stacks.

## Triage

- Screens aggregate over `triage_bucket`, not `origin`. After `origin` or `file` changes,
  rebuild it with `python -m photolib.pipeline.triage_survey`.
- An ordinary node of the directory tree is 23-54 ms. The root and the two large backup
  trees are 2-3 s, because they hold most of the 315,680 directories.
