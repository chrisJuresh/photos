"""The grid going from one size to another: how one arrangement of the rows becomes the next,
and how the size follows the slider."""

from __future__ import annotations

import json
import random
import subprocess
from itertools import pairwise

import pytest
from client_js import ROOT, call, needs_node

pytestmark = needs_node

GLIDE = "ui/src/lib/glide.js"
ZOOM = "ui/src/lib/zoom.js"

# Packs one sheet at two sizes and joins them, each held still at the same photograph. Says
# where every photograph that is not fading is at a few moments on the way.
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
  return { rows, items, width, look, size, middle: row.top + row.height / 2 };
});
const span = (one) => [one.middle - vh / 2, one.middle + vh / 2];
const near = join(a, b, span(a), span(b));
const boxes = (one) => one.rows.flatMap((row) =>
  row.top + row.height < span(one)[0] || row.top > span(one)[1] ? [] :
  rowBoxes(row, items, width, look).map(({ index, x, w, dy }) => (
    { index, x, y: row.top + dy, w, h: row.height - dy })));
const moments = [0, 0.25, 0.5, 0.75, 1].map((turn) =>
  near.filter((one) => one.fade === 0).map((one) => {
    const from = [one.a.x, one.a.top - a.middle, one.a.w, one.a.h];
    const to = [one.b.x, one.b.top - b.middle, one.b.w, one.b.h];
    return { index: one.index, only: one.only, at: from.map((v, i) => v + (to[i] - v) * turn) };
  }));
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
        drawn = [one for one in out["near"] if one["only"] != gone]
        assert len({one["index"] for one in drawn}) == len(drawn)  # once each
        place = {one["index"]: one[side] for one in drawn}
        assert out[side]
        for box in out[side]:
            there = place[box["index"]]
            assert [there[key] for key in "xywh"] == pytest.approx([box[key] for key in "xywh"])


@pytest.mark.parametrize("seed", range(4))
@pytest.mark.parametrize("sizes", [(220, 191), (220, 253), (109, 95), (220, 165)])
def test_photographs_never_cross_on_the_way(sizes, seed):
    for moment in joined(sizes, seed=seed)["moments"]:
        rows: dict[float, list] = {}
        for one in moment:
            rows.setdefault(round(one["at"][1], 3), []).append(one)
        assert len(rows) > 2
        foot = None
        for top, row in sorted(rows.items()):
            # Beside one another in their order, and clear of the row above.
            row.sort(key=lambda one: one["index"])
            for one, after in pairwise(row):
                assert after["at"][0] >= one["at"][0] + one["at"][2] - 1
            assert foot is None or top >= foot - 1
            foot = max(top + one["at"][3] for one in row)


@pytest.mark.parametrize("seed", range(4))
def test_what_is_not_faded_comes_and_goes_out_of_sight(seed):
    out = joined((220, 165), seed=seed, order=None)
    unseen = [one for one in out["near"] if one["only"] and not one["fade"]]
    assert unseen
    for one in unseen:
        away = one["b" if one["only"] < 0 else "a"]
        assert away["x"] + away["w"] <= 0 or away["x"] >= 1500


def test_the_row_being_looked_at_keeps_its_partner():
    """Two rows with as good a claim on one: the nearer has it, or it would leave a hole."""
    row = {"height": 100}
    a = [{"from": 0, "to": 5, "top": 0, **row}, {"from": 5, "to": 10, "top": 100, **row}]
    script = """
      import { pairs } from "./ui/src/lib/glide.js";
      const [a, middle] = JSON.parse(process.argv[1]);
      const b = [{ from: 0, to: 10, top: 0, height: 60 }];
      process.stdout.write(JSON.stringify([...pairs(a, b, 0, 10, middle, 500).ofB]));
    """
    for middle, partner in ((50, 0), (150, 1)):
        result = subprocess.run(
            ["node", "--input-type=module", "-e", script, json.dumps([a, middle])],
            cwd=ROOT, input="", capture_output=True, text=True, timeout=60, check=True,
        )
        assert json.loads(result.stdout) == [[0, partner]]


