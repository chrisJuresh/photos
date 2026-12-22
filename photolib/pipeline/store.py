"""Hashing, verified copies and the content-addressed layout of the vault.

Published objects and source media are immutable: `copy_verified` refuses a target
that already exists, and nothing here deletes or renames anything but its own `.part`.
"""

from __future__ import annotations

import hashlib
import os
from collections.abc import Callable
from pathlib import Path

CHUNK = 8 << 20


class ChecksumMismatch(RuntimeError):
    """The bytes read were not the bytes expected. Nothing was placed."""


def sha256_of(path: Path, seen: Callable[[int], None] = lambda size: None) -> str:
    """The checksum of a file. `seen` hears the size of each chunk as it is read."""
    digest = hashlib.sha256()
    with open(path, "rb", buffering=0) as handle:
        while chunk := handle.read(CHUNK):
            digest.update(chunk)
            seen(len(chunk))
    return digest.hexdigest()


def object_path(vault_root: Path, sha256: str, ext: str) -> Path:
    """`<vault_root>\\<aa>\\<bb>\\<sha256><ext>`. `file.vault_relpath` is this, relative."""
    return vault_root / sha256[:2] / sha256[2:4] / f"{sha256}{ext}"


def deriv_path(deriv_root: Path, sha256: str) -> Path:
    """The 1536px substrate on the vault disk: `<deriv_root>\\<aa>\\<bb>\\<sha256>.webp`."""
    return deriv_root / sha256[:2] / sha256[2:4] / f"{sha256}.webp"


def place(target: Path, payload: bytes) -> None:
    """Write via a `.part` beside the target, so a kill cannot leave it truncated."""
    target.parent.mkdir(parents=True, exist_ok=True)
    partial = target.with_name(target.name + ".part")
    partial.write_bytes(payload)
    os.replace(partial, target)


def copy_verified(source: Path, target: Path, sha256: str) -> int:
    """Copy `source` to `target`, hashing the bytes as they pass. Returns the size.

    Raises `ChecksumMismatch` if they do not hash to `sha256`, and `FileExistsError`
    if `target` is already there. Either way `target` is left as it was.
    """
    if target.exists():
        raise FileExistsError(target)
    target.parent.mkdir(parents=True, exist_ok=True)
    partial = target.with_name(target.name + ".part")
    digest = hashlib.sha256()
    total = 0
    try:
        with open(source, "rb", buffering=0) as reader, open(partial, "wb") as writer:
            while chunk := reader.read(CHUNK):
                digest.update(chunk)
                writer.write(chunk)
                total += len(chunk)
            writer.flush()
            os.fsync(writer.fileno())
        if digest.hexdigest() != sha256:
            raise ChecksumMismatch(f"{source} read as {digest.hexdigest()}, expected {sha256}")
        partial.rename(target)
    finally:
        partial.unlink(missing_ok=True)
    return total
