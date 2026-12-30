"""The scripts that ask agents about stacks and fit `photolib.stacks` to the answers, on a drawn library."""

from __future__ import annotations

import json
import random
import sys
from pathlib import Path

import numpy as np
import pytest
from import_media import config_in
from PIL import Image

from photolib import db, looks, migrate, stacks, taste, together, verdicts
from photolib.config import substrate_path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import fit_stacks
import stack_sheets
import train_judge

DAYS, SUBJECTS, SHOTS = 12, 4, 4


def unit(vector) -> np.ndarray:
    return (vector / np.linalg.norm(vector)).astype("<f4")


@pytest.fixture
def library(tmp_path, monkeypatch):
    """Twelve days of four subjects, four photographs of each, a minute apart. Returns whose is whose."""
    config = config_in(tmp_path)
    config.catalog_db.parent.mkdir(parents=True)
    migrate.apply(config.catalog_db, config.state_db)
    conn, rng, subject = db.connect(config.catalog_db, config.state_db), np.random.default_rng(0), {}
    for day in range(DAYS):
        kind = rng.normal(size=384)
        for thing in range(SUBJECTS):
            middle = kind + 0.9 * rng.normal(size=384)
            for shot in range(SHOTS):
                name = f"{len(subject):064x}"
                subject[name] = (day, thing)
                conn.execute(
                    "INSERT INTO file (sha256, size, ext, kind, state, feature_ver, width, height, taken_at, taken_src)"
                    " VALUES (?, 1, '.jpg', 'image', 'published', '{}', ?, 3, ?, 'exif:DateTimeOriginal')",
                    (name, 2 if shot == 3 else 4, when := f"2024-06-{day + 1:02}T{10 + thing}:{shot:02}:00"))
                conn.execute("INSERT INTO photo (id, rep_sha256, sort_key) VALUES (?, ?, ?)", (len(subject), name, when))
                conn.execute("INSERT INTO photo_member (sha256, photo_id) VALUES (?, ?)", (name, len(subject)))
                conn.execute("INSERT INTO fingerprint VALUES (?, ?, ?, ?)", (
                    looks.MODEL, looks.MODEL_VERSION, name, unit(middle + 0.35 * rng.normal(size=384)).tobytes()))
                colour = np.abs(rng.normal(size=256)) + 0.1
                conn.execute(
                    "INSERT INTO look VALUES (?, ?, ?, ?, 0, 0.5, 0.2, 0, 0, 0.1, 0, 0, NULL)",
                    (name, looks.VERSION, unit(colour).astype("<f2").tobytes(),
                     rng.normal(size=192).astype("<f2").tobytes()))
                for level in stacks.LEVELS:  # as if every two photographs were a stack
                    conn.execute("INSERT INTO stack VALUES (?, ?, ?, 0)", (level, name, f"{(len(subject) - 1) // 2 * 2:064x}"))
                preview = substrate_path(config.substrate_root, name)
                preview.parent.mkdir(parents=True, exist_ok=True)
                Image.new("RGB", (60, 40), (day * 20, thing * 60, shot * 60)).save(preview)
    conn.commit()
    conn.close()
    for module in (fit_stacks, stack_sheets, train_judge):
        monkeypatch.setattr(module, "load", lambda: config)
    monkeypatch.setattr(taste, "screens", lambda: lambda vectors: np.zeros(len(vectors)))
    return config, subject


def answer(folder: Path, subject: dict, judge: str) -> None:
    """What somebody who sees every photograph rightly would say."""
    out = {}
    for sheet, about in json.loads((folder / "key.json").read_text()).items():
        groups: dict[tuple, dict] = {"same": {}, "similar": {}}
        for number, name in enumerate(about["photos"], 1):
            groups["same"].setdefault(subject[name], []).append(number)
            groups["similar"].setdefault(subject[name][0], []).append(number)
        out[sheet] = {question: [group for group in by.values() if len(group) > 1] for question, by in groups.items()}
        out[sheet]["private"] = []
    (folder / "answers" / f"{judge}-1.json").write_text(json.dumps(out))


