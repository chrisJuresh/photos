"""Files into tiles: the only builder of `photo` and `photo_member`.

A tile is a group of files. A file is eligible when its `state` is `published` (it has an
object in the vault) and no `state.triage_override` excludes it, so excluding a published
photograph takes its tile away at the next rebuild without touching the object.

RAW+JPEG pairs are what gets grouped: same directory and stem in any copy of either file.
EXIF capture times can only refuse a pair, when both have one and they disagree.

`rebuild` is the whole corpus. `extend` adds newly published files using index seeks on
`pair_key` and `near_band`, so its cost is the batch's and not the corpus's.

Perceptual near-duplicates are stored in `near_dup` for the grid's filter and collapse
nothing.
"""

from __future__ import annotations

import argparse
import collections
import re
import sqlite3
import sys
import time
from dataclasses import dataclass, field
from datetime import datetime

from photolib import db, migrate

# `photo.sort_key` for a tile with no capture time. Sorts below every ISO timestamp.
SORT_KEY_UNDATED = "-"

# The one `file.state` that becomes a tile.
TILE_STATE = "published"

OVERRIDE_EXCLUDE = "exclude"


def not_overridden(alias: str = "file") -> str:
    """SQL for "no override excludes `alias`".

    Takes the alias because an unqualified `sha256` inside the subquery would resolve to the
    override's own column and match every row.
    """
    return (
        "NOT EXISTS (SELECT 1 FROM state.triage_override ov "
        f"WHERE ov.sha256 = {alias}.sha256 AND ov.decision = '{OVERRIDE_EXCLUDE}')"
    )


# The two halves of a pair: RAW by `file.kind`, JPEG by extension, because no kind
# separates a camera JPEG from a PNG.
RAW_KIND = "raw_image"
JPEG_EXT = frozenset({".jpg", ".jpeg"})

# Allows for a camera that stamps the second file as it finishes writing it, and refuses
# two shoots whose file names collide.
PAIR_TOLERANCE_SECONDS = 2

# Two 64-bit hashes within Hamming `NEAR_BANDS - 1` agree exactly on at least one band,
# so raising the distance without adding bands silently misses pairs. Narrower bands
# would put so many rows in each chunk that `extend` read a slice of the corpus.
NEAR_BANDS = 4
NEAR_BAND_BITS = 16
NEAR_MAX_DISTANCE = 3

MASK64 = (1 << 64) - 1
BAND_MASK = (1 << NEAR_BAND_BITS) - 1

# Whole tokens: `edit` must not take `credit` or `Reddit`.
EDIT_MARKER = re.compile(r"(?:^|[ _\-~(])(?:edited|edit|retouch|retouched)(?:$|[ _\-~).])", re.I)


class GroupRefused(RuntimeError):
    """Raised instead of building. `photo` is left exactly as it was."""


# --- union-find ---------------------------------------------------------------


class Components:
    """Union-find over hashable items."""

    def __init__(self) -> None:
        self.parent: dict = {}

    def add(self, item) -> None:
        self.parent.setdefault(item, item)

    def find(self, item):
        root = item
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[item] != root:
            self.parent[item], item = root, self.parent[item]
        return root

    def union(self, left, right) -> None:
        self.add(left)
        self.add(right)
        a, b = self.find(left), self.find(right)
        if a != b:
            # Lower root wins, so identity does not depend on edge order.
            low, high = (a, b) if a <= b else (b, a)
            self.parent[high] = low

    def groups(self) -> dict:
        """`root -> sorted members`, roots and members both in sorted order."""
        found: dict = collections.defaultdict(list)
        for item in sorted(self.parent):
            found[self.find(item)].append(item)
        return dict(found)


# --- what a file is, for grouping purposes -------------------------------------


@dataclass(slots=True)
class Kept:
    """One tile-eligible file, plus what the pairing and ranking rules read."""

    sha256: str
    size: int
    ext: str
    kind: str | None
    width: int | None
    height: int | None
    taken_at: str | None
    taken_src: str | None
    phash: int | None
    names: int = 0  # how many origin paths it is known by
    marked: int = 0  # how many of them carry an edit marker

    @property
    def cls(self) -> str | None:
        """`raw`, `jpeg`, or None for something that cannot be half of a pair."""
        if self.kind == RAW_KIND:
            return "raw"
        return "jpeg" if (self.ext or "").lower() in JPEG_EXT else None

    @property
    def edited(self) -> bool:
        """Only when *every* name it is known by is marked: one clean copy settles it."""
        return self.names > 0 and self.marked == self.names

    @property
    def has_exif(self) -> bool:
        return bool(self.taken_src) and self.taken_src.startswith("exif:")

    @property
    def rank(self) -> tuple:
        """Representative order: unedited, then not a RAW, then pixels, then bytes, then EXIF;
        `sha256` breaks ties.

        The camera's JPEG is the finished picture, and a RAW often has a few more pixels at its edges.
        """
        pixels = (self.width or 0) * (self.height or 0)
        return (not self.edited, self.kind != RAW_KIND, pixels, self.size, self.has_exif, self.sha256)


