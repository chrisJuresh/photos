"""The sheet laid out by day: `stackRows` and what is drawn from it, and the date menu.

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
const out = JSON.parse(text).map(({ items, avail, order, look, first, page, beside }) => {
  const rows = [];
  let packed = 0;
  for (let have = first; ; have += page) {
    const end = have >= items.length;
    packed = stackRows(rows, items.slice(0, have), packed, avail, end, look, order, beside);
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
    rows = pack([item for n in range(9, 4, -1) for item in day(f"2026-03-0{n}", 1)])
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


# ------------------------------------------------------------------- the date menu

MONTHS = [
    {"day": "2026-02-10", "top": 0},
    {"day": "2026-01-09", "top": 1000},
    {"day": "2024-12-08", "top": 1100},
    {"day": "2024-03-08", "top": 1200},
    {"day": None, "top": 11200},
]


def test_the_menu_has_a_row_to_a_year_and_a_place_for_every_month():
    rows = call(SCALE, "years", MONTHS, 12000)
    assert [row["year"] for row in rows] == ["2026", "2024"]  # none for a year with nothing in it
    assert all(len(row["months"]) == 12 for row in rows)
    held = [[at for at, month in enumerate(row["months"]) if month] for row in rows]
    assert held == [[0, 1], [2, 11]]
    january, february = rows[0]["months"][:2]
    assert (february["top"], february["much"]) == (0, pytest.approx(0.5))  # 1000 is midway from 100 to 10000
    assert (january["top"], january["much"]) == (1000, 0)
    assert rows[1]["months"][2]["much"] == 1


def test_undated_photographs_have_no_place_in_the_menu():
    assert call(SCALE, "years", [{"day": None, "top": 0}], 500) == []


def test_a_place_in_the_menu_is_the_nearest_month_there_is():
    row = call(SCALE, "years", MONTHS, 12000)[1]
    at = lambda column: call(SCALE, "nearest", row, column)["day"]  # noqa: E731
    assert at(2) == "2024-03-08"
    assert at(5) == "2024-03-08"
    assert at(9) == "2024-12-08"
    assert at(40) == "2024-12-08"
    assert at(-3) == "2024-12-08"  # the year's name is the first of it on the sheet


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
