"""What was triaged out, and which photographs Claude must never look at as they are.

    python -m photolib.hidden                     how many are marked
    python -m photolib.hidden why <id> ...        why each was triaged out, without looking at it
    python -m photolib.hidden blur <file> <out>   a copy too blurred to make anything out in

Everything a rule took out is hidden from Claude, always: the owner said so of the whole list. Of the
rest the owner marks them on `/out`, and only the owner does. A mark is a row in `state.sqlite3`, by
sha256, never a file. What being hidden does:

  * the website sends no picture of a hidden photograph from any address, so no page and no
    screenshot can show one. A page has its ThumbHash, about 30 bytes of blur. The one exception
    is `/o/<sha256>.webp?show`, which `/out` asks for while the owner has switched on seeing them;
  * `.claude/hooks/hidden-photos.py` refuses to let Claude open one, wherever the file is;
  * whatever draws pictures for Claude leaves them out: `photolib.verdicts`.

A RAW and the JPEG beside it are one photograph, and are marked together. Any other copy, one
made smaller or edited, is a file of its own and has to be marked itself.
"""

from __future__ import annotations

import argparse
import base64
import json
import re
import sqlite3
import sys
import threading
from collections.abc import Iterable
from contextlib import closing
from datetime import UTC, datetime
from pathlib import Path

TABLE = "claude_hidden"
# Made at the first mark and not by a migration, so that a library without it has none marked.
SCHEMA = f"""
CREATE TABLE IF NOT EXISTS {TABLE} (
  sha256     TEXT PRIMARY KEY,
  created_at TEXT NOT NULL
) WITHOUT ROWID
"""

PAGE = 300
MAX_PHOTOS = 10_000
JPEG = (".jpg", ".jpeg")
BLUR_EDGE = 12  # pixels along the longer side that a blurred copy is made from

_SHA = re.compile(r"[0-9a-f]{64}")
_DATE = re.compile(r"[-0-9T:.+Z]{1,40}")


class BadRequest(ValueError):
    def __init__(self, field: str) -> None:
        super().__init__(field)
        self.field = field


def marked(conn: sqlite3.Connection, schema: str = "state") -> frozenset[str]:
    """Every sha256 the owner marked. What a rule took out is hidden too: `allowed` knows both."""
    if not conn.execute(f"SELECT 1 FROM {schema}.sqlite_master WHERE name = '{TABLE}'").fetchone():
        return frozenset()
    return frozenset(row[0] for row in conn.execute(f"SELECT sha256 FROM {schema}.{TABLE}"))


_BY_HAND = "SELECT 1 FROM state.triage_override AS o WHERE o.sha256 = f.sha256 AND o.decision = 'exclude'"
# Taking one out by hand as well changes nothing: it is still what a rule took out.
_RULED = (
    f"f.state = 'excluded' AND (NOT EXISTS ({_BY_HAND}) OR EXISTS "
    "(SELECT 1 FROM promotion AS p WHERE p.sha256 = f.sha256 AND p.decided_by LIKE 'rule %'))"
)


def ruled(conn: sqlite3.Connection, photos: Iterable[str]) -> set[str]:
    """Those of `photos` that a rule took out, so that Claude may never look at them."""
    return {row[0] for row in conn.execute(
        # CROSS, or SQLite reads every excluded file to answer for one.
        f"SELECT f.sha256 FROM json_each(?) AS one CROSS JOIN file AS f ON f.sha256 = one.value WHERE {_RULED}",
        (json.dumps(list(photos)),))}


def allowed(conn: sqlite3.Connection, photos: Iterable[str]) -> list[str]:
    """Those of `photos` that Claude may look at. For whatever draws pictures for it."""
    photos = list(photos)
    found = marked(conn) | ruled(conn, photos)
    return [one for one in photos if one not in found]


class Marks:
    """What is hidden, at this moment, by the marks in several state databases together.

    A server on a copy of the state goes by the owner's marks in the real one too, and by one
    made a moment ago in another process. Asking whether anything changed takes microseconds.
    """

    def __init__(self, catalog: Path, *states: Path) -> None:
        self._lock = threading.Lock()
        self._catalog = sqlite3.connect(
            f"{catalog.as_uri()}?mode=ro", uri=True, check_same_thread=False, isolation_level=None)
        self._catalog.execute("ATTACH DATABASE ? AS state", (f"{states[0].as_uri()}?mode=ro",))
        self._conns = [
            sqlite3.connect(f"{state.as_uri()}?mode=ro", uri=True, check_same_thread=False, isolation_level=None)
            for state in {path.resolve() for path in states} if state.is_file()
        ]
        self._seen: list[int] | None = None
        self._found: frozenset[str] = frozenset()

    def now(self) -> frozenset[str]:
        with self._lock:
            seen = [conn.execute("PRAGMA data_version").fetchone()[0] for conn in self._conns]
            if seen != self._seen:
                self._found = frozenset().union(*(marked(conn, "main") for conn in self._conns))
                self._seen = seen
            return self._found

    def among(self, photos: Iterable[str]) -> set[str]:
        """Those of `photos` no picture may be sent of: marked, or taken out by a rule."""
        photos = set(photos)
        found = photos & self.now()
        with self._lock:
            return found | ruled(self._catalog, photos - found)

    def close(self) -> None:
        with self._lock:
            for conn in (self._catalog, *self._conns):
                conn.close()


