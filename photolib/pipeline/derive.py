"""Decode one original into everything the catalog and the grid want from it.

From a single pixel array: the 1536px WebP substrate, the 384px grid tile, ThumbHash,
pHash, dHash and the quality scalars. The hashes and scalars are measured on the
*substrate*, so that members of one stack are always compared like for like.

Three decode paths, recorded per file in `feature_ver`:

    video   one ffmpeg poster frame
    raw     the embedded preview if it can fill a substrate, else a half-size demosaic
    still   a normal decode, EXIF orientation applied, truncation tolerated and flagged

`run` does the decoding in bounded worker processes and `save` stores one result.
"""

from __future__ import annotations

import io
import json
import os
import shutil
import sqlite3
import subprocess
from collections.abc import Iterator
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from pathlib import Path

from photolib.config import Config, substrate_path, thumb_path
from photolib.pipeline import decode, features
from photolib.pipeline.exif import Reading
from photolib.pipeline.store import deriv_path, place

SUBSTRATE_EDGE = 1536
GRID_EDGE = 384
WEBP_QUALITY = 90

# The poster comes out at the source's own size up to this bound.
POSTER_EDGE = 2560
# ffmpeg's `thumbnail` picks one representative frame out of N and buffers all N.
POSTER_FRAMES = 30

# Below this an embedded RAW preview cannot fill a substrate.
RAW_PREVIEW_MIN_EDGE = SUBSTRATE_EDGE

# The library holds stitched panoramas of up to 147 megapixels. The worker's memory
# cap is the bound that matters; this only has to admit them.
STILL_MAX_PIXELS = 160_000_000

FFMPEG_TIMEOUT_S = 60.0  # shorter than the pool's, which is the backstop
DECODE_TIMEOUT_S = 120.0

VIDEO_EXT = frozenset(
    {".mp4", ".mts", ".mkv", ".avi", ".mov", ".webm", ".m4v", ".h264", ".h265", ".ogg"}
)
RAW_EXT = frozenset({".dng", ".rw2", ".arw"})
STILL_EXT = frozenset({".jpg", ".jpeg", ".png"})
DECODABLE = VIDEO_EXT | RAW_EXT | STILL_EXT


def find_tool(name: str, env_var: str) -> str:
    """An absolute path to `name`, from the environment or PATH.

    Resolved once in the parent: a worker that searched for it would include its own
    working directory in the search.
    """
    found = os.environ.get(env_var) or shutil.which(name)
    if not found or not Path(found).is_file():
        raise FileNotFoundError(f"{name} was not found; set {env_var} to its absolute path")
    return str(Path(found).resolve())


@dataclass(frozen=True, slots=True)
class Item:
    """One file to decode, and where its bytes are."""

    sha256: str
    ext: str  # lowercase, with the dot
    source: str


# --- the three decoders ------------------------------------------------------
#
# Module level so the spawned workers can import them by name. Each returns the encoded
# derivatives and the scalars; the array itself would be a 20 MB pickle per file.


def _poster_frame(ffmpeg: str, path: str, timeout_s: float) -> tuple[bytes, bool]:
    """`(one representative frame as BMP, whether ffmpeg also complained)`.

    `scale` must come before `thumbnail`: that is what bounds the frames it buffers.
    The other way round, 4K sources overran the worker's memory cap.

    stdin is named because an inherited one is an invalid handle in a process with no
    console, and the spawn then fails with WinError 6.
    """
    scale = (
        f"scale='if(gt(a,1),min({POSTER_EDGE},iw),-2)':"
        f"'if(gt(a,1),-2,min({POSTER_EDGE},ih))'"
    )
    done = subprocess.run(
        [
            ffmpeg, "-nostdin", "-hide_banner", "-loglevel", "error",
            "-i", path,
            "-map", "0:v:0",
            "-frames:v", "1",
            "-vf", f"{scale},thumbnail={POSTER_FRAMES}",
            "-f", "image2", "-c:v", "bmp", "pipe:1",
        ],
        capture_output=True, timeout=timeout_s,
        stdin=subprocess.DEVNULL,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )
    if not done.stdout:
        said = done.stderr.decode("utf-8", "replace").strip().splitlines()
        raise ValueError(f"ffmpeg produced no frame: {said[-1] if said else done.returncode}")
    return done.stdout, done.returncode != 0


