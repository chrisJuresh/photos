"""Adding photos: scan a folder or card, then put what the owner kept in the library.

    python -m photolib.pipeline.importer scan --source E:\\
    python -m photolib.pipeline.importer add

One batch is open at a time. `scan` looks at every file and leaves the batch ready to
review; it changes nothing in the library. `add` copies the kept files into the vault,
records the rest as turned down, and regroups the stacks. `drop` forgets the batch.

Each may be killed at any point and run again: what is finished is in the database, and
the rest is redone. Nothing here writes to the source.
"""

from __future__ import annotations

import argparse
import collections
import ctypes
import dataclasses
import errno
import json
import msvcrt
import os
import re
import shutil
import sqlite3
import sys
import threading
import time
from collections.abc import Callable, Iterator
from contextlib import contextmanager
from datetime import datetime
from pathlib import Path

import numpy as np

from photolib import days, db, faces, looks, migrate, pack, people, stacks
from photolib.config import Config, import_root, load, thumb_path
from photolib.pipeline import derive, exif, group, origins
from photolib.pipeline.store import ChecksumMismatch, copy_verified, object_path, place, sha256_of

WORKERS = 4
STOPPED = 2  # exit code when the last line printed says why, in words for the owner
SAY_EVERY = 0.5  # seconds between progress writes

# Photographs and videos this library has no decoder for. Named so that they are reported
# rather than passed over in silence.
UNSUPPORTED = frozenset(
    ".heic .heif .hif .avif .jxl .webp .gif .bmp .tif .tiff .cr2 .cr3 .nef .raf .orf .pef "
    ".srw .rwl .insp .insv .360 .3gp .wmv .mpg .mpeg .m2ts".split()
)
SYSTEM_DIRS = frozenset({"$recycle.bin", "system volume information"})

SCREENSHOT = re.compile(r"screen[ _-]?(shot|recording)|screenrecord", re.I)
DARK = 0.03  # mean luma
BLURRED = -6.5  # `look.focus`; set on drawn pictures, not on the owner's

BUSY = (
    "Something else is writing to the photo catalog. Nothing was lost: "
    "try again once it has finished."
)
NO_VAULT = "The library's disk is not there. Plug it in, then continue."


class Stopped(RuntimeError):
    """The job cannot go on. The message is for the owner, and nothing was lost."""


# --- the batch ---------------------------------------------------------------


def _now() -> str:
    return datetime.now().astimezone().isoformat(timespec="seconds")


def open_batch(conn: sqlite3.Connection) -> tuple[int, str, str] | None:
    """`(id, source, phase)` of the batch in hand."""
    return conn.execute(
        "SELECT id, source, phase FROM import_batch WHERE phase NOT IN ('done', 'dropped') "
        "ORDER BY id DESC LIMIT 1"
    ).fetchone()


class Progress:
    """What the running step has done, written to the batch for the website to read."""

    def __init__(self, conn: sqlite3.Connection, batch: int, step: str, total: int = 0) -> None:
        self.conn, self.batch, self.step, self.total = conn, batch, step, total
        self.done = 0
        self.started = time.monotonic()
        self.said = 0.0
        self.say()

    def add(self, amount: int = 1) -> None:
        self.done += amount
        if time.monotonic() - self.said >= SAY_EVERY:
            self.say()

    def say(self) -> None:
        self.said = time.monotonic()
        spent = self.said - self.started
        left = None
        if spent > 3 and self.done:
            left = round(spent / self.done * max(self.total - self.done, 0))
        state = {"step": self.step, "done": self.done, "total": self.total, "left": left}
        self.conn.execute(
            "UPDATE import_batch SET progress = ? WHERE id = ?", (json.dumps(state), self.batch)
        )


@contextmanager
def transaction(conn: sqlite3.Connection) -> Iterator[None]:
    conn.execute("BEGIN IMMEDIATE")
    try:
        yield
    except BaseException:
        conn.execute("ROLLBACK")
        raise
    conn.execute("COMMIT")


# --- scan: finding and hashing -----------------------------------------------


def find(source: Path) -> tuple[list[tuple[str, int, int]], collections.Counter, list[str]]:
    """`(media as (path, size, mtime_ns), other files by extension, folders that would not open)`."""
    media: list[tuple[str, int, int]] = []
    other: collections.Counter = collections.Counter()
    closed: list[str] = []
    for folder, dirs, names in os.walk(source, onerror=lambda exc: closed.append(exc.filename)):
        dirs[:] = sorted(d for d in dirs if d.lower() not in SYSTEM_DIRS)
        for name in sorted(names):
            ext = os.path.splitext(name)[1].lower()
            # `._name.jpg` is macOS metadata wearing the photograph's name.
            if name.startswith("._") or ext not in derive.DECODABLE | UNSUPPORTED:
                other[ext or "no extension"] += 1
                continue
            path = os.path.join(folder, name)
            try:
                stat = os.stat(path)
            except OSError:
                closed.append(path)
                continue
            media.append((path, stat.st_size, stat.st_mtime_ns))
    return media, other, closed


