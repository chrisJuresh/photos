# The scoring behind the stacks until 29 December 2026

The three rules (`subject`, `row`, `day`) are the same. What changed is that a vision model
(`photolib/judge.py`) looks at both photographs where the measurements leave it open whether two
groups join, and that a pair two agents disagreed about is left to the scoring. Until then Opus had the last word.

- `stacks.py` and `together.py` are those of `photolib/` as they were at `1558b73`, before the change.
- `test_stacks.py.txt` and `test_together.py.txt` are their tests, renamed so that pytest does not collect them.
- The stacks it had made are in `E:\photolib\archive\stacks-2026-12-29.sqlite3`, a table with the same
  columns as the catalog's `stack`. They are not in git.

## Going back

1. Copy `stacks.py` and `together.py` over those in `photolib/` and the tests over those in `tests/`, on a
   branch. Take `judge_loader=lambda: None` out of `tests/test_importer.py`.
2. Leave `photolib/judge.py` and `migrations/027_judged.sql`: the migration has been applied, and the old
   code ignores its table.
3. Land it, update the main checkout, restart the site and run `python -m photolib.stacks`.

To go back further, see `../stacks-2026-12-28`.