# --- what the page shows ---------------------------------------------------------

_DATED = "coalesce(f.taken_at, '-')"

# Each list: which files, and what they are in order of, the highest first. What a rule took
# is mostly caches and icons, so there the largest come first.
LISTS = {
    "picked": (f"f.kind IS NOT NULL AND EXISTS ({_BY_HAND}) AND NOT ({_RULED})", _DATED),
    "rules": (
        f"{_RULED} AND f.kind IS NOT NULL AND f.thumbhash IS NOT NULL",
        "max(coalesce(f.width, 0), coalesce(f.height, 0))",
    ),
    "marked": (f"EXISTS (SELECT 1 FROM state.{TABLE} AS c WHERE c.sha256 = f.sha256)", _DATED),
}
_NO_PREVIEW = f"{_RULED} AND f.kind IS NOT NULL AND f.thumbhash IS NULL"


def _cursor(which: str, key: str | None, sha256: str | None) -> tuple | None:
    if key is None and sha256 is None:
        return None
    if sha256 is None or not _SHA.fullmatch(sha256):
        raise BadRequest("after_sha")
    if key is None or not (key.isascii() and key.isdigit() if which == "rules" else _DATE.fullmatch(key)):
        raise BadRequest("after")
    return (int(key) if which == "rules" else key), sha256


def page(
    conn: sqlite3.Connection, which: str, after: str | None = None, after_sha: str | None = None, limit: int = PAGE
) -> dict:
    """Some of one list, and with its first page how many each holds."""
    if which not in LISTS:
        raise BadRequest("list")
    cursor = _cursor(which, after, after_sha)
    found = marked(conn)
    where, key = LISTS[which]
    rows = []
    if which != "marked" or found:
        seek = f"AND ({key}, f.sha256) < (?, ?)" if cursor else ""
        rows = conn.execute(
            f"SELECT f.sha256, f.kind, f.width, f.height, f.thumbhash, {key} AS place, "
            "(SELECT min(g.path) FROM origin AS g WHERE g.sha256 = f.sha256) "
            f"FROM file AS f WHERE {where} {seek} ORDER BY place DESC, f.sha256 DESC LIMIT ?",
            (*(cursor or ()), limit + 1),
        ).fetchall()
    more, rows = len(rows) > limit, rows[:limit]
    answer = {
        "photos": [
            {
                "s": sha256, "k": kind, "w": width, "h": height,
                "th": base64.b64encode(blur).decode("ascii") if blur else None,
                "name": path.replace("/", "\\").rpartition("\\")[2] if path else None,
                "hidden": which == "rules" or sha256 in found,
            }
            for sha256, kind, width, height, blur, _, path in rows
        ],
        "next": {"after": rows[-1][5], "after_sha": rows[-1][0]} if more else None,
    }
    if cursor is None:
        def count(where: str) -> int:
            return conn.execute(f"SELECT count(*) FROM file AS f WHERE {where}").fetchone()[0]

        answer["counts"] = {
            "picked": count(LISTS["picked"][0]),
            "rules": count(LISTS["rules"][0]),
            "marked": len(found),
            "no_preview": count(_NO_PREVIEW),
        }
    return answer


# --- marking ---------------------------------------------------------------------


def _pair(catalog: sqlite3.Connection, sha256: str) -> set[str]:
    """The photograph's files: itself, and the RAW or JPEG of the same name beside any copy of it."""
    def is_raw(kind, ext) -> bool | None:
        return True if kind == "raw_image" else False if (ext or "").lower() in JPEG else None

    row = catalog.execute("SELECT kind, ext FROM file WHERE sha256 = ?", (sha256,)).fetchone()
    raw = is_raw(*row) if row else None
    both = {sha256}
    if raw is None:
        return both
    for (path,) in catalog.execute("SELECT path FROM origin WHERE sha256 = ?", (sha256,)).fetchall():
        folder, slash, name = path.rpartition("\\")
        name = name.rpartition(".")[0]
        # The index on `path` tells p1 from P1, and Windows does not.
        for stem in {f"{folder}{slash}{one}" for one in (name, name.lower(), name.upper())}:
            for other, found, kind, ext in catalog.execute(
                "SELECT g.sha256, g.path, f.kind, f.ext FROM origin AS g JOIN file AS f ON f.sha256 = g.sha256 "
                "WHERE g.path > ? AND g.path < ?", (f"{stem}.", f"{stem}/")  # "/" is what follows "."
            ):
                if found.rpartition(".")[0] == stem and is_raw(kind, ext) is (not raw):
                    both.add(other)
    return both