def _apply_flip(image, flip: int):
    """Turn an embedded preview upright by the *container's* libraw flip code.

    `extract_thumb` returns the preview exactly as stored. Its own EXIF is not to be
    trusted: Sony's ARW previews carry no orientation tag at all.
    """
    from PIL import Image

    # 5 is a quarter turn to the left and 6 one to the right; Pillow counts to the left.
    turn = {3: Image.ROTATE_180, 5: Image.ROTATE_90, 6: Image.ROTATE_270}.get(flip)
    return image.transpose(turn) if turn else image


def _raw_array(blob: bytes):
    """`(upright rgb, native size, which path)` for a raw file."""
    import numpy as np
    import rawpy
    from PIL import Image

    with rawpy.imread(io.BytesIO(blob)) as raw:
        sizes = raw.sizes
        native = (sizes.width, sizes.height)
        try:
            thumb = raw.extract_thumb()
        except (rawpy.LibRawError, AttributeError, ValueError):
            thumb = None
        if thumb is not None:
            if thumb.format == rawpy.ThumbFormat.JPEG:
                preview = Image.open(io.BytesIO(thumb.data))
                preview.load()
            else:
                preview = Image.fromarray(thumb.data)
            if max(preview.size) >= RAW_PREVIEW_MIN_EDGE:
                upright = _apply_flip(preview, sizes.flip).convert("RGB")
                return np.asarray(upright), native, "raw-preview"
        rgb = raw.postprocess(half_size=True, use_camera_wb=True, output_bps=8)
    return rgb, native, "raw-halfdemosaic"


def _derive(image, native: tuple[int, int] | None, source: str, incomplete: bool) -> dict:
    """Everything this build wants out of one upright pixel array."""
    import numpy as np
    from PIL import Image

    if not isinstance(image, Image.Image):
        image = Image.fromarray(image)
    if image.mode != "RGB":
        image = image.convert("RGB")
    # `native` is the container's raster, read before any rotation. The grid lays tiles
    # out by it, so it has to have the same orientation as the pixels.
    if native and (native[0] > native[1]) != (image.width > image.height):
        native = (native[1], native[0])

    # Resized in place: a second full-size buffer trips the memory cap on a panorama.
    substrate = image
    substrate.thumbnail((SUBSTRATE_EDGE, SUBSTRATE_EDGE), Image.LANCZOS)
    tile = substrate.copy()
    tile.thumbnail((GRID_EDGE, GRID_EDGE), Image.LANCZOS)

    substrate_webp, tile_webp = io.BytesIO(), io.BytesIO()
    substrate.save(substrate_webp, format="WEBP", quality=WEBP_QUALITY, method=6)
    tile.save(tile_webp, format="WEBP", quality=WEBP_QUALITY, method=6)

    gray = substrate.convert("L")
    small = substrate.convert("RGBA")
    small.thumbnail((100, 100), Image.LANCZOS)
    return {
        "substrate": substrate_webp.getvalue(),
        "tile": tile_webp.getvalue(),
        "deriv_w": substrate.width,
        "deriv_h": substrate.height,
        "native_w": native[0] if native else None,
        "native_h": native[1] if native else None,
        "source": source,
        "phash": features.phash(
            np.asarray(gray.resize((features.HASH_SIDE,) * 2, Image.LANCZOS), dtype=np.float64)
        ),
        "dhash": features.dhash(np.asarray(gray.resize((9, 8), Image.LANCZOS), dtype=np.float64)),
        "thumbhash": features.thumbhash(np.asarray(small)),
        "quality": features.pixel_features(np.asarray(substrate), incomplete=incomplete),
    }


