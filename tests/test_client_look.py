"""A face looked at in its whole photograph: `ui/src/people/look.js`."""

import pytest
from client_js import call, needs_node

MODULE = "ui/src/people/look.js"
ROOM = {"w": 390, "h": 520}
pytestmark = needs_node


def test_all_of_a_photograph_is_seen_in_the_middle():
    assert call(MODULE, "fitted", {"w": 384, "h": 192}, ROOM) == {"x": 0, "y": 162.5, "w": 390, "h": 195}
    assert call(MODULE, "fitted", {"w": 100, "h": 400}, ROOM) == {"x": 130, "y": 0, "w": 130, "h": 520}


def test_the_ring_is_round_the_face_and_is_seen_however_small_that_is():
    ring = call(MODULE, "ringed", [0.25, 0.5, 0.25, 0.25], 400, 400)
    assert ring == pytest.approx({"x": 80, "y": 180, "w": 140, "h": 140})
    far = call(MODULE, "ringed", [0.5, 0.5, 0.01, 0.01], 400, 400)
    assert far == pytest.approx({"x": 187, "y": 187, "w": 30, "h": 30})


@pytest.mark.parametrize("box", [[-0.6, -0.3, 0.9, 0.9], [0.95, 0.9, 0.3, 0.4], [0.99, -0.01, 0.01, 0.01], [-0.1, -0.1, 1.2, 1.2]])
def test_the_ring_stays_in_the_photograph(box):
    ring = call(MODULE, "ringed", box, 400, 300)
    assert ring["x"] >= 0 and ring["y"] >= 0
    assert ring["x"] + ring["w"] <= 400.001 and ring["y"] + ring["h"] <= 300.001
    assert min(ring["w"], ring["h"]) >= 30


def test_going_in_to_a_face_puts_it_in_the_middle_and_no_further_than_the_edge():
    box = {"x": 0, "y": 162.5, "w": 390, "h": 195}
    view = call(MODULE, "closeTo", [0.4, 0.4, 0.1, 0.1], box, ROOM, 8)
    assert view["scale"] == pytest.approx(4.5)
    assert view["x"] == pytest.approx(0.05 * 390 * 4.5) and view["y"] == pytest.approx(0.05 * 195 * 4.5)
    corner = call(MODULE, "closeTo", [0, 0, 0.1, 0.1], box, ROOM, 8)
    assert corner["x"] == pytest.approx((390 * corner["scale"] - 390) / 2)  # its left edge is the room's
    # One that fills the photograph already is still gone in to a little, and a tiny one no more than the most.
    assert call(MODULE, "closeTo", [0, 0, 1, 1], box, ROOM, 8)["scale"] == 1.5
    assert call(MODULE, "closeTo", [0.5, 0.5, 0.001, 0.001], box, ROOM, 8)["scale"] == 8


@pytest.mark.parametrize(("pull", "speed", "comes"), [
    ({"x": -80, "y": 0}, None, 1),
    ({"x": 80, "y": 0}, None, -1),
    ({"x": -20, "y": 0}, None, 0),
    ({"x": -20, "y": 0}, {"x": -0.8, "y": 0}, 1),
    ({"x": -20, "y": 0}, {"x": 0.8, "y": 0}, 0),  # thrown back
    ({"x": 0, "y": 120}, None, "close"),
    ({"x": 0, "y": 30}, None, 0),
    ({"x": 0, "y": 30}, {"x": 0, "y": 0.9}, "close"),
    ({"x": 0, "y": 0}, {"x": 0, "y": 0.9}, 0),
])
def test_what_letting_go_comes_to(pull, speed, comes):
    assert call(MODULE, "swiped", *([pull, speed] if speed else [pull])) == comes
