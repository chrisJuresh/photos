"""The layout, views and arrow keys of the page that reviews an import."""

from __future__ import annotations

from client_js import call, needs_node

REVIEW = "ui/src/add/review.js"
API = "ui/src/add/api.js"
WIDTH = 1500

pytestmark = needs_node


def shot(name, group=None, *, t="2025-06-14T09:00:00", w=1500, h=1000, **more):
    return {"s": name, "g": group or name, "t": t, "sure": True, "w": w, "h": h, "score": 0,
            "hint": None, "old": False, "twin": None, **more}


def lay(shots, width=WIDTH):
    return call(REVIEW, "lay", shots, width)["rows"]


def drawn(rows):
    return [[tile.get("index") for tile in row["tiles"]] for row in rows if "tiles" in row]


def test_every_shot_is_drawn_once_inside_the_width_and_nothing_overlaps():
    shots = [shot(f"s{i}", f"g{i // 3}" if i % 4 else None, w=1000 + 100 * (i % 7),
                  t=f"2025-06-{14 + i // 20}T09:{i % 60:02}:00") for i in range(60)]
    rows = lay(shots)
    assert sorted(i for line in drawn(rows) for i in line) == list(range(60))
    for above, below in zip(rows, rows[1:]):
        assert above["top"] + above["height"] <= below["top"]
    for row in rows:
        tiles = row.get("tiles", [])
        assert all(a["x"] + a["w"] <= b["x"] for a, b in zip(tiles, tiles[1:]))
        assert all(tile["x"] + tile["w"] <= WIDTH + len(tiles) for tile in tiles)


def test_look_alikes_share_a_panel_and_are_never_split_over_a_row_they_fit():
    shots = [shot("a"), shot("b"), shot("c", "x"), shot("d", "x"), shot("e", "x"), shot("f")]
    rows = lay(shots)
    assert [line for line in drawn(rows) if 2 in line][0].count(3) == 1
    assert any({2, 3, 4} <= set(line) for line in drawn(rows))
    assert [(p["g"], p["size"]) for row in rows for p in row.get("panels", [])] == [("x", 3)]


def test_a_burst_too_long_for_a_row_has_rows_of_its_own():
    rows = lay([shot("a"), *[shot(f"b{i}", "x") for i in range(12)], shot("z")])
    own = [line for line in drawn(rows) if set(line) & set(range(1, 13))]
    assert len(own) > 1 and all(set(line) <= set(range(1, 13)) for line in own)
    assert [p["label"] for row in rows for p in row.get("panels", [])] == [True] + [False] * (len(own) - 1)


def test_a_long_burst_is_one_panel_with_its_photographs_at_one_size():
    rows = [row for row in lay([shot(f"b{i}", "x") for i in range(9)]) if "tiles" in row]
    assert len(rows) > 1
    assert [(row["panels"][0]["label"], row["panels"][0]["last"]) for row in rows] == [
        (n == 0, n == len(rows) - 1) for n in range(len(rows))]
    for above, below in zip(rows, rows[1:]):
        assert above["top"] + above["panels"][0]["h"] == below["top"]  # no gap in the panel
        assert above["panels"][0]["w"] == below["panels"][0]["w"] == WIDTH
    assert len({tile["h"] for row in rows for tile in row["tiles"]}) == 1


def test_a_day_has_a_heading_and_an_unsure_date_has_none_of_its_own():
    rows = lay([shot("a"), shot("b", t="2025-06-15T00:00:01"), shot("c", sure=False)])
    assert [row["day"] for row in rows if "day" in row] == ["2025-06-14", "2025-06-15", ""]


def test_the_one_in_the_library_is_drawn_beside_the_new_one():
    twin = {"s": "old", "w": 1500, "h": 1000}
    rows = lay([shot("a", twin=twin), shot("b")])
    tiles = rows[1]["tiles"]
    assert [tile.get("twin", {}).get("s") for tile in tiles] == [None, "old", None]


def test_arrows_step_through_shots_and_pass_over_the_library():
    twin = {"s": "old", "w": 1500, "h": 1000}
    shots = [shot("a", twin=twin), *[shot(f"s{i}") for i in range(11)]]
    rows = lay(shots)
    lines = [[i for i in line if i is not None] for line in drawn(rows)]
    assert call(REVIEW, "move", rows, 0, "ArrowRight") == 1
    assert call(REVIEW, "move", rows, 0, "ArrowLeft") == 0
    assert call(REVIEW, "move", rows, lines[0][0], "ArrowDown") == lines[1][0]
    assert call(REVIEW, "move", rows, lines[1][-1], "ArrowUp") == lines[0][-1]
    assert call(REVIEW, "move", rows, 11, "ArrowDown") == 11


def test_up_and_down_in_the_large_view_go_to_the_first_of_the_next_group():
    members = [shot("a", "x"), shot("b", "x"), shot("c"), shot("d", "y"), shot("e", "y")]
    assert [call(REVIEW, "leap", members, at, 1) for at in range(5)] == [2, 2, 3, 3, 4]
    assert [call(REVIEW, "leap", members, at, -1) for at in range(5)] == [0, 1, 0, 2, 2]


def test_a_view_is_in_the_order_it_is_drawn():
    shots = [shot("a", "x"), shot("b"), shot("c", "x"), shot("d", sure=False), shot("e")]
    kept = {s["s"]: True for s in shots}
    members = call(REVIEW, "inView", "all", shots, kept)
    assert [s["s"] for s in members] == ["a", "c", "b", "e", "d"]
    assert [i for line in drawn(lay(members)) for i in line] == list(range(5))


def test_one_turned_down_before_is_not_grouped_with_the_new():
    shots = call(REVIEW, "apart", [shot("a", "x"), shot("b", "x", old=True), shot("c", "x", old=True)])
    assert shots[0]["g"] == "x"
    assert shots[1]["g"] == shots[2]["g"] != "x"


def test_the_views_hold_what_they_say():
    shots = [shot("a", "x"), shot("b", "x"), shot("c", hint="blurry"), shot("d", old=True)]
    kept = {"a": True, "b": False, "c": True, "d": False}

    def names(view):
        return [s["s"] for s in call(REVIEW, "inView", view, shots, kept)]

    assert names("all") == ["a", "b", "c"]
    assert names("alike") == ["a", "b"]
    assert names("check") == ["c"]
    assert names("discarded") == ["b"]
    assert names("old") == ["d"]


def test_the_best_is_the_highest_scored():
    assert call(REVIEW, "bestOf", [shot("a", score=1), shot("b", score=3), shot("c", score=2)])["s"] == "b"


def test_a_long_path_keeps_its_drive_and_its_end():
    assert call(API, "shortPath", "E:\\DCIM") == "E:\\DCIM"
    long = "C:\\Users\\me\\Pictures\\Camera uploads\\2026\\Highlands\\Card two"
    short = call(API, "shortPath", long, 40)
    assert short.startswith("C:\\") and short.endswith("\\Highlands\\Card two")
    assert "Users" not in short and len(short) <= 45
