"""The cards behind a stack's cover: which photographs they are and where they stand."""

from __future__ import annotations

import pytest

from client_js import call, needs_node

LAYOUT = "ui/src/lib/layout.js"
LOOKS = {"deck": 5, "solitaire": 4, "framed": 3}  # and the most cards each draws


def tile(size, cover=0):
    frames = [{"id": i, "s": f"{i:064x}", "w": 3, "h": 2} for i in range(size)]
    return {**frames[cover], "m": frames}


def peeks(size, cover=0, most=3):
    return [frame["id"] for frame in call(LAYOUT, "peeks", tile(size, cover), most)]


def edges(card, w, h):
    """A card's box relative to its cover: top, bottom and the inset at each side."""
    spare = h * (1 - card["s"]) / 2
    return card["y"] + spare, h + card["y"] - spare, w * (1 - card["s"]) / 2


@needs_node
def test_a_photograph_alone_has_nothing_behind_it():
    assert peeks(1) == []
    # Stacking off: the payload carries no members at all.
    assert call(LAYOUT, "peeks", {"id": 1, "w": 3, "h": 2}, 3) == []


@needs_node
def test_a_small_stack_shows_every_other_frame_and_never_the_cover():
    assert peeks(2) == [1]
    assert peeks(4, cover=2) == [0, 1, 3]


@needs_node
def test_a_large_stack_shows_three_spread_through_it():
    shown = peeks(90, cover=10)
    assert len(shown) == 3
    assert shown[0] < 30 < shown[1] < 60 < shown[2]


@needs_node
@pytest.mark.parametrize("look", LOOKS)
@pytest.mark.parametrize("w, h", [(110, 165), (260, 175), (900, 180)])
def test_cards_show_only_above_their_cover_and_inside_the_gap(look, w, h):
    """So a deck never covers the photograph beside it or the row above."""
    room = call(LAYOUT, "spacing", look)
    cards = call(LAYOUT, "cards", look, LOOKS[look], w, h)
    assert len(cards) == LOOKS[look]
    above, shown = 0, float("inf")
    for card in cards:
        top, bottom, inset = edges(card["rest"], w, h)
        assert 0 < -top - above < shown  # a strip above the one in front, and a thinner one
        assert bottom <= h and 0 <= inset <= w * 0.1 + 1e-6
        above, shown = -top, -top - above
    assert above <= room["lead"] + 1e-6 < room["row"]


@needs_node
@pytest.mark.parametrize("look", LOOKS)
@pytest.mark.parametrize("count", [1, 3, 5])
def test_pointing_at_a_deck_spreads_it_without_touching_the_row_above(look, count):
    risen = 0
    for card in call(LAYOUT, "cards", look, count, 260, 175):
        assert card["rest"]["y"] - card["open"]["y"] > risen  # further back, further up
        risen = card["rest"]["y"] - card["open"]["y"]
        assert -edges(card["open"], 260, 175)[0] <= call(LAYOUT, "spacing", look)["row"] - 4 + 1e-6


@needs_node
def test_a_stack_of_two_draws_one_card():
    assert len(call(LAYOUT, "cards", "solitaire", 1, 260, 175)) == 1


@needs_node
def test_with_stacking_off_rows_sit_as_close_as_tiles():
    assert call(LAYOUT, "spacing", "plain") == {"row": 4, "lead": 0}
