"""Where the arrow keys go on the sheet: `ui/src/lib/bearings.js`."""

from __future__ import annotations

import pytest
from client_js import call, needs_node

pytestmark = needs_node

# Three rows on a 304px sheet of 100px photographs: three squares, one wide, two halves.
ITEMS = [{"w": 1, "h": 1}] * 3 + [{"w": 3, "h": 1}] + [{"w": 3, "h": 2}] * 2
ROWS = [
    {"top": 0, "height": 100, "from": 0, "to": 3},
    {"top": 104, "height": 100, "from": 3, "to": 4},
    {"top": 208, "height": 100, "from": 4, "to": 6},
]
SHEET = {"rows": ROWS, "items": ITEMS, "width": 308, "look": "plain"}


def go(at: int, key: str, goal: float | None = None, page: int = 210):
    return call("ui/src/lib/bearings.js", "step", SHEET, at, key, page, goal)


@pytest.mark.parametrize(
    "at, key, lands",
    [
        (2, "ArrowRight", 3),  # onto the next row, as reading goes
        (3, "ArrowLeft", 2),
        (0, "ArrowLeft", 0),
        (5, "ArrowRight", 5),
        (4, "Home", 0),
        (1, "End", 5),
        (1, "ArrowUp", 1),
        (5, "ArrowDown", 5),
        (0, "PageDown", 4),
        (5, "PageUp", 2),
    ],
)
def test_a_key_lands_on_a_tile_and_stops_at_the_ends(at, key, lands):
    assert go(at, key)["at"] == lands


def test_down_and_up_again_comes_back_to_the_same_column():
    """The wide row in the middle must not pull the reader over to its centre."""
    first = go(2, "ArrowDown")
    second = go(first["at"], "ArrowDown", first["goal"])
    assert (first["at"], second["at"]) == (3, 5)
    back = go(3, "ArrowUp", second["goal"])
    assert back["at"] == 2


def test_moving_sideways_forgets_the_column():
    assert go(1, "ArrowRight", goal=20)["goal"] is None


def test_a_key_with_no_meaning_here_is_left_alone():
    assert go(1, "a") is None


def test_a_photograph_without_a_date_is_not_given_one():
    assert call("ui/src/lib/day.js", "monthName", None) == {"name": "No date", "year": ""}
    assert call("ui/src/lib/day.js", "monthName", "2025-08-14")["year"] == "2025"
