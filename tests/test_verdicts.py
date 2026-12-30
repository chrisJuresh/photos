"""Keeping what was said of which photograph: stored, read back, asked for. Pictures are drawn."""

from __future__ import annotations

import json
import sqlite3

import numpy as np
import pytest
from PIL import Image
from test_stacks import add, scene

from photolib import looks, stacks, taste, verdicts
from photolib.config import substrate_path

NAMES = [f"{i:064x}" for i in range(1, 7)]


@pytest.fixture
def library(conn):
    """Two stacks of three photographs, every one a different picture."""
    for i, name in enumerate(NAMES):
        add(conn, name)
        conn.execute("INSERT INTO look VALUES (?, 1, x'', x'', 0, 0, 0.2, 0, 0, 0, 0, 0, NULL)", (name,))
        conn.execute("INSERT INTO fingerprint (model, version, sha256, vector) VALUES (?, ?, ?, ?)",
                     (looks.MODEL, looks.MODEL_VERSION, name, scene(i).tobytes()))
        conn.execute("INSERT INTO stack VALUES ('row', ?, ?, ?)", (name, NAMES[i // 3 * 3], i % 3))
    conn.execute("INSERT INTO photo_member (sha256, photo_id) SELECT rep_sha256, id FROM photo")
    return conn


@pytest.fixture(autouse=True)
def nothing_private(monkeypatch):
    monkeypatch.setattr(taste, "screens", lambda: lambda vectors: np.zeros(len(vectors)))


def verdict(shown, best, sure=2, judge="claude-opus-5-6"):
    return verdicts.Verdict(tuple(shown), frozenset(best), sure, "why", judge, None, "2026-12-26")


def test_verdicts_come_back_as_given_and_only_once_beside_what_was_there(tmp_path):
    labels = tmp_path / "labels.sqlite3"
    assert verdicts.read(labels) == []
    old = sqlite3.connect(labels)
    old.execute("CREATE TABLE answer (x)")
    old.execute("INSERT INTO answer VALUES ('kept')")
    old.commit()
    assert verdicts.read(labels) == []
    given = [verdict("abc", "b"), verdict("ab", "ab", 0, "owner")]
    assert verdicts.keep(labels, given, ["the rubric"]) == 2
    assert verdicts.keep(labels, given, ["the rubric"]) == 0
    assert verdicts.read(labels) == given
    assert old.execute("SELECT x FROM answer").fetchall() == [("kept",)]
    old.close()


def test_a_verdict_follows_a_tile_to_the_file_that_stands_for_it_now(library):
    """The RAW was on the sheet; its JPEG is the tile's representative today."""
    library.execute("INSERT INTO file (sha256, size, ext, kind, state, feature_ver) "
                    "VALUES ('raw', 1, '.rw2', 'raw_image', 'published', '{}')")
    library.execute("INSERT INTO photo_member SELECT 'raw', id FROM photo WHERE rep_sha256 = ?", (NAMES[0],))
    lost = verdicts.beaten(library, [verdict(["raw", NAMES[1]], ["raw"], 3)])
    assert lost == {NAMES[1]: [frozenset({NAMES[0]})]}


def test_who_lost_is_listed_in_the_same_order_every_time(library):
    """The order can decide which of them goes on top, and a set has another one in each run."""
    assert list(verdicts.beaten(library, [verdict(NAMES, [NAMES[2]], 3)])) == sorted(set(NAMES) - {NAMES[2]})


def test_only_a_stack_whose_cover_opus_never_compared_is_asked_about(library):
    first, second = [NAMES[2], NAMES[1], NAMES[0]], [NAMES[5], NAMES[4], NAMES[3]]  # likeliest first
    assert verdicts.unjudged(library, []) == ([first, second], 0)
    assert verdicts.unjudged(library, [verdict(NAMES[:3], [NAMES[2]])]) == ([second], 0)
    assert verdicts.unjudged(library, [verdict(NAMES[:3], [NAMES[2]], judge="sonnet")]) == ([first, second], 0)
    # Compared, but not the one that is on top.
    assert verdicts.unjudged(library, [verdict(NAMES[:2], [NAMES[1]])]) == ([first, second], 0)
    library.execute("INSERT INTO state.stack_cover VALUES (?, '')", (NAMES[3],))
    assert verdicts.unjudged(library, []) == ([first], 0)


def test_a_cover_whose_copy_was_compared_has_been(library):
    """The same picture twice: only one of them is ever put on a sheet."""
    library.execute("UPDATE fingerprint SET vector = ? WHERE sha256 = ?", (scene(2).tobytes(), NAMES[1]))
    library.execute("UPDATE file SET phash = 5 WHERE sha256 IN (?, ?)", (NAMES[1], NAMES[2]))
    judged = verdict([NAMES[0], NAMES[1]], [NAMES[1]])
    assert [NAMES[2], NAMES[0]] in verdicts.unjudged(library, [])[0]
    assert verdicts.unjudged(library, [judged]) == ([[NAMES[5], NAMES[4], NAMES[3]]], 0)


def test_one_who_cannot_be_on_top_and_a_screen_are_not_shown(library, monkeypatch):
    library.execute("UPDATE stack SET score = score + ? WHERE sha256 IN (?, ?)",
                    (stacks.EVERYBODY, NAMES[1], NAMES[2]))
    monkeypatch.setattr(taste, "screens", lambda: lambda vectors: (vectors @ scene(4) > 0.9).astype(float))
    assert verdicts.unjudged(library, []) == ([[NAMES[2], NAMES[1]]], 1)


def test_without_the_weights_everything_counts_as_private(tmp_path, monkeypatch):
    monkeypatch.undo()
    monkeypatch.setattr(taste, "model_file", lambda: tmp_path / "none.pth")
    assert taste.screens()(np.zeros((2, 384))).tolist() == [1, 1]


def test_sheets_are_judged_and_the_answers_taken(tmp_path):
    for i, name in enumerate(NAMES[:5]):
        file = substrate_path(tmp_path / "sub", name)
        file.parent.mkdir(parents=True, exist_ok=True)
        Image.new("RGB", (90, 60) if i % 2 else (60, 90), (i * 40,) * 3).save(file)
    folder = tmp_path / "sheets"
    wanted = [NAMES[:3], NAMES[3:5], NAMES[4:6], NAMES[:2]]  # the third has a preview missing
    assert verdicts.write_sheets(wanted, folder, tmp_path / "sub") == 3
    with Image.open(folder / "0001.jpg") as page:
        assert page.width <= verdicts.SHEET[0] and page.height <= verdicts.SHEET[1]
    key = json.loads((folder / "key.json").read_text())
    assert [sorted(photos) for photos in key.values()] == [NAMES[:3], NAMES[3:5], NAMES[:2]]
    (folder / "verdict-0001.json").write_text(json.dumps({
        "0001": {"best": [1, 3], "sure": 2, "why": "sharper"}, "0002": {"best": [1, 2], "sure": 1, "why": ""},
        "0003": {"best": [9], "sure": 2, "why": ""}, "0009": {"best": [1], "sure": 1, "why": ""}}))
    found, problems = verdicts.answers(folder, "sonnet", "now")
    assert [(v.shown, v.best, v.sure) for v in found] == [
        (tuple(key["0001"]), frozenset({key["0001"][0], key["0001"][2]}), 2),
        (tuple(key["0002"]), frozenset(key["0002"]), 0)]
    assert problems == ["0009: no such sheet", "0003: unreadable answer"]
    with pytest.raises(SystemExit):
        verdicts.write_sheets(wanted, folder, tmp_path / "sub")


def test_each_photograph_is_scored_once_and_without_weights_none_is(conn, tmp_path):
    for name in NAMES[:3]:
        add(conn, name)
        conn.execute("INSERT INTO look VALUES (?, 1, x'', x'', 0, 0, 0, 0, 0, 0, 0, 0, NULL)", (name,))
    for i, name in enumerate(NAMES[:2]):
        file = substrate_path(tmp_path, name)
        file.parent.mkdir(parents=True, exist_ok=True)
        Image.new("RGB", (90, 60), (i * 100,) * 3).save(file, lossless=True)
    assert taste.fill(conn, tmp_path, taster=lambda: None) == 0
    seen = []

    def taster():
        def score(frames):
            assert frames.shape[1:] == (taste.SQUARE, taste.SQUARE, 3)
            seen.extend(frames[:, 0, 0, 0].tolist())
            return frames[:, 0, 0, 0] / 100
        return score

    assert taste.fill(conn, tmp_path, taster=taster) == 2
    assert taste.fill(conn, tmp_path, taster=taster) == 0
    assert seen == [0, 100]
    assert conn.execute("SELECT score FROM taste ORDER BY sha256").fetchall() == [(0.0,), (1.0,)]
