"""What was made from what. Pictures here are drawn, and no model is loaded."""

from __future__ import annotations

import numpy as np
import pytest
from import_media import picture
from PIL import Image, ImageOps

from photolib import edits, looks
from photolib.config import substrate_path

SIZE = (1536, 1024)


def drawn(seed: int, **how) -> Image.Image:
    """A hillside with stones on it, so that there is detail to go by."""
    image = picture(seed, **how).resize(SIZE)
    rng = np.random.default_rng(seed)
    pixels = np.asarray(image).copy()
    for _ in range(260):
        x, y, size = rng.integers(0, SIZE[0] - 60), rng.integers(0, SIZE[1] - 60), rng.integers(12, 60)
        pixels[y:y + size, x:x + size] = rng.integers(0, 255, 3)
    return Image.fromarray(pixels)


def framed(image: Image.Image) -> Image.Image:
    return ImageOps.expand(image.resize((image.width * 3 // 4, image.height * 3 // 4)), 150, "white")


def grey(image: Image.Image) -> Image.Image:
    """Black and white, darker, and cropped."""
    return ImageOps.grayscale(image).point(lambda v: v * 0.7).convert("RGB").crop((200, 100, 1400, 900))


@pytest.mark.parametrize("ext, camera, by_editor, path, made", [
    (".jpg", "NEX-5N", False, r"G:\photos\DCIM\DSC00079.JPG", False),
    (".jpg", "SM-A528B", False, r"G:\photos\Camera\20231124_182032.jpg", False),
    (".jpg", "SM-A528B", False, r"G:\photos\Camera\20181227_165922_005.jpg", False),
    (".jpg", "NEX-5N", False, r"G:\photos\credits\DSC00079.JPG", False),
    (".jpg", "NEX-5N", False, r"G:\photos\edited\DSC00079.JPG", True),
    (".jpg", "NEX-5N", True, r"G:\photos\DCIM\DSC00079.JPG", True),
    (".jpg", "SM-A528B", False, r"G:\photos\20180801_090113-01.jpeg", True),
    (".jpg", "NEX-5N", False, r"G:\photos\Snapseed\a.jpg", True),
    (".jpg", None, False, r"G:\photos\a.jpg", True),
    (".rw2", None, False, r"G:\photos\edited\P1160816-2.RW2", False),
])
def test_what_has_a_sign_of_having_been_made(ext, camera, by_editor, path, made):
    assert edits.is_made(ext, camera, by_editor, [path]) is made


def test_a_white_frame_is_found_and_a_white_sky_is_not_one():
    shot = np.full((200, 300, 3), 120, np.uint8)
    assert edits.frame(shot) is None
    sky = shot.copy()
    sky[:60] = 255
    assert edits.frame(sky) is None
    inside = np.full((240, 340, 3), 255, np.uint8)
    inside[20:220, 20:320] = 120
    assert edits.frame(inside) == (22, 218, 22, 318)
    assert edits.frame(np.full((200, 300, 3), 255, np.uint8)) is None


def test_the_same_shot_agrees_and_another_does_not():
    shot = drawn(1)
    seen = edits.points(np.asarray(shot.resize((384, 256))))
    changed = edits.points(np.asarray(grey(shot).resize((384, 256))))
    other = edits.points(np.asarray(drawn(2).resize((384, 256))))
    assert edits.agreement(changed, seen) > edits.AGREE
    assert edits.agreement(other, seen) < edits.AGREE


@pytest.fixture
def library(conn, tmp_path):
    """Adds a picture to a library, with a vector that is the picture shrunk."""
    def add(name: str, image: Image.Image, when: str, path: str, camera: str | None = "NEX-5N") -> None:
        file = substrate_path(tmp_path, name)
        file.parent.mkdir(parents=True, exist_ok=True)
        image.save(file, "WEBP", quality=90)
        conn.execute("INSERT INTO file (sha256, size, ext, kind, camera, state, feature_ver)"
                     " VALUES (?, 1, '.jpg', 'image', ?, 'published', '{}')", (name, camera))
        conn.execute("INSERT INTO photo (rep_sha256, sort_key) VALUES (?, ?)", (name, when))
        conn.execute("INSERT INTO origin (path, root, ext, size, sha256, seen_at)"
                     " VALUES (?, 'r', '.jpg', 1, ?, '')", (path, name))
        frame = looks.preprocess(np.asarray(image))
        conn.execute("INSERT INTO fingerprint VALUES (?, ?, ?, ?)",
                     (looks.MODEL, looks.MODEL_VERSION, name, encode(frame[None])[0].tobytes()))

    def fill() -> int:
        return edits.fill(conn, tmp_path, encoder=lambda: encode)

    return add, fill


def encode(batch: np.ndarray) -> np.ndarray:
    grey = np.abs(batch.mean(axis=1).reshape(len(batch), 14, 16, 14, 16).mean(axis=(2, 4)).reshape(len(batch), -1))
    vectors = np.tile(grey, 2)[:, :384].astype("<f4")
    vectors = np.pad(vectors, ((0, 0), (0, 384 - vectors.shape[1])))
    return vectors / np.linalg.norm(vectors, axis=1, keepdims=True)


A, B, C, D, E = (letter * 64 for letter in "abcde")


def test_an_edit_and_a_framed_copy_find_their_original_on_any_day(conn, library):
    add, fill = library
    shot = drawn(1)
    add(A, shot, "2019-05-01T10:00:00", r"G:\DCIM\DSC00001.JPG")
    add(B, drawn(2), "2019-05-01T10:00:02", r"G:\DCIM\DSC00002.JPG")
    add(C, grey(shot), "2022-01-01T10:00:00", r"G:\Snapseed\DSC00001-01.jpeg")
    add(D, framed(grey(shot)), "2023-01-01T10:00:00", r"G:\Instagram\1.jpg", camera=None)
    add(E, drawn(3), "2023-01-02T10:00:00", r"G:\Instagram\2.jpg", camera=None)
    assert fill() == 2
    assert edits.read(conn) == {C: A, D: A, E: None}
    assert dict(conn.execute("SELECT sha256, made FROM edit")) == {A: 0, B: 0, C: 1, D: 2, E: 1}


def test_the_next_frame_of_a_burst_is_not_an_edit(conn, library):
    add, fill = library
    add(A, drawn(1), "2019-05-01T10:00:00", r"G:\DCIM\DSC00001.JPG")
    add(B, drawn(1), "2019-05-01T10:00:00", r"G:\DCIM\DSC00002.JPG")
    assert fill() == 0 and edits.read(conn) == {}


def test_an_original_that_comes_later_is_found_and_one_that_goes_is_forgotten(conn, library):
    add, fill = library
    shot = drawn(1)
    add(C, framed(shot), "2022-01-01T10:00:00", r"G:\border\1.jpg", camera=None)
    assert fill() == 0 and edits.read(conn) == {C: None}
    add(A, shot, "2019-05-01T10:00:00", r"G:\DCIM\DSC00001.JPG")
    assert fill() == 1 and edits.read(conn) == {C: A}
    assert fill() == 0
    conn.execute("DELETE FROM photo WHERE rep_sha256 = ?", (A,))
    assert fill() == 0 and edits.read(conn) == {C: None}


def test_an_edit_of_an_edit_goes_to_the_first(conn):
    conn.executemany("INSERT INTO edit VALUES (?, ?, ?, ?)", [
        (A, edits.VERSION, 0, None), (B, edits.VERSION, 1, A), (C, edits.VERSION, 2, B)])
    assert edits.read(conn) == {B: A, C: A}
