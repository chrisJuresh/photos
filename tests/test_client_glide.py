"""The grid going from one size to another: how one arrangement of the rows becomes the next,
and how the size follows the slider."""

from __future__ import annotations

import json
import random
import subprocess

import pytest
from client_js import ROOT, call, needs_node

pytestmark = needs_node

GLIDE = "ui/src/lib/glide.js"
ZOOM = "ui/src/lib/zoom.js"

# Packs one sheet at two sizes and joins them, each held still at the same photograph. Says
# where every photograph is at a few moments on the way, both arrangements being drawn at
# the one size the picture has just then.
JOIN = """
import { stackRows, rowBoxes } from "./ui/src/lib/layout.js";
import { join } from "./ui/src/lib/glide.js";
let text = "";
for await (const chunk of process.stdin) text += chunk;
const { items, width, look, order, sizes, held, vh } = JSON.parse(text);
const [a, b] = sizes.map((size) => {
  const rows = [];
  stackRows(rows, items, 0, width, true, look, order, false, size);
  const row = rows.find((one) => one.to > held);
  return { rows, items, width, look, size, middle: row.top + row.height / 2, centre: width / 2 };
});
const span = (one) => [one.middle - vh / 2, one.middle + vh / 2];
const near = join(a, b, span(a), span(b));
const boxes = (one) => one.rows.flatMap((row) =>
  row.top + row.height < span(one)[0] || row.top > span(one)[1] ? [] :
  rowBoxes(row, items, width, look).map(({ index, x, w, dy }) => (
    { index, x, y: row.top + dy, w, h: row.height - dy })));
const moments = [0, 0.25, 0.5, 0.75, 1].map((turn) => {
  const size = sizes[0] * (sizes[1] / sizes[0]) ** turn;
  const seen = (one, box) => {
    const k = size / one.size;
    return [(box.x - width / 2) * k, (box.top - one.middle) * k, box.w * k];
  };
  return near.filter((one) => one.fade === 0).map((one) => {
    const from = seen(a, one.a), to = seen(b, one.b);
    return { index: one.index, at: from.map((v, i) => v + (to[i] - v) * turn) };
  });
});
process.stdout.write(JSON.stringify({ near, a: boxes(a), b: boxes(b), moments }));
"""


def library(count: int, seed: int) -> list[dict]:
    rng = random.Random(seed)
    shapes = [(4000, 3000), (3000, 4000), (1920, 1080), (3000, 3000), (9000, 2000)]
    items, day = [], 28 * 40
    for at in range(count):
        w, h = rng.choice(shapes)
        day -= rng.random() < 0.15
        stamp = f"{2020 + day // 336:04d}-{day // 28 % 12 + 1:02d}-{day % 28 + 1:02d}"
        frames = [{"id": at * 10 + i, "s": f"{at}-{i}"} for i in range(rng.choice([1, 1, 3]))]
        items.append({"id": at * 10, "s": f"{at}-0", "w": w, "h": h, "d": stamp, "m": frames})
    return items


def joined(sizes, seed=1, order="newest", look="deck", held=300) -> dict:
    case = {
        "items": library(600, seed), "width": 1500, "look": look, "order": order,
        "sizes": sizes, "held": held, "vh": 1000,
    }
    result = subprocess.run(
        ["node", "--input-type=module", "-e", JOIN],
        cwd=ROOT, input=json.dumps(case), capture_output=True, text=True, timeout=60,
    )
    assert result.returncode == 0, result.stderr
    return json.loads(result.stdout)


@pytest.mark.parametrize("order", ["newest", None])
@pytest.mark.parametrize("sizes", [(220, 165), (220, 290), (380, 95), (95, 380), (220, 224)])
def test_a_zoom_begins_and_ends_with_every_photograph_where_the_sheet_has_it(sizes, order):
    out = joined(sizes, order=order)
    for side, gone in (("a", 1), ("b", -1)):
        drawn = [one for one in out["near"] if one["fade"] != gone]
        assert len({one["index"] for one in drawn}) == len(drawn)  # once each
        place = {one["index"]: one[side] for one in drawn}
        assert out[side]
        for box in out[side]:
            there = place[box["index"]]
            assert [there[key] for key in "xywh"] == pytest.approx([box[key] for key in "xywh"])