def need(source: str) -> None:
    if not os.path.isdir(source):
        raise Stopped(f"{source} is not there any more. Plug it back in, then continue.")


def _hash_all(conn: sqlite3.Connection, batch: int, source: str) -> None:
    rows = conn.execute(
        "SELECT id, path, size FROM import_item WHERE batch = ? AND status IS NULL ORDER BY id",
        (batch,),
    ).fetchall()
    progress = Progress(conn, batch, "reading", sum(size for _, _, size in rows))
    for item, path, _ in rows:
        try:
            before = os.stat(path)
            sha256 = sha256_of(Path(path), progress.add)
            after = os.stat(path)
        except OSError as exc:
            need(source)
            _mark(conn, item, "unreadable", f"could not be read ({exc.strerror})")
            continue
        if (before.st_size, before.st_mtime_ns) != (after.st_size, after.st_mtime_ns):
            _mark(conn, item, "changed", "changed while it was being read")
            continue
        status, note = _classify(conn, batch, sha256, path, after.st_size)
        conn.execute(
            "UPDATE import_item SET size = ?, mtime_ns = ?, sha256 = ?, status = ?, note = ? "
            "WHERE id = ?",
            (after.st_size, after.st_mtime_ns, sha256, status, note, item),
        )


def _mark(conn: sqlite3.Connection, item: int, status: str, note: str) -> None:
    conn.execute("UPDATE import_item SET status = ?, note = ? WHERE id = ?", (status, note, item))


def _classify(
    conn: sqlite3.Connection, batch: int, sha256: str, path: str, size: int
) -> tuple[str, str | None]:
    row = conn.execute(
        "SELECT f.state, o.decision FROM (SELECT ? AS sha256) AS s "
        "LEFT JOIN file AS f ON f.sha256 = s.sha256 "
        "LEFT JOIN state.triage_override AS o ON o.sha256 = s.sha256",
        (sha256,),
    ).fetchone()
    state, decision = row
    turned_down = decision == "exclude" or (state == "excluded" and decision != "include")
    if state == "published" and not turned_down:
        return "library", None
    if conn.execute(
        "SELECT 1 FROM import_item WHERE batch = ? AND sha256 = ?", (batch, sha256)
    ).fetchone():
        return "repeat", None
    if turned_down:
        return "turned_down", None
    ext = os.path.splitext(path)[1].lower()
    if not size:
        return "unreadable", "is empty"
    if ext in UNSUPPORTED:
        return "unreadable", f"is a {ext} file, which this library cannot open"
    return "new", None


# --- scan: dates and previews --------------------------------------------------


def _kind(ext: str) -> str:
    if ext in derive.VIDEO_EXT:
        return "video"
    return group.RAW_KIND if ext in derive.RAW_EXT else "image"


def _read_dates(conn: sqlite3.Connection, batch: int, source: str) -> None:
    """One `import_file` row for every new or turned-down file, with its EXIF."""
    todo = conn.execute(
        "SELECT sha256, path, mtime_ns FROM import_item WHERE batch = ? "
        "AND status IN ('new', 'turned_down') AND sha256 NOT IN (SELECT sha256 FROM import_file)",
        (batch,),
    ).fetchall()
    if not todo:
        return
    binary = derive.find_tool("exiftool", "EXIFTOOL")
    progress = Progress(conn, batch, "dates", len(todo))
    tool = exif.ExifTool(binary).__enter__()
    try:
        for sha256, path, _ in todo:
            if tool.proc is None:  # it gave up on the last file
                tool = exif.ExifTool(binary).__enter__()
            found = exif.reading(tool.read(path))
            copies = conn.execute(
                "SELECT path, mtime_ns FROM import_item WHERE batch = ? AND sha256 = ?",
                (batch, sha256),
            ).fetchall()
            known = conn.execute(
                "SELECT width, height, thumbhash FROM file WHERE sha256 = ?", (sha256,)
            ).fetchone()
            ext = os.path.splitext(path)[1].lower()
            conn.execute(
                "INSERT INTO import_file (sha256, ext, kind, taken_at, taken_src, taken_offset, "
                "reading, width, height, thumbhash) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                (sha256, ext, _kind(ext), *exif.capture_time(found, copies),
                 json.dumps(dataclasses.asdict(found)), *(known or (None, None, None))),
            )
            progress.add()
    finally:
        tool.__exit__()
    need(source)  # exiftool answers nothing for a card that was pulled out


def staged(config: Config, tier: str, sha256: str) -> Path:
    """`tier` is `t` for the 384px tile and `p` for the 1536px preview."""
    return thumb_path(import_root(config.catalog_db) / tier, sha256)


