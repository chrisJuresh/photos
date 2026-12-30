"""The scripts that ask agents about covers and liked photographs and learn from the answers, on a drawn library."""

from __future__ import annotations

import json
import os
import random
import sqlite3
import sys
from pathlib import Path

import numpy as np
import pytest
import test_teaching
from test_teaching import library as drawn  # noqa: F401, the fixture

from photolib import db, taste, verdicts
from photolib.config import substrate_path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import cover_sheets
import liked_photos
import train_best
import train_covers


@pytest.fixture
def library(drawn, monkeypatch):  # noqa: F811
    config, _ = drawn
    for module in (cover_sheets, liked_photos, train_best, train_covers):
        monkeypatch.setattr(module, "load", lambda: config)
    conn = db.connect(config.catalog_db, config.state_db)
    rows = conn.execute("SELECT DISTINCT sha256 FROM stack ORDER BY 1").fetchall()
    for level in ("row", "day"):  # stacks of four
        conn.executemany(
            "UPDATE stack SET stack = ? WHERE level = ? AND sha256 = ?",
            [(rows[at // 4 * 4][0], level, name) for at, (name,) in enumerate(rows)])
    conn.commit()
    conn.close()
    return config


def judge(work: Path, part: str, order: list) -> None:
    said = {number: {"best": order[0], "sure": 2, "order": order, "why": "x"} for number in cover_sheets.keys(work, part)}
    file = work / "answers" / f"{part}-0001.json"
    file.write_text(json.dumps(said))
    os.utime(file, (when := 1.7e9 + cover_sheets.PARTS.index(part), when))


def test_covers_are_drawn_judged_and_kept(library, tmp_path, capsys):
    work = tmp_path / "work"
    assert cover_sheets.main(["draw", str(work), "train=9", "val=9", "test=9", "again=1"]) == 0
    keys = {part: cover_sheets.keys(work, part) for part in cover_sheets.PARTS}
    shown = [name for part in ("train", "val", "test") for photos in keys[part].values() for name in photos]
    assert shown and len(shown) == len(set(shown))
    for part, some in keys.items():
        assert len(list((work / "sheets" / part).glob("*.jpg"))) == len(some)
    assert not list((work / "sheets").rglob("*.json"))  # a judge reads the sheets' folder
    for part in cover_sheets.PARTS:
        judge(work, part, [[2], [1, 3], [4]])
    assert cover_sheets.main(["take", str(work)]) == 0
    assert "none wrong" in capsys.readouterr().out
    for _ in range(2):  # a second time adds nothing
        assert cover_sheets.main(["keep", str(work), "--judge", "claude-opus-5-6"]) == 0
        kept = verdicts.read(verdicts.path(library))
        assert len(kept) == sum(map(len, keys.values())) and all(len(one.best) == 1 for one in kept)
    at = {one.at for one in kept}
    assert len(at) == sum(map(bool, keys.values())) > 2  # each file's own time, so that of two answers about one stack the later is heard
    (first,), (again,) = keys["again"].values(), [
        photos for photos in keys["test"].values() if set(photos) == set(next(iter(keys["again"].values())))]
    assert first != again
    # More are asked for later, and none is of a photograph that was drawn.
    assert cover_sheets.main(["draw", str(work), "train=9"]) == 0
    more = cover_sheets.keys(work, "train")
    assert keys["train"].items() < more.items()
    new = {name for number in more.keys() - keys["train"].keys() for name in more[number]}
    assert not new & set(shown)


def test_a_day_is_always_in_the_same_part():
    days = [f"20{year:02}-{month:02}-15" for year in range(30) for month in range(1, 13)]
    parts = [cover_sheets.part_of(day) for day in days]
    assert parts == [cover_sheets.part_of(day) for day in days]
    assert 0.6 < parts.count("train") / len(parts) < 0.8 and min(parts.count("test"), parts.count("val")) > 20


def test_no_cover_sheet_shows_a_screen_or_what_is_hidden(library, tmp_path, monkeypatch, capsys):
    monkeypatch.setattr(taste, "screens", lambda: lambda vectors: np.ones(len(vectors)))
    assert cover_sheets.main(["draw", str(tmp_path / "a"), "train=9"]) == 1
    assert "--unscreened" in capsys.readouterr().out
    assert cover_sheets.main(["draw", str(tmp_path / "b"), "train=3", "--unscreened"]) == 0
    monkeypatch.setattr(cover_sheets.hidden, "allowed", lambda conn, photos: [])
    assert cover_sheets.main(["draw", str(tmp_path / "c"), "train=9", "--unscreened"]) == 1


def test_a_cover_answer_that_makes_no_sense_is_left_out(tmp_path):
    (tmp_path / "keys").mkdir()
    (tmp_path / "answers").mkdir()
    (tmp_path / "keys" / "test.json").write_text(json.dumps({f"{at:04}": ["a", "b", "c"] for at in range(1, 8)}))
    (tmp_path / "answers" / "test-1.json").write_text(json.dumps({
        "0001": {"best": [3], "sure": 2, "order": [[3], [1, 2]], "why": "sharp"},
        "0002": {"best": [1, 2, 3], "sure": 2, "order": [[1, 2, 3]]},
        "0003": {"best": [], "sure": 0, "order": [], "why": "private"},
        "0004": {"best": [1], "sure": 1, "order": [[1], [2]]},
        "0005": {"best": [1], "sure": 1, "order": [[2], [1, 3]]},
        "0006": {"best": [1]}}))
    rows, wrong = cover_sheets.answered(tmp_path, "test")
    assert rows["0001"]._replace(at="") == cover_sheets.Row(["a", "b", "c"], {"c"}, [[2], [0, 1]], 2, "sharp")
    assert rows["0002"].sure == 0  # all as good: no preference, whatever was said
    (tmp_path / "answers" / "test-2.json").write_text('{"0007": {"best"')
    assert cover_sheets.answered(tmp_path, "test") == (rows, wrong)  # half a file is a missing answer
    assert wrong == {"0003": "private", "0004": "unreadable", "0005": "unreadable", "0006": "unreadable", "0007": "missing"}


def row(tiers: list[list[int]], sure: int = 2) -> cover_sheets.Row:
    photos = [chr(97 + at) for at in range(sum(map(len, tiers)))]
    return cover_sheets.Row(photos, {photos[at] for at in tiers[0]}, tiers, sure, "")


def test_the_right_order_costs_the_least():
    import torch

    stack = row([[1], [0, 2], [3]])
    cost = lambda scores, one=stack: float(train_covers.loss_of([torch.tensor(scores)], [one]))
    right, last_two, wrong = cost([2.0, 6, 2, -2]), cost([-2.0, 6, 2, 2]), cost([6.0, 2, 2, -2])
    assert 0 <= right < last_two < wrong
    assert cost([5.0, 5, 5, 5], row([[0, 1, 2, 3]], 0)) == 0 < cost([5.0, 1, 5, 5], row([[0, 1, 2, 3]], 0))


def test_a_large_stack_is_shown_in_part_with_one_of_its_best():
    big = row([[3, 7], [0, 1, 2], [4, 5, 6, 8, 9]], 3)
    for seed in range(20):
        some = train_covers.fewer(big, 4, random.Random(seed))
        assert len(some.photos) == 4 and some.best and some.best <= big.best
        place = {name: rank for rank, tier in enumerate(big.tiers) for name in (big.photos[at] for at in tier)}
        ranks = [place[some.photos[at]] for tier in some.tiers for at in tier]
        assert ranks == sorted(ranks) and sorted(at for tier in some.tiers for at in tier) == [0, 1, 2, 3]
    assert train_covers.fewer(big, 10, random.Random(0)) is big


def test_stacks_go_to_the_card_together_only_where_they_fit():
    rows = [row([[0], list(range(1, size))]) for size in (2, 2, 2, 2, 2, 3, 3, 8)]
    assert [len(some) for some in train_covers.alike(rows, 8)] == [4, 1, 2, 1]
    whole = train_covers.packed(rows, 8, random.Random(0))
    assert sum(map(len, whole)) == len(rows) and all(sum(len(one.photos) for one in some) <= 8 for some in whole)


def test_public_series_are_read_as_stacks(tmp_path):
    from PIL import Image

    folder, work = tmp_path / "from", tmp_path / "work"
    (folder / "natural").mkdir(parents=True)
    for at in (1, 2, 3):
        Image.new("RGB", (60, 40), (at * 40, 0, 0)).save(folder / "natural" / f"7-{at}.jpg")
    (folder / "natural_train.txt").write_text("7 1 2 0.304 2 1\n7 2 3 0.7 1 2\n8 1 2 0.5 1 2\n")
    assert train_covers.main(["series", str(work), str(folder)]) == 0
    (one,) = train_covers.public(work)
    assert one.photos == ["series/7-1", "series/7-2", "series/7-3"] and one.best == {"series/7-2"} and one.tiers == [[1], [0, 2]]


def test_two_models_have_an_equal_say():
    assert train_covers.spread([[0, 2], [5, 5]]) == pytest.approx(1)
    assert train_covers.right([row([[1], [0]]), row([[0], [1]], 1)], [[0, 1], [0, 1]]) == 0.5
    assert train_covers.right([row([[1], [0]]), row([[0], [1]], 1)], [[0, 1], [0, 1]], 2) == 1


def test_what_is_liked_is_kept_marked_and_learned_from(library, tmp_path, monkeypatch, capsys):
    names = [f"{at:064x}" for at in range(test_teaching.DAYS * 16)]
    listed, sheets = tmp_path / "liked.txt", tmp_path / "sheets"
    listed.write_text("\n".join([*names[::16], f"{names[1]}\t{names[2]}", "D:\\nowhere.jpg"]))
    for _ in range(2):
        assert liked_photos.main(["add", str(listed)]) == 0
    said = capsys.readouterr().out
    assert "not in the library: D:\\nowhere.jpg" in said and "13 liked photographs" in said
    with sqlite3.connect(verdicts.path(library)) as labels:
        assert labels.execute("SELECT count(*), count(DISTINCT item) FROM photo_liked").fetchone() == (14, 13)

    assert liked_photos.main(["draw", str(sheets), "--sets", "3"]) == 0
    key = json.loads((sheets / "key.json").read_text())
    for name, about in key.items():
        numbered = sorted((sheets / name).glob("[0-9]*.jpg"))
        assert len(about["photos"]) == len(set(about["photos"])) and set(about["liked"]) <= set(about["photos"])
        marks = [9.0 if photo in about["liked"] else 4.0 for photo in about["photos"]]
        (sheets / name / "ratings.json").write_text(json.dumps(
            {str(at + 1): marks[at * 12:at * 12 + 12] for at in range(len(numbered))}))  # as some would write it
    every = sum(len(one["photos"]) for one in key.values())
    for judge, new in (("claude-opus-5-6", every), ("claude-opus-5-6", 0), ("claude-sonnet-5-6", every)):
        assert liked_photos.main(["keep", str(sheets), "--judge", judge]) == 0
        said = capsys.readouterr().out
        assert "100% of the time" in said and f"kept {new} new marks of {every}" in said
    with sqlite3.connect(verdicts.path(library)) as labels:
        liked = {name for one in key.values() for name in one["liked"]}
        assert all((score == 9) == (name in liked) for name, score in labels.execute("SELECT sha256, score FROM photo_rating"))
    one = sheets / next(iter(key)) / "ratings.json"
    one.write_text(json.dumps({**json.loads(one.read_text()), "1": [5.0]}))
    assert liked_photos.main(["keep", str(sheets), "--judge", "somebody"]) == 0
    assert "sheets [1] do not have a mark" in capsys.readouterr().out


@pytest.mark.parametrize("marked", [False, True])
def test_best_photos_can_be_fitted_with_or_without_marks(monkeypatch, marked):
    import torch

    rng, many = np.random.default_rng(0), 600
    vector = rng.normal(size=(many, 16)).astype("f4")
    vector /= np.linalg.norm(vector, axis=1, keepdims=True)
    good = np.argsort(-vector[:, 0])
    net = type("Net", (), {"classifier": [torch.nn.Linear(8, taste.OUTPUTS)]})()
    monkeypatch.setattr(taste, "network", lambda: net)
    fit = train_best.Fit({
        "names": [str(at) for at in range(many)], "seen": rng.normal(size=(many, 8)).astype("f4"), "vector": vector,
        "liked": {("post", str(at)): [int(at)] for at in good[:60:2]},
        "sittings": {"one": [(int(at), 9 - 8 * place / many) for place, at in enumerate(good)]} if marked else {},
        "day": np.array([f"2024-{at % 12 + 1:02}-{at % 28 + 1:02}" for at in range(many)]),
        "people": np.zeros(many, bool), "edited": np.zeros(many, bool)})
    scores = fit.fit(0)[0]
    held = [at for at in good[:60:2] if fit.fold[at] == 0]
    assert held and np.mean([(scores < scores[at]).mean() for at in held]) > 0.8


def test_what_the_styles_need_is_made_before_anything_is_liked(library, tmp_path, monkeypatch):
    monkeypatch.setattr(train_best.best, "load_seer", lambda: None)
    monkeypatch.setattr(train_best.best, "features", lambda names, root, see: [(names, np.zeros((len(names), 768)))])
    monkeypatch.setattr(sys, "argv", ["train_best.py", str(tmp_path / "new")])
    with pytest.raises(SystemExit, match="nothing is liked yet"):
        train_best.main()
    assert len(np.load(tmp_path / "new" / "seen-1.npz")["names"]) == test_teaching.DAYS * 16


def test_previews_are_what_is_learned_from(library, tmp_path):
    (tmp_path / "keys").mkdir()
    (tmp_path / "answers").mkdir()
    names = [f"{at:064x}" for at in range(6)]
    substrate_path(library.substrate_root, names[5]).unlink()
    (tmp_path / "keys" / "train.json").write_text(json.dumps({"0001": names[:3], "0002": names[3:]}))
    judge(tmp_path, "train", [[1], [2, 3]])
    assert [one.photos for one in train_covers.judged(tmp_path)["train"]] == [names[:3]]
