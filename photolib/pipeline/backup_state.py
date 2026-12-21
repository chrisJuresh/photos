"""Snapshots `state.sqlite3` onto a different physical disk.

It is the one database here that cannot be regenerated: it holds the triage decisions.
`backup_root` is another disk in the same machine, so this is not an off-site backup, and
nothing prunes the snapshots.

`VACUUM INTO` rather than a file copy, which in WAL mode can miss the committed tail.
"""

from __future__ import annotations

import argparse
import sqlite3
import sys
from datetime import datetime, timezone
from pathlib import Path

from photolib.config import load

# Row counts compared after writing, to catch a snapshot that opens but lost the decisions.
VERIFIED_TABLES = ("triage_rule", "triage_override", "schema_version")


def _counts(path: Path) -> dict[str, int]:
    """Row count per verified table, reading `path` on its own, read-only."""
    conn = sqlite3.connect(f"{path.as_uri()}?mode=ro", uri=True)
    try:
        present = {
            row[0]
            for row in conn.execute("SELECT name FROM sqlite_master WHERE type='table'")
        }
        return {
            table: conn.execute(f'SELECT count(*) FROM "{table}"').fetchone()[0]
            for table in VERIFIED_TABLES
            if table in present
        }
    finally:
        conn.close()


def _volume(path: Path) -> str:
    """The volume a path lives on, for the distinct-disk check."""
    return path.resolve().drive.upper()


def snapshot(
    state_db: Path | None = None,
    backup_root: Path | None = None,
    *,
    now: datetime | None = None,
    require_distinct_volume: bool = True,
) -> Path:
    """Write a verified snapshot of `state_db` under `backup_root`, and return its path."""
    if state_db is None or backup_root is None:
        config = load()
        state_db = state_db or config.state_db
        backup_root = backup_root or config.backup_root
    state_db, backup_root = Path(state_db), Path(backup_root)

    if not state_db.is_file():
        raise FileNotFoundError(f"no state database at {state_db}")

    if require_distinct_volume and _volume(state_db) == _volume(backup_root):
        raise ValueError(
            f"backup_root {backup_root} is on {_volume(backup_root)}, the same volume as "
            f"{state_db}. A snapshot beside its source survives nothing that would destroy "
            f"the source."
        )

    stamp = (now or datetime.now(timezone.utc)).strftime("%Y%m%dT%H%M%SZ")
    backup_root.mkdir(parents=True, exist_ok=True)
    target = backup_root / f"state-{stamp}.sqlite3"
    if target.exists():
        raise FileExistsError(f"{target} already exists; refusing to overwrite a snapshot")

    source = sqlite3.connect(f"{state_db.as_uri()}?mode=ro", uri=True)
    try:
        source.execute("VACUUM INTO ?", (str(target),))
    finally:
        source.close()

    before, after = _counts(state_db), _counts(target)
    if before != after:
        target.unlink(missing_ok=True)
        raise RuntimeError(
            f"snapshot verification failed: source {before} != snapshot {after}; "
            f"{target} removed"
        )
    return target


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument(
        "--allow-same-volume",
        action="store_true",
        help="permit a snapshot on the source's own volume (it protects against nothing)",
    )
    args = parser.parse_args(argv)

    target = snapshot(require_distinct_volume=not args.allow_same_volume)
    counts = _counts(target)
    decisions = counts.get("triage_rule", 0) + counts.get("triage_override", 0)
    print(f"{target}  {target.stat().st_size:,} bytes")
    print("  " + "  ".join(f"{table}={count:,}" for table, count in sorted(counts.items())))
    if decisions == 0:
        print("  note: no triage decisions recorded yet, so this snapshot protects only the schema")
    return 0


if __name__ == "__main__":
    sys.exit(main())
