"""The prints behind a stack's cover: which photographs they are and where they lie."""

from __future__ import annotations

import math

import pytest

from client_js import call, needs_node

LAYOUT = "ui/src/lib/layout.js"

# layout.js's: the gaps each look opens beside and between rows, and above the first.
SPACING = {"pile": (22, 34, 14), "fan": (28, 30, 14), "sheaf": (10, 36, 26)}


def tile(size, cover=0):
    frames = [{"id": i, "s": f"{i:064x}", "w": 3, "h": 2} for i in range(size)]
    return {**frames[cover], "m": frames}


def peeks(size, cover=0):
    return [frame["id"] for frame in call(LAYOUT, "peeks", tile(size, cover))]


def overhang(card, w, h):
    """How far a print reaches past each side of its cover: left, right, top, bottom."""
    turn = math.radians(card["r"])
    half_w = (w * abs(math.cos(turn)) + h * abs(math.sin(turn))) * card["s"] / 2
    half_h = (w * abs(math.sin(turn)) + h * abs(math.cos(turn))) * card["s"] / 2
    x, y = card["x"], card["y"]
    return half_w - x - w / 2, half_w + x - w / 2, half_h - y - h / 2, half_h + y - h / 2


@needs_node
def test_a_photograph_alone_has_nothing_behind_it():
    assert peeks(1) == []
    # Stacking off: the payload carries no members at all.
    assert call(LAYOUT, "peeks", {"id": 1, "w": 3, "h": 2}) == []


@needs_node
def test_a_small_stack_shows_every_other_frame_and_never_the_cover():
    assert peeks(2) == [1]
    assert peeks(4, cover=2) == [0, 1, 3]


@needs_node
def test_a_large_stack_shows_three_spread_through_it():
    shown = peeks(90, cover=10)
    assert len(shown) == 3
    assert shown == sorted(shown)
    assert shown[0] < 30 < shown[1] < 60 < shown[2]
    assert peeks(90, cover=10) == shown


@needs_node
@pytest.mark.parametrize("look", SPACING)
@pytest.mark.parametrize("w, h", [(110, 165), (260, 175), (900, 180)])
def test_prints_at_rest_stay_in_the_gaps_round_their_tile(look, w, h):
    """So a pile never covers the photograph beside it, whatever its shape."""
    gap, row, lead = SPACING[look]
    for card in call(LAYOUT, "prints", look, 3, w, h, 1):
        left, right, top, bottom = overhang(card["rest"], w, h)
        assert max(left, right) <= gap
        assert top <= min(row, lead + 14)  # the header's own clearance is above `lead`
        assert bottom <= row


@needs_node
@pytest.mark.parametrize("look", SPACING)
def test_pointing_at_a_pile_spreads_it(look):
    for card in call(LAYOUT, "prints", look, 3, 260, 175, 0):
        assert max(overhang(card["open"], 260, 175)) > max(overhang(card["rest"], 260, 175))


@needs_node
def test_a_stack_of_two_draws_one_print():
    assert len(call(LAYOUT, "prints", "pile", 1, 260, 175, 0)) == 1
