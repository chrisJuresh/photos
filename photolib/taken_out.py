"""What was taken out on the website on the server, and how it comes to be triaged out here.

    python -m photolib.taken_out    ask the server, and triage out what was taken out there

Taking photographs out there writes one small file on the server, `out/marks`: which ones, by the
short names the site has for them, and when. It is encrypted with the library key like everything
else there. `photolib.hosted` shows none of them unless asked for what was taken out, and they can
be put back.

Apply to grid starts with this. Each is then triaged out by hand like any other, its RAW with it,
so the grid drops it and the next `photolib.publish` takes its pictures off the server. After that
the site forgets it. One put back there before then is kept.
"""

from __future__ import annotations

import json
import os
import sqlite3
import sys
from contextlib import closing
from datetime import UTC, datetime
from pathlib import Path

from cryptography.exceptions import InvalidTag

from photolib import sealed

MARKS = "marks"
LABEL = "taken out"


def now() -> str:
    """When one was taken out. To the microsecond, so that doing it again is another time."""
    return datetime.now(UTC).isoformat(timespec="microseconds")


# --- the file, on the server ---------------------------------------------------


def opened(key: bytes, blob: bytes) -> dict[str, str]:
    """Short name -> when. Raises InvalidTag for a file made with another library key."""
    return json.loads(sealed.unseal(key, LABEL, blob))


def read(root: Path, key: bytes) -> dict[str, str]:
    """What is taken out now. One made with a library key that has been replaced says nothing."""
    try:
        return opened(key, (root / MARKS).read_bytes())
    except (FileNotFoundError, InvalidTag):
        return {}


def write(root: Path, key: bytes, marks: dict[str, str]) -> None:
    part = root / f"{MARKS}.part"
    with part.open("wb") as handle:
        handle.write(sealed.seal(key, LABEL, json.dumps(marks).encode()))
        handle.flush()
        os.fsync(handle.fileno())
    part.replace(root / MARKS)


# --- here ------------------------------------------------------------------------

# What has been brought here. A mark is acted on once, so that the owner bringing a photograph back
# here is not undone by it. Made at the first and not by a migration, as `photolib.hidden` does.
TABLE = "taken_out"
SCHEMA = f"""
CREATE TABLE IF NOT EXISTS {TABLE} (
  sha256     TEXT PRIMARY KEY,
  marked_at  TEXT NOT NULL,
  created_at TEXT NOT NULL
) WITHOUT ROWID
"""

# Nothing at all for a site where none was ever taken out.
_FETCH = '[ ! -f "$1/out/marks" ] || cat -- "$1/out/marks"'


def fetch(config, key: bytes) -> dict[str, str] | None:
    """What the server says is taken out, or None if nothing ever was."""
    from photolib.backup_target import SshTarget

    host, _, root = config.hosted_target.partition(":")
    blob = SshTarget(host, root.removesuffix("/data"))._run(_FETCH)
    return opened(key, blob) if blob else None


def bring(state: sqlite3.Connection, catalog: sqlite3.Connection, marks: dict[str, str]) -> tuple[int, int]:
    """Triage out what is marked, and keep what was put back. Returns how many of each.

    `state` has `state.sqlite3` as its `main`; `catalog` is only read.
    """
    gallery = {sha[:16]: (sha, photo) for photo, sha in catalog.execute("SELECT id, rep_sha256 FROM photo")}

    def files(sha: str, photo: int) -> list[str]:
        """All of the photograph's: excluding only the JPEG would leave its RAW in the grid."""
        rows = catalog.execute("SELECT sha256 FROM photo_member WHERE photo_id = ?", (photo,))
        return sorted({sha, *(row[0] for row in rows)})

    at = datetime.now(UTC).isoformat(timespec="seconds")
    out = back = 0
    state.execute("BEGIN IMMEDIATE")
    try:
        state.execute(SCHEMA)
        brought = {
            sha: (marked, created)
            for sha, marked, created in state.execute(f"SELECT sha256, marked_at, created_at FROM {TABLE}")
        }
        for short, marked in marks.items():
            sha, photo = gallery.get(short, (None, None))
            if sha is None or brought.get(sha, ("",))[0] == marked:
                continue
            state.executemany(
                "INSERT OR REPLACE INTO triage_override (sha256, decision, created_at) VALUES (?, 'exclude', ?)",
                [(one, at) for one in files(sha, photo)],
            )
            state.execute(f"INSERT OR REPLACE INTO {TABLE} VALUES (?, ?, ?)", (sha, marked, at))
            out += 1
        for sha, (_, created) in brought.items():
            # Once it has left the grid the site has forgotten it, which is not putting it back.
            if sha[:16] in marks or sha[:16] not in gallery:
                continue
            # Only what this did: a decision made here since then stands.
            back += state.executemany(
                "UPDATE triage_override SET decision = 'include', created_at = ? "
                "WHERE sha256 = ? AND decision = 'exclude' AND created_at = ?",
                [(at, one, created) for one in files(*gallery[sha[:16]])],
            ).rowcount > 0
            state.execute(f"DELETE FROM {TABLE} WHERE sha256 = ?", (sha,))
        state.execute("COMMIT")
    except BaseException:
        state.execute("ROLLBACK")
        raise
    return out, back


def main() -> int:
    from photolib import db, triage_api
    from photolib.backup_target import TargetError
    from photolib.config import hosted_root, load
    from photolib.publish import library_key

    config = load()
    root = hosted_root(config.catalog_db)
    if not (root / "key").exists():
        print("There is no website to ask.")
        return 0
    try:
        marks = fetch(config, library_key(root))
    except (TargetError, InvalidTag, OSError, ValueError) as exc:
        # The rest of Apply to grid does not need it, and the next one asks again.
        print(f"The website could not be asked what was taken out there: {exc or type(exc).__name__}")
        return 0
    if marks is None:
        print("Nothing was taken out on the website.")
        return 0
    with (
        closing(triage_api.writer(config.state_db)) as state,
        closing(db.connect(config.catalog_db, config.state_db, read_only=True)) as catalog,
    ):
        out, back = bring(state, catalog, marks)
    print(f"From the website: {out:,} taken out, {back:,} put back.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