def test_sheets_are_drawn_judged_scored_and_kept(library, tmp_path, capsys):
    config, subject = library
    first, later = tmp_path / "first", tmp_path / "later"
    assert stack_sheets.main(["draw", str(first), "run=6", "alike=6"]) == 0
    key = json.loads((first / "key.json").read_text())
    assert len(key) == 12 == len(list((first / "sheets").glob("*.jpg")))
    assert (first / "RUBRIC.md").read_text(encoding="utf-8") == stack_sheets.RUBRIC.read_text(encoding="utf-8")
    dealt = sorted(sheet for path in (first / "answers").glob("sonnet-*.todo.txt") for sheet in path.read_text().split())
    assert dealt == sorted(key)
    for judge in ("sonnet", "opus"):
        answer(first, subject, judge)
    assert stack_sheets.main(["score", str(first)]) == 0
    assert "the judges agree on 1.000" in capsys.readouterr().out
    assert stack_sheets.main(["keep", str(first)]) == 0
    assert len(together.read(verdicts.path(config))) == 24
    # The kinds that must be new never show a photograph again, and one is on one sheet only.
    assert stack_sheets.main(["draw", str(later), "random=5", "weak=5"]) == 0
    judged = {name for about in key.values() for name in about["photos"]}
    fresh = [name for about in json.loads((later / "key.json").read_text()).values() for name in about["photos"]]
    assert not judged.intersection(fresh) and len(fresh) == len(set(fresh))


def test_what_the_judges_disagree_on_is_nobodys_answer():
    key = {"0001": {"why": "run", "photos": ["a", "b", "c", "d"]}}
    said = {"sonnet": {"0001": {"same": [[1, 2]], "similar": [], "private": [4]}},
            "opus": {"0001": {"same": [[1, 2, 3]], "similar": []}}}
    assert stack_sheets.heard(key, said, "same") == {"0001": [("a", "b", True), ("a", "c", None), ("b", "c", None)]}


def test_a_change_is_shown_with_some_of_each_part():
    before, now = {"a": "1", "b": "1", "c": "2"}, {"a": "1", "b": "9", "c": "2"}
    assert stack_sheets.changed(before, now, ["a", "b", "c"]) == [["a", "b"]]
    assert stack_sheets.changed(now, before, ["a", "b", "c"]) == []


def test_the_loosest_halves_of_a_stack():
    score = np.array([[9, 5, -2, -3], [5, 9, -1, -2], [-2, -1, 9, 6], [-3, -2, 6, 9]], float)
    assert {tuple(half) for half in stack_sheets.halves(score)} == {(0, 1), (2, 3)}
    assert all(len(half) for half in stack_sheets.halves(np.full((3, 3), stacks.SAID)))


def test_an_answer_that_is_not_groups_of_numbers_is_left_out():
    assert stack_sheets.readable({"same": [[1, 2]], "similar": [], "private": [3]}, 3)
    for answer in ({"same": [[1, 2]]}, {"same": [1, 2], "similar": []}, {"same": [[1, 4]], "similar": []}, [], None):
        assert not stack_sheets.readable(answer, 3)


def test_the_measures_are_weighed_as_the_site_weighs_them(library):
    days = fit_stacks.measured(library[0])
    assert len(days) == DAYS
    for day in days:
        taught = [(np.array(list(weights.values())), start) for weights, start in (
            (stacks.SAME, stacks.SAME_BIAS), (stacks.SIMILAR, stacks.SIMILAR_BIAS))]
        same, similar = fit_stacks.scored(day, taught)
        assert set(np.unique(day.turned)) == {0, stacks.TURNED}
        np.testing.assert_allclose(same, stacks.same(day.measures, day.times) + day.turned, atol=1e-4)
        np.testing.assert_allclose(similar, stacks.similar(day.measures) + day.turned, atol=1e-4)


def test_what_was_not_compared_is_guessed_from_unlike_photographs_that_were(library, monkeypatch):
    seen = []
    monkeypatch.setattr(stacks, "measure", lambda vectors, *_: seen.append(stacks.COMPARE) or {"alike": vectors @ vectors.T})
    usual = stacks.COMPARE
    fit_stacks.measured(library[0], compare=-1.0)
    fit_stacks.measured(library[0])
    assert set(seen[:DAYS]) == {-1.0} and set(seen[DAYS:]) == {usual} == {stacks.COMPARE}
    alike = np.linspace(-0.2, 1, 400)[None] * np.ones((400, 1))
    bent = np.where(alike < 0.6, 0.3 * alike + 0.1, 5 * alike)
    day = fit_stacks.Day([], np.zeros(0), {"alike": alike, "whole": bent, "known": 2 * alike, "found": bent})
    np.testing.assert_allclose(fit_stacks.line("whole", [day]), (0.3, 0.1), atol=1e-6)
    np.testing.assert_allclose(fit_stacks.line("found", [day]), (0.3, 0.1), atol=1e-6)
    np.testing.assert_allclose(fit_stacks.line("known", [day]), (2, 0), atol=1e-6)