def decode_video(payload: tuple[str, str, float], max_pixels: int) -> dict:
    """`payload` is `(path, ffmpeg, timeout_s)`: ffmpeg reads the file itself."""
    from PIL import Image

    frame, incomplete = _poster_frame(payload[1], payload[0], payload[2])
    if len(frame) > decode.MAX_OUTPUT_BYTES:
        raise ValueError(f"poster frame of {len(frame):,} bytes is over the cap")
    image = Image.open(io.BytesIO(frame))
    if image.width * image.height > max_pixels:
        raise ValueError(f"{image.width}x{image.height} exceeds the {max_pixels:,}-pixel cap")
    image.load()
    # A frame ffmpeg had to scale records no dimensions rather than resampled ones.
    native = None if max(image.size) >= POSTER_EDGE else image.size
    return _derive(image, native, "poster:ffmpeg", incomplete)


def decode_raw(payload: bytes, max_pixels: int) -> dict:
    rgb, native, source = _raw_array(payload)
    height, width = rgb.shape[:2]
    if width * height > max_pixels:
        raise ValueError(f"{width}x{height} exceeds the {max_pixels:,}-pixel cap")
    return _derive(rgb, native, source, False)


def _open_still(blob: bytes, max_pixels: int):
    """`(image, native size, truncated)`, refusing an oversized one before it loads.

    `draft` has libjpeg scale while decoding, to no less than twice the substrate; it
    rewrites `size`, so the native one is read first, and is a no-op for other formats.
    """
    from PIL import Image, ImageFile

    def load():
        image = Image.open(io.BytesIO(blob))
        native = image.size
        if native[0] * native[1] > max_pixels:
            raise ValueError(f"{native[0]}x{native[1]} exceeds the {max_pixels:,}-pixel cap")
        image.draft("RGB", (SUBSTRATE_EDGE * 2, SUBSTRATE_EDGE * 2))
        image.load()
        return image, native

    try:
        return *load(), False
    except OSError:
        previous = ImageFile.LOAD_TRUNCATED_IMAGES
        ImageFile.LOAD_TRUNCATED_IMAGES = True
        try:
            return *load(), True
        finally:
            ImageFile.LOAD_TRUNCATED_IMAGES = previous


def decode_still(payload: bytes, max_pixels: int) -> dict:
    from PIL import ImageOps

    image, native, incomplete = _open_still(payload, max_pixels)
    image = ImageOps.exif_transpose(image) or image
    return _derive(image, native, "decode", incomplete)


# --- running them ------------------------------------------------------------


def run(
    items: list[Item],
    *,
    ffmpeg: str | None = None,
    workers: int = 4,
    readers: int = 2,
    timeout_s: float = DECODE_TIMEOUT_S,
) -> Iterator[tuple[Item, dict | None, str | None]]:
    """Decode every item in bounded workers, yielding `(item, result, error)`.

    Exactly one of `result` and `error` is None. Completion order within a kind. An item
    whose extension is not in `DECODABLE` is an error; `ffmpeg` is needed for video only.
    """
    groups = (
        ("decode_raw", decode.MAX_PIXELS, RAW_EXT),
        ("decode_still", STILL_MAX_PIXELS, STILL_EXT),
        ("decode_video", decode.MAX_PIXELS, VIDEO_EXT),
    )
    for item in items:
        if item.ext not in DECODABLE:
            yield item, None, f"no decoder for {item.ext or 'a file with no extension'}"
    for target, max_pixels, exts in groups:
        group = [item for item in items if item.ext in exts]
        if not group:
            continue
        with decode.BoundedPool(
            f"photolib.pipeline.derive:{target}",
            workers=min(workers, len(group)), timeout_s=timeout_s, max_pixels=max_pixels,
        ) as pool:

            def pump(indexed: tuple[int, Item], pool=pool, video=exts is VIDEO_EXT) -> None:
                """Must end in a submit or a deliver, or `results` waits for ever."""
                tid, item = indexed
                try:
                    if video:
                        pool.submit(tid, (item.source, ffmpeg, FFMPEG_TIMEOUT_S))
                    else:
                        pool.submit(tid, Path(item.source).read_bytes())
                except Exception as exc:
                    pool.deliver(tid, "error", f"{type(exc).__name__}: {exc}")

            with ThreadPoolExecutor(max(readers, 1)) as pumps:
                # Not drained: `submit` blocks on a full queue that only the loop
                # below empties.
                pumps.map(pump, enumerate(group))
                for tid, status, result in pool.results(len(group)):
                    if status == "ok":
                        yield group[tid], result, None
                    else:
                        yield group[tid], None, f"{status}: {result}" if result else status


