"""Rolls `state.sqlite3` back to one of its snapshots.

Every rebuild leaves a snapshot of the decisions it was about to apply, so undoing a triage
session means restoring the *previous* run's. This overwrites the one file that cannot be
regenerated, so it is a typed command, and refuses when

  * the website answers on its port, since it holds write connections to the file;
  * the database will not take an exclusive lock;
  * the snapshot does not open or lacks the decision tables.

The current state is snapshotted first, so a restore can itself be undone. The photographs marked
as never for Claude to look at stay marked, whatever the snapshot says, and what was taken out on the
website is not taken out again by the next Apply to grid.
"""

from __future__ import annotations

import argparse
import shutil
import socket
import sqlite3
import subprocess
import sys
from collections.abc import Callable
from datetime import UTC, datetime
from pathlib import Path

from photolib import hidden, names, taken_out
from photolib.config import load
from photolib.grid import DEFAULT_PORT
from photolib.rebuild import REPO_ROOT

# The same three `backup_state` verifies when it writes one.
VERIFIED_TABLES = ("triage_rule", "triage_override", "schema_version")

SNAPSHOT_GLOB = "state-*.sqlite3"


class RestoreRefused(Exception):
    """The restore did not happen and nothing was written."""


def counts(path: Path) -> dict[str, int]:
    """Row count per verified table, reading `path` on its own, read-only."""
    if not path.is_file():
        raise RestoreRefused(f"no snapshot at {path}")
    try:
        conn = sqlite3.connect(f"{path.as_uri()}?mode=ro", uri=True)
    except sqlite3.Error as exc:
        raise RestoreRefused(f"{path} could not be opened: {exc}") from exc
    try:
        present = {
            row[0] for row in conn.execute("SELECT name FROM sqlite_master WHERE type='table'")
        }
        missing = [table for table in VERIFIED_TABLES if table not in present]
        if missing:
            raise RestoreRefused(f"{path} is not a state database: no {', '.join(missing)}")
        return {
            table: conn.execute(f'SELECT count(*) FROM "{table}"').fetchone()[0]
            for table in VERIFIED_TABLES
        }
    except sqlite3.DatabaseError as exc:
        raise RestoreRefused(f"{path} did not open as a database: {exc}") from exc
    finally:
        conn.close()


def snapshots(backup_root: Path) -> list[Path]:
    """Every snapshot in the backup root, newest first by name.

    The name carries a UTC stamp in a sortable form, so this is a sort and never
    a stat: an mtime is what a copy changes and the stamp is what the snapshot
    means.
    """
    return sorted(backup_root.glob(SNAPSHOT_GLOB), reverse=True)


def server_is_up(port: int, host: str = "127.0.0.1") -> bool:
    """Whether something answers on the grid's port."""
    with socket.socket() as probe:
        probe.settimeout(0.3)
        return probe.connect_ex((host, port)) == 0


def _refuse_if_locked(state_db: Path) -> None:
    """Refuse unless this process can take the database exclusively, right now."""
    conn = sqlite3.connect(state_db, isolation_level=None, timeout=0.5)
    try:
        conn.execute("BEGIN EXCLUSIVE")
        conn.execute("ROLLBACK")
    except sqlite3.OperationalError as exc:
        raise RestoreRefused(
            f"{state_db} is in use by another process ({exc}). Stop every writer and try again."
        ) from exc
    finally:
        conn.close()


