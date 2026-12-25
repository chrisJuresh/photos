"""The sheet laid out by day: `stackRows` and what is drawn from it, and the year scale.

Rows are never changed once they are on the sheet and the library arrives in pages, so the
thing that can go wrong is a row that would have been different had the next page been here.
"""

from __future__ import annotations

import json
import random
import subprocess

import pytest
from client_js import ROOT, call, needs_node

pytestmark = needs_node

LAYOUT = "ui/src/lib/layout.js"
SCALE = "ui/src/lib/scale.js"

# Packs `items` a page at a time, as the sheet does, and says where everything is.
PACK = """
import { stackRows, rowBoxes, headings } from "./ui/src/lib/layout.js";
let text = "";
for await (const chunk of process.stdin) text += chunk;
const out = JSON.parse(text).map(({ items, avail, order, look, first, page }) => {
  const rows = [];
  let packed = 0;
  for (let have = first; ; have += page) {
    const end = have >= items.length;
    packed = stackRows(rows, items.slice(0, have), packed, avail, end, look, order);
    if (end) break;
  }
  return rows.map((row) => ({
    ...row,
    boxes: rowBoxes(row, items, avail, look),
    heads: headings(row, items, avail, look),
  }));
});
process.stdout.write(JSON.stringify(out));
"""


def pack_all(cases: list[dict]) -> list[list[dict]]:
    filled = [
        {"avail": 1400, "order": "newest", "look": "plain", "first": 10**6, "page": 10**6, **case}
        for case in cases
    ]
    result = subprocess.run(
        ["node", "--input-type=module", "-e", PACK],
        cwd=ROOT, input=json.dumps(filled), capture_output=True, text=True, timeout=60,
    )
    assert result.returncode == 0, result.stderr
    return json.loads(result.stdout)


def pack(items: list[dict], **how) -> list[dict]:
    return pack_all([{"items": items, **how}])[0]


def day(date: str | None, count: int, w: int = 3, h: int = 2) -> list[dict]:
    return [{"w": w, "h": h, "d": date} for _ in range(count)]


def library(seed: int, order: str) -> list[dict]:
    """Mostly days of a photograph or two, some of hundreds, some undated, a few stacks
    dated by a cover from the other side of midnight."""
    pick = random.Random(seed)
    dates = sorted(
        {f"20{pick.randint(20, 25)}-{pick.randint(1, 12):02}-{pick.randint(1, 28):02}" for _ in range(90)},
        reverse=order == "newest",
    )
    items = []
    for date in dates:
        for _ in range(pick.choice([1, 1, 1, 1, 2, 3, 5, 9, 30, 140])):
            w, h = pick.choice([(3, 2), (3, 2), (2, 3), (4, 3), (1, 1), (16, 9), (6, 1), (1, 4)])
            items.append({"w": w, "h": h, "d": date, **({"m": [{}, {}]} if pick.random() < 0.2 else {})})
    for at in range(3, len(items), 97):
        items[at]["d"] = items[max(0, at - 3)]["d"]
    undated = day(None, 3)
    return items + undated if order == "newest" else undated + items


@pytest.mark.parametrize("order", ["newest", "oldest"])
def test_pages_and_the_whole_library_come_to_the_same_rows(order):
    cases = []
    for seed in range(8):
        items = library(seed, order)
        avail = [347, 700, 1187, 1892, 3412][seed % 5]
        look = "deck" if seed % 2 else "plain"
        whole = {"items": items, "avail": avail, "order": order, "look": look}
        cases += [whole, {**whole, "first": 200, "page": 1000}, {**whole, "first": 7, "page": 13}]
    packed = pack_all(cases)
    for at in range(0, len(cases), 3):
        assert packed[at] == packed[at + 1] == packed[at + 2]
        rows, case = packed[at], cases[at]
        held = [i for row in rows for i in range(row["from"], row["to"])]
        assert held == list(range(len(case["items"])))
        below = 0
        for row in rows:
            assert row["top"] - row["lead"] >= below
            below = row["top"] + row["height"]
            right = row["boxes"][-1]["x"] + row["boxes"][-1]["w"]
            assert right <= case["avail"]
            assert row["loose"] or right == case["avail"]