# --- storing one result ------------------------------------------------------


def _feature_ver(existing: str | None, token: str) -> str:
    """Merge these features' versions into whatever the row already records."""
    try:
        current = json.loads(existing) if existing else {}
    except json.JSONDecodeError:
        current = {}
    current.update(
        phash=f"{features.PHASH_VER}/{token}",
        dhash=f"{features.DHASH_VER}/{token}",
        thumbhash=f"{features.THUMBHASH_VER}/{token}",
        quality=f"{features.QUALITY_VER}/{token}",
    )
    return json.dumps(current, sort_keys=True)


def _version(conn: sqlite3.Connection, sha256: str, token: str) -> str:
    row = conn.execute("SELECT feature_ver FROM file WHERE sha256 = ?", (sha256,)).fetchone()
    return _feature_ver(row[0] if row else None, token)


# Dimensions already measured are kept, and `dims_src` moves only with them. On the
# right-hand side of an UPDATE a bare column is its value before the update.
_UPDATE = """
UPDATE file SET phash = ?, dhash = ?, thumbhash = ?, quality = ?, feature_ver = ?,
                deriv_w = ?, deriv_h = ?, deriv_rot = 0,
                width = coalesce(width, ?), height = coalesce(height, ?),
                dims_src = CASE WHEN width IS NULL AND ? IS NOT NULL THEN 'decode'
                                ELSE dims_src END
WHERE sha256 = ?
"""


def save(
    conn: sqlite3.Connection, config: Config, sha256: str, result: dict, found: Reading
) -> None:
    """Place both derivatives, then update the existing `file` row.

    The substrate goes to `deriv_root`, beside the vault, and to `substrate_root`, where
    the website and `photolib.stacks` read it. Files first and row second, so a kill
    between them leaves `quality` NULL and the file is simply redone.
    """
    place(deriv_path(config.deriv_root, sha256), result["substrate"])
    place(substrate_path(config.substrate_root, sha256), result["substrate"])
    place(thumb_path(config.thumb_root, sha256), result["tile"])

    native_w, native_h = result["native_w"], result["native_h"]
    long_edge = found.long_edge or max(native_w or 0, native_h or 0) or None
    quality = {
        **result["quality"],
        **features.metadata_features(long_edge, found.software, found.edited),
    }
    quality["composite_quality"] = features.composite_quality(quality)
    conn.execute(
        _UPDATE,
        (
            result["phash"], result["dhash"], result["thumbhash"],
            json.dumps(quality, sort_keys=True),
            _version(conn, sha256, f"deriv{SUBSTRATE_EDGE}:{result['source']}"),
            result["deriv_w"], result["deriv_h"],
            native_w, native_h, native_w,
            sha256,
        ),
    )


def save_error(conn: sqlite3.Connection, sha256: str, message: str) -> None:
    """Record a decode that failed, so NULL goes on meaning "not attempted"."""
    conn.execute(
        "UPDATE file SET quality = ?, feature_ver = ? WHERE sha256 = ?",
        (json.dumps({"error": message}), _version(conn, sha256, "none"), sha256),
    )
