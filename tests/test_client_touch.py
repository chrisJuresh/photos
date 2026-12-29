"""Fingers on an open photograph: `ui/src/lib/touch.js`."""

import json
import subprocess

import pytest
from client_js import ROOT, needs_node

pytestmark = needs_node


def said(*events):
    """What a run of `(what, finger, x, y, ms)` comes to."""
    script = """
      const { createTouch } = await import("./ui/src/lib/touch.js");
      const said = [];
      const say = (name) => (...args) => said.push([name, ...args]);
      const touch = createTouch({ onpinch: say("pinch"), onpan: say("pan"), onthrow: say("throw"), ontap: say("tap") });
      for (const [what, pointerId, clientX, clientY, timeStamp] of JSON.parse(process.argv[1]))
        touch[what]({ pointerId, clientX, clientY, timeStamp });
      console.log(JSON.stringify(said));
    """
    done = subprocess.run(["node", "--input-type=module", "-e", script, json.dumps(events)], cwd=ROOT,
                          stdin=subprocess.DEVNULL, capture_output=True, text=True, check=True, timeout=60)
    return json.loads(done.stdout)


def test_two_fingers_twice_as_far_apart_are_twice_as_large_about_their_middle():
    assert said(("down", 1, 100, 100, 0), ("down", 2, 200, 100, 5), ("move", 2, 300, 100, 20)) == [
        ["pinch", 2, {"x": 150, "y": 100, "gap": 100}, 50, 0]
    ]


def test_the_finger_left_from_a_pinch_moves_it_without_a_jump_and_is_no_tap():
    assert said(("down", 1, 100, 100, 0), ("down", 2, 200, 100, 5), ("up", 1, 100, 100, 30),
                ("move", 2, 205, 101, 40), ("up", 2, 205, 101, 400)) == [["pan", 5, 1]]


def test_a_finger_that_hardly_moves_taps_and_two_soon_are_a_double_tap():
    tap = [("down", 1, 50, 50, 0), ("move", 1, 53, 50, 20), ("up", 1, 53, 50, 40)]
    again = [("down", 2, 60, 50, 200), ("up", 2, 60, 50, 240)]
    assert said(*tap, *again) == [["tap", {"x": 53, "y": 50}, False], ["tap", {"x": 60, "y": 50}, True]]
    late = [("down", 2, 60, 50, 900), ("up", 2, 60, 50, 940)]
    assert [one[2] for one in said(*tap, *late)] == [False, False]


@pytest.mark.parametrize(("lifted", "thrown"), [(50, True), (300, False)])
def test_a_finger_that_lifts_while_moving_throws_it(lifted, thrown):
    heard = said(("down", 1, 0, 0, 0), ("move", 1, 20, 0, 16), ("move", 1, 40, 0, 32), ("up", 1, 40, 0, lifted))
    assert heard[0] == ["pan", 20, 0]
    assert [one[0] for one in heard[1:]] == (["throw"] if thrown else [])


def test_what_the_browser_takes_for_itself_is_no_tap():
    assert said(("down", 1, 0, 0, 0), ("cancel", 1, 0, 0, 10), ("up", 1, 0, 0, 20)) == []
