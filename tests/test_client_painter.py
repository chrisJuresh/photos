"""What the grid's painter works out before it draws: the crop, and where its canvas goes."""

from __future__ import annotations

import base64

import pytest

from client_js import call, needs_node

PAINTER = "ui/src/lib/painter.js"
THUMBHASH = "ui/src/lib/thumbhash.js"


@needs_node
@pytest.mark.parametrize(
    ("size", "box", "expected"),
    [
        ((300, 200), (300, 200), [1, 1]),
        ((400, 200), (200, 200), [0.5, 1]),  # wider than its box: the sides go
        ((200, 400), (200, 200), [1, 0.5]),  # taller: the top and bottom go
        ((None, None), (200, 200), [1, 1]),
        ((0, 10), (200, 200), [1, 1]),
    ],
)
def test_a_photograph_fills_its_box_and_is_cropped_to_it(size, box, expected):
    item = {"w": size[0], "h": size[1]}
    assert call(PAINTER, "crop", item, *box) == pytest.approx(expected)


@needs_node
@pytest.mark.parametrize(
    ("top", "whole", "upward", "expected"),
    [
        (9000, 100_000, False, 8000),  # a window behind the reader, three ahead
        (9000, 100_000, True, 6000),
        (200, 100_000, False, 0),  # not above the sheet
        (99_000, 100_000, False, 95_000),  # nor past its end, which would lengthen the page
        (-80, 100_000, True, 0),
        (0, 1200, False, 0),  # a sheet shorter than the canvas
    ],
)
def test_the_canvas_lies_ahead_and_stays_inside_the_sheet(top, whole, upward, expected):
    tall = min(5000, whole)
    assert call(PAINTER, "berth", top, 1000, tall, whole, upward) == expected


@needs_node
def test_the_average_colour_is_the_hash_header():
    # l = 63/63, p and q at the middle of their range: a near-white grey.
    head = 63 | (32 << 6) | (32 << 12)
    text = base64.b64encode(head.to_bytes(3, "little") + b"\0\0").decode()
    assert call(THUMBHASH, "averageColour", text) == pytest.approx([1, 0.99, 0.99], abs=0.02)


@needs_node
@pytest.mark.parametrize("text", ["", "AA==", "not base64!"])
def test_a_malformed_hash_has_no_colour(text):
    assert call(THUMBHASH, "averageColour", text) is None