_COLUMNS = "sha256, size, ext, kind, width, height, taken_at, taken_src, phash"


@dataclass
class Work:
    """How many database rows a pass read, which is what proves `extend` is incremental."""

    examined: int = 0


def pair_key(path: str) -> str:
    r"""`G:\photos\lumix\DCIM\P1080096.RW2` -> `g:\photos\lumix\dcim\p1080096`.

    Lowercased because NTFS is case-insensitive.
    """
    directory, _, base = path.rpartition("\\")
    stem = base.rpartition(".")[0] or base
    return f"{directory}\\{stem}".lower()


def when(file: Kept) -> datetime | None:
    """The EXIF capture instant, or None without EXIF evidence.

    A filename or mtime date is often a copy date, and would refuse real pairs.
    """
    if not file.has_exif or file.taken_at is None:
        return None
    return datetime.fromisoformat(file.taken_at)


def corroborates(raw: Kept, jpeg: Kept) -> bool:
    """Whether the EXIF timestamps agree, or either is absent."""
    left, right = when(raw), when(jpeg)
    if left is None or right is None:
        return True
    return abs((left - right).total_seconds()) <= PAIR_TOLERANCE_SECONDS


def representative(members: list[Kept]) -> tuple[str, str]:
    """`(rep_sha256, sort_key)` for one group. The key is the earliest capture time in it."""
    rep = max(members, key=lambda file: file.rank)
    dated = [file.taken_at for file in members if file.taken_at is not None]
    return rep.sha256, min(dated) if dated else SORT_KEY_UNDATED


# --- reading the kept set ------------------------------------------------------


def load_kept(
    conn: sqlite3.Connection, shas: list[str] | None, work: Work, into: dict | None = None
) -> tuple[dict[str, Kept], dict[str, list[str]]]:
    """`(files, pair keys per file)` for the whole kept set, or for the named files.

    `shas=None` is a scan; a list is one primary-key seek each. `into` is a pool to top up:
    files already in it are not re-read.
    """
    found = {} if into is None else into
    if shas is None:
        rows = conn.execute(
            f"SELECT {_COLUMNS} FROM file WHERE state = ? AND {not_overridden()}", (TILE_STATE,)
        )
    else:
        rows = [
            row
            for sha in shas
            if sha not in found
            and (
                row := conn.execute(
                    f"SELECT {_COLUMNS} FROM file WHERE sha256 = ? AND state = ? "
                    f"AND {not_overridden()}",
                    (sha, TILE_STATE),
                ).fetchone()
            )
            is not None
        ]
    fresh = []
    for row in rows:
        file = Kept(*row)
        found[file.sha256] = file
        fresh.append(file.sha256)
    work.examined += len(fresh)
    return found, _read_names(conn, None if shas is None else fresh, found, work)


def _read_names(
    conn: sqlite3.Connection, shas: list[str] | None, kept: dict[str, Kept], work: Work
) -> dict[str, list[str]]:
    """Fill in the name-derived fields, and return the pair keys per file."""
    keys: dict[str, list[str]] = collections.defaultdict(list)
    if shas is None:
        rows = conn.execute(
            "SELECT o.sha256, o.path FROM origin o JOIN file f ON f.sha256 = o.sha256 "
            f"WHERE f.state = ? AND {not_overridden('f')}",
            (TILE_STATE,),
        )
    else:
        rows = (
            row
            for sha in shas
            for row in conn.execute("SELECT sha256, path FROM origin WHERE sha256 = ?", (sha,))
        )
    read = 0
    for sha256, path in rows:
        read += 1
        file = kept.get(sha256)
        if file is None:
            continue
        file.names += 1
        base = path.rpartition("\\")[2]
        if EDIT_MARKER.search(base.rpartition(".")[0] or base):
            file.marked += 1
        if file.cls is not None:
            keys[sha256].append(pair_key(path))
    work.examined += read
    return keys


