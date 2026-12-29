"""Grouping, covers, corrections. Vectors and pictures here are drawn, never real."""

from __future__ import annotations

import sqlite3

import numpy as np
import pytest

from photolib import browse, db, details, looks, people, stack_fixes, stacks, verdicts

RNG = np.random.default_rng(7)


def unit(vector) -> np.ndarray:
    return (np.asarray(vector) / np.linalg.norm(vector)).astype("<f4")


def scene(seed: int) -> np.ndarray:
    return unit(np.random.default_rng(seed).normal(size=384))


def near(vector: np.ndarray, amount: float) -> np.ndarray:
    return unit(vector + amount * unit(RNG.normal(size=384)))


def person(name: str, tall: float = 0.6, score: float = 1.0) -> tuple:
    """One `people.FOUND` record. The same name is the same face, build and clothes."""
    seed = np.random.default_rng(ord(name))
    body, face, clothes = (unit(seed.normal(size=size)) for size in (384, 128, 256))
    return (0.1, 0.1, 0.2, tall, score, tall / 6, body, face, np.abs(clothes))


def crowd(*found: tuple) -> bytes:
    return np.array(list(found), people.FOUND).tobytes()


def photo(
    name: str, second: float | None, vector, *, palette=0, phash=None, who="", told=None, taste=None, wide=1, **look
) -> tuple:
    """One row as `stacks._PHOTOS` returns it. `second` None is a file-dated copy.
    `who` is a letter for each person in it, or None before anybody has looked."""
    colour = np.zeros(256, "<f2")
    colour[palette] = 1
    measures = {
        "focus": 0.0, "brightness": 0.46, "contrast": 0.2, "blown": 0.0, "crushed": 0.0,
        "vivid": 0.1, "faces": 0, "frontal": 0.0, "face_focus": None, **look,
    }
    if second is None:
        when, source = "2030-01-01T00:00:00", "mtime"
    else:
        when = f"2024-06-01T{int(second // 3600):02d}:{int(second % 3600 // 60):02d}:{int(second % 60):02d}"
        source = "exif:DateTimeOriginal"
    return (name, when, source, phash, vector.tobytes(), colour.tobytes(),
            np.zeros(192, "<f2").tobytes(), *measures.values(),
            who if who is None or isinstance(who, bytes) else crowd(*map(person, who)), told, taste, wide)


def drawn(photos, level="day") -> set[frozenset[str]]:
    found: dict[str, set[str]] = {}
    for sha256, stack, _ in stacks.assign(photos)[level]:
        found.setdefault(stack, set()).add(sha256)
    return {frozenset(members) for members in found.values()}


def test_the_levels_the_grid_offers_are_the_ones_the_pass_writes():
    assert list(browse.LEVELS) == list(stacks.LEVELS)
    assert browse.DEFAULT_LEVEL in stacks.LEVELS


def test_a_claim_to_the_top_is_told_from_the_score_without_its_taste():
    """`browse.standing` against what the pass adds up."""
    highest, lowest = stacks.RAISED, stacks.UNSCORED
    tiers = [
        crowd * stacks.EVERYBODY - behind
        for crowd in range(40)
        for behind in (stacks.EVERYBODY / 2, 0)
    ]
    for made in (0, stacks.MADE):
        standings = [{browse.standing(tier - made + taste) for taste in (lowest, 0.0, highest)} for tier in tiers]
        assert all(len(one) == 1 for one in standings)
        assert [one.pop() for one in standings] == sorted({browse.standing(tier - made) for tier in tiers})


def test_a_burst_is_one_stack_and_a_different_scene_is_another():
    a, b = scene(1), scene(2)
    photos = [photo("a1", 0, near(a, 0.2)), photo("a2", 1, near(a, 0.2)), photo("a3", 3, near(a, 0.2)),
              photo("b1", 5, near(b, 0.2), palette=9), photo("b2", 6, near(b, 0.2), palette=9)]
    assert drawn(photos) == {frozenset({"a1", "a2", "a3"}), frozenset({"b1", "b2"})}


def on(day: int, row: tuple) -> tuple:
    return (row[0], row[1].replace("06-01", f"06-{day:02d}"), *row[2:])


def test_no_stack_reaches_into_another_day():
    a = scene(1)
    photos = [photo("am", 0, near(a, 0.2)), photo("pm", 9 * 3600, near(a, 0.2)),
              on(2, photo("next", 0, near(a, 0.2)))]
    for level in stacks.LEVELS:
        assert frozenset({"next"}) in drawn(photos, level)
    assert drawn(photos, "day") == {frozenset({"am", "pm"}), frozenset({"next"})}


