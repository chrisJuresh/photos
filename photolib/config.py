"""Loads config.toml, the one place a drive letter appears.

Nothing here creates directories or touches the filesystem beyond reading that file.
"""

from __future__ import annotations

import os
import tomllib
from dataclasses import dataclass, fields
from functools import cache
from pathlib import Path

# PHOTOLIB_CONFIG points a server, and the jobs it starts, at another library.
CONFIG_PATH = Path(
    os.environ.get("PHOTOLIB_CONFIG") or Path(__file__).resolve().parent.parent / "config.toml"
)


@dataclass(frozen=True)
class Config:
    photos_root: Path
    restic_repo: Path
    mediavault_root: Path
    mediavault_manifest_db: Path
    vault_root: Path
    staging_root: Path
    deriv_root: Path
    meta_root: Path
    thumb_root: Path
    substrate_root: Path
    days_root: Path
    backup_target: str
    hosted_target: str
    catalog_db: Path
    state_db: Path
    backup_root: Path
    reveal_root: Path
    restic_password_command: str


@cache
def load(config_path: Path = CONFIG_PATH) -> Config:
    """Read and validate config.toml. Cached — the file is read once per process."""
    with config_path.open("rb") as handle:
        raw = tomllib.load(handle)

    expected = {f.name for f in fields(Config)}
    missing = sorted(expected - raw.keys())
    unknown = sorted(raw.keys() - expected)
    if missing or unknown:
        raise ValueError(
            f"{config_path}: "
            + ", ".join(
                part
                for part in (
                    f"missing keys {missing}" if missing else "",
                    f"unknown keys {unknown}" if unknown else "",
                )
                if part
            )
        )

    values: dict[str, object] = {}
    for field in fields(Config):
        value = raw[field.name]
        if not isinstance(value, str) or not value:
            raise ValueError(f"{config_path}: {field.name} must be a non-empty string")
        if field.type == "str":  # annotations are strings here, not types
            values[field.name] = value
            continue
        path = Path(value)
        if not path.is_absolute():
            raise ValueError(f"{config_path}: {field.name} must be absolute, got {value!r}")
        values[field.name] = path

    return Config(**values)


def thumb_path(thumb_root: Path, sha256: str) -> Path:
    r"""`<thumb_root>\<aa>\<sha256>.webp`: the 384px grid tile, one shard level."""
    return thumb_root / sha256[:2] / f"{sha256}.webp"


def pack_root(thumb_root: Path) -> Path:
    """The thumbnails again as GPU textures, beside them. See `photolib.pack`."""
    return thumb_root.parent / "pack"


def mid_path(thumb_root: Path, sha256: str) -> Path:
    r"""`mid\<aa>\<sha256>.webp`, beside the thumbnails: the 768px tier, also `photolib.pack`'s."""
    return thumb_root.parent / "mid" / sha256[:2] / f"{sha256}.webp"


def hosted_root(catalog_db: Path) -> Path:
    """What `photolib.publish` has made for the server, encrypted, and the key to it."""
    return catalog_db.parent / "hosted"


def substrate_path(substrate_root: Path, sha256: str) -> Path:
    r"""`<substrate_root>\<aa>\<sha256>.webp`: the 1536px tier a stack's overlay draws."""
    return substrate_root / sha256[:2] / f"{sha256}.webp"


def import_root(catalog_db: Path) -> Path:
    """Previews of files that are not in the library yet. Emptied when an import closes."""
    return catalog_db.parent / "import"