# --- RAW+JPEG pairing ----------------------------------------------------------


def bucket_edges(members: list[tuple[str, str]], kept: dict[str, Kept]):
    """The corroborated raw/jpeg edges inside one `(directory, stem)` bucket."""
    raws = [sha for sha, cls in members if cls == "raw"]
    jpegs = [sha for sha, cls in members if cls == "jpeg"]
    for raw in raws:
        for jpeg in jpegs:
            if corroborates(kept[raw], kept[jpeg]):
                yield raw, jpeg


# --- perceptual near-duplicates -------------------------------------------------


def bands(phash: int) -> list[tuple[int, int]]:
    """The `(band, chunk)` keys one pHash is indexed under."""
    value = phash & MASK64
    return [
        (band, (value >> (band * NEAR_BAND_BITS)) & BAND_MASK) for band in range(NEAR_BANDS)
    ]


def distance(left: int, right: int) -> int:
    """Hamming distance over 64 bits. SQLite hands back signed integers."""
    return ((left ^ right) & MASK64).bit_count()


def near_components(kept: dict[str, Kept]) -> dict[str, int]:
    """`sha256 -> group_id` for every file with at least one near-duplicate.

    Runs over distinct hashes, and numbers groups by their least member so ids are stable.
    """
    by_hash: dict[int, list[str]] = collections.defaultdict(list)
    for file in kept.values():
        if file.phash is not None:
            by_hash[file.phash & MASK64].append(file.sha256)

    buckets: dict[tuple[int, int], list[int]] = collections.defaultdict(list)
    comp = Components()
    for value in sorted(by_hash):
        comp.add(value)
        for key in bands(value):
            buckets[key].append(value)
    for candidates in buckets.values():
        for index, left in enumerate(candidates):
            for right in candidates[index + 1 :]:
                if distance(left, right) <= NEAR_MAX_DISTANCE:
                    comp.union(left, right)

    groups = []
    for values in comp.groups().values():
        members = sorted(sha for value in values for sha in by_hash[value])
        if len(members) > 1:
            groups.append(members)
    groups.sort()
    return {sha: index for index, members in enumerate(groups, 1) for sha in members}


# --- the whole-corpus build ------------------------------------------------------


@dataclass
class Report:
    """What a rebuild did."""

    stale_tiles: int = 0
    kept_files: int = 0
    overridden: int = 0
    mixed_buckets: int = 0
    collapsed: int = 0
    tiles: int = 0
    refused_by_exif: int = 0
    edited_files: int = 0
    near_groups: int = 0
    near_files: int = 0
    seconds: float = 0.0
    work: Work = field(default_factory=Work)


def rebuild(conn: sqlite3.Connection) -> Report:
    """Rebuild `photo` and everything derived from it, from the kept set alone."""
    started = time.perf_counter()
    report = Report()
    report.stale_tiles = conn.execute("SELECT count(*) FROM photo").fetchone()[0]

    work = report.work
    report.overridden = conn.execute(
        "SELECT count(*) FROM file f JOIN state.triage_override ov ON ov.sha256 = f.sha256 "
        "WHERE f.state = ? AND ov.decision = ?",
        (TILE_STATE, OVERRIDE_EXCLUDE),
    ).fetchone()[0]
    kept, keys = load_kept(conn, None, work)
    report.kept_files = len(kept)
    if not kept:
        if report.overridden:
            raise GroupRefused(
                f"every one of the {report.overridden:,} files in state {TILE_STATE!r} is excluded "
                "by a triage override, so the grid would be empty. Clear an override "
                "(POST /api/triage/override with decision 'clear') rather than rebuilding onto that"
            )
        raise GroupRefused(
            f"no file is in state {TILE_STATE!r}, so the grid would be empty"
        )
    report.edited_files = sum(file.edited for file in kept.values())

    buckets: dict[str, list[tuple[str, str]]] = collections.defaultdict(list)
    for sha256, paths in keys.items():
        for key in set(paths):
            buckets[key].append((sha256, kept[sha256].cls))

    comp = Components()
    for sha256 in kept:
        comp.add(sha256)
    for members in buckets.values():
        classes = {cls for _, cls in members}
        if len(classes) < 2:
            continue
        report.mixed_buckets += 1
        edges = list(bucket_edges(members, kept))
        if not edges:
            report.refused_by_exif += 1
        for left, right in edges:
            comp.union(left, right)

    components = comp.groups()
    report.tiles = len(components)
    report.collapsed = report.kept_files - report.tiles

    tiles, membership = [], []
    for index, members in enumerate(sorted(components.values()), 1):
        rep, key = representative([kept[sha] for sha in members])
        tiles.append((index, rep, key))
        membership.extend((sha, index) for sha in members)

    near = near_components(kept)
    report.near_files = len(near)
    report.near_groups = len(set(near.values()))

    conn.execute("BEGIN")
    for table in ("photo_member", "photo", "pair_key", "near_band", "near_dup"):
        conn.execute(f"DELETE FROM {table}")
    conn.executemany("INSERT INTO photo (id, rep_sha256, sort_key) VALUES (?, ?, ?)", tiles)
    conn.executemany("INSERT INTO photo_member (sha256, photo_id) VALUES (?, ?)", membership)
    conn.executemany(
        "INSERT INTO pair_key (dir_stem, sha256, cls) VALUES (?, ?, ?)",
        sorted(
            {(key, sha256, kept[sha256].cls) for sha256, paths in keys.items() for key in paths}
        ),
    )
    conn.executemany(
        "INSERT INTO near_band (band, chunk, sha256) VALUES (?, ?, ?)",
        [
            (band, chunk, file.sha256)
            for file in kept.values()
            if file.phash is not None
            for band, chunk in bands(file.phash)
        ],
    )
    conn.executemany(
        "INSERT INTO near_dup (sha256, group_id) VALUES (?, ?)", sorted(near.items())
    )
    conn.execute("COMMIT")

    report.seconds = time.perf_counter() - started
    return report