def test_a_run_is_known_only_where_everything_between_was_judged():
    day = fit_stacks.Day(["a", "b", "c", "d"], np.zeros(4), {})
    said = {("a", "b"): (False, False), ("a", "c"): (False, True), ("b", "c"): (True, True), ("b", "d"): (False, True),
            ("a", "e"): (True, True)}
    rows = {tuple(row[1:3]): row[5] for row in fit_stacks.truth([day], said).tolist()}
    assert rows == {(0, 1): 0, (0, 2): 0, (1, 2): 1, (1, 3): 1}  # and "e" is not of this day
    said["b", "c"] = (None, None)  # the judges disagree, so nobody knows of the run past it either
    rows = {tuple(row[1:3]): row[5] for row in fit_stacks.truth([day], said).tolist()}
    assert rows == {(0, 1): 0, (0, 2): 0, (1, 2): -1, (1, 3): -1}
    del said["a", "b"]
    assert fit_stacks.truth([day], said)[0, 5] == -1


def test_answers_are_fitted_and_a_vision_model_weighed_beside_them(library, tmp_path, capsys):
    pytest.importorskip("sklearn")
    config, subject = library
    names = sorted(subject)
    told = [together.Together(
        tuple(some), tuple(tuple(name for name in some if subject[name] == whose) for whose in dict.fromkeys(map(subject.get, some))),
        (tuple(some),), "opus", verdicts.rubric_id("rubric"), "2026-12-30")
        for some in (names[at:at + 16] for at in range(0, len(names), 16))]
    together.keep(verdicts.path(config), told, ["rubric"])
    # Something of every day has to look unlike, or there is nothing to learn about looking alike.
    apart = [together.Together((names[at], names[at + 15]), (), (), "owner", verdicts.rubric_id("rubric"), "2026-12-30")
             for at in range(0, len(names), 16)]
    together.keep(verdicts.path(config), apart, ["rubric"])
    days = fit_stacks.measured(config)
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    said = together.pairs(conn, together.read(verdicts.path(config)))
    conn.close()
    rows = fit_stacks.truth(days, said)
    fold = fit_stacks.split(rows)
    assert len(fold) == DAYS and set(fold.values()) == set(range(fit_stacks.FOLDS))
    taught = fit_stacks.teach(days, rows[[fold[at] != 0 for at in rows[:, 0]]])
    held = [at for at, k in fold.items() if k == 0]
    counted = sum(fit_stacks.count(
        stacks.group(fit_stacks.scored(days[at], taught)[0], 0.0, 0.3), rows[rows[:, 0] == at], 3) for at in held)
    assert fit_stacks.f1(counted) > 0.9
    work = tmp_path / "work"
    train_judge.pairs(work)
    every = json.loads((work / "pairs.json").read_text())
    assert len(every) == len(rows)
    assert not {one["day"] for one in every if one["fold"] == train_judge.HELD} & {
        every[at]["day"] for at in train_judge.draw(
            every, [at for at, one in enumerate(every) if one["fold"] != train_judge.HELD], 50, np.random.default_rng(0))}
    right = {(one["one"], one["other"]): [4.0, 0.0, -2.0] if one["same"] else [-2.0, 3.0, 0.0] for one in every}
    train_judge.keep(work, right)
    train_judge.mix(work)
    assert "SAME_HEARD = (" in capsys.readouterr().out


def test_every_close_call_on_test_is_of_a_day_held_back():
    rng = random.Random(0)
    every = [{"day": at % 20, "fold": at % 20 % 5, "same": rng.randrange(-1, 2), "score": [rng.uniform(-6, 6), 0]}
             for at in range(4000)]
    test = train_judge.tested(every)
    assert test and len(test) == len(set(test)) <= train_judge.TESTED
    assert all(every[at]["fold"] == train_judge.HELD and every[at]["same"] >= 0 for at in test)


def test_part_of_a_batch_has_the_patches_of_its_own_photographs():
    import torch

    inputs = {"input_ids": torch.arange(6).reshape(3, 2), "attention_mask": torch.ones(3, 2),
              "image_grid_thw": torch.tensor([[1, 2, 2], [1, 2, 4], [1, 4, 4], [1, 2, 2], [1, 2, 2], [1, 2, 6]]),
              "pixel_values": torch.arange(48)[:, None]}
    parts = [train_judge.portion(inputs, 0, 2), train_judge.portion(inputs, 2, 3)]
    assert [len(part["pixel_values"]) for part in parts] == [32, 16]
    for name, value in inputs.items():
        assert torch.equal(torch.cat([part[name] for part in parts]), value)


def test_three_answers_become_the_odds_the_site_reads():
    import torch

    answers = np.array([[2.0, 0.5, -1.0], [-3.0, 1.0, 4.0]])
    for ours, theirs in zip(train_judge.odds(answers), train_judge.odds(torch.tensor(answers))):
        np.testing.assert_allclose(ours, theirs.numpy())
