"""The grid's photographs as BC1 textures, which the client draws with WebGL while it moves.

    python -m photolib.pack             pack what is owed
    python -m photolib.pack --dry-run   say how much is owed, and write nothing

Two textures per photograph, each squashed to a square that the client stretches back: a 256px
one from its thumbnail, small enough for the client to hold every one, and a 640px one from its
1536px substrate, which it holds for what is near the window. With the second goes a 768px WebP,
`mid_path`, for tiles that are too large for a thumbnail and far too small for a substrate. No
source photograph is opened.

Two append-only files in `pack_root` for each size: `tiles.bc1` holds a slot per photograph and
`tiles.sha` the raw digest of each slot's, in the same order. The data is on the disk before
the digests, so a digest always has its texture, and a slot never changes once written.

Everything here can be made again from the thumbnails and substrates, so it is not backed up.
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
from typing import NamedTuple

from photolib import db
from photolib.config import Config, load, mid_path, pack_root, substrate_path, thumb_path
from photolib.rebuild import REPO_ROOT

EDGE = 256
SLOT = EDGE * EDGE // 2  # BC1 is half a byte a pixel
DIGEST = 32
TILES = "tiles.bc1"
SHAS = "tiles.sha"


class Size(NamedTuple):
    """One size of texture: its side, and its two files."""

    edge: int
    tiles: str
    shas: str

    @property
    def slot(self) -> int:
        return self.edge * self.edge // 2


SMALL = Size(EDGE, TILES, SHAS)
LARGE = Size(640, "large.bc1", "large.sha")

MID_EDGE = 768
MID_QUALITY = 85
MID_BYTES = 80_000  # about what one takes, for the room it needs
SPARE = 2 * 10**9  # left free on the disk, which the databases are on too

WORKERS = 4
BATCH_BYTES = 8 * 2**20  # held at a time
PROGRESS_SECONDS = 10
BELOW_NORMAL = 0x00004000


class PackRefused(RuntimeError):
    """Raised before anything is packed."""


class AlreadyRunning(PackRefused):
    """Another process is writing the pack."""


# --- the two files -----------------------------------------------------------


def slots(root: Path, size: Size = SMALL) -> int:
    """How many whole slots both files hold."""
    try:
        return min(
            (root / size.tiles).stat().st_size // size.slot,
            (root / size.shas).stat().st_size // DIGEST,
        )
    except FileNotFoundError:
        return 0


def digests(root: Path, start: int, stop: int, size: Size = SMALL) -> list[bytes]:
    """The digests of slots `start` to `stop`."""
    if start >= stop:
        return []
    with open(root / size.shas, "rb") as handle:
        handle.seek(start * DIGEST)
        raw = handle.read((stop - start) * DIGEST)
    return [raw[at:at + DIGEST] for at in range(0, len(raw), DIGEST)]


def repair(root: Path, size: Size = SMALL) -> int:
    """Cut both files back to the slots they both hold, and return how many that is."""
    count = slots(root, size)
    for name, each in ((size.tiles, size.slot), (size.shas, DIGEST)):
        with open(root / name, "ab") as handle:
            handle.truncate(count * each)
    return count


def append(root: Path, tiles: list[tuple[bytes, bytes]], size: Size = SMALL) -> None:
    """Add `(digest, texture)` slots, the textures first."""
    for name, column in ((size.tiles, 1), (size.shas, 0)):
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

    def __init__(self, root: Path, size: Size = SMALL) -> None:
        self._root = root
        self._size = size
        self._lock = threading.Lock()
        self._file: int | None = None
        self._count = 0
        self._slots: dict[bytes, int] = {}

    def _find(self, shas: list[str]) -> list[int | None]:
        with self._lock:
            count = slots(self._root, self._size)
            file = (self._root / self._size.shas).stat().st_ino if count else None
            if file != self._file:  # deleted, and perhaps made again in another order
                self._file, self._count, self._slots = file, 0, {}
            if count > self._count:
                new = digests(self._root, self._count, count, self._size)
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
            slot_bytes = self._size.slot
            with open(self._root / self._size.tiles, "rb") as handle:
                for slot in found:
                    if slot is not None:
                        handle.seek(slot * slot_bytes)
                    tiles.append(None if slot is None else handle.read(slot_bytes))
            return tiles
        except OSError:
            return [None] * len(shas)


# --- packing -----------------------------------------------------------------


def _bc1(image, edge: int) -> bytes:
    """The picture as BC1, without the DDS header."""
    from PIL import Image

    square = image.resize((edge, edge), Image.Resampling.BICUBIC)
    out = io.BytesIO()
    square.save(out, "DDS", pixel_format="DXT1")
    return out.getvalue()[-(edge * edge // 2):]


def encode(config: Config, sha: str) -> bytes:
    """The small texture, from the thumbnail."""
    from PIL import Image

    with Image.open(thumb_path(config.thumb_root, sha)) as image:
        return _bc1(image.convert("RGB"), SMALL.edge)


def encode_large(config: Config, sha: str) -> bytes:
    """The large texture, from the substrate. The 768px picture is written on the way, so that
    whatever is in the pack has one."""
    from PIL import Image

    with Image.open(substrate_path(config.substrate_root, sha)) as image:
        whole = image.convert("RGB")
    texture = _bc1(whole, LARGE.edge)
    path = mid_path(config.thumb_root, sha)
    if not path.is_file():
        whole.thumbnail((MID_EDGE, MID_EDGE), Image.Resampling.LANCZOS)
        path.parent.mkdir(parents=True, exist_ok=True)
        part = path.with_suffix(".part")
        whole.save(part, "WEBP", quality=MID_QUALITY)
        os.replace(part, path)
    return texture


def _source(config: Config, size: Size, sha: str) -> Path:
    if size is SMALL:
        return thumb_path(config.thumb_root, sha)
    return substrate_path(config.substrate_root, sha)


def _try(config: Config, size: Size, sha: str) -> tuple[bytes | None, str | None]:
    """The texture, or why there is none. One bad picture does not end the run."""
    try:
        return (encode if size is SMALL else encode_large)(config, sha), None
    except Exception as exc:
        return None, f"{type(exc).__name__}: {exc}"


def owed(config: Config, skip: set[bytes], size: Size = SMALL) -> tuple[list[str], int]:
    """What is not in `skip`, newest first, and how many more have nothing to be made from."""
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    try:
        rows = conn.execute(
            "SELECT rep_sha256 FROM photo ORDER BY sort_key DESC, id DESC"
        ).fetchall()
    finally:
        conn.close()
    wanted = [sha for sha in dict.fromkeys(r[0] for r in rows) if bytes.fromhex(sha) not in skip]
    todo = [sha for sha in wanted if _source(config, size, sha).is_file()]
    return todo, len(wanted) - len(todo)


def _room(size: Size) -> int:
    """The bytes a photograph takes in this size."""
    return size.slot + DIGEST + (MID_BYTES if size is LARGE else 0)


class _Filling:
    """One size of the pack being brought up to date."""

    def __init__(self, config: Config, root: Path, size: Size) -> None:
        self.config, self.root, self.size = config, root, size
        self.skip = set(digests(root, 0, repair(root, size), size))
        self.added = self.absent = 0
        self.broken: list[tuple[str, str]] = []

    def fill(self, pool: ThreadPoolExecutor) -> bool:
        """Pack what is owed now. False if nothing was."""
        todo, self.absent = owed(self.config, self.skip, self.size)
        if not todo:
            return False
        needed = len(todo) * _room(self.size)
        if needed * 1.05 + SPARE > shutil.disk_usage(self.root).free:
            raise PackRefused(f"{self.root} needs {needed / 1e6:,.0f} MB and the disk is too full")
        started = announced = time.monotonic()
        done = 0
        for batch in itertools.batched(todo, max(1, BATCH_BYTES // self.size.slot)):
            tiles = []
            made = pool.map(lambda sha: _try(self.config, self.size, sha), batch)
            for sha, (texture, error) in zip(batch, made):
                if texture is None:
                    self.broken.append((sha, error))
                else:
                    tiles.append((bytes.fromhex(sha), texture))
            append(self.root, tiles, self.size)
            self.added += len(tiles)
            done += len(tiles)
            self.skip.update(bytes.fromhex(sha) for sha in batch)
            now = time.monotonic()
            if now - announced >= PROGRESS_SECONDS:
                announced = now
                print(
                    f"  pack     {self.size.edge}px {self.added:>7,}  {done / (now - started):.0f}/s",
                    flush=True,
                )
        return True

    def tally(self) -> dict[str, int]:
        count = slots(self.root, self.size)
        print(
            f"pack      {self.size.edge}px: {self.added:,} added, {count:,} packed, "
            f"{self.absent:,} with nothing to make one from, {len(self.broken):,} unreadable",
            flush=True,
        )
        for sha, error in self.broken[:20]:
            print(f"          {sha}  {error}", flush=True)
        return {
            "added": self.added, "absent": self.absent,
            "broken": len(self.broken), "packed": count,
        }


def run(
    config: Config | None = None, *, workers: int = WORKERS, dry_run: bool = False
) -> dict[int, dict[str, int]]:
    """Pack every photograph that is owed. Resumable. Returns a tally for each size."""
    config = config or load()
    root = pack_root(config.thumb_root)
    if dry_run:
        tallies = {}
        for size in (SMALL, LARGE):
            count = slots(root, size)
            todo, absent = owed(config, set(digests(root, 0, count, size)), size)
            print(
                f"pack      {size.edge}px: {len(todo):,} owed "
                f"({len(todo) * _room(size) / 1e6:,.0f} MB), {count:,} packed, "
                f"{absent:,} with nothing to make one from",
                flush=True,
            )
            tallies[size.edge] = {"owed": len(todo), "absent": absent, "packed": count}
        return tallies

    with only_one(root), ThreadPoolExecutor(workers) as pool:
        sizes = [_Filling(config, root, size) for size in (SMALL, LARGE)]
        # Until nothing is owed: a rebuild or an import may add tiles while this runs, and
        # theirs is refused because this one has the lock. A list, so that both sizes get a turn.
        while any([size.fill(pool) for size in sizes]):
            pass
        return {one.size.edge: one.tally() for one in sizes}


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
