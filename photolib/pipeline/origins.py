"""`origins.jsonl`: every content hash and the original paths its bytes came from.

A vault object's name is its SHA-256 and says nothing about where it came from. This file
sits beside the vault so that a restored copy can be navigated without the catalog. It
covers excluded files too, since undoing a wrong exclusion is what it is most needed for.

One JSON object per line, append-only, never rewritten. A `sha256` may appear on several
lines: take the union of their `paths` and the scalars of the last one.
"""

from __future__ import annotations

import hashlib
import json
import os
import sqlite3
from collections.abc import Iterator
from pathlib import Path

FILENAME = "origins.jsonl"  # directly under vault_root


def _path_digest(paths: list[str]) -> str:
    """Stands in for a path list: holding 1.4M path strings costs hundreds of MB."""
    return hashlib.sha256("\0".join(paths).encode("utf-8")).hexdigest()


def records(conn: sqlite3.Connection) -> Iterator[dict]:
    """Every distinct file as an export record, ordered by `sha256`.

    Two ordered cursors merged, because the equivalent join sorts 1.4M rows to disk.
    """
    files = conn.execute("SELECT sha256, ext, size, taken_at, taken_src FROM file ORDER BY sha256")
    grouped = conn.execute(
        "SELECT sha256, path FROM origin WHERE sha256 IS NOT NULL ORDER BY sha256"
    )
    pending: tuple[str, str] | None = next(grouped, None)
    for sha256, ext, size, taken_at, taken_src in files:
        paths: list[str] = []
        while pending is not None and pending[0] == sha256:
            paths.append(pending[1])
            pending = next(grouped, None)
        if not paths:
            raise RuntimeError(f"file row {sha256} has no origin row; the catalog is inconsistent")
        yield {
            "sha256": sha256,
            "ext": ext,
            "size": size,
            "taken_at": taken_at,
            "taken_src": taken_src,
            "paths": sorted(paths),
        }
    if pending is not None:
        raise RuntimeError(f"origin row {pending[1]!r} has no file row; the catalog is inconsistent")


def append(conn: sqlite3.Connection, path: Path, shas: list[str]) -> None:
    """Add a line for each of `shas`. For an import, where `export` would reread it all."""
    lines = []
    for sha256 in shas:
        row = conn.execute(
            "SELECT sha256, ext, size, taken_at, taken_src FROM file WHERE sha256 = ?", (sha256,)
        ).fetchone()
        paths = conn.execute("SELECT path FROM origin WHERE sha256 = ? ORDER BY path", (sha256,))
        record = dict(zip(("sha256", "ext", "size", "taken_at", "taken_src"), row))
        record["paths"] = [found for (found,) in paths]
        lines.append(json.dumps(record, ensure_ascii=False, separators=(",", ":")) + "\n")
    with path.open("a", encoding="utf-8", newline="\n") as handle:
        handle.write("".join(lines))
        handle.flush()
        os.fsync(handle.fileno())


def _known(path: Path) -> dict[str, str]:
    """Per `sha256`, a digest of every path the file on disk already lists for it."""
    paths: dict[str, set[str]] = {}
    with path.open("r", encoding="utf-8") as handle:
        for number, line in enumerate(handle, start=1):
            try:
                record = json.loads(line)
            except json.JSONDecodeError as error:
                raise ValueError(f"{path}:{number}: not valid JSON: {error}") from error
            paths.setdefault(record["sha256"], set()).update(record["paths"])
    return {sha256: _path_digest(sorted(found)) for sha256, found in paths.items()}


def export(conn: sqlite3.Connection, path: Path) -> int:
    """Append a line for every file that is new or has gained a path. Returns how many.

    A first export goes through a `.partial`, so an interrupted one leaves nothing that
    a later run would append to.
    """
    first = not path.exists()
    before = {} if first else _known(path)
    destination = path.with_suffix(path.suffix + ".partial") if first else path
    written = 0
    with destination.open("w" if first else "a", encoding="utf-8", newline="\n") as handle:
        for record in records(conn):
            if before.get(record["sha256"]) == _path_digest(record["paths"]):
                continue
            handle.write(json.dumps(record, ensure_ascii=False, separators=(",", ":")) + "\n")
            written += 1
        handle.flush()
        os.fsync(handle.fileno())
    if first:
        destination.replace(path)
    return written
