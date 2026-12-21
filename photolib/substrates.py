"""Copies the 1536px substrates onto the NVMe, where a stack's overlay reads them.

It decodes nothing. Substrates live in two trees on the USB HDD: `<deriv_root>`, which
`photolib.pipeline.derive` writes, and MediaVault's `derivatives`, from the old vault.
`deriv_root` wins where both hold one, because the old file is wrongly rotated.

A MediaVault substrate is checked against the manifest's checksum and never copied if it
does not match. A `deriv_root` one has no recorded checksum, and is counted separately.

One substrate per tile, for its representative. Resumable: whatever is already on the NVMe
is skipped, and each file is written to a `.part` and renamed.
"""

from __future__ import annotations

import argparse
import collections
import hashlib
import os
import sqlite3
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import NamedTuple

from photolib import db
from photolib.config import Config, load, substrate_path

LONG_EDGE = 1536  # the stack overlay's frame. 384 is thumb_root's, and adopted.
READ_WORKERS = 32
PROGRESS_SECONDS = 30

# `relative_path_text` is relative to this, not to mediavault_root.
DERIVATIVE_SUBDIR = "derivatives"


class SubstratesRefused(RuntimeError):
    """Raised before anything is copied. Nothing was written."""


class Source(NamedTuple):
    """One substrate to place. `checksum` is None for the `deriv_root` tree."""

    sha256: str
    path: Path
    checksum: str | None


# --- reading MediaVault ------------------------------------------------------


def open_manifest(path: Path) -> sqlite3.Connection:
    """The MediaVault manifest, read-only and leaving no trace.

    `immutable=1` because `mode=ro` alone still rewrites the `-shm` of a WAL database. That is
    only sound while the `-wal` is spent, so an unspent one is a refusal.
    """
    if not path.is_file():
        raise SubstratesRefused(f"MediaVault manifest not found: {path}")
    wal = path.with_name(path.name + "-wal")
    if wal.is_file() and wal.stat().st_size:
        raise SubstratesRefused(
            f"{wal.name} holds {wal.stat().st_size} unspent bytes: a reader cannot checkpoint it "
            "and reading the main file alone would be stale"
        )
    return sqlite3.connect(f"{path.as_uri()}?mode=ro&immutable=1", uri=True)


# --- what to copy ------------------------------------------------------------

_TILES_QUERY = "SELECT rep_sha256 FROM photo"

_DERIVATIVE_QUERY = """
SELECT asset_id, status, relative_path_text, checksum_sha256
FROM derivatives WHERE long_edge = ? AND is_current = 1
"""

# Two scans joined in a dict: a SQL join would probe an index in a 7 GB file on the USB
# HDD once per row.
_ASSETS_QUERY = "SELECT asset_id, sha256 FROM assets"


def tile_shas(conn: sqlite3.Connection) -> set[str]:
    """Every tile's representative frame, which is the one the overlay draws."""
    return {row[0] for row in conn.execute(_TILES_QUERY)}


def deriv_index(deriv_root: Path) -> dict[str, Path]:
    """Every substrate under `deriv_root`, by sha256. One enumeration."""
    if not deriv_root.is_dir():
        return {}
    return {
        entry.name[:-5]: Path(entry.path)
        for shard in os.scandir(deriv_root)
        if shard.is_dir()
        for inner in os.scandir(shard.path)
        if inner.is_dir()
        for entry in os.scandir(inner.path)
        if entry.name.endswith(".webp")
    }


def worklist(
    manifest: sqlite3.Connection,
    wanted: set[str],
    source_root: Path,
    deriv_root: Path,
    long_edge: int = LONG_EDGE,
) -> tuple[list[Source], dict[str, int]]:
    """Resolve each wanted sha256 to the tree that holds its substrate, with a tally.

    A manifest row is unusable if it is not ready or records no path or checksum. A tile in
    neither tree is not a failure: the overlay falls back to its thumbnail. Sorted by path so
    the reads follow the disk head.
    """
    local = deriv_index(deriv_root)
    identity = dict(manifest.execute(_ASSETS_QUERY))

    from_manifest: dict[str, Source] = {}
    unusable = 0
    for asset_id, status, relpath, checksum in manifest.execute(_DERIVATIVE_QUERY, (long_edge,)):
        sha256 = identity.get(asset_id)
        if sha256 is None or sha256 not in wanted or sha256 in local:
            continue
        if status != "ready" or not relpath or not checksum:
            unusable += 1
            continue
        from_manifest[sha256] = Source(sha256, source_root / relpath, checksum)

    from_deriv = [Source(sha256, path, None) for sha256, path in local.items() if sha256 in wanted]
    sources = sorted(from_deriv + list(from_manifest.values()), key=lambda s: str(s.path))
    counts = {
        "tiles": len(wanted),
        "deriv": len(from_deriv),
        "mediavault": len(from_manifest),
        "unusable": unusable,
        "no_substrate": len(wanted) - len(sources),
    }
    return sources, counts


def present(substrate_root: Path) -> set[str]:
    """Every sha256 already on the NVMe. One enumeration rather than a stat each."""
    if not substrate_root.is_dir():
        return set()
    return {
        entry.name[:-5]
        for shard in os.scandir(substrate_root)
        if shard.is_dir()
        for entry in os.scandir(shard.path)
        if entry.name.endswith(".webp")
    }


# --- the copy ----------------------------------------------------------------


