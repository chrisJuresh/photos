# The scoring behind the stacks until 28 December 2026

The three rules (`subject`, `row`, `day`) are the same. What changed is how two photographs are
scored: this version knew only `looks` and `details`, both from DINOv2 (ViT-S/14), and lost track
of a thing when the camera went round it. `photolib/matches.py` added DINOv3 and ELViS to them.

- `stacks.py` is `photolib/stacks.py` as it was at `d42c0bc`, the last commit before the change.
- `test_stacks.py.txt` is its tests, renamed so that pytest does not collect them.
- The stacks it had made are in `E:\photolib\archive\stacks-2026-12-28.sqlite3`, a table with the same
  columns as the catalog's `stack`. They are not in git.

## Going back

1. Copy `stacks.py` over `photolib/stacks.py` and the tests over `tests/test_stacks.py`, on a branch.
   Take `matcher=lambda: None` out of `tests/test_importer.py`.
2. Leave `photolib/matches.py` and `migrations/024_matches.sql`: the migration has been applied, and
   the old code ignores its tables.
3. Land it, update the main checkout, restart the site and run `python -m photolib.stacks`.

To go back further, to Tighter, Balanced and Looser, see `../stacks-2026-12`.