def _make_previews(
    conn: sqlite3.Connection, config: Config, batch: int, source: str, shas: list[str], workers: int
) -> None:
    """Decode each file that has not been. One that will not decode is not offered."""
    items = []
    for sha256 in shas:
        ext, path = conn.execute(
            "SELECT f.ext, i.path FROM import_file AS f JOIN import_item AS i "
            "ON i.sha256 = f.sha256 AND i.batch = ? WHERE f.sha256 = ? AND f.result IS NULL "
            "AND i.status IN ('new', 'turned_down')",
            (batch, sha256),
        ).fetchone() or (None, None)
        if path:
            items.append(derive.Item(sha256, ext, path))
    if not items:
        return
    video = any(item.ext in derive.VIDEO_EXT for item in items)
    ffmpeg = derive.find_tool("ffmpeg", "FFMPEG") if video else None
    progress = Progress(conn, batch, "previews", len(items))
    for item, result, error in derive.run(items, ffmpeg=ffmpeg, workers=workers):
        progress.add()
        if error is not None:
            need(source)
            print(f"{item.source}: {error}", flush=True)
            # A turned-down file stays turned down; it only has no picture.
            conn.execute(
                "UPDATE import_item SET status = 'unreadable', note = ? "
                "WHERE batch = ? AND sha256 = ? AND status = 'new'",
                ("could not be opened, and may be damaged", batch, item.sha256),
            )
            continue
        place(staged(config, "p", item.sha256), result.pop("substrate"))
        place(staged(config, "t", item.sha256), result.pop("tile"))
        thumbhash = result.pop("thumbhash")
        conn.execute(
            "UPDATE import_file SET result = ?, thumbhash = ?, width = ?, height = ? "
            "WHERE sha256 = ?",
            (json.dumps(result), thumbhash, result["native_w"] or result["deriv_w"],
             result["native_h"] or result["deriv_h"], item.sha256),
        )


# --- scan: what goes together ----------------------------------------------------


def _pair(conn: sqlite3.Connection, batch: int, status: str) -> None:
    """Give each RAW+JPEG pair one shot, by the rules `group` will make a tile of it."""
    kept: dict[str, group.Kept] = {}
    buckets: dict[str, dict[str, str]] = collections.defaultdict(dict)
    shots = group.Components()
    for sha256, path, size, ext, kind, width, height, taken_at, taken_src in conn.execute(
        "SELECT f.sha256, i.path, i.size, f.ext, f.kind, f.width, f.height, f.taken_at, f.taken_src "
        "FROM import_file AS f JOIN import_item AS i ON i.sha256 = f.sha256 AND i.batch = ? "
        "WHERE f.sha256 IN (SELECT sha256 FROM import_item WHERE batch = ? AND status = ?)",
        (batch, batch, status),
    ):
        file = kept.setdefault(
            sha256, group.Kept(sha256, size, ext, kind, width, height, taken_at, taken_src, None)
        )
        file.names += 1
        file.marked += bool(group.EDIT_MARKER.search(os.path.splitext(os.path.basename(path))[0]))
        shots.add(sha256)
        if file.cls:
            buckets[group.pair_key(path)][sha256] = file.cls
    for members in buckets.values():
        for raw, jpeg in group.bucket_edges(list(members.items()), kept):
            shots.union(raw, jpeg)
    with transaction(conn):
        for members in shots.groups().values():
            shot, _ = group.representative([kept[sha256] for sha256 in members])
            conn.executemany(
                "UPDATE import_file SET shot = ? WHERE sha256 = ?", [(shot, s) for s in members]
            )


_NEW_SHOTS = (
    "FROM import_file AS f WHERE f.sha256 = f.shot AND f.kind <> 'video' AND f.sha256 IN "
    "(SELECT sha256 FROM import_item WHERE batch = ? AND status = 'new')"
)


def _describe(
    conn: sqlite3.Connection, config: Config, batch: int,
    encoder: Callable, detector: Callable, finder: Callable,
) -> None:
    """The vector and measurements `stacks` compares photographs by."""
    todo = [r[0] for r in conn.execute(f"SELECT f.sha256 {_NEW_SHOTS} AND people IS NULL", (batch,))]
    if not todo:
        return
    progress = Progress(conn, batch, "comparing", len(todo))
    encode, detect, find = encoder(), detector(), finder()
    for start in range(0, len(todo), looks.BATCH):
        names = todo[start:start + looks.BATCH]
        frames = [looks._read(staged(config, "p", sha256)) for sha256 in names]
        if any(frame is None for frame in frames):
            raise Stopped("A preview has gone missing. Start this import again.")
        vectors = encode(np.stack([looks.preprocess(frame) for frame in frames]))
        for sha256, frame, vector in zip(names, frames, vectors):
            look = looks.describe(frame, detect(frame))
            conn.execute(
                "UPDATE import_file SET vector = ?, colour = ?, layout = ?, measures = ?, "
                "people = ? WHERE sha256 = ?",
                (np.asarray(vector, "<f4").tobytes(), look.pop("colour"), look.pop("layout"),
                 json.dumps(look), find(frame).tobytes(), sha256),
            )
            progress.add()


