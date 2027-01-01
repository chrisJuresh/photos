"""Drawn photographs, a library for them to go into, and models that load nothing."""

from __future__ import annotations

import io
from datetime import datetime
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from photolib import people
from photolib.config import Config
from photolib.pipeline import derive


def config_in(root: Path) -> Config:
    vault = root / "library" / "vault"
    fast = root / "library" / "fast"
    return Config(
        photos_root=root / "photos",
        mediavault_root=root / "MediaVault", mediavault_manifest_db=root / "MediaVault" / "m.sqlite3",
        vault_root=vault, staging_root=vault / ".staging", deriv_root=vault / "deriv",
        meta_root=vault / "meta", thumb_root=fast / "thumb", substrate_root=fast / "substrate",
        full_root=root / "full",
        days_root=root / "library" / "by day", backup_target=str(root / "backup"), hosted_target=str(root / "data"),
        landing_root=root / "landing",
        catalog_db=fast / "catalog.sqlite3", state_db=fast / "state.sqlite3",
        backup_root=root / "backups", reveal_root=vault,
    )


def picture(seed: int, *, shift: int = 0, size=(600, 400), blur: float = 0, dark: bool = False):
    """A hillside. The same `seed` with another `shift` is the next frame of a burst."""
    rng = np.random.default_rng(seed)
    width, height = size
    top, low = rng.integers(60, 230, 3), rng.integers(120, 255, 3)
    t = np.linspace(0, 1, height)[:, None, None]
    image = Image.fromarray(
        np.broadcast_to(top * (1 - t) + low * t, (height, width, 3)).astype(np.uint8)
    )
    draw = ImageDraw.Draw(image)
    x, y, r = rng.integers(100, width - 100), rng.integers(80, height // 2), rng.integers(30, 80)
    draw.ellipse((x - r + shift, y - r, x + r + shift, y + r), fill=(255, 246, 214))
    for layer in range(4):
        base = height * (0.45 + 0.14 * layer)
        phase, wave = rng.uniform(0, 6), rng.uniform(150, 420)
        tone = tuple(int(v) for v in rng.integers(20, 170, 3) * (1 - 0.17 * layer))
        ridge = [(px, base + 55 * np.sin((px + shift * layer) / wave + phase)
                  + 16 * np.sin(px / 31 + phase)) for px in range(0, width + 8, 8)]
        draw.polygon([(0, height), *ridge, (width, height)], fill=tone)
    for _ in range(70):
        px, py = rng.integers(width), rng.integers(int(height * 0.7), height)
        draw.line((px + shift, py, px + shift, py - rng.integers(8, 60)), fill=(24, 34, 26), width=3)
    if blur:
        image = image.filter(ImageFilter.GaussianBlur(blur))
    if dark:
        image = Image.fromarray((np.asarray(image) * 0.03).astype(np.uint8))
    return image


def jpeg(image: Image.Image, taken: str | None = None, camera: str | None = "DC-S5") -> bytes:
    """`taken` is an EXIF time, `2025:06:14 09:12:01`."""
    tags = Image.Exif()
    if camera:
        tags[0x010F], tags[0x0110] = "Panasonic", camera
    if taken:
        tags.get_ifd(0x8769)[0x9003] = taken
    out = io.BytesIO()
    image.save(out, format="JPEG", quality=90, exif=tags.tobytes())
    return out.getvalue()


def write(path: Path, payload: bytes) -> Path:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(payload)
    return path


def encoder():
    """Stands in for DINOv2: what the frame looks like at 16x8, as a unit vector."""

    def encode(batch: np.ndarray) -> np.ndarray:
        cells = batch.reshape(len(batch), 3, 16, 14, 8, 28).mean((3, 5)).reshape(len(batch), -1)
        cells = cells - cells.mean(1, keepdims=True)
        return cells / (np.linalg.norm(cells, axis=1, keepdims=True) + 1e-9)

    return encode


def detector():
    return lambda rgb: np.empty((0, 15))


def reader():
    """Stands in for DINOv2's parts: every one is alike."""
    return lambda frames: np.ones((len(frames), 4, 384), np.float32)


def finder():
    """Nobody is in any of these."""
    return lambda rgb: np.zeros(0, people.FOUND)


def decode_here(items, **_):
    """`derive.run` without its worker processes. Every RAW here is a JPEG by another name."""
    for item in items:
        try:
            payload = Path(item.source).read_bytes()
            yield item, derive.decode_still(payload, derive.STILL_MAX_PIXELS), None
        except Exception as exc:
            yield item, None, f"error: {type(exc).__name__}: {exc}"


def as_exif(when: datetime) -> str:
    return when.strftime("%Y:%m:%d %H:%M:%S")
