"""The sheet laid out by day: `stackRows` and what is drawn from it, and the years down the edge.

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
DAY = "ui/src/lib/day.js"

# Packs `items` a page at a time, as the sheet does, and says where everything is.
PACK = """
import { stackRows, rowBoxes, headings } from "./ui/src/lib/layout.js";
let text = "";
for await (const chunk of process.stdin) text += chunk;
const out = JSON.parse(text).map(({ items, avail, order, look, first, page, beside, tall }) => {
  const rows = [];
  let packed = 0;
  for (let have = first; ; have += page) {
    const end = have >= items.length;
    packed = stackRows(rows, items.slice(0, have), packed, avail, end, look, order, beside, tall);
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
        {
            "avail": 1400, "order": "newest", "look": "plain", "beside": False,
            "first": 10**6, "page": 10**6, **case,
        }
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


@pytest.mark.parametrize("beside", [False, True])
@pytest.mark.parametrize("order", ["newest", "oldest"])
def test_pages_and_the_whole_library_come_to_the_same_rows(order, beside):
    cases = []
    for seed in range(8):
        items = library(seed, order)
        avail = [347, 700, 1187, 1892, 3412][seed % 5]
        look = "deck" if seed % 2 else "plain"
        whole = {"items": items, "avail": avail, "order": order, "look": look, "beside": beside}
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
    rows = pack([item for n in range(9, 4, -1) for item in day(f"2026-03-0{n}", 1)], avail=1700)
    assert len(rows) == 1
    heads = rows[0]["heads"]
    assert len(heads) == 5
    for one, other in zip(heads, heads[1:]):
        assert one["x"] + one["w"] < other["x"]


def test_a_date_beside_its_day_has_a_column_of_its_own():
    items = library(3, "newest")
    for avail in (347, 1400, 2517):
        for row in pack(items, avail=avail, look="deck", beside=True):
            assert row["lead"] == 0
            assert [head["leads"] for head in row["heads"]] == [at == 0 for at in range(len(row["heads"]))]
            starts = {box["index"]: box["x"] for box in row["boxes"]}
            assert all(head["x"] + head["w"] + 4 == starts[head["at"]] for head in row["heads"])
            assert all((head["top"], head["height"]) == (row["top"], row["height"]) for head in row["heads"])
            across = sorted((one["x"], one["w"]) for one in row["boxes"] + row["heads"])
            assert across[0][0] == 0
            assert all(x + w < after for (x, w), (after, _) in zip(across, across[1:]))


def test_a_date_beside_its_day_names_the_year_where_a_month_starts():
    say = lambda *how: call(DAY, "dateParts", *how)  # noqa: E731
    assert say("2023-01-16", False) == {"date": "16", "weekday": "Mon", "month": "Jan", "year": ""}
    assert say("2022-12-29", True) == {"date": "29", "weekday": "Thu", "month": "Dec", "year": "2022"}
    assert say(None, True) == {"date": "", "weekday": "", "month": "No date", "year": ""}


def test_dates_are_above_unless_another_place_was_chosen():
    script = """
      import { restoreDates, rememberDates } from "./ui/src/lib/day.js";
      let kept;
      globalThis.localStorage = { getItem: () => kept, setItem: (_, value) => (kept = value) };
      const from = [null, "on", "off", "beside", "above", "sideways"].map((was) => ((kept = was), restoreDates()));
      process.stdout.write(JSON.stringify([from, rememberDates("beside"), restoreDates()]));
    """
    result = subprocess.run(
        ["node", "--input-type=module", "-e", script],
        cwd=ROOT, stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=60,
    )
    assert result.returncode == 0, result.stderr
    assert json.loads(result.stdout) == [
        ["above", "above", "off", "beside", "above", "above"], "beside", "beside",
    ]


def test_a_heading_names_the_month_once():
    say = lambda *how: call(DAY, "heading", *how)  # noqa: E731
    assert say("2023-01-16", False, 1400) == [["Jan 16", "Mon"]]
    assert say("2022-12-29", True, 1400) == [["December", "2022"], ["29", "Thu"]]
    assert say(None, True, 1400) == [["No date", ""]]


def test_a_heading_says_less_where_the_next_day_is_close():
    say = lambda *how: call(DAY, "heading", *how)  # noqa: E731
    assert say("2022-12-29", True, 180) == [["Dec", "2022"], ["29", "Thu"]]
    assert say("2022-12-29", True, 150) == [["Dec 29", "2022"]]
    assert say("2022-12-29", True, 100) == [["Dec 29", ""]]
    assert say("2023-01-16", False, 100) == [["Jan 16", ""]]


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


# ---------------------------------------------------------- the years down the edge

MONTHS = [
    {"day": "2026-02-10", "top": 0},
    {"day": "2026-01-09", "top": 1000},
    {"day": "2024-12-08", "top": 1100},
    {"day": "2024-03-08", "top": 1200},
    {"day": None, "top": 11200},
]
YEARS = [{"day": f"{year}-05-01", "top": at * 100} for at, year in enumerate(range(2026, 2010, -1))]


def test_the_open_year_has_a_letter_to_a_month_and_the_years_are_evenly_apart():
    edge = call(SCALE, "ladder", MONTHS, 12000, 416, "2024")
    # Two years 36 apart and twelve letters 16 apart, in the middle of the edge.
    assert (edge["pitch"], edge["named"]) == (16, True)
    first, second = edge["rungs"]
    assert (first["y"], first["tall"], second["tall"]) == ((416 - 72 - 192 + 20) // 2, 36, 36 + 192)
    assert second["y"] == first["y"] + 36
    held = [[at for at, month in enumerate(rung["slots"]) if month] for rung in edge["rungs"]]
    assert held == [[10, 11], [0, 9]]  # December first
    assert [second["slots"][at]["y"] - second["y"] for at in held[1]] == [16, 16 + 9 * 16]
    dated = [{"day": "2024-03-08", "top": 0}, {"day": "2026-01-09", "top": 500}]
    oldest = call(SCALE, "ladder", dated, 1000, 416)["rungs"]
    assert [[at for at, month in enumerate(rung["slots"]) if month] for rung in oldest] == [[2], [0]]
    assert call(SCALE, "ladder", MONTHS[:2], 2000, 416)["newest"] and not call(SCALE, "ladder", dated, 1000, 416)["newest"]
    assert oldest[0]["tall"] > oldest[1]["tall"]  # the first, when none is named
    assert call(SCALE, "ladder", [{"day": None, "top": 0}], 1000, 416)["rungs"] == []


def test_the_edge_holds_every_year_however_short_it_is_and_nothing_else_moves_as_one_opens():
    for tall in (2400, 757, 540, 400, 200, 60):
        edge = call(SCALE, "ladder", YEARS, 5000, tall, "2020")
        rungs = edge["rungs"]
        assert edge["named"] == (tall >= 400)
        assert rungs[0]["y"] >= 0
        assert rungs[-1]["y"] + min(edge["pitch"], rungs[-1]["tall"]) <= tall
        ends = [rung["y"] + rung["tall"] for rung in rungs]
        assert ends[:-1] == pytest.approx([rung["y"] for rung in rungs[1:]])
        after = call(SCALE, "ladder", YEARS, 5000, tall, "2019")["rungs"]
        moved = [a["year"] for a, b in zip(rungs, after, strict=True) if a["y"] != b["y"]]
        assert moved == (["2019"] if edge["named"] else [])


def test_a_place_on_the_edge_is_a_place_on_the_page():
    edge = call(SCALE, "ladder", MONTHS, 12000, 416, "2024")
    at = lambda y: call(SCALE, "placeAt", edge, y)  # noqa: E731
    first, second = (rung["y"] for rung in edge["rungs"])
    assert at(0) == {"day": "2026-02-10", "top": 0}  # above them all
    assert at(first + 5) == {"day": "2026-02-10", "top": 0}
    assert at(first + 20) == {"day": "2026-02-10", "top": 0}  # before anything was taken that year
    assert at(second + 5) == {"day": "2024-12-08", "top": 1100}  # a year's name is its start
    assert at(second + 24) == {"day": "2024-12-08", "top": 1150}
    assert at(second + 100) == {"day": "2024-12-08", "top": 1200}  # an empty month
    assert at(second + 168) == {"day": "2024-03-08", "top": pytest.approx(6200)}  # midway to the undated
    assert at(416) == {"day": "2024-03-08", "top": 11200}


def test_two_months_in_one_row_are_both_there_to_press():
    edge = call(SCALE, "ladder", [{"day": "2016-01-04", "top": 0}, {"day": "2015-10-02", "top": 0}], 900, 416)
    days = [call(SCALE, "placeAt", edge, rung["y"])["day"] for rung in edge["rungs"]]
    assert days == ["2016-01-04", "2015-10-02"]


@pytest.mark.parametrize("beside", [False, True])
@pytest.mark.parametrize("order", [None, "newest"])
def test_zoomed_rows_hold_everything_and_stand_near_the_height_asked_for(order, beside):
    """At every size, each photograph is on one row, no row is wider than the sheet, and the
    usual row is about as tall as the size says."""
    sizes = [95, 125, 165, 220, 290, 380]
    items = library(5, "newest")
    how = {"items": items, "avail": 1890, "look": "deck", "order": order, "beside": beside}
    sheets = pack_all([{**how, "tall": tall} for tall in sizes])
    for tall, rows in zip(sizes, sheets, strict=True):
        assert [i for row in rows for i in range(row["from"], row["to"])] == list(range(len(items)))
        assert all(row["boxes"][-1]["x"] + row["boxes"][-1]["w"] <= 1890 for row in rows)
        heights = sorted(row["height"] for row in rows)
        assert heights[len(heights) // 2] == pytest.approx(tall, rel=0.25)
        assert heights[-1] <= tall * 1.55
    assert [len(rows) for rows in sheets] == sorted(len(rows) for rows in sheets)


@pytest.mark.parametrize("beside", [False, True])
@pytest.mark.parametrize("order", [None, "newest"])
def test_no_row_stands_out_from_the_others(order, beside):
    """However many photographs each day has."""
    pick = random.Random(1)
    items = []
    for number in range(28, 0, -1):
        for _ in range(pick.choice([1, 1, 2, 3, 7, 12, 25])):
            w, h = pick.choice([(3, 2), (2, 3), (4, 3), (3, 4)])
            items += day(f"2026-03-{number:02}", 1, w, h)
    for tall in (125, 165, 220):
        rows = pack(items, avail=1973, look="deck", order=order, beside=beside, tall=tall)
        heights = sorted(row["height"] for row in rows)
        assert heights == pytest.approx([heights[len(heights) // 2]] * len(heights), rel=0.12)
        # Only the end of a day leaves room beside it.
        starts = {head["at"] for row in rows for head in row["heads"]}
        assert all(row["to"] in starts for row in rows[:-1] if row["loose"])


@pytest.mark.parametrize("beside", [False, True])
def test_a_day_of_several_rows_has_them_to_itself(beside):
    counts = [3, 40, 2, 1, 4, 17, 1, 1, 30, 2]
    items = [item for at, count in enumerate(counts) for item in day(f"2026-03-{28 - at}", count)]
    rows = pack(items, avail=1973, tall=165, beside=beside)
    begin = 0
    several = 0
    for count in counts:
        end = begin + count
        over = [row for row in rows if row["from"] < end and row["to"] > begin]
        if len(over) > 1:
            several += 1
            assert (over[0]["from"], over[-1]["to"]) == (begin, end)
        assert len(over) == 1 or count >= 7  # one that fits on a row is not cut
        begin = end
    assert several == 3


@pytest.mark.parametrize("beside", [False, True])
@pytest.mark.parametrize("avail", [344, 390, 430])
def test_the_largest_zoom_on_a_phone_is_one_photograph_to_a_row(avail, beside):
    """Portraits as wide as landscapes, every row full, and only there."""
    pick = random.Random(3)
    items = []
    for number in range(28, 0, -1):
        for _ in range(pick.choice([1, 2, 5, 9])):
            w, h = pick.choice([(3, 2), (2, 3), (4, 3), (3, 4), (9, 16), (1, 1)])
            items += day(f"2026-03-{number:02}", 1, w, h)
    how = {"items": items, "look": "deck", "beside": beside}
    rows = pack(items, avail=avail, look="deck", beside=beside, tall=380)
    assert [(row["from"], row["to"]) for row in rows] == [(at, at + 1) for at in range(len(items))]
    assert all(row["boxes"][0]["x"] + row["boxes"][0]["w"] == avail for row in rows)
    before, wide = pack_all([{**how, "avail": avail, "tall": 332}, {**how, "avail": 844, "tall": 380}])
    for sheet in (before, wide):
        assert max(row["height"] for row in sheet) < 800
        assert any(row["to"] - row["from"] > 1 for row in sheet)


def test_a_tall_screenshot_fills_the_width_of_a_phone_too():
    items = day("2026-03-02", 3) + day("2026-03-02", 1, 1170, 2532) + day("2026-03-01", 3)
    rows = pack(items, avail=390, tall=380)
    assert not any(row["loose"] for row in rows)
    assert all(row["boxes"][-1]["x"] + row["boxes"][-1]["w"] == 390 for row in rows)


def test_zoom_goes_a_step_at_a_time_and_stops_at_the_ends():
    zoom = "ui/src/lib/zoom.js"
    assert call(zoom, "beyond", 220, 1) == 290
    assert call(zoom, "beyond", 220, -1) == 165
    assert call(zoom, "beyond", 380, 1) is None
    assert call(zoom, "beyond", 95, -1) is None


@pytest.mark.parametrize("beside", [False, True])
@pytest.mark.parametrize("order", [None, "newest"])
@pytest.mark.parametrize("avail", [347, 844])
def test_a_phone_has_no_empty_space(avail, order, beside):
    """Upright or on its side, whatever the days hold, to the last row."""
    shapes = [(3, 2), (2, 3), (4, 3), (3, 4)]
    pick = random.Random(4)
    counts = [1, 1, 20, 1, 5, 1, 2, 31, 1]
    items = [
        item for at, count in enumerate(counts) for _ in range(count)
        for item in day(f"2026-03-{20 - at}", 1, *pick.choice(shapes))
    ]
    for end in range(len(items) - 12, len(items) + 1):
        for row in pack(items[:end], avail=avail, look="deck", order=order, beside=beside):
            assert row["boxes"][-1]["x"] + row["boxes"][-1]["w"] == avail
            assert not row["loose"]


def test_very_wide_photographs_do_not_make_a_row_tall():
    """It stops a little short of the edge, though its day goes on."""
    wide = [(3, 4), (4, 1), (1, 1), (1, 1), (1, 1), (27, 10), (5, 1), (27, 20), (27, 10), (5, 1)]
    items = [item for w, h in wide for item in day("2022-01-08", 1, w, h)] + day("2022-01-08", 40, 1, 1)
    first = pack(items, avail=1972, tall=165)[0]
    assert first["loose"]
    assert first["height"] == 160
    assert first["boxes"][-1]["x"] + first["boxes"][-1]["w"] > 1972 * 0.8


def parted(*counts, wide=3, high=2):
    """So many photographs in each part, whose days start over with it."""
    return [
        {**item, "t": part} for part, count in enumerate(counts)
        for item in day("2026-03-02", count - count // 2, wide, high) + day("2026-03-01", count // 2, wide, high)
    ]


@pytest.mark.parametrize("beside", [False, True])
@pytest.mark.parametrize("order", [None, "newest"])
def test_each_part_of_somebodys_photographs_has_its_own_rows_and_heading(order, beside):
    items = parted(23, 9, 0, 7)
    rows = pack(items, order=order, beside=beside)
    assert [(row["from"], row["part"]) for row in rows if row["part"]] == [(23, 1), (32, 3)]
    for row in rows:
        assert len({items[at]["t"] for at in range(row["from"], row["to"])}) == 1
        assert [head["part"] for head in row["heads"] if head.get("part")] == ([row["part"]] if row["part"] else [])
    days = [head["at"] for row in rows for head in row["heads"] if not head.get("part")]
    assert days == ([0, 12, 23, 28, 32, 36] if order else [])
    for one, after in zip(rows, rows[1:]):
        assert one["top"] + one["height"] <= after["top"] - after["lead"]


def test_parts_are_laid_out_the_same_however_they_arrive():
    cases = [{"items": parted(40, 17, 5, 11), "first": first, "page": page}
             for first, page in ((10**6, 10**6), (1, 1), (7, 10), (39, 2))]
    whole, *paged = pack_all(cases)
    assert all(rows == whole for rows in paged)


def test_a_view_that_starts_at_a_later_part_says_so():
    rows = pack([{**item, "t": 2} for item in day("2026-03-02", 5)])
    assert rows[0]["part"] == 2


@pytest.mark.parametrize("order", [None, "newest"])
def test_a_sheet_that_is_finished_can_be_asked_for_more(order):
    """As it is by every resize and at the end of every zoom."""
    for items in (day("2026-03-02", 9), parted(9, 4)):
        rows = call(LAYOUT, "stackRows", [], items, 0, 1400, True, "plain", order)
        assert rows == len(items)
        done = [{"top": 0, "height": 100, "from": 0, "to": len(items), "lead": 0, "days": []}]
        assert call(LAYOUT, "stackRows", done, items, len(items), 1400, True, "plain", order) == len(items)
