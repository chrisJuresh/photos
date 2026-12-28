"""The grid's thumbnails as BC1 textures, which the client draws with WebGL while scrolling.

    python -m photolib.pack             pack what is owed
    python -m photolib.pack --dry-run   say how much is owed, and write nothing

One 256x256 texture per photograph, made from its 384px thumbnail and squashed to a square;
the client stretches it back. No source photograph is opened.

Two append-only files in `pack_root`: `tiles.bc1` holds 32,768 bytes per slot and `tiles.sha`
the raw digest of each slot's photograph, in the same order. The data is on the disk before
the digests, so a digest always has its texture, and a slot never changes once written.

Everything here can be made again from the thumbnails, so it is not backed up.
"""

from __future__ import annotations

import argparse
import ctypes
import io
import itertools
import os
import shutil
import sqlite3
import subprocess
import sys
import threading
import time
from collections.abc import Iterator
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from pathlib import Path

from photolib import db
from photolib.config import Config, load, pack_root, thumb_path
from photolib.rebuild import REPO_ROOT

EDGE = 256
SLOT = EDGE * EDGE // 2  # BC1 is half a byte a pixel
DIGEST = 32
TILES = "tiles.bc1"
SHAS = "tiles.sha"

WORKERS = 4
BATCH = 256  # 8 MB held at a time
PROGRESS_SECONDS = 10
BELOW_NORMAL = 0x00004000


class PackRefused(RuntimeError):
    """Raised before anything is packed."""


class AlreadyRunning(PackRefused):
    """Another process is writing the pack."""


# --- the two files -----------------------------------------------------------


def slots(root: Path) -> int:
    """How many whole slots both files hold."""
    try:
        return min(
            (root / TILES).stat().st_size // SLOT, (root / SHAS).stat().st_size // DIGEST
        )
    except FileNotFoundError:
        return 0


def digests(root: Path, start: int, stop: int) -> list[bytes]:
    """The digests of slots `start` to `stop`."""
    if start >= stop:
        return []
    with open(root / SHAS, "rb") as handle:
        handle.seek(start * DIGEST)
        raw = handle.read((stop - start) * DIGEST)
    return [raw[at:at + DIGEST] for at in range(0, len(raw), DIGEST)]


def repair(root: Path) -> int:
    """Cut both files back to the slots they both hold, and return how many that is."""
    count = slots(root)
    for name, size in ((TILES, SLOT), (SHAS, DIGEST)):
        with open(root / name, "ab") as handle:
            handle.truncate(count * size)
    return count


def append(root: Path, tiles: list[tuple[bytes, bytes]]) -> None:
    """Add `(digest, texture)` slots, the textures first."""
    for name, column in ((TILES, 1), (SHAS, 0)):
        with open(root / name, "ab") as handle:
            handle.write(b"".join(tile[column] for tile in tiles))
            handle.flush()
            os.fsync(handle.fileno())


@contextmanager
def only_one(root: Path) -> Iterator[None]:
    """Hold a lock the system releases however this process ends."""
    import msvcrt  # here, because `photolib.hosted` imports this module on Linux

    root.mkdir(parents=True, exist_ok=True)
    with open(root / "lock", "a+b") as handle:
        handle.seek(0)
        try:
            msvcrt.locking(handle.fileno(), msvcrt.LK_NBLCK, 1)
        except OSError:
            raise AlreadyRunning("the textures are already being packed") from None
        yield


class Reader:
    """Textures by sha256, for the server. Any thread may call it, and the pack may grow."""

    def __init__(self, root: Path) -> None:
        self._root = root
        self._lock = threading.Lock()
        self._file: int | None = None
        self._count = 0
        self._slots: dict[bytes, int] = {}

    def _find(self, shas: list[str]) -> list[int | None]:
        with self._lock:
            count = slots(self._root)
            file = (self._root / SHAS).stat().st_ino if count else None
            if file != self._file:  # deleted, and perhaps made again in another order
                self._file, self._count, self._slots = file, 0, {}
            if count > self._count:
                new = digests(self._root, self._count, count)
                self._slots.update(zip(new, range(self._count, count)))
                self._count = count
            return [self._slots.get(bytes.fromhex(sha)) for sha in shas]

    def read(self, shas: list[str]) -> list[bytes | None]:
        """The texture of each, None where there is none."""
        try:
            found = self._find(shas)
            if all(slot is None for slot in found):
                return [None] * len(shas)
            tiles: list[bytes | None] = []
            with open(self._root / TILES, "rb") as handle:
                for slot in found:
                    if slot is not None:
                        handle.seek(slot * SLOT)
                    tiles.append(None if slot is None else handle.read(SLOT))
            return tiles
        except OSError:
            return [None] * len(shas)