def tram_bar_tram(same: bool) -> dict[str, set[frozenset[str]]]:
    """Two trams, a bar, and a tram: the first one again, or another that looks like it."""
    a, b = scene(1), scene(2)
    photos = [photo("a1", 0, near(a, 0.2)), photo("a2", 9, near(a, 0.2)),
              photo("bar", 20, near(b, 0.2), palette=9), photo("a3", 30, near(a, 0.2))]
    said = {(one, "a3"): (same, True) for one in ("a1", "a2")}
    found: dict[str, set[frozenset[str]]] = {}
    for level, rows in stacks.assign(photos, said=said).items():
        members: dict[str, set[str]] = {}
        for name, stack, _ in rows:
            members.setdefault(stack, set()).add(name)
        found[level] = {frozenset(one) for one in members.values()}
    return found


def test_something_else_in_between_never_parts_the_same_subject():
    found = tram_bar_tram(same=True)
    whole = {frozenset({"a1", "a2", "a3"}), frozenset({"bar"})}
    assert found == {"subject": whole, "row": whole, "day": whole}


def test_something_else_in_between_ends_a_row_of_what_only_looks_alike():
    found = tram_bar_tram(same=False)
    apart = {frozenset({"a1", "a2"}), frozenset({"bar"}), frozenset({"a3"})}
    assert found["subject"] == found["row"] == apart
    assert found["day"] == {frozenset({"a1", "a2", "a3"}), frozenset({"bar"})}


def test_two_things_that_look_alike_are_one_subject_only_where_their_parts_match():
    """Alike as a whole either way; `parts` is what `details` read in each part of the frame."""
    seed, shared = np.random.default_rng(5), np.eye(384)
    photos = [photo(name, i * 300, unit(shared[0] * 0.52 ** 0.5 + shared[i + 1] * 0.48 ** 0.5))
              for i, name in enumerate(["castle", "nearer", "another"])]
    castle, another = (details.pack(seed.normal(size=(200, 384)).astype(np.float32)) for _ in range(2))
    parts = {"castle": castle.tobytes(), "nearer": castle[50:150].tobytes(), "another": another[:100].tobytes()}
    rows = stacks.assign(photos, parts=parts)["subject"]
    stack = {sha256: name for sha256, name, _ in rows}
    assert stack["castle"] == stack["nearer"] != stack["another"]


def test_a_photograph_with_the_camera_turned_gets_an_allowance(monkeypatch):
    just_short = stacks.LEVELS["subject"] - stacks.TURNED / 2
    monkeypatch.setattr(stacks, "same", lambda measures, times: np.full((len(times),) * 2, just_short))
    for wide, tiles in ((1, 2), (0, 1), (None, 2)):  # the last is square
        photos = [photo("upright", 0, near(scene(1), 0.2)), photo("other", 20, near(scene(1), 0.2), wide=wide)]
        assert len({stack for _, stack, _ in stacks.assign(photos)["subject"]}) == tiles


def test_the_larger_network_knows_a_thing_again_where_the_smaller_does_not():
    class Matched:
        def __init__(self, score):
            self.score = score

        def among(self, names):
            return np.full((2, 2), self.score, np.float32), np.full((2, 2), 6 * self.score, np.float32)

    seed, shared = np.random.default_rng(5), np.eye(384)
    photos = [photo(name, i * 20, unit(shared[0] * 0.6 ** 0.5 + shared[i + 1] * 0.4 ** 0.5))
              for i, name in enumerate(["front", "side"])]
    parts = {name: details.pack(seed.normal(size=(100, 384)).astype(np.float32)).tobytes() for name in ("front", "side")}
    for score, tiles in ((0.95, 1), (0.1, 2)):
        rows = stacks.assign(photos, parts=parts, matched=Matched(score))["subject"]
        assert len({stack for _, stack, _ in rows}) == tiles


def test_what_a_stricter_rule_holds_together_is_never_divided_by_who_is_in_it(monkeypatch):
    """One of the four is said to be of somebody else, which the looser rule would divide by."""
    held = np.array([0, 0, 2, 3])
    monkeypatch.setattr(stacks, "by_people", lambda stack, found, answers, known: (
        [([0], [1]), (stack[1:], [1] * (len(stack) - 1))] if 0 in stack else [(stack, [1] * len(stack))]))
    kept = stacks.keeping([0, 1, 2, 3], held, np.array([7, 8, 9, 9]), [], [], [])
    assert kept == [([0, 1], [7, 8]), ([2, 3], [1, 1])]