def mark(state: sqlite3.Connection, catalog: sqlite3.Connection, payload: dict) -> list[str]:
    """`{"photos": [sha256, ...], "hidden": true | false}`. Returns every file it was done to.

    `state` has `state.sqlite3` as its `main`; `catalog` is only read.
    """
    photos, hide = payload.get("photos"), payload.get("hidden")
    if (not isinstance(photos, list) or not 0 < len(photos) <= MAX_PHOTOS
            or any(not isinstance(one, str) or not _SHA.fullmatch(one) for one in photos)):
        raise BadRequest("photos")
    if not isinstance(hide, bool):
        raise BadRequest("hidden")
    named = set(photos)
    files = named.union(*(_pair(catalog, one) for one in named))
    if not hide:
        # A RAW beside two JPEGs stays marked while either is.
        still = marked(state, "main") - files
        files -= {one for one in files - named if _pair(catalog, one) & still}
    now = datetime.now(UTC).isoformat(timespec="seconds")
    state.execute("BEGIN IMMEDIATE")
    try:
        state.execute(SCHEMA)
        if hide:
            state.executemany(f"INSERT OR IGNORE INTO {TABLE} VALUES (?, ?)", [(one, now) for one in files])
        else:
            state.executemany(f"DELETE FROM {TABLE} WHERE sha256 = ?", [(one,) for one in files])
        state.execute("COMMIT")
    except BaseException:
        state.execute("ROLLBACK")
        raise
    return sorted(files)


def carry(old: Path, new: Path) -> None:
    """Add the marks of one state database to another, so that rolling triage back loses none."""
    with closing(sqlite3.connect(f"{old.as_uri()}?mode=ro", uri=True)) as conn:
        found = marked(conn, "main") and conn.execute(f"SELECT sha256, created_at FROM {TABLE}").fetchall()
    if found:
        with closing(sqlite3.connect(new)) as conn, conn:
            conn.execute(SCHEMA)
            conn.executemany(f"INSERT OR IGNORE INTO {TABLE} VALUES (?, ?)", found)


# --- why ---------------------------------------------------------------------------


def why(conn: sqlite3.Connection, start: str) -> str:
    """What is recorded about one file being triaged out, from its sha256 or how that starts."""
    if not re.fullmatch(r"[0-9a-f]{8,64}", start):
        return "not an ID: they are 64 of 0-9 and a-f, and the first 8 will do"
    rows = conn.execute(
        "SELECT f.state, (SELECT min(path) FROM origin WHERE sha256 = f.sha256), p.decided_by, o.created_at "
        "FROM file AS f LEFT JOIN promotion AS p ON p.sha256 = f.sha256 "
        "LEFT JOIN state.triage_override AS o ON o.sha256 = f.sha256 AND o.decision = 'exclude' "
        "WHERE f.sha256 >= ? AND f.sha256 < ? LIMIT 2", (start, f"{start}g")).fetchall()  # "g" is after every digit
    if len(rows) != 1:
        return "more than one file starts like that" if rows else "no such file"
    state, path, rule, by_hand = rows[0]
    if state == "excluded" and (rule or "").startswith("rule "):
        reason = f"taken out by {rule}"
    elif by_hand is not None:
        with_it = conn.execute(
            "SELECT count(*) FROM state.triage_override WHERE decision = 'exclude' AND substr(created_at, 1, 16) = ?",
            (by_hand[:16],)).fetchone()[0]
        reason = f"taken out by hand at {by_hand}, one of {with_it:,} in that minute. No reason was recorded"
    elif state == "excluded":
        reason = "taken out by a rule, and which was not recorded"
    else:
        reason = "not triaged out"
    return f"{path or 'no name'}: {reason}"


# --- a copy that may be looked at --------------------------------------------------


def blur(source: Path, target: Path) -> None:
    """A copy with nothing left to make out but its colours."""
    from PIL import Image, ImageOps

    with Image.open(source) as opened:
        image = ImageOps.exif_transpose(opened).convert("RGB")
    size = image.size
    image.thumbnail((BLUR_EDGE, BLUR_EDGE), Image.Resampling.BOX)
    scale = min(1.0, 1024 / max(size))
    wide, high = (max(1, round(edge * scale)) for edge in size)
    image.resize((wide, high), Image.Resampling.BICUBIC).save(target)  # a new file, with no EXIF preview


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python -m photolib.hidden", description=__doc__.splitlines()[0])
    commands = parser.add_subparsers(dest="command")
    commands.add_parser("why", help="why files were triaged out").add_argument("ids", nargs="+")
    copy = commands.add_parser("blur", help="write a blurred copy")
    copy.add_argument("source", type=Path)
    copy.add_argument("target", type=Path)
    args = parser.parse_args(argv)
    if args.command == "blur":
        if args.target.exists():
            parser.error(f"{args.target} is already there")
        blur(args.source, args.target)
        return 0
    from photolib import db

    with closing(db.connect(read_only=True)) as conn:
        if args.command == "why":
            for one in args.ids:
                print(f"{one}  {why(conn, one.lower())}")
            return 0
        print(f"{len(marked(conn)):,} files marked, besides everything a rule took out")
    return 0


if __name__ == "__main__":
    sys.exit(main())