# --- the incremental path ---------------------------------------------------------


def extend(conn: sqlite3.Connection, shas: list[str]) -> Work:
    """Group newly published files into the existing tiles: joining, merging or forming one.

    `shas` that are not eligible, or already have a tile, are skipped. Opens its own
    transaction, so `conn` must not be in one.
    """
    work = Work()
    pool, keys = load_kept(conn, list(shas), work)
    new = [
        sha for sha in shas if sha in pool and _tile_of(conn, sha, work) is None
    ]
    if not new:
        return work

    keys = {sha: paths for sha, paths in keys.items() if sha in set(new)}
    conn.execute("BEGIN")
    conn.executemany(
        "INSERT OR IGNORE INTO pair_key (dir_stem, sha256, cls) VALUES (?, ?, ?)",
        sorted({(key, sha, pool[sha].cls) for sha, paths in keys.items() for key in paths}),
    )

    comp = Components()
    for sha in new:
        comp.add(sha)
    for key in sorted({key for paths in keys.values() for key in paths}):
        members = conn.execute(
            "SELECT sha256, cls FROM pair_key WHERE dir_stem = ?", (key,)
        ).fetchall()
        work.examined += len(members)
        load_kept(conn, [sha for sha, _ in members], work, pool)
        # A neighbour whose `file` row is no longer published has a stale
        # `pair_key` row and is not a member of anything.
        members = [(sha, cls) for sha, cls in members if sha in pool]
        for left, right in bucket_edges(members, pool):
            comp.union(left, right)

    _apply_components(conn, comp, pool, work)
    _apply_near(conn, new, pool, work)
    conn.execute("COMMIT")
    return work


def _tile_of(conn: sqlite3.Connection, sha256: str, work: Work) -> int | None:
    row = conn.execute(
        "SELECT photo_id FROM photo_member WHERE sha256 = ?", (sha256,)
    ).fetchone()
    if row is None:
        return None
    work.examined += 1
    return row[0]