def test_what_somebody_said_of_a_pair_beats_what_it_looks_like():
    a, b = scene(1), scene(2)
    photos = [photo("a1", 0, near(a, 0.1)), photo("a2", 5, near(a, 0.1)), photo("b", 9, b, palette=9)]
    said = {("a1", "a2"): (False, True), ("a1", "b"): (True, True), ("a2", "b"): (False, True)}
    levels = stacks.assign(photos, said=said)
    stack = lambda level: {sha256: name for sha256, name, _ in levels[level]}
    assert stack("subject") == {"a1": "a1", "b": "a1", "a2": "a2"}
    assert set(stack("row").values()) == set(stack("day").values()) == {"a1"}


def test_a_near_identical_shot_after_something_else_is_not_a_copy():
    a = scene(1)
    photos = [photo("a1", 0, a, phash=1), photo("other", 20, scene(2), palette=9),
              photo("a2", 40, near(a, 0.02), phash=1)]
    rows = stacks.assign(photos, said={("a1", "a2"): (False, True)})["row"]
    assert len({stack for _, stack, _ in rows}) == 3


def test_small_steps_do_not_chain_across_an_afternoon():
    """Each frame resembles the next, and the ends share nothing."""
    stops = [scene(seed) for seed in range(1, 5)]
    photos = [
        photo(f"p{i:02d}", i * 40, unit(stops[i // 16] * (1 - i % 16 / 16) + stops[i // 16 + 1] * (i % 16 / 16)),
              palette=i // 6)
        for i in range(48)
    ]
    for level in stacks.LEVELS:
        for stack in drawn(photos, level):
            assert not {"p00", "p47"} <= stack


def test_each_looser_level_only_ever_merges():
    base = [scene(seed) for seed in range(6)]
    photos = [photo(f"p{i:02d}", i * 7, near(base[i // 8], 0.9), palette=i // 8) for i in range(48)]
    levels = [drawn(photos, level) for level in ("subject", "day")]
    for finer, coarser in zip(levels, levels[1:]):
        assert all(any(small <= big for big in coarser) for small in finer)


def test_a_resent_copy_joins_its_original_at_any_date():
    a = scene(1)
    photos = [photo("shot", 0, a, phash=0b1011), photo("copy", None, near(a, 0.05), phash=0b1010),
              photo("other", None, scene(3), phash=0b1011)]
    assert drawn(photos) == {frozenset({"shot", "copy"}), frozenset({"other"})}


def test_flat_frames_are_not_copies_of_each_other():
    a = scene(1)
    photos = [photo("black1", 0, a, phash=0, contrast=0.01),
              on(2, photo("black2", 0, a, phash=0, contrast=0.01))]
    assert len(drawn(photos)) == 2


def test_a_negative_perceptual_hash_is_read_as_its_bits():
    """SQLite stores the 64-bit hash signed."""
    a = scene(1)
    photos = [photo("shot", 0, a, phash=-1), photo("copy", None, near(a, 0.05), phash=-2)]
    assert drawn(photos) == {frozenset({"shot", "copy"})}


@pytest.mark.parametrize("better, worse", [
    ({}, {"brightness": 0.85, "blown": 0.3}),
    ({}, {"brightness": 0.1, "crushed": 0.4}),
    ({"focus": 1.0}, {"focus": -1.0}),
    ({"faces": 4, "frontal": 0.8}, {"faces": 2, "frontal": 0.8}),
    ({"faces": 2, "frontal": 0.9}, {"faces": 2, "frontal": 0.1}),
    ({"faces": 1, "frontal": 0.8, "face_focus": 1.0}, {"faces": 1, "frontal": 0.8, "face_focus": -1.5}),
])
def test_the_nicer_photograph_makes_the_better_cover(better, worse):
    a = scene(1)
    scores = {row[0]: row[2] for row in stacks.assign(
        [photo("better", 0, a, **better), photo("worse", 1, a, **worse)])["day"]}
    assert scores["better"] > scores["worse"]


def test_taste_decides_before_sharpness_and_an_unscored_photograph_goes_last():
    a = scene(1)
    photos = [photo("sharp", 0, a, taste=-1.0, focus=3.0), photo("liked", 1, a, taste=0.5, focus=-3.0),
              photo("unscored", 2, a, focus=5.0, contrast=0.4)]
    rows = sorted(stacks.assign(photos)["day"], key=lambda r: -r[2])
    assert [r[0] for r in rows] == ["liked", "sharp", "unscored"]


# -- what somebody said of them -------------------------------------------


def said(shown, best, sure=2, judge="sonnet", at="2026-12-26") -> verdicts.Verdict:
    return verdicts.Verdict(tuple(shown), frozenset(best), sure, "", judge, None, at)


def ranked(photos, *given, level="day") -> dict[str, list[str]]:
    """`{the photograph on top: the others, best first}`, with these verdicts given."""
    library = sqlite3.connect(":memory:")
    library.executescript("CREATE TABLE photo (id, rep_sha256); CREATE TABLE photo_member (sha256, photo_id)")
    found: dict[str, list[str]] = {}
    rows = stacks.assign(photos, verdicts.beaten(library, given))[level]
    for sha256, stack, _ in sorted(rows, key=lambda r: -r[2]):
        found.setdefault(stack, []).append(sha256)
    return {first: rest for first, *rest in found.values()}


def test_an_agent_beats_taste_and_opus_beats_sonnet_and_the_owners_old_picks_beat_nobody():
    photos = [photo(f"p{i}", i, scene(1), taste=t) for i, t in enumerate([1.0, 0.5, 0.0])]
    assert ranked(photos) == {"p0": ["p1", "p2"]}
    sonnet = said(["p0", "p1", "p2"], ["p1"], 3)
    assert ranked(photos, sonnet) == {"p1": ["p0", "p2"]}
    owner = said(["p0", "p1", "p2"], ["p2"], 3, "owner")
    opus = said(["p1", "p2"], ["p2"], 1, "claude-opus-5-6")
    for given in ([sonnet, owner], [owner, sonnet]):
        assert set(ranked(photos, *given)) == {"p1"}
    for given in ([sonnet, owner, opus], [opus, sonnet, owner]):
        assert set(ranked(photos, *given)) == {"p2"}
    # Opus saw no difference between two, and nothing Sonnet said of those two is left.
    level = said(["p0", "p1"], ["p0", "p1"], 0, "claude-opus-5-6")
    assert set(ranked(photos, sonnet, level)) == {"p0"}
    # Where nobody else has looked the owner's still counts.
    assert set(ranked(photos, owner)) == {"p2"}


def test_what_beat_the_favourite_is_on_top_and_not_a_third_nobody_compared():
    photos = [photo(f"p{i}", i, scene(1), taste=t) for i, t in enumerate([2.0, 0.0, 1.0])]
    assert ranked(photos, said(["p0", "p1"], ["p1"], 1)) == {"p1": ["p0", "p2"]}


def test_the_last_word_of_one_judge_is_the_one_that_counts():
    photos = [photo(f"p{i}", i, scene(1), taste=t) for i, t in enumerate([1.0, 0.0])]
    first, again = said(["p0", "p1"], ["p1"], 3), said(["p0", "p1"], ["p0"], 1, at="2026-12-28")
    assert set(ranked(photos, first)) == {"p1"}
    assert set(ranked(photos, first, again)) == set(ranked(photos, again, first)) == {"p0"}


def test_three_that_beat_each_other_in_a_ring_do_not_rise_for_ever():
    photos = [photo(f"p{i}", i, scene(1), taste=0.0) for i in range(3)]
    ring = [said(["p0", "p1"], ["p0"]), said(["p1", "p2"], ["p1"]), said(["p2", "p0"], ["p2"])]
    rows = stacks.assign(photos, {"p1": [frozenset({"p0"})], "p2": [frozenset({"p1"})], "p0": [frozenset({"p2"})]})
    assert len(ranked(photos, *ring)) == 1
    assert max(score for level in rows.values() for *_, score in level) <= stacks.RAISED


def test_no_difference_changes_nothing():
    photos = [photo("p0", 0, scene(1), taste=1.0), photo("p1", 1, scene(1), taste=0.0)]
    for judge in ("sonnet", "owner"):
        assert ranked(photos, said(["p0", "p1"], ["p0", "p1"], 0, judge)) == {"p0": ["p1"]}


def test_verdicts_outlive_a_regroup_that_splits_one_stack_and_adds_to_another():
    a, b = scene(1), scene(2)
    judged = [said(["a0", "a1", "b0", "b1"], ["a1"], 3), said(["b0", "b1"], ["b0"], 3)]
    now = [photo("a0", 0, a, taste=1.0), photo("a1", 1, a, taste=0.0),
           photo("b0", 5, b, palette=9, taste=0.0), photo("b1", 6, b, palette=9, taste=1.0),
           photo("b2", 7, b, palette=9, taste=0.5)]  # taken since, so in no verdict
    # a1 is not in b's stack, so losing to it there costs b0 and b1 nothing.
    assert ranked(now, *judged) == {"a1": ["a0"], "b0": ["b1", "b2"]}
    better = photo("b2", 7, b, palette=9, taste=2.0)
    assert ranked([*now[:-1], better], *judged) == {"a1": ["a0"], "b2": ["b0", "b1"]}


def test_a_copy_shares_what_was_said_of_its_original():
    a = scene(1)
    photos = [photo("lost", 0, near(a, 0.4), phash=0b1111 << 20, taste=0.0), photo("won", 1, near(a, 0.4), phash=0, taste=0.0)]
    copy = lambda of, taste: photo("copy", None, np.frombuffer(of[4], "<f4"), phash=of[3], taste=taste)
    verdict = said(["lost", "won"], ["won"], 3)
    assert ranked([*photos, copy(photos[0], 1.0)], verdict) == {"won": ["copy", "lost"]}
    assert ranked([*photos, copy(photos[1], 0.1)], verdict) == {"copy": ["won", "lost"]}


def test_a_verdict_does_not_put_on_top_a_photograph_that_shows_fewer_people():
    photos = burst("A", "AB", "AB")
    photos = [(*row[:-1], t) for row, t in zip(photos, [0.0, 1.0, 0.5])]
    assert set(ranked(photos, said(["p0", "p1", "p2"], ["p0"], 3))) == {"p1"}


# -- who is in a stack ----------------------------------------------------


def burst(*casts, **looks_like) -> list[tuple]:
    """One scene shot again and again, a second apart, with these people in it."""
    return [photo(f"p{i}", i, near(scene(1), 0.05), who=who, **looks_like.get(f"p{i}", {}))
            for i, who in enumerate(casts)]


def covers(photos, level="day") -> dict[str, set[str]]:
    """`{the photograph on top: everything in its stack}`."""
    rows = stacks.assign(photos)[level]
    return {
        max((r for r in rows if r[1] == name), key=lambda r: r[2])[0]: {r[0] for r in rows if r[1] == name}
        for name in {r[1] for r in rows}
    }


@pytest.mark.parametrize("level", list(stacks.LEVELS))
def test_everybody_in_a_stack_is_in_the_photograph_on_top(level):
    assert covers(burst("AB", "ABCD", "ABE", "ABC", "BF"), level) == {
        "p1": {"p0", "p1", "p3"}, "p2": {"p2"}, "p4": {"p4"}}


def test_two_people_taken_in_turn_are_two_stacks():
    assert set(map(frozenset, covers(burst("A", "A", "B", "B", "A")).values())) == {
        frozenset({"p0", "p1", "p4"}), frozenset({"p2", "p3"})}


def test_nobody_is_never_stacked_with_somebody():
    assert set(map(frozenset, covers(burst("", "A", "A", "")).values())) == {
        frozenset({"p0", "p3"}), frozenset({"p1", "p2"})}


def test_a_photograph_that_fits_two_stacks_goes_to_the_nearer():
    assert covers(burst("AB", "A", "A", "AC")) == {"p0": {"p0", "p1"}, "p3": {"p2", "p3"}}


def test_the_better_photograph_is_on_top_only_among_those_that_show_everybody():
    better = {"focus": 5.0, "frontal": 1.0, "faces": 1, "face_focus": 5.0}
    assert set(covers(burst("A", "AB", "AB", p0=better, p2={"focus": 1.0}))) == {"p2"}


def test_somebody_unsure_still_counts_as_shown_by_the_photograph_on_top():
    photos = burst("B", crowd(person("A"), person("B", score=0.5)), "A")
    assert covers(photos) == {"p1": {"p0", "p1", "p2"}}


@pytest.mark.parametrize("passer_by", [person("Z", tall=0.2), person("Z", score=0.5)],
                         ids=["small", "unsure"])
def test_a_passer_by_neither_divides_a_stack_nor_tops_it(passer_by):
    photos = burst("A", crowd(person("A"), passer_by), "A", p0={"focus": 3.0})
    assert covers(photos) == {"p0": {"p0", "p1", "p2"}}


def test_a_photograph_nobody_has_looked_at_yet_stays_where_it_was():
    assert drawn(burst("A", None, "A")) == {frozenset({"p0", "p1", "p2"})}


def test_two_people_in_one_photograph_are_never_one():
    (cast,) = stacks.recognise([np.frombuffer(crowd(person("A"), person("A")), people.FOUND)])
    assert len(cast.sure) == 2


def test_one_body_found_twice_is_one_person():
    again = list(person("A", score=0.95))
    again[3], again[5] = 0.5, 0  # a shorter box inside the first, with no face of its own
    (cast,) = stacks.recognise([np.frombuffer(crowd(person("A"), tuple(again)), people.FOUND)])
    assert len(cast.seen) == 1


def test_a_reviewer_who_saw_the_whole_stack_is_believed_over_the_detector():
    a = scene(1)
    photos = [photo(f"p{i}", i, near(a, 0.05), who=who, told=f"s1:{seen}")
              for i, (who, seen) in enumerate([("A", "A"), ("A", "B"), ("", "Ab"), ("Z", "")])]
    assert set(map(frozenset, covers(photos).values())) == {
        frozenset({"p0", "p1", "p2"}), frozenset({"p3"})}
    joined = [*photos, photo("p4", 4, near(a, 0.05), who="A")]  # taken since, so not reviewed
    assert set(map(frozenset, covers(joined).values())) == {
        frozenset({"p0", "p1", "p4"}), frozenset({"p2", "p3"})}  # that nobody is in p3 holds all the same


def test_a_stranger_the_reviewer_saw_does_not_count():
    a = scene(1)
    photos = [photo("ann", 0, near(a, 0.05), told="s1:A", taste=0.0), photo("him", 1, near(a, 0.05), told="s1:B"),
              photo("none", 2, near(a, 0.05), told="s1:", taste=2.0)]
    friend, stranger, unsure = (np.array([(kind, 0)]) for kind in (stacks.FRIEND, stacks.STRANGER, stacks.UNSURE))
    for him, stacked in ((friend, 3), (stranger, 2), (unsure, 2)):
        known = {"ann": friend, "him": him, "none": np.zeros((0, 2), int)}
        rows = stacks.assign(photos, known=known)["subject"]
        assert len({stack for _, stack, _ in rows}) == stacked


def test_somebody_the_detector_missed_in_one_photograph_still_counts():
    friend, stranger, missed = (
        np.array(rows, int).reshape(-1, 2) for rows in ([(stacks.FRIEND, 1)], [(stacks.STRANGER, 0)], []))
    assert [cast.sure for cast in stacks.told(["s:A", "s:A", "s:"], [friend, missed, missed])] == [{"A"}, {"A"}, set()]
    assert all("A" in cast.sure for cast in stacks.told(["s:A", "s:AB"], [friend, stranger]))


def test_only_people_the_owner_knows_have_to_be_in_the_photograph_on_top():
    a = scene(1)
    photos = [photo("both", 0, near(a, 0.05), who="AB"), photo("ann", 1, near(a, 0.05), who="A", taste=2.0),
              photo("bob", 2, near(a, 0.05), who="B")]
    friend, other, stranger, unsure = (
        (stacks.FRIEND, 1), (stacks.FRIEND, 2), (stacks.STRANGER, 0), (stacks.UNSURE, 0))

    def stacked(ann, bob):
        known = {"both": np.array([ann, bob]), "ann": np.array([ann]), "bob": np.array([bob])}
        rows = stacks.assign(photos, known=known)["subject"]
        tops: dict[str, tuple[float, str]] = {}
        for name, stack, score in rows:
            tops[stack] = max(tops.get(stack, (-np.inf, "")), (score, name))
        return sorted(name for _, name in tops.values()), len({stack for _, stack, _ in rows})

    assert stacked(friend, other) == (["both"], 1)
    assert stacked(stranger, stranger) == (["ann"], 1)  # the best one, whoever is in it
    assert stacked(unsure, unsure) == (["ann"], 1)
    # Bob does not count, so his photograph is of nobody, and that is not stacked with somebody.
    assert stacked(friend, stranger) == (["ann", "bob"], 2)


def test_somebody_whose_face_says_nothing_is_known_by_another_photograph_of_them():
    turned_away = np.array([(stacks.UNSURE, 0)])
    facing, stranger = np.array([(stacks.FRIEND, 1)]), np.array([(stacks.STRANGER, 0)])
    bodies = [np.array([person("A")], people.FOUND)] * 2
    assert all(cast.sure for cast in stacks.recognise(bodies, [turned_away, facing]))
    assert not any(cast.seen for cast in stacks.recognise(bodies, [turned_away, stranger]))
    assert all(cast.sure for cast in stacks.recognise(bodies, [None, facing]))


# -- describing a photograph ----------------------------------------------


def picture(blur: int = 0) -> np.ndarray:
    import cv2

    rgb = np.random.default_rng(3).integers(0, 255, (60, 90, 3), np.uint8)
    rgb = cv2.resize(rgb, (900, 600), interpolation=cv2.INTER_NEAREST)
    return cv2.GaussianBlur(rgb, (blur, blur), 0) if blur else rgb


def test_blur_lowers_focus_and_a_darker_exposure_does_not():
    sharp = looks.describe(picture())["focus"]
    assert looks.describe(picture(blur=31))["focus"] < sharp - 1
    assert abs(looks.describe((picture() * 0.6).astype(np.uint8))["focus"] - sharp) < 0.3


def test_a_face_turned_away_is_less_frontal_and_a_tiny_one_is_ignored():
    square = [300, 100, 200, 250, 350, 200, 450, 200, 400, 250, 0, 0, 0, 0]
    turned = [300, 100, 200, 250, 350, 200, 450, 200, 445, 250, 0, 0, 0, 0]
    tiny = [10, 10, 15, 20, 12, 15, 20, 15, 16, 18, 0, 0, 0, 0]
    assert looks.describe(picture(), [square])["frontal"] > looks.describe(picture(), [turned])["frontal"]
    assert looks.describe(picture(), [square, tiny])["faces"] == 1
    assert looks.describe(picture(), [tiny])["face_focus"] is None


def add(conn: sqlite3.Connection, sha256: str, kind: str = "image") -> None:
    conn.execute("INSERT INTO file (sha256, size, ext, kind, state, feature_ver, taken_src)"
                 " VALUES (?, 1, '.jpg', ?, 'published', '{}', 'exif:DateTimeOriginal')", (sha256, kind))
    conn.execute("INSERT INTO photo (rep_sha256, sort_key) VALUES (?, '2024-06-01T10:00:00')", (sha256,))


def test_only_new_photographs_are_described_and_a_missing_preview_is_named(conn, tmp_path):
    from PIL import Image

    from photolib.config import substrate_path

    names = [f"{i:064x}" for i in range(1, 5)]
    for name in names[:3]:
        add(conn, name)
    add(conn, names[3], "video")
    for name in names[:2]:
        path = substrate_path(tmp_path, name)
        path.parent.mkdir(parents=True, exist_ok=True)
        Image.fromarray(picture()).save(path)
    seen = []

    def encoder():
        def encode(batch):
            seen.append(len(batch))
            return np.stack([scene(1)] * len(batch))
        return encode

    fill = lambda: looks.fill(conn, tmp_path, encoder=encoder, detector=lambda: lambda rgb: [])
    assert fill() == {"described": 2, "unreadable": [names[2]]}
    assert fill() == {"described": 0, "unreadable": [names[2]]}
    assert seen == [2]
    photos = conn.execute(stacks._PHOTOS, (looks.MODEL, looks.MODEL_VERSION, looks.VERSION)).fetchall()
    stacks.store(conn, stacks.assign(photos))
    assert conn.execute("SELECT count(DISTINCT stack) FROM stack WHERE level = 'day'").fetchone() == (1,)


def test_a_photograph_is_of_the_people_a_reviewer_saw_or_else_the_ones_found(conn):
    names = [f"{i:064x}" for i in range(1, 5)]
    found = crowd(person("A"), person("B"), person("C", tall=0.2))  # the last is a passer-by
    rows = [(found, None), (b"", None), (found, "s1:Abc"), (found, "s1:")]
    for name, (blob, who) in zip(names, rows):
        add(conn, name)
        conn.execute("INSERT INTO people (sha256, version, found, who) VALUES (?, 1, ?, ?)", (name, blob, who))
    assert stacks.count_people(conn) == 4
    assert [n for n, in conn.execute("SELECT subjects FROM people ORDER BY sha256")] == [2, 0, 1, 0]
    assert stacks.count_people(conn) == 0


# -- the owner's corrections ----------------------------------------------


@pytest.fixture
def corrected(conn, migrated):
    """Four photographs in one stack, and the state-only connection fixes go through."""
    names = [f"{i:064x}" for i in range(1, 5)]
    for name in names:
        add(conn, name)
    conn.executemany("INSERT INTO stack VALUES (?, ?, ?, ?)",
                     [(level, name, names[0], i) for level in stacks.LEVELS for i, name in enumerate(names)])
    state = sqlite3.connect(migrated[1], isolation_level=None)

    def view(level="day"):
        from photolib import grid

        query = browse.parse({"stack": ["on"], "level": [level]}, kinds=("image",))
        sha = dict(conn.execute("SELECT id, rep_sha256 FROM photo"))
        return {frozenset(sha[i] for i in s.members): sha[s.cover] for s in grid.build_assignment(conn, query)}

    yield names, lambda **payload: stack_fixes.apply(state, payload), view
    state.close()


def test_the_best_scoring_photograph_is_the_cover_until_another_is_chosen(corrected):
    names, fix, view = corrected
    assert view() == {frozenset(names): names[3]}
    fix(action="cover", photos=[names[1]], over=names)
    assert view() == {frozenset(names): names[1]}
    fix(action="cover", photos=[names[2]], over=names)
    assert view() == {frozenset(names): names[2]}


def test_a_photograph_leaves_its_stack_at_every_level_even_the_one_it_names(corrected):
    names, fix, view = corrected
    fix(action="remove", photos=[names[0]])
    for level in stacks.LEVELS:
        assert set(view(level)) == {frozenset({names[0]}), frozenset(names[1:])}
    fix(action="reset", photos=[names[0]])
    assert set(view()) == {frozenset(names)}


def test_joining_puts_photographs_in_the_stack_named_and_survives_a_re_run(corrected, conn):
    names, fix, view = corrected
    alone = "a" * 64
    add(conn, alone)
    fix(action="join", photos=[alone], stack=names[0])
    assert set(view()) == {frozenset([*names, alone])}
    stacks.store(conn, {level: [(n, n, 0.0) for n in [*names, alone]] for level in stacks.LEVELS})
    assert frozenset({names[0], alone}) in set(view())


@pytest.mark.parametrize("payload, field", [
    ({"action": "delete", "photos": ["a" * 64]}, "action"),
    ({"action": "remove", "photos": []}, "photos"),
    ({"action": "remove", "photos": ["../x"]}, "photos"),
    ({"action": "remove", "photos": "a" * 64}, "photos"),
    ({"action": "cover", "photos": ["a" * 64, "b" * 64]}, "photos"),
    ({"action": "join", "photos": ["a" * 64]}, "stack"),
    ({"action": "join", "photos": ["a" * 64], "stack": "x"}, "stack"),
])
def test_a_malformed_correction_is_refused_by_name(corrected, payload, field):
    _, fix, _ = corrected
    with pytest.raises(stack_fixes.BadFix) as raised:
        fix(**payload)
    assert raised.value.field == field


@pytest.mark.parametrize("level", list(stacks.LEVELS))
def test_an_edit_is_under_its_original_and_never_on_top(level):
    a, b = scene(1), scene(2)
    edit = list(photo("edit", 5000, near(b, 0.2), palette=9, who="AB", taste=50.0))
    edit[1] = "2025-01-01T09:00:00"  # another day, looks like something else, and shows more people
    photos = [photo("shot", 0, a, taste=-3.0), photo("next", 1, near(a, 0.2), taste=1.0), tuple(edit)]
    rows = {name: (stack, score) for name, stack, score in
            stacks.assign(photos, {"shot": [(frozenset({"edit"}), 9.0)]}, made={"edit": "shot"})[level]}
    assert len({stack for stack, _ in rows.values()}) == 1
    assert rows["edit"][1] < rows["shot"][1] == -3.0 < rows["next"][1]


def test_an_edit_does_not_end_a_row():
    a = scene(1)
    photos = [photo("a1", 0, a), photo("edit", 1, scene(2), palette=9), photo("a2", 2, near(a, 0.2))]
    rows = {name: stack for name, stack, _ in stacks.assign(photos, made={"edit": "a1"})["row"]}
    assert len(set(rows.values())) == 1


def test_an_edit_with_no_original_here_gives_way_to_a_photograph_as_it_was_taken():
    a = scene(1)
    photos = [photo("edit", 0, a, taste=9.0), photo("shot", 1, near(a, 0.1), taste=1.0)]
    rows = stacks.assign(photos, made={"edit": None})["day"]
    assert len({stack for _, stack, _ in rows}) == 1
    assert max(rows, key=lambda row: row[2])[0] == "shot"
