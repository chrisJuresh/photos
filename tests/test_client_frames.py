"""Where an open stack's photographs are drawn, and which of them is large."""

from __future__ import annotations

import pytest

from client_js import call, needs_node

FRAMES = "ui/src/lib/frames.js"
WIDE, HIGH = 1456, 888
LANDSCAPE, PORTRAIT, PANORAMA = (1536, 1024), (1024, 1536), (2000, 820)


def frames(count: int, size=LANDSCAPE):
    return [{"id": i, "w": size[0], "h": size[1]} for i in range(count)]


def sheet(items, avail=WIDE, limit=HIGH):
    return call(FRAMES, "sheetOf", items, avail, limit)


@needs_node
@pytest.mark.parametrize("size", [LANDSCAPE, PORTRAIT, PANORAMA])
@pytest.mark.parametrize("count", [1, 2, 5, 7, 23, 95])
def test_every_frame_is_inside_the_window_uncropped_and_apart(count, size):
    boxes = sheet(frames(count, size))
    assert len(boxes) == count
    for box in boxes:
        assert box["x"] >= 0 and box["y"] >= 0
        assert box["x"] + box["w"] <= WIDE + 1 and box["y"] + box["h"] <= HIGH + 1
        assert box["w"] == pytest.approx(box["h"] * size[0] / size[1], abs=2)
    for i, a in enumerate(boxes):
        for b in boxes[i + 1 :]:
            assert (
                a["x"] + a["w"] <= b["x"]
                or b["x"] + b["w"] <= a["x"]
                or a["y"] + a["h"] <= b["y"]
                or b["y"] + b["h"] <= a["y"]
            )


@needs_node
def test_frames_of_one_burst_are_all_the_same_size_and_stand_in_columns():
    boxes = sheet(frames(7))
    assert len({(box["w"], box["h"]) for box in boxes}) == 1
    columns = sorted({box["x"] for box in boxes})
    last = [box["x"] for box in boxes if box["y"] == boxes[-1]["y"]]
    assert last == columns[: len(last)]


@needs_node
def test_frames_of_different_shapes_are_the_same_height():
    mixed = [*frames(3), *frames(2, PORTRAIT), *frames(1, PANORAMA)]
    assert len({box["h"] for box in sheet(mixed)}) == 1


@needs_node
def test_one_frame_fills_the_window_one_way_or_the_other():
    assert sheet(frames(1, PORTRAIT))[0]["h"] == HIGH
    assert sheet(frames(1, PANORAMA))[0]["w"] == WIDE


@needs_node
def test_a_window_with_no_room_has_a_box_for_every_frame():
    assert sheet(frames(3), 0, 0) == [{"x": 0, "y": 0, "w": 0, "h": 0}] * 3


@needs_node
def test_a_box_is_drawn_over_another_by_its_centre():
    box = {"x": 100, "y": 100, "w": 200, "h": 100}
    assert call(FRAMES, "onto", box, box) == "translate(0px, 0px) scale(1, 1)"
    small = {"x": 0, "y": 0, "w": 100, "h": 50}
    assert call(FRAMES, "onto", small, box) == "translate(-150px, -125px) scale(0.5, 0.5)"
    assert call(FRAMES, "onto", None, box) is None


@needs_node
def test_the_large_frame_is_followed_when_the_stack_changes():
    stack = frames(4)
    assert call(FRAMES, "largeIn", stack, None) == -1
    assert call(FRAMES, "largeIn", stack, {"id": 2, "at": 2}) == 2
    # Taken out: the next one is there now, or the last one if there is no next.
    assert call(FRAMES, "largeIn", [stack[0], stack[1], stack[3]], {"id": 2, "at": 2}) == 2
    assert call(FRAMES, "largeIn", stack[:3], {"id": 3, "at": 3}) == 2
    # One photograph is not a stack, and already fills the window.
    assert call(FRAMES, "largeIn", stack[:1], {"id": 1, "at": 1}) == -1
