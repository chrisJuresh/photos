"""A photograph as the four AVIFs the hosted site shows, made from its 1536px preview.

`encode` keeps no state, starts no threads and writes nothing, so `photolib.publish` runs it
in as many processes as it likes. The output is the pixels alone: no EXIF, place or profile.

The qualities were measured on the owner's photographs with SSIMULACRA2 against the same
pixels before encoding. They are fixed, not chosen for each picture.
"""

from __future__ import annotations

import io

# Long edge in pixels to AVIF quality.
QUALITY = {
    160: 50,  # only a sliver shows, behind a stack's cover, so it is only as good as that needs
    384: 70,  # a grid tile
    768: 70,  # a large grid tile on a 3x screen
    1536: 72,  # full screen, and zoomed into until `photolib.fullsize` is in, so the strictest
}

SPEED = 6  # 4 takes about seven times as long to save 8%
TUNE = "iq"  # libaom's tuning for still pictures, named so that a new default changes nothing


def encode(substrate: bytes) -> dict[int, bytes]:
    """AVIF bytes by long edge. A photograph smaller than an edge keeps its own size."""
    from PIL import Image

    with Image.open(io.BytesIO(substrate)) as opened:
        picture = srgb(opened)
    pictures = {}
    for edge, quality in QUALITY.items():
        resized = picture.copy()
        resized.thumbnail((edge, edge), Image.Resampling.LANCZOS)  # never enlarges
        pictures[edge] = avif(resized, quality)
    return pictures


def avif(picture, quality: int, speed: int = SPEED) -> bytes:
    out = io.BytesIO()
    picture.save(
        out,
        "AVIF",
        quality=quality,
        speed=speed,
        max_threads=1,
        advanced={"tune": TUNE},
        icc_profile=None,
        exif=b"",
        xmp=b"",
    )
    return out.getvalue()


def srgb(picture):
    """RGB pixels in sRGB. No preview carried a profile when this was written."""
    from PIL import ImageCms

    profile = picture.info.get("icc_profile")
    if not profile:
        return picture.convert("RGB")
    return ImageCms.profileToProfile(
        picture,
        ImageCms.ImageCmsProfile(io.BytesIO(profile)),
        ImageCms.createProfile("sRGB"),
        outputMode="RGB",
    )