def _rows(conn: sqlite3.Connection, batch: int) -> list[tuple]:
    """The new photographs in the shape `stacks` reads the library's."""
    rows = []
    for sha256, taken_at, taken_src, result, vector, colour, layout, measures, found, wide in conn.execute(
        "SELECT f.sha256, f.taken_at, f.taken_src, f.result, f.vector, f.colour, f.layout, "
        "f.measures, f.people, CASE WHEN f.width <> f.height THEN f.width > f.height END "
        f"{_NEW_SHOTS} ORDER BY coalesce(f.taken_at, '-'), f.sha256", (batch,)
    ):
        measured = json.loads(measures)
        rows.append((
            sha256, taken_at or group.SORT_KEY_UNDATED, taken_src, json.loads(result)["phash"],
            vector, colour, layout, *(measured[c] for c in looks.LOOK_COLUMNS[4:]), found, None, None, wide,
        ))
    return rows


def twins(new: list[tuple], library: list[tuple]) -> dict[str, str]:
    """`{new sha256: library sha256}` where the two are nearly the same photograph.

    The same picture at any date, or another frame of the same moment.
    """
    if not new or not library:
        return {}

    def columns(rows):
        return (
            np.stack([np.frombuffer(r[4], "<f4") for r in rows]),
            np.array([stacks.taken(r[1], r[2]) for r in rows]),
            np.array([(r[3] or 0) & group.MASK64 for r in rows], np.uint64),
            np.array([r[3] is not None and r[9] >= stacks.COPY_CONTRAST for r in rows]),
        )

    vectors, times, hashes, usable = columns(library)
    found = {}
    for row, vector, when, phash, sound in zip(new, *columns(new)):
        alike = vectors @ vector
        copy = (
            sound & usable & (alike >= stacks.COPY_ALIKE)
            & (np.bitwise_count(hashes ^ phash) <= stacks.COPY_BITS)
        )
        near = copy | (np.abs(times - when) <= stacks.SESSION_GAP)
        if not near.any():
            continue
        best = int(np.argmax(np.where(near, alike, -1)))
        if not copy[best]:
            pair = sorted((row, library[best]), key=lambda r: r[1])
            measures = stacks.measure(
                np.stack([np.frombuffer(r[4], "<f4") for r in pair]),
                np.stack([np.frombuffer(r[5], "<f2") for r in pair]).astype(np.float32),
                np.stack([np.frombuffer(r[6], "<f2") for r in pair]).astype(np.float32),
                [None, None],
            )
            times_of = np.array([stacks.taken(r[1], r[2]) for r in pair])
            if stacks.same(measures, times_of)[0, 1] < stacks.LEVELS["subject"]:
                continue
        found[row[0]] = library[best][0]
    return found


def _hint(name: str, result: dict, reading: dict, measures: dict) -> str | None:
    if SCREENSHOT.search(name) or (name.lower().endswith(".png") and not reading["camera"]):
        return "screenshot"
    if result["quality"]["incomplete_decode"]:
        return "damaged"
    if measures and measures["brightness"] < DARK:
        return "dark"
    if measures and measures["focus"] < BLURRED:
        return "blurry"
    return None


def _compare(conn: sqlite3.Connection, batch: int) -> None:
    rows = _rows(conn, batch)
    library = conn.execute(
        stacks._PHOTOS, (looks.MODEL, looks.MODEL_VERSION, looks.VERSION)
    ).fetchall()
    pairs = twins(rows, library)
    hints = [
        (_hint(os.path.basename(path), json.loads(result), json.loads(reading),
               json.loads(measures or "null")), sha256)
        for sha256, path, result, reading, measures in conn.execute(
            "SELECT f.sha256, i.path, f.result, f.reading, f.measures FROM import_file AS f "
            "JOIN import_item AS i ON i.sha256 = f.sha256 AND i.batch = ? AND i.status = 'new' "
            "WHERE f.shot = f.sha256", (batch,)
        )
    ]
    with transaction(conn):
        conn.executemany(
            "UPDATE import_file SET stack = ?, score = ? WHERE sha256 = ?",
            [(stack, score, sha256) for sha256, stack, score in stacks.assign(rows)["row"]],
        )
        conn.executemany(
            "UPDATE import_file SET twin = ? WHERE sha256 = ?", [(t, s) for s, t in pairs.items()]
        )
        conn.executemany("UPDATE import_file SET hint = ? WHERE sha256 = ?", hints)
        conn.execute("UPDATE import_batch SET phase = 'review', progress = NULL WHERE id = ?", (batch,))


