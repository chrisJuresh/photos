"""The cards behind a stack's cover: which photographs they are and where they stand."""

from __future__ import annotations

import json
import subprocess

import pytest

from client_js import ROOT, call, needs_node

LAYOUT = "ui/src/lib/layout.js"
GAP = 4  # layout.js's, between rows as between tiles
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
@pytest.mark.parametrize("look, most", [*LOOKS.items(), ("plain", 0)])
def test_the_painter_and_the_tiles_draw_the_same_cards_behind_a_cover(look, most):
    """Both ask `behind`, and never for more than the look has room for."""
    drawn = call(LAYOUT, "behind", look, tile(9))
    assert drawn == (call(LAYOUT, "peeks", tile(9), most) if most else [])
    assert len(drawn) == most
    assert call(LAYOUT, "behind", look, {"id": 1, "w": 3, "h": 2}) == []


@needs_node
@pytest.mark.parametrize("look", LOOKS)
@pytest.mark.parametrize("w, h", [(110, 165), (260, 175), (900, 180)])
def test_cards_show_only_above_their_cover_and_inside_their_own_tile(look, w, h):
    """So a deck never covers the photograph beside it or the row above."""
    cards = call(LAYOUT, "cards", look, LOOKS[look], w, h)
    assert len(cards) == LOOKS[look]
    above, shown = 0, float("inf")
    for card in cards:
        top, bottom, inset = edges(card["rest"], w, h)
        assert 0 < -top - above < shown  # a strip above the one in front, and a thinner one
        assert bottom <= h and 0 <= inset <= w * 0.1 + 1e-6
        above, shown = -top, -top - above
    assert above == pytest.approx(call(LAYOUT, "strip", look, tile(LOOKS[look] + 1)))


@needs_node
@pytest.mark.parametrize("look", LOOKS)
@pytest.mark.parametrize("count", [1, 3, 5])
def test_pointing_at_a_deck_spreads_it_without_touching_the_row_above(look, count):
    count = min(count, LOOKS[look])
    room = call(LAYOUT, "strip", look, tile(count + 1)) + GAP
    risen = 0
    for card in call(LAYOUT, "cards", look, count, 260, 175):
        assert card["rest"]["y"] - card["open"]["y"] > risen  # further back, further up
        risen = card["rest"]["y"] - card["open"]["y"]
        assert -edges(card["open"], 260, 175)[0] < room


@needs_node
def test_a_stack_of_two_draws_one_card():
    assert len(call(LAYOUT, "cards", "solitaire", 1, 260, 175)) == 1


@needs_node
def test_only_a_stack_gives_up_height_and_only_for_the_cards_it_draws():
    assert call(LAYOUT, "strip", "plain", tile(5)) == 0  # stacking off
    assert call(LAYOUT, "strip", "deck", {"id": 1, "w": 3, "h": 2}) == 0
    assert 0 < call(LAYOUT, "strip", "deck", tile(2)) < call(LAYOUT, "strip", "deck", tile(4))
    assert call(LAYOUT, "strip", "deck", tile(6)) == call(LAYOUT, "strip", "deck", tile(137))


@needs_node
@pytest.mark.parametrize("look", LOOKS)
@pytest.mark.parametrize("width", [390, 1250, 2560])
def test_a_row_with_stacks_is_full_and_crops_nothing(look, width):
    """Each cover keeps its photograph's shape, and every row but the last ends at the edge.
    The last fills it or stands at the usual height."""
    items = [tile(size) for size in (1, 5, 2, 1, 137, 3, 1, 1, 12, 1)]
    script = f"""
      import {{ packRows, rowBoxes }} from {json.dumps((ROOT / LAYOUT).as_uri())};
      const items = {json.dumps(items)}, rows = [];
      packRows(items, 0, {width}, true, (from, to, height) =>
        rows.push({{ top: 0, height, from, to }}), {json.dumps(look)});
      console.log(JSON.stringify(rows.map((row) =>
        [row.height, rowBoxes(row, items, {width}, {json.dumps(look)})])));
    """
    done = subprocess.run(["node", "--input-type=module", "-e", script], capture_output=True,
                          text=True, stdin=subprocess.DEVNULL, timeout=60, check=True)
    rows = json.loads(done.stdout)
    assert rows
    for i, (height, boxes) in enumerate(rows):
        full = boxes[-1]["x"] + boxes[-1]["w"] == width
        assert full or (i == len(rows) - 1 and height == 220)
        for box in boxes:
            assert box["w"] / (height - box["dy"]) == pytest.approx(3 / 2, rel=0.02)
