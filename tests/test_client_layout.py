"""`rowBoxes` — where the grid draws each tile in a row.

This is the walk the renderer used to hold inline. It is asserted here rather
than through the browser because it is about to acquire a second caller: a
rubber-band hit-test has to say which tiles a drag covers without those tiles
being mounted, and a hit-test that disagrees with the renderer is the worst
failure that feature has. The two agree by sharing this function; these tests
say what it computes.
"""

from __future__ import annotations

import pytest

from client_js import call, needs_node

LAYOUT = "ui/src/lib/layout.js"
GAP = 4  # layout.js's, restated so the expected boxes below are arithmetic


def square(count: int) -> list[dict[str, int]]:
    return [{"w": 100, "h": 100} for _ in range(count)]


def boxes(items, height, avail, from_=0, to=None):
    row = {"top": 0, "height": height, "from": from_, "to": len(items) if to is None else to}
    return call(LAYOUT, "rowBoxes", row, items, avail)


@needs_node
def test_a_full_row_is_flush_to_both_edges():
    """Three square tiles at the height that exactly fills 668px. The row starts
    at the left edge and ends at the right one, with one gap between each pair."""
    result = boxes(square(3), 220, 220 * 3 + GAP * 2)
    assert result == [
        {"index": 0, "x": 0, "w": 220, "dy": 0},
        {"index": 1, "x": 224, "w": 220, "dy": 0},
        {"index": 2, "x": 448, "w": 220, "dy": 0},
    ]


@needs_node
@pytest.mark.parametrize("avail", [1187, 1440, 1913])
def test_the_last_tile_absorbs_the_rounding(avail: int):
    """Each tile's width is rounded to a whole pixel, so a row of them lands
    somewhere near the right edge rather than on it. The last tile takes the
    remainder, which is what keeps the edge straight at every window width."""
    items = [{"w": 3, "h": 2}, {"w": 4, "h": 5}, {"w": 16, "h": 9}, {"w": 1, "h": 1}]
    shapes = sum(item["w"] / item["h"] for item in items)
    result = boxes(items, round((avail - GAP * 3) / shapes), avail)
    assert result[0]["x"] == 0
    assert result[-1]["x"] + result[-1]["w"] == avail
    for before, after in zip(result, result[1:]):
        assert after["x"] == before["x"] + before["w"] + GAP


@needs_node
def test_photographs_left_over_on_the_last_row_are_not_stretched_across_it():
    """The flush-right rule is for rounding. Handing the last tile the rest of a
    row the photographs ran out on would crop it to a letterbox."""
    result = boxes(square(2), 220, 1200)
    assert result == [
        {"index": 0, "x": 0, "w": 220, "dy": 0},
        {"index": 1, "x": 224, "w": 220, "dy": 0},
    ]


@needs_node
def test_a_single_portrait_left_over_keeps_its_shape():
    assert boxes([{"w": 2, "h": 3}], 220, 1440) == [{"index": 0, "x": 0, "w": 147, "dy": 0}]


@needs_node
def test_a_row_is_walked_from_its_own_offset():
    """Rows index into the whole item array, not into a slice of it, so a row in
    the middle of a page reports the indices its tiles actually have."""
    result = boxes(square(5), 100, 312, from_=2, to=5)
    assert [box["index"] for box in result] == [2, 3, 4]
    assert [box["x"] for box in result] == [0, 104, 208]


@needs_node
@pytest.mark.parametrize(
    ("item", "w", "h", "dpr", "expected"),
    [
        ({"w": 6000, "h": 4000}, 570, 380, 1, True),  # the largest zoom
        ({"w": 4000, "h": 6000}, 253, 380, 1, True),
        ({"w": 6000, "h": 4000}, 330, 220, 1, False),  # the usual one
        ({"w": 6000, "h": 4000}, 330, 220, 2, True),  # on a finer screen
        ({"w": 384, "h": 256}, 570, 380, 2, False),  # it is its own thumbnail
        ({"w": None, "h": None}, 380, 380, 1, True),
    ],
)
def test_a_tile_outgrows_its_thumbnail(item, w, h, dpr, expected):
    assert call(LAYOUT, "outgrows", item, w, h, dpr) is expected


@needs_node
def test_the_adapter_reaches_any_named_export():
    """The seam is not `rowBoxes`-shaped. `aspect` is a second export with a
    different signature, and later tickets point the same adapter at the deck
    geometry, the marquee hit-test, the marking reducer and the share formatter."""
    assert call(LAYOUT, "aspect", {"w": 300, "h": 200}) == 1.5
    assert call(LAYOUT, "aspect", {"w": None, "h": None}) == 1