def scan(
    conn: sqlite3.Connection, config: Config, source: str | None = None, *,
    encoder: Callable = looks.load_encoder, detector: Callable = looks.load_faces,
    finder: Callable = people.load_finder,
    workers: int = WORKERS,
) -> None:
    """Start a batch on `source`, or carry on with the one in hand."""
    batch = open_batch(conn)
    if batch is None:
        if source is None:
            raise Stopped("There is no import to continue.")
        clean(conn, config)
        batch_id = conn.execute(
            "INSERT INTO import_batch (source, created_at, phase) VALUES (?, ?, 'scanning')",
            (source, _now()),
        ).lastrowid
    else:
        batch_id, source, phase = batch
        if phase != "scanning":
            return
    need(source)
    if not conn.execute("SELECT 1 FROM import_item WHERE batch = ?", (batch_id,)).fetchone():
        Progress(conn, batch_id, "finding")
        media, _, _ = find(Path(source))
        with transaction(conn):
            conn.executemany(
                "INSERT INTO import_item (batch, path, size, mtime_ns) VALUES (?, ?, ?, ?)",
                [(batch_id, *found) for found in media],
            )
    _hash_all(conn, batch_id, source)
    _read_dates(conn, batch_id, source)
    # A turned-down file that still has its old thumbnail does not need another.
    wanted = [
        sha256 for sha256, status in conn.execute(
            "SELECT sha256, status FROM import_item WHERE batch = ? "
            "AND status IN ('new', 'turned_down') ORDER BY status, id", (batch_id,)
        )
        if status == "new" or not thumb_path(config.thumb_root, sha256).is_file()
    ]
    _make_previews(conn, config, batch_id, source, wanted, workers)
    for status in ("new", "turned_down"):
        _pair(conn, batch_id, status)
    _describe(conn, config, batch_id, encoder, detector, finder)
    _compare(conn, batch_id)


# --- add -------------------------------------------------------------------------


def origin_name(batch: int, created_at: str, path: str) -> tuple[str, str]:
    r"""`(origin.path, origin.root)`: `E:\DCIM\P1.JPG` in `Import 2026-12-21 #7\E\DCIM\P1.JPG`.

    A camera reuses its file names once the card is formatted, and `origin.path` is unique
    and decides RAW+JPEG pairs, so each import gets a root of its own.
    """
    root = f"Import {created_at[:10]} #{batch}"
    return f"{root}\\{path.lstrip(chr(92)).replace(':', '', 1)}", root


