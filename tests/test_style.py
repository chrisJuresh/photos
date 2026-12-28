"""`photolib.style`: a row for each new photograph, on one scale, from pictures drawn here."""

from __future__ import annotations

import pytest

np = pytest.importorskip("numpy")
pytest.importorskip("torch")
pytest.importorskip("cv2")

from photolib import db, migrate, mix, style  # noqa: E402
from test_best import add  # noqa: E402

AT = {name: i for i, name in enumerate(style.MEASURED)}


@pytest.fixture
def conn(tmp_path):
    migrate.apply(tmp_path / "catalog.sqlite3", tmp_path / "state.sqlite3")
    conn = db.connect(tmp_path / "catalog.sqlite3", tmp_path / "state.sqlite3")
    yield conn
    conn.close()


def flat(*rgb, size=(240, 360)):
    return np.full((*size, 3), rgb, np.uint8)


def noise(size=(240, 360)):
    return np.random.default_rng(3).integers(0, 255, (*size, 3), np.uint8)


def more(name, high, low):
    return style.measure(high)[AT[name]] > style.measure(low)[AT[name]]


def test_what_is_measured_goes_the_way_its_slider_says():
    split = flat(30, 30, 30)
    split[:, 180:] = 220
    corner = flat(30, 30, 30)
    corner[:120, 180:] = 220
    mirrored = flat(30, 30, 30)
    mirrored[:, 120:240] = 220
    assert more("light", flat(200, 200, 200), flat(40, 40, 40))
    assert more("contrast", split, flat(120, 120, 120))
    assert more("colour", flat(220, 40, 30), flat(130, 120, 118))
    assert more("warm", flat(230, 150, 60), flat(60, 120, 220))
    assert more("space", flat(90, 90, 90), noise())
    assert more("symmetry", mirrored, corner)


def test_a_white_frame_is_not_measured():
    picture = np.kron(np.random.default_rng(5).integers(20, 160, (12, 18, 3), np.uint8), np.ones((20, 20, 1), np.uint8))
    framed = np.pad(picture, ((40, 40), (40, 40), (0, 0)), constant_values=255)
    assert style.measure(framed) == pytest.approx(style.measure(picture), rel=0.01, abs=0.03)


def test_unlike_is_highest_for_the_odd_one_out_and_ignores_its_own_day():
    library = np.array([[1, 0], [1, 0], [1, 0], [0, 1], [0, 1]], "f4")
    days = np.array(["a", "b", "c", "d", "d"], object)
    alone = style.unlike(library, list(days), library, days)
    assert alone[3] == alone[4] > alone[0] == alone[1]


def test_each_new_photograph_gets_one_row_on_the_sliders_scale(conn, tmp_path, monkeypatch):
    names = [f"{i:064x}" for i in range(3)]
    for name, shade in zip(names, (10, 100, 50)):
        add(conn, tmp_path, name, shade, preview=name != names[2])
    file = tmp_path / style.MODEL_FILE
    monkeypatch.setattr(style, "model_file", lambda: file)
    plain = len(style.MEASURED) + 1
    monkeypatch.setattr(style.best, "load_weights", lambda _: {
        "seen": np.outer([1.0, 0.0], np.arange(len(style.LEARNED))), "vector": np.zeros((384, len(style.LEARNED))),
        "bias": np.zeros(len(style.LEARNED)), "mean": np.zeros(plain), "spread": np.full(plain, 1e-6)})

    def seer():
        return lambda frames: np.c_[frames[:, 0, 0, 0] / 100, np.ones(len(frames))]

    assert style.fill(conn, tmp_path, seer=seer) == 0  # no weights yet
    file.touch()
    assert style.fill(conn, tmp_path, seer=lambda: None) == 0
    assert style.fill(conn, tmp_path, seer=seer) == 2
    assert style.fill(conn, tmp_path, seer=seer) == 0
    rows = {row[0]: dict(zip(mix.COLUMNS, row[1:])) for row in conn.execute(
        f"SELECT sha256, {', '.join(mix.COLUMNS)} FROM style")}
    assert set(rows) == set(names[:2])
    first, second = style.LEARNED[0], style.LEARNED[1]
    assert rows[names[1]][first] == 0
    assert rows[names[1]][second] == pytest.approx(3 * np.tanh(1 / 3))
    assert rows[names[0]][second] == pytest.approx(3 * np.tanh(0.1 / 3))
    assert all(abs(value) <= 3 for row in rows.values() for value in row.values())
    assert rows[names[1]]["light"] == pytest.approx(3)