def _apply_components(
    conn: sqlite3.Connection, comp: Components, pool: dict[str, Kept], work: Work
) -> None:
    """Write each touched component as one tile: joined, merged, or brand new."""
    next_id = conn.execute("SELECT coalesce(max(id), 0) FROM photo").fetchone()[0] + 1
    for members in comp.groups().values():
        ids = {
            found
            for sha in members
            if (found := _tile_of(conn, sha, work)) is not None
        }
        for photo_id in sorted(ids):
            existing = conn.execute(
                "SELECT sha256 FROM photo_member WHERE photo_id = ?", (photo_id,)
            ).fetchall()
            work.examined += len(existing)
            members = sorted(set(members) | {sha for (sha,) in existing})
        load_kept(conn, members, work, pool)

        if ids:
            target = min(ids)
        else:
            target, next_id = next_id, next_id + 1
        rep, key = representative([pool[sha] for sha in members])
        if ids:
            conn.execute(
                "UPDATE photo SET rep_sha256 = ?, sort_key = ? WHERE id = ?", (rep, key, target)
            )
        else:
            conn.execute(
                "INSERT INTO photo (id, rep_sha256, sort_key) VALUES (?, ?, ?)", (target, rep, key)
            )
        conn.executemany(
            "INSERT INTO photo_member (sha256, photo_id) VALUES (?, ?) "
            "ON CONFLICT(sha256) DO UPDATE SET photo_id = excluded.photo_id",
            [(sha, target) for sha in members],
        )
        # After the members have moved, never before: `photo_member.photo_id` is
        # a foreign key and an emptied tile is only deletable once it is empty.
        for photo_id in sorted(ids - {target}):
            conn.execute("DELETE FROM photo WHERE id = ?", (photo_id,))


def _apply_near(
    conn: sqlite3.Connection, new: list[str], pool: dict[str, Kept], work: Work
) -> None:
    """The same three outcomes for the near-duplicate grouping."""
    hashed = [sha for sha in new if pool[sha].phash is not None]
    if not hashed:
        return
    conn.executemany(
        "INSERT OR IGNORE INTO near_band (band, chunk, sha256) VALUES (?, ?, ?)",
        [(band, chunk, sha) for sha in hashed for band, chunk in bands(pool[sha].phash)],
    )

    comp = Components()
    for sha in hashed:
        comp.add(sha)
        candidates: set[str] = set()
        for band, chunk in bands(pool[sha].phash):
            rows = conn.execute(
                "SELECT sha256 FROM near_band WHERE band = ? AND chunk = ?", (band, chunk)
            ).fetchall()
            work.examined += len(rows)
            candidates.update(other for (other,) in rows)
        candidates.discard(sha)
        load_kept(conn, sorted(candidates), work, pool)
        for other in sorted(candidates):
            if other in pool and distance(pool[sha].phash, pool[other].phash) <= NEAR_MAX_DISTANCE:
                comp.union(sha, other)

    next_id = conn.execute("SELECT coalesce(max(group_id), 0) FROM near_dup").fetchone()[0] + 1
    for members in comp.groups().values():
        ids = set()
        for sha in members:
            row = conn.execute(
                "SELECT group_id FROM near_dup WHERE sha256 = ?", (sha,)
            ).fetchone()
            if row is not None:
                work.examined += 1
                ids.add(row[0])
        for group_id in sorted(ids):
            rows = conn.execute(
                "SELECT sha256 FROM near_dup WHERE group_id = ?", (group_id,)
            ).fetchall()
            work.examined += len(rows)
            members = sorted(set(members) | {sha for (sha,) in rows})
        if len(members) < 2:
            continue
        if ids:
            target = min(ids)
        else:
            target, next_id = next_id, next_id + 1
        conn.executemany(
            "INSERT INTO near_dup (sha256, group_id) VALUES (?, ?) "
            "ON CONFLICT(sha256) DO UPDATE SET group_id = excluded.group_id",
            [(sha, target) for sha in members],
        )


# --- the command ------------------------------------------------------------------


def _print_report(report: Report) -> None:
    print(f"kept files      {report.kept_files:,}")
    print(f"overridden      {report.overridden:,} published files a triage override excludes")
    print(f"pairs           {report.mixed_buckets:,} (directory, stem) hold a RAW and a JPEG")
    print(f"refused         {report.refused_by_exif:,} of them, by disagreeing EXIF times")
    print(f"near-duplicates {report.near_groups:,} groups over {report.near_files:,} files")
    print(f"tiles           {report.stale_tiles:,} before, {report.tiles:,} after")
    print(f"{report.work.examined:,} rows examined in {report.seconds:.1f}s")


def run(*, catalog_db=None, state_db=None) -> int:
    conn = db.connect(catalog_db, state_db)
    try:
        if migrate.version(conn) < 28:  # it moves what is kept of a RAW before this puts the JPEG in front
            raise SystemExit("catalog is behind migration 028; run python -m photolib.migrate")
        _print_report(rebuild(conn))
        return 0
    finally:
        conn.close()


if __name__ == "__main__":
    argparse.ArgumentParser(
        prog="python -m photolib.pipeline.group", description=__doc__.splitlines()[0]
    ).parse_args()
    try:
        sys.exit(run())
    except GroupRefused as exc:
        sys.exit(f"refused: {exc}")