# --- packing -----------------------------------------------------------------


def encode(path: Path) -> bytes:
    """One thumbnail as BC1, without the DDS header."""
    from PIL import Image

    with Image.open(path) as image:
        square = image.convert("RGB").resize((EDGE, EDGE), Image.Resampling.BICUBIC)
    out = io.BytesIO()
    square.save(out, "DDS", pixel_format="DXT1")
    return out.getvalue()[-SLOT:]


def _try(path: Path) -> tuple[bytes | None, str | None]:
    """The texture, or why there is none. One bad thumbnail does not end the run."""
    try:
        return encode(path), None
    except Exception as exc:
        return None, f"{type(exc).__name__}: {exc}"


def owed(config: Config, skip: set[bytes]) -> tuple[list[str], int]:
    """What is not in `skip`, newest first, and how many more have no thumbnail."""
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    try:
        rows = conn.execute(
            "SELECT rep_sha256 FROM photo ORDER BY sort_key DESC, id DESC"
        ).fetchall()
    finally:
        conn.close()
    wanted = [sha for sha in dict.fromkeys(r[0] for r in rows) if bytes.fromhex(sha) not in skip]
    todo = [sha for sha in wanted if thumb_path(config.thumb_root, sha).is_file()]
    return todo, len(wanted) - len(todo)


def run(
    config: Config | None = None, *, workers: int = WORKERS, dry_run: bool = False
) -> dict[str, int]:
    """Pack every photograph that is owed. Resumable. Returns the tally."""
    config = config or load()
    root = pack_root(config.thumb_root)
    if dry_run:
        count = slots(root)
        todo, absent = owed(config, set(digests(root, 0, count)))
        print(
            f"pack      {len(todo):,} owed ({len(todo) * SLOT / 1e6:,.0f} MB), {count:,} packed, "
            f"{absent:,} with no thumbnail",
            flush=True,
        )
        return {"owed": len(todo), "absent": absent, "packed": count}

    added = 0
    broken: list[tuple[str, str]] = []
    with only_one(root), ThreadPoolExecutor(workers) as pool:
        skip = set(digests(root, 0, repair(root)))
        started = announced = time.monotonic()
        # Until nothing is owed: a rebuild or an import may add tiles while this runs, and
        # theirs is refused because this one has the lock.
        while (work := owed(config, skip))[0]:
            todo = work[0]
            needed = len(todo) * (SLOT + DIGEST)
            if needed * 1.05 > shutil.disk_usage(root).free:
                raise PackRefused(f"{root} needs {needed / 1e6:,.0f} MB and the disk is too full")
            for batch in itertools.batched(todo, BATCH):
                paths = [thumb_path(config.thumb_root, sha) for sha in batch]
                tiles = []
                for sha, (texture, error) in zip(batch, pool.map(_try, paths)):
                    if texture is None:
                        broken.append((sha, error))
                    else:
                        tiles.append((bytes.fromhex(sha), texture))
                append(root, tiles)
                added += len(tiles)
                skip.update(bytes.fromhex(sha) for sha in batch)
                now = time.monotonic()
                if now - announced >= PROGRESS_SECONDS:
                    announced = now
                    print(f"  pack     {added:>7,}  {added / (now - started):.0f}/s", flush=True)
        absent = work[1]
        count = slots(root)

    print(
        f"pack      {added:,} added, {count:,} packed, {absent:,} with no thumbnail, "
        f"{len(broken):,} unreadable",
        flush=True,
    )
    for sha, error in broken[:20]:
        print(f"          {sha}  {error}", flush=True)
    return {"added": added, "absent": absent, "broken": len(broken), "packed": count}


def start() -> subprocess.Popen:
    """Pack what is owed in a process of its own. The server calls this once, as it starts."""
    return subprocess.Popen(  # noqa: S603
        [sys.executable, "-m", "photolib.pack"],
        cwd=REPO_ROOT,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )


def main(argv: list[str] | None = None, config: Config | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="python -m photolib.pack", description=__doc__.splitlines()[0]
    )
    parser.add_argument("--dry-run", action="store_true", help="say what is owed and stop")
    args = parser.parse_args(argv)
    try:
        run(config, dry_run=args.dry_run)
    except AlreadyRunning as exc:
        print(f"nothing to do: {exc}", flush=True)
    except (PackRefused, OSError, sqlite3.Error) as exc:
        # Not a failure: the grid works without, and Apply to grid runs this last.
        print(f"refused: {exc}", flush=True)
    return 0


if __name__ == "__main__":
    # -1 is this process. Here and not in `run`, which an import calls in its own.
    ctypes.windll.kernel32.SetPriorityClass(ctypes.c_void_p(-1), BELOW_NORMAL)
    sys.exit(main())