class Adder:
    """Carries out one batch's decisions, a file at a time."""

    def __init__(self, conn: sqlite3.Connection, config: Config, batch: int, source: str) -> None:
        self.conn, self.config, self.batch, self.source = conn, config, batch, source
        self.created_at = conn.execute(
            "SELECT created_at FROM import_batch WHERE id = ?", (batch,)
        ).fetchone()[0]

    def _copies(self, sha256: str) -> list[tuple]:
        return self.conn.execute(
            "SELECT path, size, mtime_ns FROM import_item WHERE batch = ? AND sha256 = ? "
            "ORDER BY id", (self.batch, sha256),
        ).fetchall()

    def _record_origins(self, sha256: str, ext: str) -> None:
        for path, size, mtime_ns in self._copies(sha256):
            name, root = origin_name(self.batch, self.created_at, path)
            self.conn.execute(
                "INSERT OR IGNORE INTO origin (path, root, ext, size, mtime_ns, sha256, seen_at) "
                "VALUES (?, ?, ?, ?, ?, ?, ?)",
                (name, root, ext, size, mtime_ns, sha256, self.created_at),
            )

    def _finish(self, sha256: str, status: str, note: str | None = None) -> None:
        self.conn.execute(
            "UPDATE import_item SET status = ?, note = ? WHERE batch = ? AND sha256 = ? "
            "AND status IN ('new', 'turned_down')",
            (status, note, self.batch, sha256),
        )

    def _record_file(self, sha256: str, state: str, relpath: str | None) -> tuple:
        row = self.conn.execute(
            "SELECT ext, kind, taken_at, taken_src, taken_offset, reading, result, thumbhash, "
            "vector, colour, layout, measures, people FROM import_file WHERE sha256 = ?", (sha256,)
        ).fetchone()
        ext, kind, taken_at, taken_src, offset, reading = row[:6]
        reading = json.loads(reading)
        size = self._copies(sha256)[0][1]
        self.conn.execute(
            """INSERT INTO file (sha256, size, ext, kind, taken_at, taken_src, taken_offset,
                 camera, lens, gps_lat, gps_lon, vault_relpath, state, feature_ver)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '{}')
               ON CONFLICT(sha256) DO UPDATE SET
                 state = excluded.state,
                 vault_relpath = coalesce(excluded.vault_relpath, vault_relpath),
                 kind = coalesce(kind, excluded.kind),
                 taken_src = CASE WHEN taken_at IS NULL THEN excluded.taken_src ELSE taken_src END,
                 taken_offset = CASE WHEN taken_at IS NULL THEN excluded.taken_offset
                                     ELSE taken_offset END,
                 taken_at = coalesce(taken_at, excluded.taken_at),
                 camera = coalesce(camera, excluded.camera), lens = coalesce(lens, excluded.lens),
                 gps_lat = coalesce(gps_lat, excluded.gps_lat),
                 gps_lon = coalesce(gps_lon, excluded.gps_lon)""",
            (sha256, size, ext, kind, taken_at, taken_src, offset, reading["camera"],
             reading["lens"], reading["gps_lat"], reading["gps_lon"], relpath, state),
        )
        self._record_origins(sha256, ext)
        return (exif.Reading(**reading), *row[6:])

    def _copy(self, sha256: str, target: Path) -> str | None:
        """Put the object in the vault. None, or why no copy of the file would do."""
        if target.is_file():  # placed by a run that was killed before it could say so
            return None if sha256_of(target) == sha256 else "is damaged in the vault"
        why = "could not be read"
        for path, size, mtime_ns in self._copies(sha256):
            try:
                stat = os.stat(path)
                if (stat.st_size, stat.st_mtime_ns) != (size, mtime_ns):
                    why = "changed after it was scanned"
                    continue
                copy_verified(Path(path), target, sha256)
                return None
            except ChecksumMismatch:
                why = "does not read the same twice"
            except OSError as exc:
                need(self.source)
                if not self.config.vault_root.is_dir():
                    raise Stopped(NO_VAULT) from exc
                if exc.errno == errno.ENOSPC:
                    raise Stopped("The library's disk is full.") from exc
                why = f"could not be copied ({exc.strerror})"
        return why

    def keep(self, sha256: str, ext: str) -> None:
        stored = self.conn.execute(
            "SELECT ext FROM file WHERE sha256 = ? AND state = 'published'", (sha256,)
        ).fetchone()
        target = object_path(self.config.vault_root, sha256, stored[0] if stored else ext)
        decoded = self.conn.execute(
            "SELECT result IS NOT NULL FROM import_file WHERE sha256 = ?", (sha256,)
        ).fetchone()[0]
        why = self._copy(sha256, target) if decoded else "could not be opened"
        if why:
            self._finish(sha256, "problem", why)
            return
        # On its own and first: once the file is `added` nothing would come back to it.
        self.conn.execute(
            "UPDATE state.triage_override SET decision = 'include' "
            "WHERE sha256 = ? AND decision = 'exclude'", (sha256,)
        )
        with transaction(self.conn):
            found, result, thumbhash, vector, colour, layout, measures, who = self._record_file(
                sha256, "published", str(target.relative_to(self.config.vault_root))
            )
            derive.save(self.conn, self.config, sha256, {
                **json.loads(result), "thumbhash": thumbhash,
                "substrate": staged(self.config, "p", sha256).read_bytes(),
                "tile": staged(self.config, "t", sha256).read_bytes(),
            }, found)
            if vector:
                self.conn.execute(
                    "INSERT OR REPLACE INTO fingerprint (model, version, sha256, vector) "
                    "VALUES (?, ?, ?, ?)", (looks.MODEL, looks.MODEL_VERSION, sha256, vector),
                )
                look = json.loads(measures)
                self.conn.execute(
                    f"INSERT OR REPLACE INTO look ({', '.join(looks.LOOK_COLUMNS)}) "
                    f"VALUES ({', '.join('?' * len(looks.LOOK_COLUMNS))})",
                    (sha256, looks.VERSION, colour, layout,
                     *(look[c] for c in looks.LOOK_COLUMNS[4:])),
                )
                self.conn.execute(
                    "INSERT OR REPLACE INTO people (sha256, version, found) VALUES (?, ?, ?)",
                    (sha256, people.VERSION, who),
                )
            self._finish(sha256, "added")

    def discard(self, sha256: str) -> None:
        """Remember it as turned down. Its thumbnail stays, to show if it turns up again."""
        self.conn.execute(
            "INSERT OR REPLACE INTO state.triage_override VALUES (?, 'exclude', ?)",
            (sha256, _now()),
        )
        tile = staged(self.config, "t", sha256)
        if tile.is_file():
            place(thumb_path(self.config.thumb_root, sha256), tile.read_bytes())
        with transaction(self.conn):
            self._record_file(sha256, "excluded", None)
            self.conn.execute(
                "UPDATE file SET (width, height, thumbhash) = "
                "(SELECT width, height, thumbhash FROM import_file AS i WHERE i.sha256 = file.sha256) "
                "WHERE sha256 = ?", (sha256,)
            )
            self._finish(sha256, "discarded")

    def tiles(self) -> None:
        """Make tiles of what was added, and join a RAW to a JPEG an earlier import brought."""
        added = [r[0] for r in self.conn.execute(
            "SELECT sha256 FROM import_item WHERE batch = ? AND status = 'added'", (self.batch,)
        )]
        keys = {
            group.pair_key(path) for sha256 in added for path, _, _ in self._copies(sha256)
        }
        for sha256, path, ext, kind in self.conn.execute(
            "SELECT i.sha256, i.path, f.ext, f.kind FROM import_item AS i "
            "JOIN file AS f ON f.sha256 = i.sha256 WHERE i.batch = ? AND i.status = 'library'",
            (self.batch,),
        ).fetchall():
            cls = "raw" if kind == group.RAW_KIND else "jpeg" if ext in group.JPEG_EXT else None
            if cls and group.pair_key(path) in keys:
                self._record_origins(sha256, ext)
                name, _ = origin_name(self.batch, self.created_at, path)
                self.conn.execute(
                    "INSERT OR IGNORE INTO pair_key (dir_stem, sha256, cls) VALUES (?, ?, ?)",
                    (group.pair_key(name), sha256, cls),
                )
        group.extend(self.conn, added)


