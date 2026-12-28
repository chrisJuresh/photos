"""`photolib.best`: what is scored, once, and without the white frame around it."""

from __future__ import annotations

import numpy as np
import pytest

pytest.importorskip("cv2")
pytest.importorskip("torch")
from PIL import Image

from photolib import best, db, looks, migrate, taste
from photolib.config import substrate_path

PICTURE = np.random.default_rng(0).integers(0, 200, (60, 90, 3), dtype=np.uint8)


def framed(top: int, right: int, bottom: int, left: int, shade: int = 255) -> np.ndarray:
    return np.pad(PICTURE, ((top, bottom), (left, right), (0, 0)), constant_values=shade)


def test_a_white_frame_is_cut_off():
    assert np.array_equal(best.unframed(framed(5, 5, 20, 5)), PICTURE)


def test_bars_on_two_opposite_sides_are_cut_off():
    assert np.array_equal(best.unframed(framed(0, 9, 0, 9)), PICTURE)
    assert np.array_equal(best.unframed(framed(8, 0, 20, 0)), PICTURE)
    assert np.array_equal(best.unframed(framed(20, 9, 0, 9)), framed(20, 0, 0, 0))


@pytest.mark.parametrize("picture", [
    PICTURE,
    framed(20, 0, 0, 0),  # a white sky is not a frame
    framed(5, 5, 5, 5, shade=0),  # nor is the dark around a lit window
    np.full((60, 90, 3), 255, np.uint8),
])
def test_anything_else_is_left_alone(picture):
    assert best.unframed(picture) is picture


@pytest.fixture
def conn(tmp_path):
    migrate.apply(tmp_path / "catalog.sqlite3", tmp_path / "state.sqlite3")
    conn = db.connect(tmp_path / "catalog.sqlite3", tmp_path / "state.sqlite3")
    yield conn
    conn.close()


def add(conn, root, sha256: str, shade: int, *, preview: bool = True) -> None:
    conn.execute("INSERT INTO file (sha256, size, ext, kind, vault_relpath, state, feature_ver)"
                 " VALUES (?, 1, '.jpg', 'image', ?, 'published', 'test')", (sha256, sha256))
    conn.execute("INSERT INTO photo (rep_sha256, sort_key) VALUES (?, '2025-01-01T00:00:00')", (sha256,))
    vector = np.full(384, shade / 100, "<f4").tobytes()
    conn.execute("INSERT INTO fingerprint (sha256, model, version, vector) VALUES (?, ?, ?, ?)",
                 (sha256, looks.MODEL, looks.MODEL_VERSION, vector))
    if preview:
        file = substrate_path(root, sha256)
        file.parent.mkdir(parents=True, exist_ok=True)
        Image.new("RGB", (90, 60), (shade,) * 3).save(file, lossless=True)


def test_each_photograph_is_scored_once_from_both_views_of_it(conn, tmp_path, monkeypatch):
    names = [f"{i:064x}" for i in range(3)]
    for name, shade in zip(names, (0, 100, 50)):
        add(conn, tmp_path, name, shade, preview=name != names[2])
    file = tmp_path / best.MODEL_FILE
    monkeypatch.setattr(best, "model_file", lambda: file)
    monkeypatch.setattr(best, "load_weights", lambda _: {
        "seen": np.array([1.0, 0.0]), "vector": np.full(384, 1 / 384), "bias": np.float32(0.5)})
    looked = []

    def seer():
        def see(frames):
            assert frames.shape[1:] == (taste.SIDE, taste.SIDE, 3)
            looked.extend(frames[:, 0, 0, 0].tolist())
            return np.c_[frames[:, 0, 0, 0] / 100, np.ones(len(frames))]
        return see

    assert best.fill(conn, tmp_path, seer=seer) == 0  # no weights yet
    file.touch()
    assert best.fill(conn, tmp_path, seer=lambda: None) == 0
    assert best.fill(conn, tmp_path, seer=seer) == 2
    assert best.fill(conn, tmp_path, seer=seer) == 0
    assert looked == [0, 100]
    scores = dict(conn.execute("SELECT sha256, score FROM best"))
    assert scores == pytest.approx({names[0]: 0.5, names[1]: 2.5})
