"""A photograph at its own size, for zooming into: one AVIF for each, encrypted.

`photolib.publish` makes them, from the originals, into `full_root`, and sends them. Both
websites show the same file: `photolib.hosted` with the key from a password, `photolib.grid`
with the one on this computer. There are none of a video, or of a photograph whose 1536px
picture is as large as it is.

It comes from the JPEG wherever there is one, and from a RAW only when that is all there is.
"""

from __future__ import annotations

import io
import sqlite3
from pathlib import Path

from photolib import sealed

SHORT = 16  # hex characters of a sha256 that name a photograph on the site
FULL = "full"  # where the other pictures of a photograph have their long edge
QUALITY = 70  # measured with the owner's photographs: about 1.1 MB for 15 megapixels
SPEED = 8  # 6 takes three times as long to save 4%
MAX_PIXELS = 64_000_000  # four stitched panoramas are larger, and a browser may not open them

# A RAW is developed to look as the camera's own preview does, which every other size of it is made from.
MATCHES = 60  # points in common, and fewer say nothing about the lens
MAX_OFF = 1.5  # preview pixels between the two, at the median


def sources(conn: sqlite3.Connection, larger_than: int) -> dict[str, str]:
    """`{photograph: vault_relpath}` of what each is made from."""
    rows = conn.execute(
        "SELECT p.rep_sha256, f.vault_relpath, max(f.width, f.height) FROM photo p"
        " JOIN file r ON r.sha256 = p.rep_sha256"
        " JOIN photo_member m ON m.photo_id = p.id JOIN file f ON f.sha256 = m.sha256"
        " WHERE f.vault_relpath IS NOT NULL AND r.kind IN ('image', 'raw_image')"
        " AND (f.sha256 = r.sha256 OR (r.kind = 'raw_image' AND f.kind = 'image'))"
        # The last of a photograph's rows is the one kept.
        " ORDER BY p.id, f.kind = 'image', f.width * f.height, f.sha256"
    )
    found = {sha: (relpath, edge or 0) for sha, relpath, edge in rows}
    return {sha: relpath for sha, (relpath, edge) in found.items() if edge > larger_than}


def read(root: Path, key: bytes, sha: str) -> bytes | None:
    """The AVIF, or None where there is none."""
    name = sealed.picture_name(key, sha[:SHORT], FULL)
    try:
        return sealed.unseal(key, name, (root / name).read_bytes())
    except FileNotFoundError:
        return None


def encode(path: Path) -> bytes:
    """The pixels alone: no EXIF, place or profile."""
    from photolib import webpics

    picture = webpics.srgb(_developed(path) if path.suffix.lower() in (".rw2", ".dng", ".arw") else _still(path))
    if (pixels := picture.width * picture.height) > MAX_PIXELS:
        by = (MAX_PIXELS / pixels) ** 0.5
        picture = picture.resize((int(picture.width * by), int(picture.height * by)))
    return webpics.avif(picture, QUALITY, SPEED)


def _still(path: Path):
    from PIL import Image, ImageFile, ImageOps

    ImageFile.LOAD_TRUNCATED_IMAGES = True  # as `derive` did, for the few that were cut short
    with Image.open(path) as image:
        return ImageOps.exif_transpose(image)


def _developed(path: Path):
    import numpy as np
    import rawpy
    from PIL import Image

    from photolib.pipeline import derive

    with rawpy.imread(io.BytesIO(path.read_bytes())) as raw:
        flip = raw.sizes.flip
        try:
            thumb = raw.extract_thumb()
        except (rawpy.LibRawError, AttributeError, ValueError):
            thumb = None
        preview = None
        if thumb is not None and thumb.format == rawpy.ThumbFormat.JPEG:
            preview = Image.open(io.BytesIO(thumb.data)).convert("RGB")
        if preview is None or max(preview.size) < derive.RAW_PREVIEW_MIN_EDGE:
            return Image.fromarray(raw.postprocess(use_camera_wb=True, output_bps=8))  # as its 1536px one was
        rgb = raw.postprocess(use_camera_wb=True, output_bps=8, user_flip=0)
    fitted = fit(rgb, np.asarray(preview))
    return derive._apply_flip(preview if fitted is None else Image.fromarray(fitted), flip)


def fit(rgb, preview):
    """`rgb` with the lens corrected and the colours of `preview`, or None if they cannot be lined up.

    The camera straightens what its lens bends and LibRaw does not, which is up to 20 pixels
    at a corner: the picture would move as the larger one came in.
    """
    import cv2
    import numpy as np

    cv2.setNumThreads(1)  # `publish` runs one of these on each core already
    height, width = preview.shape[:2]
    across, scale = rgb.shape[1], rgb.shape[1] / width
    centre, radius = np.array([width / 2, height / 2]), np.hypot(width, height) / 2

    def points(picture):
        grey = cv2.createCLAHE(3, (8, 8)).apply(cv2.cvtColor(picture, cv2.COLOR_RGB2GRAY))
        return cv2.SIFT_create(3000).detectAndCompute(grey, None)

    small = cv2.resize(rgb, (width, height), interpolation=cv2.INTER_AREA)
    (from_, said), (to, wanted) = points(small), points(preview)
    if said is None or wanted is None or min(len(said), len(wanted)) < MATCHES:
        return None
    pairs = [a for a, b in cv2.BFMatcher().knnMatch(said, wanted, k=2) if a.distance < 0.7 * b.distance]
    if len(pairs) < MATCHES:
        return None
    here = (np.array([from_[pair.queryIdx].pt for pair in pairs]) - centre) / radius
    there = (np.array([to[pair.trainIdx].pt for pair in pairs]) - centre) / radius

    # here = there * (a + b r^2 + c r^4) + shift, by least squares, leaving out what disagrees.
    r2 = (there**2).sum(1, keepdims=True)
    terms = np.zeros((2 * len(there), 5))
    terms[:, :3] = np.stack([there, there * r2, there * r2**2], 2).reshape(-1, 3)
    terms[0::2, 3] = terms[1::2, 4] = 1
    good = np.linalg.norm(here - there, axis=1) * radius < 60
    for _ in range(8):
        if good.sum() < MATCHES:
            return None
        rows = np.repeat(good, 2)
        found = np.linalg.lstsq(terms[rows], here.reshape(-1)[rows], rcond=None)[0]
        off = np.linalg.norm((terms @ found).reshape(-1, 2) - here, axis=1) * radius
        middling = np.median(off[good])
        good = off < max(1.0, 2.5 * middling)
    if middling > MAX_OFF:
        return None

    down, right = np.mgrid[0 : rgb.shape[0], 0:across].astype(np.float32)
    right = (right / scale - centre[0]) / radius
    down = (down / scale - centre[1]) / radius
    r2 = right**2 + down**2
    bend = found[0] + r2 * (found[1] + r2 * found[2])
    out = cv2.remap(
        rgb,
        (((right * bend + found[3]) * radius + centre[0]) * scale).astype(np.float32),
        (((down * bend + found[4]) * radius + centre[1]) * scale).astype(np.float32),
        cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE,
    )
    # And as many pixels of each brightness, in each colour, as the preview has.
    small = cv2.resize(out, (width, height), interpolation=cv2.INTER_AREA)
    for colour in range(3):
        have, want = (np.cumsum(np.bincount(one[..., colour].ravel(), minlength=256)) for one in (small, preview))
        curve = np.interp(have, want, np.arange(256)).round().astype(np.uint8)
        out[..., colour] = curve[out[..., colour]]
    return out
