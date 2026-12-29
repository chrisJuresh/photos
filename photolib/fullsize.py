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

# A RAW is developed to look as the camera's own preview does, which every other size of it is made
# from. All of this was measured against the camera's JPEGs of photographs that have both.
MATCHES = 60  # points in common, and fewer say nothing about the lens
MAX_OFF = 1.5  # preview pixels between the two, at the median
CLEAN = 1.4  # how hard its grain is smoothed, as a share of how much there is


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

    # Of LibRaw's methods, DCB came closest to what the camera makes of the same RAW.
    how = {"use_camera_wb": True, "demosaic_algorithm": rawpy.DemosaicAlgorithm.DCB}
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
            return Image.fromarray(raw.postprocess(output_bps=8, **how))  # with the colours of its 1536px one
        rgb = raw.postprocess(output_bps=16, no_auto_bright=True, user_flip=0, **how)
    fitted = fit(rgb, np.asarray(preview))
    return derive._apply_flip(preview if fitted is None else Image.fromarray(fitted), flip)


def fit(rgb, preview):
    """16-bit `rgb` as the camera would have finished it, or None if it cannot be lined up with `preview`.

    The camera straightens what its lens bends and LibRaw does not, which is up to 20 pixels
    at a corner: the picture would move as the larger one came in. Its colours are its own too.
    """
    import cv2

    cv2.setNumThreads(1)  # `publish` runs one of these on each core already
    found = _bend(rgb, preview)
    return None if found is None else _finish(_toned(_straight(rgb, preview, found), preview), preview)


def _bend(rgb, preview):
    """Where `rgb` has each part of `preview`: `here = there * (a + b r^2 + c r^4) + shift`, or None."""
    import cv2
    import numpy as np

    height, width = preview.shape[:2]
    centre, radius = np.array([width / 2, height / 2]), np.hypot(width, height) / 2
    small = _toned(cv2.resize(rgb, (width, height), interpolation=cv2.INTER_AREA), preview)

    # The second asks for fainter marks, for a photograph of little but sky or wall.
    for most, faintest in ((3000, 0.04), (8000, 0.01)):
        finder = cv2.SIFT_create(most, contrastThreshold=faintest)
        (from_, said), (to, wanted) = (
            finder.detectAndCompute(
                cv2.createCLAHE(3, (8, 8)).apply(cv2.cvtColor(picture, cv2.COLOR_RGB2GRAY)), None)
            for picture in (small, preview))
        if said is None or wanted is None or min(len(said), len(wanted)) < MATCHES:
            continue
        pairs = [a for a, b in cv2.BFMatcher().knnMatch(said, wanted, k=2) if a.distance < 0.7 * b.distance]
        if len(pairs) < MATCHES:
            continue
        here = (np.array([from_[pair.queryIdx].pt for pair in pairs]) - centre) / radius
        there = (np.array([to[pair.trainIdx].pt for pair in pairs]) - centre) / radius
        found = _least_squares(here, there, radius)
        if found is not None:
            return found
    return None


def _least_squares(here, there, radius):
    import numpy as np

    r2 = (there**2).sum(1, keepdims=True)
    terms = np.zeros((2 * len(there), 5))
    terms[:, :3] = np.stack([there, there * r2, there * r2**2], 2).reshape(-1, 3)
    terms[0::2, 3] = terms[1::2, 4] = 1
    good = np.linalg.norm(here - there, axis=1) * radius < 60
    for _ in range(8):  # leaving out what disagrees
        if good.sum() < MATCHES:
            return None
        rows = np.repeat(good, 2)
        found = np.linalg.lstsq(terms[rows], here.reshape(-1)[rows], rcond=None)[0]
        off = np.linalg.norm((terms @ found).reshape(-1, 2) - here, axis=1) * radius
        middling = np.median(off[good])
        good = off < max(1.0, 2.5 * middling)
    return found if middling <= MAX_OFF else None


def _straight(rgb, preview, found):
    """`rgb` with the lens corrected, in the shape of `preview`."""
    import cv2
    import numpy as np

    height, width = preview.shape[:2]
    centre, radius = (width / 2, height / 2), np.hypot(width, height) / 2
    scale = rgb.shape[1] / width
    down, right = np.mgrid[0 : round(height * scale), 0 : rgb.shape[1]].astype(np.float32)
    right = ((right + 0.5) / scale - 0.5 - centre[0]) / radius
    down = ((down + 0.5) / scale - 0.5 - centre[1]) / radius
    r2 = right**2 + down**2
    bend = found[0] + r2 * (found[1] + r2 * found[2])
    across = ((right * bend + found[3]) * radius + centre[0] + 0.5) * scale - 0.5
    along = ((down * bend + found[4]) * radius + centre[1] + 0.5) * (rgb.shape[0] / height) - 0.5
    return cv2.remap(rgb, across.astype(np.float32), along.astype(np.float32), cv2.INTER_LANCZOS4,
                     borderMode=cv2.BORDER_REPLICATE)


def _toned(rgb, preview):
    """16-bit `rgb` in 8, with as many pixels of each brightness, in each colour, as `preview` has."""
    import cv2
    import numpy as np

    small = cv2.resize(rgb, preview.shape[1::-1], interpolation=cv2.INTER_AREA)
    out = np.empty(rgb.shape, np.uint8)
    for colour in range(3):
        have = np.bincount(small[..., colour].ravel() >> 4, minlength=4096)
        want = np.bincount(preview[..., colour].ravel(), minlength=256)
        # Halfway up each step. The sliver on each keeps what `np.interp` reads rising.
        steps = np.cumsum(want) - want / 2 + np.arange(256) * 1e-3
        curve = np.interp(np.cumsum(have) - have / 2, steps, np.arange(256)).astype(np.float32)
        curve = cv2.GaussianBlur(curve.reshape(1, -1), (0, 0), 6).ravel()
        out[..., colour] = (curve + 0.5).astype(np.uint8)[rgb[..., colour] >> 4]
    return out


def _finish(rgb, preview):
    """The fine detail of `rgb` over the colour and light of `preview`.

    No curve gives a night photograph the camera's colours, and all the RAW has that the
    preview lacks is detail smaller than its pixels.
    """
    import cv2
    import numpy as np

    size = rgb.shape[1::-1]
    light = cv2.cvtColor(rgb, cv2.COLOR_RGB2YCrCb)[..., 0]
    grain = np.median(np.abs(cv2.Laplacian(light.astype(np.float32), cv2.CV_32F))) / 0.6745 / 20**0.5
    light = cv2.fastNlMeansDenoising(light, None, h=max(1.0, float(CLEAN * grain)), templateWindowSize=5,
                                     searchWindowSize=11).astype(np.float32)
    theirs = cv2.cvtColor(preview, cv2.COLOR_RGB2YCrCb).astype(np.float32)
    theirs[..., 0] -= cv2.resize(light, preview.shape[1::-1], interpolation=cv2.INTER_AREA)
    out = cv2.resize(theirs, size, interpolation=cv2.INTER_CUBIC)
    out[..., 0] += light
    return cv2.cvtColor(np.clip(out + 0.5, 0, 255).astype(np.uint8), cv2.COLOR_YCrCb2RGB)
