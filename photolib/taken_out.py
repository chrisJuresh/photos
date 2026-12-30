"""What was taken out on the website on the server, and how it comes to be triaged out here.

    python -m photolib.taken_out    ask the server, and triage out what was taken out there

Taking photographs out there writes one small file on the server, `out/marks`: which ones, by the
short names the site has for them, and when. It is encrypted with the library key like everything
else there. `photolib.hosted` shows none of them unless asked for what was taken out, and they can
be put back.

Apply to grid starts with this, and asks for the answers of `photolib.answers` with it. Each is then triaged out by hand like any other, its RAW with it,
so the grid drops it and the next `photolib.publish` takes its pictures off the server. Until then
it can still be put back there, and the Apply after that brings it back here. The triage is
snapshotted before anything is changed, so `photolib.restore_state` can undo all of it.
"""

from __future__ import annotations

import functools
import json
import os
import sqlite3
import sys
from collections.abc import Callable
from contextlib import closing
from datetime import UTC, datetime, timedelta
from pathlib import Path

from cryptography.exceptions import InvalidTag

from photolib import sealed

MARKS = "marks"
LABEL = "taken out"


def now() -> str:
    """When one was taken out. To the microsecond, so that doing it again is another time."""
    return datetime.now(UTC).isoformat(timespec="microseconds")


# --- the file, on the server ---------------------------------------------------

# What became of one, and when. Nothing is dropped from the file: what is not in it says nothing,
# so losing it brings nothing back here.
OUT = "out"
BACK = "back"  # put back there
GONE = "gone"  # no longer in the site's catalogue: triaged out here, or its RAW now stands for it

Marks = dict[str, tuple[str, str]]


def unsealed(key: bytes, label: str, blob: bytes):
    return json.loads(sealed.unseal(key, label, blob))


def held(path: Path, key: bytes, label: str) -> bytes | None:
    """The file, or None. One made with a library key that has been replaced says nothing."""
    try:
        blob = path.read_bytes()
        sealed.unseal(key, label, blob)
    except (FileNotFoundError, InvalidTag):
        return None
    return blob


def keep(path: Path, key: bytes, label: str, said) -> None:
    part = path.with_name(f"{path.name}.part")
    with part.open("wb") as handle:
        handle.write(sealed.seal(key, label, json.dumps(said).encode()))
        handle.flush()
        os.fsync(handle.fileno())
    part.replace(path)


def opened(key: bytes, blob: bytes) -> Marks:
    """Short name -> what and when. Raises InvalidTag for a file made with another library key."""
    return {short: (what, when) for short, (what, when) in unsealed(key, LABEL, blob).items()}


def read(root: Path, key: bytes) -> Marks:
    return opened(key, blob) if (blob := held(root / MARKS, key, LABEL)) else {}


def write(root: Path, key: bytes, marks: Marks) -> None:
    keep(root / MARKS, key, LABEL, marks)


# --- here ------------------------------------------------------------------------

# Every file triaged out for a mark. A mark is acted on once, so that the owner bringing a photograph
# back here is not undone by it. Made at the first and not by a migration, as `photolib.hidden` does.
TABLE = "taken_out"
SCHEMA = f"""
CREATE TABLE IF NOT EXISTS {TABLE} (
  mark       TEXT NOT NULL,
  sha256     TEXT NOT NULL,
  marked_at  TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (mark, sha256)
) WITHOUT ROWID
"""

# Nothing at all for a site where none was ever said.
_FETCH = '[ ! -f "$1/out/{0}" ] || cat -- "$1/out/{0}"'


def fetch(config, name: str) -> bytes:
    """One of the server's files, still encrypted. Empty if it has none."""
    from photolib.backup_target import SshTarget

    host, _, root = config.hosted_target.partition(":")
    return SshTarget(host, root.removesuffix("/data"))._run(_FETCH.format(name))