def add(
    conn: sqlite3.Connection, config: Config, *, workers: int = WORKERS, **fill
) -> dict | None:
    """Carry out the open batch's decisions. Returns its summary."""
    opened = open_batch(conn)
    if opened is None:
        return None
    batch, source, phase = opened
    if phase == "scanning":
        raise Stopped("The scan has not finished.")
    if not config.vault_root.is_dir():
        raise Stopped(NO_VAULT)
    conn.execute("UPDATE import_batch SET phase = 'adding' WHERE id = ?", (batch,))

    todo = conn.execute(
        """SELECT i.sha256, f.ext, i.size,
                  coalesce(c.choice, CASE i.status WHEN 'new' THEN 'keep' ELSE 'leave' END)
           FROM import_item AS i JOIN import_file AS f ON f.sha256 = i.sha256
           LEFT JOIN state.import_choice AS c ON c.sha256 = i.sha256
           WHERE i.batch = ? AND i.status IN ('new', 'turned_down')
           ORDER BY f.taken_at, i.id""", (batch,)
    ).fetchall()
    keep = [(sha256, ext, size) for sha256, ext, size, choice in todo if choice == "keep"]
    needed = sum(size for _, _, size in keep)
    if needed * 1.05 > shutil.disk_usage(config.vault_root).free:
        raise Stopped(f"The library's disk is too full: this needs {needed / 1e9:.1f} GB.")
    if keep:
        need(source)
        # One turned down before was shown by its old thumbnail and never decoded.
        _make_previews(conn, config, batch, source, [sha256 for sha256, _, _ in keep], workers)

    adder = Adder(conn, config, batch, source)
    progress = Progress(conn, batch, "copying", needed)
    for sha256, ext, size in keep:
        adder.keep(sha256, ext)
        progress.add(size)
    for (sha256,) in conn.execute(
        "SELECT sha256 FROM import_item WHERE batch = ? AND status = 'new'", (batch,)
    ).fetchall():
        adder.discard(sha256)

    Progress(conn, batch, "arranging")
    adder.tiles()
    settled = [r[0] for r in conn.execute(
        "SELECT sha256 FROM import_item WHERE batch = ? AND status IN ('added', 'discarded')",
        (batch,),
    )]
    origins.append(conn, config.vault_root / origins.FILENAME, settled)
    if keep or settled:
        after_adding(conn, config, **fill)

    Progress(conn, batch, "checking")
    summary = check(conn, config, batch, source)
    conn.execute(
        "UPDATE import_batch SET phase = 'done', progress = NULL, summary = ? WHERE id = ?",
        (json.dumps(summary), batch),
    )
    clean(conn, config)
    return summary


def after_adding(conn: sqlite3.Connection, config: Config, *, facer=faces.everything, **fill) -> None:
    """What follows once the new tiles exist: their stacks, faces and pets, day folders and textures."""
    stacks.run(config, **fill)
    try:
        facer(conn, config.substrate_root)
    except (ImportError, OSError, RuntimeError, sqlite3.Error) as exc:
        # The next rebuild, or `python -m photolib.faces`, looks at whatever this did not.
        print(f"The faces and pets were not all looked at: {exc}", flush=True)
    try:
        days.run(conn, config.catalog_db.parent / days.LEDGER, config.vault_root, config.days_root)
    except (days.DaysRefused, OSError) as exc:
        # The photographs are safely in; `python -m photolib.days` makes these any time.
        print(f"The day folders were not updated: {exc}", flush=True)
    try:
        pack.run(config)
    except (pack.PackRefused, OSError, sqlite3.Error) as exc:
        # The grid draws the thumbnails without them, and the website packs as it starts.
        print(f"The textures were not updated: {exc}", flush=True)


# --- the last word ------------------------------------------------------------------


