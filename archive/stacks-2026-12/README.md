# The stacking used until December 2026

One score for how alike two photographs are, cut at three strengths: Tighter, Balanced and Looser.
It was replaced by three rules: same subject, similar in a row, and similar that day.

- `stacks.py` is `photolib/stacks.py` as it was at `8817d0b`, the last commit before the change.
- `test_stacks.py.txt` is its tests, renamed so that pytest does not collect them.
- The stacks it had made on 2026-12-28 are in `E:\photolib\archive\stacks-2026-12.sqlite3`, a table with
  the same columns as the catalog's `stack`. They are not in git.

## Going back

1. Find the commit that brought the new rules in (`git log --oneline -- archive/stacks-2026-12`) and
   `git revert` it on a branch of its own, keeping `migrations/021_details.sql`,
   `migrations/022_edits.sql` and this folder. The migrations have been applied, and the old code
   ignores their tables.
2. Land it, update the main checkout and restart the site.
3. Run `python -m photolib.stacks`. It writes the old levels again within a few minutes.

If too much has changed since for a revert, put `stacks.py` back by hand, with `LEVELS` and
`DEFAULT_LEVEL` in `photolib/browse.py`, the level named in `photolib/verdicts.py`, and `twins` and
`_compare` in `photolib/pipeline/importer.py` as they are at `8817d0b`. `run` has gained a line
since that copy, `best.fill`, which has nothing to do with stacks: keep it.

Nothing the owner chose is lost either way: corrections and covers are in `state.sqlite3`, and the
verdicts are in `labels.sqlite3`. Both stackings read them.