def bring(
    state: sqlite3.Connection, catalog: sqlite3.Connection, marks: Marks, before: Callable[[], object] = lambda: None
) -> tuple[int, int]:
    """Triage out what is marked, and bring back what was put back. Returns how many of each.

    `state` has `state.sqlite3` as its `main`; `catalog` is only read. `before` runs ahead of the
    first change, if there is one.
    """
    # By any of its files: the site knows a photograph by the one that stood for it then.
    gallery = {sha[:16]: photo for sha, photo in catalog.execute("SELECT sha256, photo_id FROM photo_member")}
    at = datetime.now(UTC).isoformat(timespec="seconds")
    state.execute("BEGIN IMMEDIATE")
    try:
        state.execute(SCHEMA)
        brought = dict(state.execute(f"SELECT DISTINCT mark, marked_at FROM {TABLE}"))
        new = [(short, when) for short, (what, when) in marks.items() if what != BACK and brought.get(short) != when]
        out = [(short, when) for short, when in new if short in gallery]
        back = [short for short, (what, _) in marks.items() if what == BACK and short in brought]
        if out or back:
            before()
        for short, when in out:
            # All of the photograph's: excluding only the JPEG would leave its RAW in the grid.
            files = [sha for (sha,) in catalog.execute(
                "SELECT sha256 FROM photo_member WHERE photo_id = ?", (gallery[short],))]
            state.executemany(
                "INSERT OR REPLACE INTO triage_override (sha256, decision, created_at) VALUES (?, 'exclude', ?)",
                [(sha, at) for sha in files],
            )
            state.execute(f"DELETE FROM {TABLE} WHERE mark = ?", (short,))
            state.executemany(f"INSERT INTO {TABLE} VALUES (?, ?, ?, ?)", [(short, sha, when, at) for sha in files])
        # One triaged out here already is acted on too, or bringing it back here would not last. What
        # is known of its files stays, for putting it back.
        seen = [(short, when) for short, when in new if short not in gallery]
        state.executemany(f"UPDATE {TABLE} SET marked_at = ? WHERE mark = ?", [(when, short) for short, when in seen])
        state.executemany(f"INSERT OR IGNORE INTO {TABLE} VALUES (?, '', ?, ?)", [(*one, at) for one in seen])
        kept = 0
        for short in back:
            # Only what this did: a decision made here since then stands.
            kept += state.execute(
                "UPDATE triage_override SET decision = 'include', created_at = ? WHERE decision = 'exclude' "
                f"AND (sha256, created_at) IN (SELECT sha256, created_at FROM {TABLE} WHERE mark = ?)",
                (at, short),
            ).rowcount > 0
            state.execute(f"DELETE FROM {TABLE} WHERE mark = ?", (short,))
        state.execute("COMMIT")
    except BaseException:
        state.execute("ROLLBACK")
        raise
    return len(out), kept


def carry(old: Path, new: Path) -> None:
    """Have one state database remember what another has acted on, so that rolling triage back is
    not undone by the next Apply to grid."""
    with closing(sqlite3.connect(f"{old.as_uri()}?mode=ro", uri=True)) as conn:
        if not conn.execute("SELECT 1 FROM sqlite_master WHERE name = ?", (TABLE,)).fetchone():
            return
        rows = conn.execute(f"SELECT mark, sha256, marked_at, created_at FROM {TABLE}").fetchall()
    with closing(sqlite3.connect(new)) as conn, conn:
        conn.execute(SCHEMA)
        conn.execute(f"DELETE FROM {TABLE}")
        conn.executemany(f"INSERT INTO {TABLE} VALUES (?, ?, ?, ?)", rows)


def main() -> int:
    from photolib import answers, db, triage_api
    from photolib.backup_target import TargetError
    from photolib.config import hosted_root, load
    from photolib.pipeline import backup_state
    from photolib.publish import library_key

    config = load()
    root = hosted_root(config.catalog_db)
    if not (root / "key").exists():
        print("There is no website to ask.")
        return 0
    try:
        key = library_key(root)
        marks = opened(key, blob) if (blob := fetch(config, MARKS)) else {}
        said = answers.opened(key, blob) if (blob := fetch(config, answers.FILE)) else []
    except (TargetError, InvalidTag, OSError, ValueError) as exc:
        # The rest of Apply to grid does not need it, and the next one asks again.
        print(f"The website could not be asked what was said there: {exc or type(exc).__name__}")
        return 0
    if not marks and not said:
        print("Nothing was taken out on the website, and nobody named.")
        return 0

    @functools.cache  # one is enough for both
    def snapshot() -> None:
        # Named a second early: Apply to grid takes its own right after, and names go by the second.
        at = datetime.now(UTC) - timedelta(seconds=1)
        print(f"The triage before this is in {backup_state.snapshot(config.state_db, config.backup_root, now=at)}")

    with (
        closing(triage_api.writer(config.state_db)) as state,
        closing(db.connect(config.catalog_db, config.state_db, read_only=True)) as catalog,
    ):
        out, back = bring(state, catalog, marks, snapshot)
        print(f"From the website: {out:,} taken out, {back:,} put back.")
        print(f"New answers about people from there: {answers.bring(state, catalog, said, snapshot):,}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