def copy_one(source: Source, substrate_root: Path) -> tuple[str, int]:
    """Verify one substrate and place it. Returns `(outcome, bytes accepted)`.

    `absent`, `mismatch` (nothing is written), `copied`, or `unverified` for a source with no
    recorded checksum.
    """
    try:
        payload = source.path.read_bytes()
    except FileNotFoundError:
        return "absent", 0
    if source.checksum is None:
        outcome = "unverified"
    elif hashlib.sha256(payload).hexdigest() != source.checksum:
        return "mismatch", 0
    else:
        outcome = "copied"
    target = substrate_path(substrate_root, source.sha256)
    partial = target.with_name(target.name + ".part")
    partial.write_bytes(payload)
    os.replace(partial, target)
    return outcome, len(payload)


def copy_all(
    todo: list[Source],
    substrate_root: Path,
    *,
    workers: int = READ_WORKERS,
    progress_seconds: float = PROGRESS_SECONDS,
) -> dict:
    """Copy every source in `todo`. Returns the tally and the timings."""
    for shard in sorted({source.sha256[:2] for source in todo}):
        (substrate_root / shard).mkdir(parents=True, exist_ok=True)

    counts: collections.Counter = collections.Counter()
    mismatched: list[tuple[str, str]] = []
    copied_bytes = 0
    started = announced = time.perf_counter()

    with ThreadPoolExecutor(max(workers, 1)) as pool:
        for done, (source, (outcome, size)) in enumerate(
            zip(todo, pool.map(lambda s: copy_one(s, substrate_root), todo)), 1
        ):
            counts[outcome] += 1
            copied_bytes += size
            if outcome == "mismatch":
                mismatched.append((source.sha256, str(source.path)))
            now = time.perf_counter()
            if now - announced >= progress_seconds:
                announced = now
                print(
                    f"  subs     {done:>7,}/{len(todo):,}  {done / (now - started):.0f}/s"
                    f"  {copied_bytes / (now - started) / 1e6:.1f} MB/s",
                    flush=True,
                )

    return {
        "copied": counts["copied"],
        "unverified": counts["unverified"],
        "absent": counts["absent"],
        "mismatch": counts["mismatch"],
        "mismatched": mismatched,
        "bytes": copied_bytes,
        "elapsed_s": time.perf_counter() - started,
    }


# --- report ------------------------------------------------------------------


def run(
    config: Config | None = None,
    *,
    workers: int = READ_WORKERS,
    limit: int | None = None,
) -> int:
    config = config or load()
    source_root = config.mediavault_root / DERIVATIVE_SUBDIR
    if not source_root.is_dir():
        raise SubstratesRefused(f"derivative tree not found: {source_root}")

    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    try:
        wanted = tile_shas(conn)
    finally:
        conn.close()

    started = time.perf_counter()
    manifest = open_manifest(config.mediavault_manifest_db)
    try:
        sources, counts = worklist(manifest, wanted, source_root, config.deriv_root)
    finally:
        manifest.close()
    print(
        f"tiles     {counts['tiles']:,} tiles, {len(sources):,} with a {LONG_EDGE}px substrate "
        f"({time.perf_counter() - started:.0f}s, read-only)",
        flush=True,
    )
    print(
        f"sources   {counts['mediavault']:,} from {source_root} (checksummed), "
        f"{counts['deriv']:,} from {config.deriv_root} (no manifest checksum)"
    )
    print(
        f"missing   {counts['no_substrate']:,} tiles with a substrate in neither tree, "
        f"{counts['unusable']:,} manifest rows not ready or unchecksummed",
        flush=True,
    )

    started = time.perf_counter()
    already = present(config.substrate_root)
    print(
        f"on disk   {len(already):,} already under {config.substrate_root} "
        f"({time.perf_counter() - started:.1f}s)",
        flush=True,
    )

    todo = [source for source in sources if source.sha256 not in already]
    if limit is not None:
        todo = todo[:limit]
    print(f"todo      {len(todo):,} to copy, {len(sources) - len(todo):,} skipped\n", flush=True)

    result = copy_all(todo, config.substrate_root, workers=workers)

    elapsed = max(result["elapsed_s"], 1e-6)
    placed = result["copied"] + result["unverified"]
    print(
        f"\nplaced    {placed:,} substrates, {result['bytes'] / 1e9:.3f} GB "
        f"in {int(elapsed) // 60}m{int(elapsed) % 60:02d}s"
    )
    print(
        f"          {result['copied']:,} verified against the manifest checksum, "
        f"{result['unverified']:,} from {config.deriv_root} with none recorded"
    )
    print(f"          {placed / elapsed:,.0f} files/s, {result['bytes'] / elapsed / 1e6:.1f} MB/s")
    print(f"absent    {result['absent']:,} rows whose file is not on disk")
    print(f"mismatch  {result['mismatch']:,} checksum mismatches")
    for sha256, path in result["mismatched"][:20]:
        print(f"          {sha256}  {path}")

    on_disk = len(present(config.substrate_root))
    print(f"\non disk   {on_disk:,} substrates, of {len(sources):,} tiles that have one")
    return 0 if result["mismatch"] == 0 else 1


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--workers", type=int, default=READ_WORKERS)
    parser.add_argument(
        "--limit", type=int, help="copy at most this many, for a throughput measurement"
    )
    args = parser.parse_args()
    try:
        sys.exit(run(workers=args.workers, limit=args.limit))
    except SubstratesRefused as exc:
        sys.exit(f"refused: {exc}")