def test_a_day_has_one_heading_over_its_first_photograph():
    rows = pack(day("2026-03-02", 40) + day("2026-02-28", 1) + day("2026-02-27", 2))
    heads = [head for row in rows for head in row["heads"]]
    assert [(h["at"], h["day"], h["month"]) for h in heads] == [
        (0, "2026-03-02", True),
        (40, "2026-02-28", True),
        (41, "2026-02-27", False),
    ]
    for row in rows:
        starts = {box["index"]: box["x"] for box in row["boxes"]}
        assert all(starts[head["at"]] == head["x"] for head in row["heads"])


def test_small_days_share_a_row_and_their_names_keep_apart():
    rows = pack([item for n in range(9, 4, -1) for item in day(f"2026-03-0{n}", 1)])
    assert len(rows) == 1
    heads = rows[0]["heads"]
    assert len(heads) == 5
    for one, other in zip(heads, heads[1:]):
        assert one["x"] + one["w"] < other["x"]


def test_a_month_is_cut_short_where_the_next_one_is_close():
    items = [item for n in range(12, 3, -1) for item in day(f"2024-{n:02}-11", 1, 2, 3)]
    rows = pack(items + day("2024-03-01", 60))
    assert all(head["brief"] for head in rows[0]["heads"])  # all of a row's, or none
    assert not any(head["brief"] for row in rows[1:] for head in row["heads"] if head["w"] == 1400)


def test_a_day_alone_on_the_sheet_is_not_stretched_over_it():
    (row,) = pack(day("2026-03-02", 1, 2, 3))
    assert row["loose"]
    assert row["boxes"][0]["w"] < 200


def test_a_stack_dated_by_a_cover_from_after_midnight_does_not_split_its_day():
    items = day("2026-03-02", 30)
    items[10]["d"] = "2026-03-01"
    heads = [head for row in pack(items + day("2026-03-01", 30)) for head in row["heads"]]
    assert [head["day"] for head in heads] == ["2026-03-02", "2026-03-01"]


def test_without_an_order_there_are_no_days():
    rows = pack(day("2026-03-02", 9) + day("2026-02-28", 9), order=None)
    assert all(row["lead"] == 0 and row["heads"] == [] for row in rows)


def test_without_an_order_a_place_is_dated_by_its_own_photograph():
    items = [*day("2026-03-02", 1), *day("2026-03-01", 1), *day("2026-03-02", 1)]
    assert [call(LAYOUT, "dayOf", items, at, None) for at in range(3)] == [i["d"] for i in items]


# ------------------------------------------------------------------- the year scale

MONTHS = [
    {"day": "2026-02-10", "top": 0},
    {"day": "2026-01-09", "top": 1000},
    {"day": "2025-12-08", "top": 2000},
    {"day": "2025-11-08", "top": 2010},
    {"day": "2024-03-08", "top": 2020},
    {"day": "2024-02-08", "top": 6000},
]


def test_years_are_named_where_there_is_room_and_months_are_dots():
    marks = call(SCALE, "marks", MONTHS, 10000, 1000)
    # 2024 starts 2px under 2025, so its name waits for the next month that has the room.
    assert [(mark["y"], mark["year"]) for mark in marks] == [
        (0, "2026"), (100, None), (200, "2025"), (600, "2024"),
    ]


def test_a_place_on_the_scale_is_the_month_that_is_there():
    marks = call(SCALE, "marks", MONTHS, 10000, 1000)
    at = lambda y: call(SCALE, "monthAt", MONTHS, marks, 10000, 1000, y)["day"]  # noqa: E731
    assert at(50) == "2026-02-10"
    assert at(150) == "2026-01-09"
    assert at(204) == "2025-12-08"  # on the name, though a later month is there too
    assert at(400) == "2024-03-08"
    assert at(1000) == "2024-02-08"
