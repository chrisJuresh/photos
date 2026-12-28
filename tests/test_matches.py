"""Matching photographs of one day. Pictures here are drawn, and no model is loaded."""

from __future__ import annotations

import numpy as np
import pytest

from photolib import looks, matches
from photolib.config import substrate_path

NAMES = [f"{i:064x}" for i in range(1, 6)]


class Net:
    """Stands in for the two networks, and counts what it is asked."""

    def __init__(self):
        self.seen, self.asked = 0, 0

    def look(self, frames):
        self.seen += len(frames)
        return np.full((len(frames), 1024), 1024 ** -0.5, np.float32), [frame.mean() for frame in frames]

    def found(self, parts, one, other):
        self.asked += len(one)
        return np.array([parts[i] + parts[j] for i, j in zip(one, other)], np.float32)


@pytest.fixture
def library(conn, tmp_path):
    from PIL import Image

    def add(name, when, vector, source="exif:DateTimeOriginal", size=(1536, 1024)):
        conn.execute("INSERT INTO file (sha256, size, ext, kind, state, feature_ver, taken_src)"
                     " VALUES (?, 1, '.jpg', 'image', 'published', '{}', ?)", (name, source))
        conn.execute("INSERT INTO photo (rep_sha256, sort_key) VALUES (?, ?)", (name, when))
        conn.execute("INSERT INTO fingerprint (sha256, model, version, vector) VALUES (?, ?, ?, ?)",
                     (name, looks.MODEL, looks.MODEL_VERSION, np.asarray(vector, "<f4").tobytes()))
        if size:
            path = substrate_path(tmp_path, name)
            path.parent.mkdir(parents=True, exist_ok=True)
            Image.new("RGB", size, (90, 120, 40)).save(path)

    one, other = np.eye(384)[:2]
    add(NAMES[0], "2024-06-01T10:00:00", one)
    add(NAMES[1], "2024-06-01T11:00:00", one, size=(1024, 1536))
    add(NAMES[2], "2024-06-01T12:00:00", other)  # looks like neither
    add(NAMES[3], "2024-06-02T10:00:00", one)  # another day, on its own
    return add


def test_only_what_looks_alike_on_one_day_is_compared_and_only_once(conn, tmp_path, library):
    net = Net()
    assert matches.fill(conn, tmp_path, matcher=lambda: net) == 1
    assert (net.seen, net.asked) == (3, 1)
    assert matches.fill(conn, tmp_path, matcher=lambda: pytest.fail("nothing is new")) == 0

    library(NAMES[4], "2024-06-01T10:30:00", np.eye(384)[0])
    assert matches.fill(conn, tmp_path, matcher=lambda: net) == 2  # with each of the two like it
    known, found = matches.Found(conn).among([NAMES[4], NAMES[1], NAMES[2], "0" * 64])
    assert known[0, 1] == pytest.approx(1, abs=1e-3) and np.isnan(known[0, 3])
    assert found[0, 1] == found[1, 0] > 0 and np.isnan(found[0, 2])


def test_a_missing_preview_and_a_file_date_are_passed_over(conn, tmp_path, library):
    alike = np.eye(384)[0]
    library(NAMES[4], "2024-06-01T10:30:00", alike, size=None)
    library("f" * 64, "2024-06-01T10:30:00", alike, source="mtime")
    assert matches.fill(conn, tmp_path, matcher=Net) == 1
    assert {row[0] for row in conn.execute("SELECT sha256 FROM match_look")} == set(NAMES[:3])


def test_without_the_weights_nothing_is_stored(conn, tmp_path, library):
    assert matches.fill(conn, tmp_path, matcher=lambda: None) == 0
    assert not conn.execute("SELECT count(*) FROM match_look").fetchone()[0]


def test_a_preview_keeps_its_proportions_in_whole_pairs_of_patches(tmp_path):
    from PIL import Image

    Image.new("RGB", (1536, 700)).save(tmp_path / "wide.jpg")
    assert matches.prepare(tmp_path / "wide.jpg").shape == (14 * 16, 32 * 16, 3)
    assert matches.prepare(tmp_path / "none.jpg") is None


def test_each_part_is_given_to_the_one_it_is_like_and_a_stranger_to_none():
    torch = pytest.importorskip("torch")
    score = torch.full((1, 3, 3), -1.0)
    score[0, 0, 1] = score[0, 1, 0] = 1.0
    bins = torch.zeros(1, 3)
    sure = matches.transport(score, 0.1, bins, bins, torch.tensor(0.0))[0]
    assert sure[0, 1] > 0.9 and sure[1, 0] > 0.9 and sure[2].max() < 0.1
