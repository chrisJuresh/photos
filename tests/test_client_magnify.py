"""Zooming into an open photograph: `ui/src/lib/magnify.js`."""

import pytest
from client_js import call, needs_node

MODULE = "ui/src/lib/magnify.js"
WHOLE = {"scale": 1, "x": 0, "y": 0}
ROOM = {"w": 1000, "h": 800}
BOX = {"x": 100, "y": 50, "w": 800, "h": 600}
pytestmark = needs_node


def test_what_is_under_the_pointer_stays_under_it():
    point = {"x": 700, "y": 200}
    view = call(MODULE, "zoomed", WHOLE, 3, point, BOX, ROOM, 8)
    # The point was 200 right of the middle and 150 above it, and is three times as far now.
    assert view["scale"] == 3
    assert view["x"] + 3 * 200 == 200 and view["y"] - 3 * 150 == -150


def test_it_goes_no_closer_than_the_most_and_no_further_than_whole():
    point = {"x": 700, "y": 200}
    assert call(MODULE, "zoomed", WHOLE, 100, point, BOX, ROOM, 8)["scale"] == 8
    assert call(MODULE, "zoomed", {"scale": 2, "x": 90, "y": 9}, 0.1, point, BOX, ROOM, 8) == WHOLE


def test_a_drag_stops_at_the_edge_and_does_nothing_to_a_whole_one():
    assert call(MODULE, "moved", WHOLE, 50, 50, BOX, ROOM) == WHOLE
    view = call(MODULE, "moved", {"scale": 2, "x": 0, "y": 0}, 9999, -9999, BOX, ROOM)
    assert BOX["x"] + 400 + view["x"] - 800 == 0  # its left edge is the window's
    assert BOX["y"] + 300 + view["y"] + 600 == ROOM["h"]  # and its bottom one


@pytest.mark.parametrize(("long", "most"), [(0, 8), (4600, 8), (22080, 27.6)])
def test_a_panorama_can_be_gone_further_into(long, most):
    assert call(MODULE, "closest", BOX, long, 2) == pytest.approx(most)


def test_the_wheel_away_from_you_goes_in():
    turn = {"deltaY": -100, "deltaMode": 0, "ctrlKey": False}
    assert 1.15 < call(MODULE, "turned", turn) < 1.3
    assert call(MODULE, "turned", {**turn, "deltaY": -3, "deltaMode": 1}) == pytest.approx(1.22, abs=0.02)
    assert call(MODULE, "turned", {**turn, "deltaY": 100}) < 1