def _safety_snapshot() -> str:
    """Snapshot the current state by spawning the step that owns snapshotting."""
    result = subprocess.run(  # noqa: S603
        [sys.executable, "-m", "photolib.pipeline.backup_state"],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if result.returncode != 0:
        raise RestoreRefused(
            "could not snapshot the current state before replacing it, so nothing was "
            f"replaced:\n{result.stdout}{result.stderr}"
        )
    return result.stdout.splitlines()[0].rsplit("  ", 1)[0]


def restore(
    snapshot: Path,
    state_db: Path,
    *,
    port: int = DEFAULT_PORT,
    before: Callable[[], str] | None = None,
) -> dict[str, int]:
    """Replace `state_db` with `snapshot`. Returns the restored row counts.

    Raises `RestoreRefused` without having written anything if any guard fails.

    `before` snapshots what is about to be replaced. It defaults to not running because the
    only snapshotter reads `config.toml`, so a test would snapshot the real database.
    """
    snapshot, state_db = Path(snapshot), Path(state_db)
    if not snapshot.is_file():
        raise RestoreRefused(f"no snapshot at {snapshot}")
    if snapshot.resolve() == state_db.resolve():
        raise RestoreRefused("the snapshot and the live database are the same file")
    if server_is_up(port):
        raise RestoreRefused(
            f"something is answering on 127.0.0.1:{port}. Stop the grid "
            f"(`python -m photolib.grid`) before restoring, and start it again after."
        )
    restored = counts(snapshot)
    if state_db.is_file():
        _refuse_if_locked(state_db)
        if before is not None:
            before()

    # Fold the write-ahead log in first: a `-wal` left beside the replacement would be
    # replayed onto it, which is corruption. The unlinks below cover a crashed writer's.
    if state_db.is_file():
        conn = sqlite3.connect(state_db, isolation_level=None)
        try:
            conn.execute("PRAGMA wal_checkpoint(TRUNCATE)")
        finally:
            conn.close()

    incoming = state_db.with_name(state_db.name + ".incoming")
    shutil.copy2(snapshot, incoming)
    if state_db.is_file():
        hidden.carry(state_db, incoming)
        taken_out.carry(state_db, incoming)
        names.carry(state_db, incoming)
    try:
        incoming.replace(state_db)
    except PermissionError as exc:  # Windows, while anything has it open to read
        incoming.unlink(missing_ok=True)
        raise RestoreRefused(
            f"{state_db} is open in another program: another `python -m photolib.grid`, on any "
            "port, reads it. Stop them all and try again."
        ) from exc
    for suffix in ("-wal", "-shm"):
        state_db.with_name(state_db.name + suffix).unlink(missing_ok=True)
    return restored


def _print_listing(backup_root: Path) -> int:
    found = snapshots(backup_root)
    if not found:
        print(f"no snapshots under {backup_root}")
        return 1
    print(f"{len(found)} snapshots under {backup_root}, newest first")
    for path in found:
        size = path.stat().st_size
        try:
            recorded = counts(path)
            decisions = (
                f"{recorded['triage_rule']:,} rules, {recorded['triage_override']:,} overrides"
            )
        except RestoreRefused as exc:
            decisions = f"unreadable: {exc}"
        print(f"  {path.name}  {size:,} bytes  {decisions}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="python -m photolib.restore_state", description=__doc__.splitlines()[0]
    )
    parser.add_argument("snapshot", type=Path, nargs="?", help="the snapshot to restore")
    parser.add_argument("--list", action="store_true", help="list the snapshots and stop")
    parser.add_argument("--port", type=int, default=DEFAULT_PORT, help="the grid's port")
    parser.add_argument(
        "--yes", action="store_true", help="skip the confirmation prompt"
    )
    args = parser.parse_args(argv)

    config = load()
    if args.list or args.snapshot is None:
        code = _print_listing(config.backup_root)
        if args.snapshot is None and not args.list:
            print("\nname one to restore it, or --list to see this again")
        return code

    # A bare filename means the one in the backup root.
    snapshot = args.snapshot
    if not snapshot.is_absolute() and not snapshot.exists():
        snapshot = config.backup_root / snapshot.name

    try:
        incoming = counts(snapshot)
        current = counts(config.state_db) if config.state_db.is_file() else {}
    except RestoreRefused as exc:
        print(f"refused: {exc}", file=sys.stderr)
        return 1

    print(f"restoring {snapshot}")
    print(f"  onto    {config.state_db}")
    for table in VERIFIED_TABLES:
        print(f"  {table:<16} {current.get(table, 0):,} now  ->  {incoming[table]:,} restored")
    if not args.yes:
        answer = input("\nreplace the live triage state? [y/N] ").strip().lower()
        if answer not in ("y", "yes"):
            print("nothing was replaced")
            return 1

    try:
        restore(snapshot, config.state_db, port=args.port, before=_safety_snapshot)
    except RestoreRefused as exc:
        print(f"refused: {exc}", file=sys.stderr)
        return 1

    stamp = datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")
    print(f"\nrestored at {stamp}")
    print("the grid still holds the tile set built from the state you just replaced.")
    print("start it and press Apply to grid, or run `python -m photolib.pipeline.group`.")
    print("what was taken out on the website stays out there until it is put back there.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