@pytest.mark.parametrize("seed", range(4))
@pytest.mark.parametrize("sizes", [(220, 176), (220, 275), (165, 95)])
def test_photographs_that_stay_never_cross_on_the_way(sizes, seed):
    for moment in joined(sizes, seed=seed)["moments"]:
        moment.sort(key=lambda one: one["index"])
        assert len(moment) > 5
        for one, after in zip(moment, moment[1:], strict=False):
            (x, y, w), (next_x, next_y, _) = one["at"], after["at"]
            # Beside the one before it, or on a row further down.
            assert next_x >= x + w - 1 if abs(next_y - y) < 1 else next_y > y


# Follows 380 from 220, a frame at a time.
FOLLOW = """
import { follow } from "./ui/src/lib/glide.js";
const out = [{ size: 220, speed: 0 }];
for (let i = 0; i < 100; i++) out.push(follow(out[i], 380, 6));
process.stdout.write(JSON.stringify(out));
"""


def test_the_size_follows_the_slider_evenly_and_never_past_it():
    result = subprocess.run(
        ["node", "--input-type=module", "-e", FOLLOW],
        cwd=ROOT, input="", capture_output=True, text=True, timeout=60, check=True,
    )
    way = json.loads(result.stdout)
    sizes = [one["size"] for one in way]
    assert sizes == sorted(sizes)
    assert way[-1] == {"size": 380, "speed": 0}
    assert max(after / one for one, after in zip(sizes, sizes[1:], strict=False)) < 1.06


@pytest.mark.parametrize(
    ("now", "expected"),
    [
        ({"size": 230, "target": 240}, None),  # enlarged a little: it will do
        ({"size": 220, "target": 220}, None),
        ({"size": 240, "target": 240, "still": True}, 240),  # let go: exactly that size
        ({"size": 220, "target": 165, "jumped": True}, 165),  # pressed: straight to it
        ({"size": 280, "target": 300}, 280),  # enlarged enough
    ],
)
def test_when_the_next_arrangement_is_packed(now, expected):
    full = {"speed": 0, "drawn": 220, "still": False, "jumped": False, **now}
    assert call(GLIDE, "due", full) == expected


def test_going_smaller_the_next_arrangement_is_smaller_than_the_picture():
    """So that it is drawn enlarged, and reaches the sides."""
    now = {"size": 210, "speed": -1, "target": 180, "drawn": 220, "still": False, "jumped": False}
    assert call(GLIDE, "due", now) < 180


@pytest.mark.parametrize(
    ("place", "expected"),
    [
        ({"middle": 5000, "scale": 1.5}, 500 - 7500),  # the photograph held stays at 500
        ({"middle": 400, "scale": 0.8}, 80),  # no more above the sheet than the header needs
        ({"middle": 9900, "scale": 1}, 1000 - 14 - 10_000),  # nor more below its end
        ({"middle": 100, "scale": 1, "whole": 300}, 80),  # a short sheet stays at the top
    ],
)
def test_the_picture_never_leaves_the_ends_of_the_page(place, expected):
    full = {"y": 500, "whole": 10_000, "head": 80, "foot": 14, "vh": 1000, **place}
    assert call(GLIDE, "pan", full) == pytest.approx(expected)


@pytest.mark.parametrize("size", [95, 125, 200, 220, 301, 380])
def test_the_slider_stands_where_a_size_is(size):
    place = call(ZOOM, "placeOf", size)
    assert 0 <= place <= 100
    assert call(ZOOM, "sizeAt", place) == size


@pytest.mark.parametrize(
    ("size", "by", "expected"),
    [(200, 1, 220), (200, -1, 165), (221, -1, 220), (300, 1, 380), (96, -1, 95), (379, 1, 380)],
)
def test_a_mark_goes_to_the_next_stop_from_between_two(size, by, expected):
    assert call(ZOOM, "beyond", size, by) == expected