# Follows 380 from 220, a frame at a time.
FOLLOW = """
import { follow } from "./ui/src/lib/glide.js";
const out = [{ size: 220, speed: 0 }];
for (let i = 0; i < 150; i++) out.push(follow(out[i], 380, 6));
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
    assert max(after / one for one, after in pairwise(sizes)) < 1.06


@pytest.mark.parametrize(
    ("start", "target", "expected"),
    [
        (220, 290, 290),  # a stop of the marks, straight there
        (220, 165, 165),
        (220, 253, 253),
        (220, 380, 290),  # further is in more than one
        (220, 230, 253),  # there is nothing nearer
        (380, 400, None),  # nor past the last
        (95, 0, None),
    ],
)
def test_the_way_to_a_size(start, target, expected):
    assert call(GLIDE, "onward", start, target) == expected


# Under a hand, given how tall the rows look at each size.
ONWARD = """
import { onward } from "./ui/src/lib/glide.js";
const [from, target, seen] = JSON.parse(process.argv[1]);
process.stdout.write(JSON.stringify(onward(from, target, (size) => seen[size])));
"""


@pytest.mark.parametrize(
    ("start", "target", "seen", "expected"),
    [
        (220, 200, {"220": 230, "191": 190, "165": 160, "144": 140}, 191),
        (220, 200, {"220": 230, "191": 230, "165": 160, "144": 140}, 165),  # 191 is the same
        (220, 240, {"220": 230, "253": 230, "290": 235, "332": 340}, 332),
        (220, 240, {"220": 230, "253": 230, "290": 230, "332": 230}, 332),  # none is different
    ],
)
def test_sizes_that_look_the_same_are_passed_over(start, target, seen, expected):
    result = subprocess.run(
        ["node", "--input-type=module", "-e", ONWARD, json.dumps([start, target, seen])],
        cwd=ROOT, input="", capture_output=True, text=True, timeout=60, check=True,
    )
    assert json.loads(result.stdout) == expected


@pytest.mark.parametrize(
    ("fade", "turn", "expected"), [(0, 0.5, 1), (-1, 0, 1), (-1, 1, 0), (1, 0, 0), (1, 1, 1)]
)
def test_what_fades_is_whole_at_one_end_and_gone_at_the_other(fade, turn, expected):
    assert call(GLIDE, "shown", fade, turn) == expected


@pytest.mark.parametrize(
    ("place", "expected"),
    [
        ({"middle": 5000}, 500 - 5000),  # the photograph held stays at 500
        ({"middle": 300}, 80),  # no more above the sheet than the header needs
        ({"middle": 9900}, 1000 - 14 - 10_000),  # nor more below its end
        ({"middle": 100, "whole": 300}, 80),  # a short sheet stays at the top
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
    [(200, 1, 220), (200, -1, 165), (240, -1, 220), (300, 1, 380), (110, -1, 95), (340, 1, 380)],
)
def test_a_mark_goes_to_the_next_stop_from_between_two(size, by, expected):
    assert call(ZOOM, "beyond", size, by) == expected


@pytest.mark.parametrize(
    ("size", "by", "expected"), [(230, -1, 165), (212, 1, 290), (370, 1, None), (97, -1, None)]
)
def test_a_mark_always_moves_the_photographs(size, by, expected):
    """They are at 220 for a slider at 230, so the next smaller is not that."""
    assert call(ZOOM, "beyond", size, by) == expected


@pytest.mark.parametrize(
    ("size", "expected"), [(95, 95), (100, 95), (104, 109), (220, 220), (230, 220), (237, 253), (380, 380)]
)
def test_the_photographs_come_to_rest_at_a_few_sizes(size, expected):
    assert call(ZOOM, "settled", size) == expected
