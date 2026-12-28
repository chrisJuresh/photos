"""The decoders, the two derivatives and the row they update, against synthetic media.

The video comes from ffmpeg's `testsrc` and the stills are drawn here. No camera RAW file is
shipped, so of the raw path only `_apply_flip` is exercised.
"""

from __future__ import annotations

import io
import json
import shutil
import subprocess
from pathlib import Path

import numpy as np
import pytest
from PIL import Image

from photolib.config import Config, substrate_path, thumb_path
from photolib.pipeline import decode, derive
from photolib.pipeline.exif import Reading
from photolib.pipeline.store import deriv_path

FFMPEG = shutil.which("ffmpeg")
needs_ffmpeg = pytest.mark.skipif(FFMPEG is None, reason="ffmpeg is not on PATH")


# --- material ----------------------------------------------------------------


def card(width: int = 900, height: int = 600) -> Image.Image:
    """A frame no rotation of which resembles any other, so an orientation mistake cannot pass."""
    y, x = np.mgrid[0:height, 0:width]
    base = 40 + 90 * (x / width) + 50 * (y / height)
    base[: height // 3, : width // 3] = 250
    base[2 * height // 3 :, : width // 4] = 5
    array = np.repeat(base[:, :, None], 3, axis=2).astype(np.uint8)
    array[:, :, 1] = np.clip(array[:, :, 1] * 0.7, 0, 255)
    return Image.fromarray(array)


def jpeg(image: Image.Image, **save) -> bytes:
    out = io.BytesIO()
    image.save(out, format="JPEG", quality=92, **save)
    return out.getvalue()


def brightest_quadrant(image: Image.Image) -> str:
    array = np.asarray(image.convert("L"), dtype=np.float64)
    height, width = array.shape
    means = {
        "tl": array[: height // 2, : width // 2].mean(),
        "tr": array[: height // 2, width // 2 :].mean(),
        "bl": array[height // 2 :, : width // 2].mean(),
        "br": array[height // 2 :, width // 2 :].mean(),
    }
    return max(means, key=means.get)


@pytest.fixture
def config(tmp_path: Path, migrated: tuple[Path, Path]) -> Config:
    return Config(
        photos_root=tmp_path / "photos",
        restic_repo=tmp_path / "restic",
        mediavault_root=tmp_path / "MediaVault",
        mediavault_manifest_db=tmp_path / "MediaVault" / "state" / "manifest.sqlite3",
        vault_root=tmp_path / "vault",
        staging_root=tmp_path / "vault" / ".staging",
        deriv_root=tmp_path / "vault" / "deriv",
        meta_root=tmp_path / "vault" / "meta",
        thumb_root=tmp_path / "thumb",
        substrate_root=tmp_path / "substrate",
        days_root=tmp_path / "days",
        backup_target="unused:/backup",
        hosted_target="unused:/hosted/data",
        catalog_db=migrated[0],
        state_db=migrated[1],
        backup_root=tmp_path / "backups",
        reveal_root=tmp_path / "MediaVault" / "objects",
        restic_password_command="true",
    )


def make_video(path: Path, *, size: str = "320x240", seconds: int = 2) -> Path:
    path.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [FFMPEG, "-nostdin", "-hide_banner", "-loglevel", "error", "-y",
         "-f", "lavfi", "-i", f"testsrc=duration={seconds}:size={size}:rate=10",
         "-pix_fmt", "yuv420p", str(path)],
        check=True, capture_output=True,
        stdin=subprocess.DEVNULL,  # never inherit this process's stdin -- see `_poster_frame`
    )
    return path


def insert_file(conn, sha256: str, ext: str = ".jpg") -> None:
    conn.execute(
        "INSERT INTO file (sha256, size, ext, kind, state, feature_ver)"
        " VALUES (?, 10, ?, 'image', 'read', '{}')",
        (sha256, ext),
    )


# --- the substrate and the tile ----------------------------------------------


def test_one_decode_produces_every_output():
    result = derive.decode_still(jpeg(card(3000, 2000)), derive.STILL_MAX_PIXELS)

    substrate = Image.open(io.BytesIO(result["substrate"]))
    tile = Image.open(io.BytesIO(result["tile"]))
    assert substrate.format == "WEBP" and tile.format == "WEBP"
    assert max(substrate.size) == derive.SUBSTRATE_EDGE
    assert max(tile.size) == derive.GRID_EDGE
    assert substrate.size == (result["deriv_w"], result["deriv_h"])
    # The native dimensions are the source's, not the substrate's.
    assert (result["native_w"], result["native_h"]) == (3000, 2000)
    assert isinstance(result["phash"], int) and isinstance(result["dhash"], int)
    assert isinstance(result["thumbhash"], bytes) and result["thumbhash"]
    assert result["quality"]["sharpness"] > 0
    assert result["quality"]["incomplete_decode"] == 0


def test_a_small_frame_is_never_upscaled():
    result = derive.decode_still(jpeg(card(200, 150)), derive.STILL_MAX_PIXELS)
    assert (result["deriv_w"], result["deriv_h"]) == (200, 150)
    assert Image.open(io.BytesIO(result["tile"])).size == (200, 150)


def test_exif_orientation_is_applied_before_anything_is_measured():
    """A JPEG carrying orientation 6 is stored turned and must come back upright.

    Measured by where the bright corner lands, not by the aspect: orientations 2,
    3 and 4 leave the aspect alone, so an aspect assertion would pass on a file
    that was never turned at all.
    """
    upright = card(900, 600)
    # Orientation 6 is undone by ROTATE_270, so the stored pixels are the
    # upright frame turned the other way.
    stored = upright.transpose(Image.ROTATE_90)
    exif = Image.Exif()
    exif[0x0112] = 6
    payload = jpeg(stored, exif=exif)

    result = derive.decode_still(payload, derive.STILL_MAX_PIXELS)
    substrate = Image.open(io.BytesIO(result["substrate"]))
    assert substrate.width > substrate.height
    assert brightest_quadrant(substrate) == brightest_quadrant(upright)
    # The grid lays tiles out by these, so they have to be the upright ones.
    assert (result["native_w"], result["native_h"]) == (900, 600)


def test_a_truncated_still_is_decoded_and_flagged():
    payload = jpeg(card(900, 600))
    result = derive.decode_still(payload[: len(payload) // 2], derive.STILL_MAX_PIXELS)
    assert result["quality"]["incomplete_decode"] == 1
    assert result["substrate"]


def test_an_oversized_still_is_refused_before_its_pixels_load():
    with pytest.raises(ValueError, match="exceeds the"):
        derive._open_still(jpeg(card(900, 600)), 1000)


# --- video -------------------------------------------------------------------


@needs_ffmpeg
def test_a_poster_frame_becomes_a_substrate_and_a_tile(tmp_path: Path):
    path = make_video(tmp_path / "clip.mp4")
    result = derive.decode_video((str(path), FFMPEG, 30.0), decode.MAX_PIXELS)

    assert (result["native_w"], result["native_h"]) == (320, 240)
    assert result["source"] == "poster:ffmpeg"
    assert Image.open(io.BytesIO(result["substrate"])).size == (320, 240)
    assert max(Image.open(io.BytesIO(result["tile"])).size) <= derive.GRID_EDGE
    assert result["quality"]["sharpness"] > 0


@needs_ffmpeg
def test_a_video_larger_than_the_poster_bound_is_scaled_and_records_no_dimensions(tmp_path):
    """Above POSTER_EDGE the frame is no longer the source's own size, so it
    contributes no `width`/`height` rather than a resampled pair passed off as
    native."""
    path = make_video(tmp_path / "big.mp4", size="3200x1800", seconds=1)
    result = derive.decode_video((str(path), FFMPEG, 60.0), decode.MAX_PIXELS)
    assert result["native_w"] is None and result["native_h"] is None
    assert max(Image.open(io.BytesIO(result["substrate"])).size) == derive.SUBSTRATE_EDGE


@needs_ffmpeg
def test_scale_precedes_thumbnail_so_the_filter_buffer_is_bounded(tmp_path: Path):
    """`thumbnail` buffers every frame it considers, so 4K sources overran the memory cap."""
    seen: dict[str, list] = {}
    real = subprocess.run

    def spy(command, **kwargs):
        seen["command"] = command
        return real(command, **kwargs)

    path = make_video(tmp_path / "clip.mp4")
    subprocess.run = spy
    try:
        derive._poster_frame(FFMPEG, str(path), 30.0)
    finally:
        subprocess.run = real

    graph = seen["command"][seen["command"].index("-vf") + 1]
    assert graph.index("scale") < graph.index("thumbnail")
    assert f"thumbnail={derive.POSTER_FRAMES}" in graph
    assert str(derive.POSTER_EDGE) in graph


@needs_ffmpeg
def test_the_poster_spawn_never_inherits_this_process_stdin(tmp_path: Path):
    """In a process with no console that is an invalid handle, and the spawn fails."""
    seen: dict[str, object] = {}
    real = subprocess.run

    def spy(command, **kwargs):
        seen.update(kwargs)
        return real(command, **kwargs)

    path = make_video(tmp_path / "clip.mp4")
    subprocess.run = spy
    try:
        derive._poster_frame(FFMPEG, str(path), 30.0)
    finally:
        subprocess.run = real

    assert seen["stdin"] == subprocess.DEVNULL


@needs_ffmpeg
def test_a_video_that_is_not_a_video_raises_rather_than_hanging(tmp_path: Path):
    path = tmp_path / "notreally.mts"
    path.write_bytes(b"export * from './set.mjs';\n")  # a TypeScript module, not a transport stream
    with pytest.raises(ValueError, match="produced no frame"):
        derive._poster_frame(FFMPEG, str(path), 30.0)


# --- raw ---------------------------------------------------------------------


def test_the_raw_flip_codes_turn_the_preview_the_way_libraw_means():
    upright = card(900, 600)
    for flip, inverse in ((3, Image.ROTATE_180), (5, Image.ROTATE_90), (6, Image.ROTATE_270)):
        stored = upright.transpose(inverse)
        assert brightest_quadrant(derive._apply_flip(stored, flip)) == brightest_quadrant(upright)
    # 0 is upright, and an unknown code is left alone rather than guessed at.
    assert derive._apply_flip(upright, 0) is upright
    assert derive._apply_flip(upright, 9) is upright


# --- running and storing ------------------------------------------------------


def test_run_answers_for_every_item(tmp_path: Path):
    good = tmp_path / "good.jpg"
    good.write_bytes(jpeg(card()))
    bad = tmp_path / "bad.jpg"
    bad.write_bytes(b"not a picture")
    items = [
        derive.Item("a" * 64, ".jpg", str(good)),
        derive.Item("b" * 64, ".jpg", str(bad)),
        derive.Item("c" * 64, ".jpg", str(tmp_path / "missing.jpg")),
        derive.Item("d" * 64, ".svg", str(good)),
    ]
    got = {item.sha256[0]: (result, error) for item, result, error in derive.run(items, workers=1)}

    assert set(got) == set("abcd")
    assert got["a"][0]["deriv_w"] == 900 and got["a"][1] is None
    assert got["b"][0] is None and "UnidentifiedImageError" in got["b"][1]
    assert "FileNotFoundError" in got["c"][1]
    assert got["d"][1] == "no decoder for .svg"


def test_a_saved_result_is_two_derivatives_and_one_row(conn, config: Config):
    sha = "a" * 64
    insert_file(conn, sha)
    result = derive.decode_still(jpeg(card(3000, 2000)), derive.STILL_MAX_PIXELS)
    derive.save(conn, config, sha, result, Reading(software="Adobe Photoshop 25.0"))

    assert deriv_path(config.deriv_root, sha).read_bytes() == result["substrate"]
    assert substrate_path(config.substrate_root, sha).read_bytes() == result["substrate"]
    assert thumb_path(config.thumb_root, sha).read_bytes() == result["tile"]
    row = conn.execute(
        "SELECT phash, dhash, thumbhash, quality, feature_ver, deriv_w, deriv_h, deriv_rot,"
        " width, height, dims_src FROM file WHERE sha256 = ?", (sha,)
    ).fetchone()
    assert row[:3] == (result["phash"], result["dhash"], result["thumbhash"])
    quality = json.loads(row[3])
    assert quality["edit_likelihood"] == 1.0
    assert quality["resolution_class"] == "large"  # the native long edge, not the substrate's
    assert "composite_quality" in quality
    versions = json.loads(row[4])
    assert set(versions) == {"phash", "dhash", "thumbhash", "quality"}
    assert versions["quality"].endswith("/deriv1536:decode")
    assert row[5:] == (1536, 1024, 0, 3000, 2000, "decode")


def test_existing_dimensions_are_never_overwritten(conn, config: Config):
    sha = "b" * 64
    insert_file(conn, sha)
    conn.execute(
        "UPDATE file SET width = 111, height = 222, dims_src = 'header' WHERE sha256 = ?", (sha,)
    )
    result = derive.decode_still(jpeg(card()), derive.STILL_MAX_PIXELS)
    derive.save(conn, config, sha, result, Reading())
    assert conn.execute(
        "SELECT width, height, dims_src FROM file WHERE sha256 = ?", (sha,)
    ).fetchone() == (111, 222, "header")


def test_a_failure_is_recorded_rather_than_left_null(conn):
    sha = "c" * 64
    insert_file(conn, sha)
    derive.save_error(conn, sha, "error: no")
    quality = conn.execute("SELECT quality FROM file WHERE sha256 = ?", (sha,)).fetchone()[0]
    assert json.loads(quality) == {"error": "error: no"}


def test_feature_ver_merges_rather_than_replaces():
    merged = json.loads(derive._feature_ver(json.dumps({"meta": "adopted-v1"}), "deriv1536:decode"))
    assert merged["meta"] == "adopted-v1"
    assert merged["phash"].endswith("/deriv1536:decode")