def check(conn: sqlite3.Connection, config: Config, batch: int, source: str) -> dict:
    """What happened, and whether everything in the source is now accounted for.

    Looks at the source and the vault again rather than trusting the database: somebody
    may format the card on the strength of this.
    """
    items = {
        path: (size, mtime_ns, sha256, status, note)
        for path, size, mtime_ns, sha256, status, note in conn.execute(
            "SELECT path, size, mtime_ns, sha256, status, note FROM import_item WHERE batch = ?",
            (batch,),
        )
    }
    fate = {sha256: status for _, _, sha256, status, _ in items.values() if status != "repeat"}
    problems: list[tuple[str, str]] = []
    present = os.path.isdir(source)
    media, other, closed = find(Path(source)) if present else ([], {}, [])
    problems += [(path, "could not be opened") for path in closed]
    problems += [(path, "arrived after the scan") for path, _, _ in media if path not in items]
    sizes = {path: (size, mtime_ns) for path, size, mtime_ns in media}
    for path, (size, mtime_ns, sha256, status, note) in items.items():
        if status == "repeat":
            status = fate[sha256]
            if status not in ("added", "library", "discarded", "turned_down"):
                continue  # its first copy is already in the list
        if status in ("added", "library"):
            relpath, stored = conn.execute(
                "SELECT vault_relpath, size FROM file WHERE sha256 = ?", (sha256,)
            ).fetchone()
            try:
                sound = (config.vault_root / relpath).stat().st_size == stored
            except (OSError, TypeError):
                sound = False
            if not sound:
                problems.append((path, "is missing or damaged in the vault"))
                continue
        elif status not in ("discarded", "turned_down"):
            problems.append((path, note))
            continue
        if path in sizes and sizes[path] != (size, mtime_ns):
            problems.append((path, "changed after it was scanned"))

    counts = collections.Counter(status for _, _, _, status, _ in items.values())
    added = dict(conn.execute(
        "SELECT f.kind = 'video', count(DISTINCT f.shot) FROM import_file AS f "
        "JOIN import_item AS i ON i.sha256 = f.sha256 AND i.batch = ? AND i.status = 'added' "
        "GROUP BY 1", (batch,)
    ).fetchall())
    discarded = conn.execute(
        "SELECT count(DISTINCT f.shot) FROM import_file AS f JOIN import_item AS i "
        "ON i.sha256 = f.sha256 AND i.batch = ? AND i.status = 'discarded'", (batch,)
    ).fetchone()[0]
    return {
        "photos": added.get(0, 0),
        "videos": added.get(1, 0),
        "bytes": sum(size for size, _, _, status, _ in items.values() if status == "added"),
        "discarded": discarded,
        "library": counts["library"],
        "turned_down": counts["turned_down"],
        "repeats": counts["repeat"],
        "other": dict(other),
        "problems": [
            {"name": os.path.relpath(path, source), "why": why} for path, why in problems[:500]
        ],
        "problem_count": len(problems),
        "checked": present,
        "complete": present and not problems,
    }


def clean(conn: sqlite3.Connection, config: Config) -> None:
    """Drop what only a batch under review needs. Runs when none is open."""
    with transaction(conn):
        conn.execute("DELETE FROM import_file")
        conn.execute("DELETE FROM state.import_choice")
        conn.execute(
            "DELETE FROM import_item WHERE batch IN "
            "(SELECT id FROM import_batch WHERE phase IN ('done', 'dropped'))"
        )
    for tier in ("t", "p"):
        shutil.rmtree(import_root(config.catalog_db) / tier, ignore_errors=True)


def drop(conn: sqlite3.Connection, config: Config) -> None:
    """Forget the open batch. Refused once adding has begun, because some of it is done."""
    opened = open_batch(conn)
    if opened is None:
        return
    if opened[2] == "adding":
        raise Stopped("Some of these are already in the library. Continue adding instead.")
    conn.execute(
        "UPDATE import_batch SET phase = 'dropped', progress = NULL WHERE id = ?", (opened[0],)
    )
    clean(conn, config)


# --- the command ----------------------------------------------------------------------


@contextmanager
def only_one(root: Path) -> Iterator[None]:
    """Hold a lock the system releases however this process ends."""
    root.mkdir(parents=True, exist_ok=True)
    with open(root / "lock", "a+b") as handle:
        handle.seek(0)
        try:
            msvcrt.locking(handle.fileno(), msvcrt.LK_NBLCK, 1)
        except OSError:
            raise Stopped("Another import is already running.") from None
        yield


def _stop_with(pid: int) -> None:
    """End when that process does.

    Not by reading a pipe until it closes: Windows hands stdin on to the decoders, and one
    starting up waits for ever behind the read.
    """
    kernel32 = ctypes.WinDLL("kernel32")
    kernel32.OpenProcess.restype = ctypes.c_void_p
    kernel32.WaitForSingleObject.argtypes = (ctypes.c_void_p, ctypes.c_uint32)
    synchronize, infinite = 0x00100000, 0xFFFFFFFF
    kernel32.WaitForSingleObject(kernel32.OpenProcess(synchronize, False, pid), infinite)
    os._exit(1)


def main(argv: list[str] | None = None, config: Config | None = None, **models) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("action", choices=("scan", "add", "drop"))
    parser.add_argument("--source", help="the folder to scan; left out, the last scan goes on")
    parser.add_argument("--server", type=int, help="stop when the process with this id does")
    args = parser.parse_args(argv)
    if args.server:
        threading.Thread(target=_stop_with, args=(args.server,), daemon=True).start()
    config = config or load()
    conn = db.connect(config.catalog_db, config.state_db, busy_timeout_ms=15_000)
    try:
        if migrate.version(conn) < 28:
            raise Stopped("The library needs updating first: run python -m photolib.migrate")
        with only_one(import_root(config.catalog_db)):
            if args.action == "scan":
                scan(conn, config, args.source, **models)
            elif args.action == "add":
                add(conn, config, **models)
            else:
                drop(conn, config)
        return 0
    except (Stopped, FileNotFoundError) as exc:
        print(exc, flush=True)
        return STOPPED
    except sqlite3.OperationalError as exc:
        if "locked" not in str(exc) and "busy" not in str(exc):
            raise
        print(BUSY, flush=True)
        return STOPPED
    finally:
        conn.close()


if __name__ == "__main__":
    sys.exit(main())
