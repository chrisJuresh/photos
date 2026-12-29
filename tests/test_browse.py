"""What the grid can be filtered and sorted by.

The corpus here is eight tiles, hand-written rather than generated, because every
assertion below is "which of these eight" and that is only readable if you can
see them. Between them they cover every option of every dimension: five byte
bands, five quality bands, four orientations including the unmeasured one, a
paired tile and a single, a near-duplicate and a unique, all three date sources,
and a tile with no `origin` row at all.

The load-bearing test is `test_every_option_counts_the_same_two_ways`. The menu's
numbers come from one Python pass over the tile set and the filter's answer comes
from SQL, and those are two implementations of one definition -- a band edge or a
NULL handled differently in one of them is a header that promises a number it
does not deliver.
"""

from __future__ import annotations

import json
import sqlite3
from datetime import datetime, timedelta
from pathlib import Path

import pytest
import synthetic

from photolib import browse, db, migrate, mix
from photolib.grid import parse_kinds

# id, kind, ext, sort_key, w, h, size, camera, lens, taken_src, gps, quality
TILES = [
    (1, "image", ".jpg", "2025-07-04T10:00:00", 4000, 3000, 6_000_000,
     "Cam A", "Lens 1", "exif:DateTimeOriginal", True, 0.40),
    (2, "raw_image", ".rw2", "2024-12-25T00:00:00", 3000, 4000, 25_000_000,
     "Cam A", None, "filename", False, 0.10),
    (3, "video", ".mp4", "2023-01-15T00:00:00", 1920, 1080, 150_000_000,
     None, None, "mtime", False, None),
    (4, "image", "", "2022-06-01T00:00:00", None, None, 500_000,
     "Cam B", "Lens 2", "exif:CreateDate", True, 0.02),
    (5, "image", ".png", "2026-02-14T00:00:00", 2000, 2000, 3_000_000,
     "Cam B", "Lens 1", "exif:DateTimeOriginal", False, 0.16),
    (6, "image", ".jpg", "2021-03-09T00:00:00", 800, 600, 900_000,
     None, "Lens 2", "mtime", False, 0.06),
    (7, "image", ".jpeg", "2025-07-04T10:00:00", 4000, 3000, 6_000_000,
     "Cam A", "Lens 1", "exif:DateTimeOriginal", True, 0.30),
    (8, "image", ".jpg", "2010-08-22T20:04:30", 1500, 1000, 2_000_000,
     "Cam C", None, "exif:DateTimeOriginal", False, -0.50),
]

# The resolution class Phase 2b would have recorded, which is a *label* in the
# JSON rather than a function of width and height, so it is stated per tile. Tile
# 3 has none: its quality is an error stub, so it has dimensions and no class,
# exactly like the 23 tiles in the real corpus that no `res` option finds.
RESOLUTION = {1: "huge", 2: "large", 4: "icon", 5: "medium", 6: "small", 7: "huge", 8: "medium"}

# `photolib.best`'s scores, in another order than the quality scalar's and as long as the
# model's own. The video has none.
TASTE = {1: -0.16907051205635071, 2: 1.6441607131958008,  # just inside the top tenth
         4: 0.5, 5: -3.2237024307250977,
         6: 0.5, 7: 0.9213242530822754, 8: 4.349644660949707}

# Three of the sliders' scores for the same tiles; the rest are all 0.
STYLE = {1: {"moody": 2.0}, 2: {"moody": -1.0}, 4: {"moody": 1.0}, 5: {"moody": 3.0, "warm": 1.0},
         6: {"moody": 1.0}, 7: {"warm": 2.0}, 8: {"warm": -2.0}}

# How many people each is of. Tile 4 is not looked at yet, 8 is and has not been counted.
PEOPLE = {1: 0, 2: 1, 5: 2, 6: 3, 7: 5, 8: None}

# Tiles holding a second file, which is what Phase 5's RAW+JPEG pairing produces.
PAIRED = {1, 5}
# `near_dup` rows for the tile's representative. Two groups of two.
NEAR_DUP = {1: 1, 2: 1, 4: 2, 7: 2}
# `origin.root` values per representative. Tile 4 has none: nothing in `origin`
# carries its bytes, which the `root` filter has to survive rather than assume.
ROOTS = {1: ["sd card"], 2: ["backup"], 3: ["backup", "sd card"], 5: ["sd card"],
         6: ["backup"], 7: ["sd card"], 8: ["old"]}


def sha_for(photo_id: int) -> str:
    return f"{photo_id:064x}"


@pytest.fixture(scope="module")
def catalog(tmp_path_factory) -> sqlite3.Connection:
    """The eight tiles, in a migrated temporary pair. Read-only once built."""
    directory: Path = tmp_path_factory.mktemp("browse")
    catalog_db, state_db = directory / "catalog.sqlite3", directory / "state.sqlite3"
    migrate.apply(catalog_db, state_db)

    conn = sqlite3.connect(catalog_db)
    conn.execute("BEGIN")
    for (photo_id, kind, ext, sort_key, width, height, size, camera, lens, taken_src,
         gps, quality) in TILES:
        sha = sha_for(photo_id)
        payload = None
        if quality is not None:
            payload = json.dumps(
                {"composite_quality": quality, "sharpness": abs(quality) / 2,
                 "resolution_class": RESOLUTION[photo_id]}
            )
        elif photo_id == 3:
            # Phase 2b persists a failure as {"error": ...}: a quality row with
            # no scalar in it, which is not the same as no row.
            payload = json.dumps({"error": "decode failed"})
        conn.execute(
            "INSERT INTO file (sha256, size, ext, kind, width, height, taken_at, taken_src, "
            "camera, lens, gps_lat, gps_lon, quality, vault_relpath, state, feature_ver) "
            "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', 'test')",
            (sha, size, ext, kind, width, height, sort_key, taken_src, camera, lens,
             51.5 if gps else None, -0.1 if gps else None, payload, f"aa\\bb\\{sha}{ext}"),
        )
        conn.execute("INSERT INTO photo (id, rep_sha256, sort_key) VALUES (?, ?, ?)",
                     (photo_id, sha, sort_key))
        conn.execute("INSERT INTO photo_member (sha256, photo_id) VALUES (?, ?)", (sha, photo_id))
        if photo_id in TASTE:
            conn.execute("INSERT INTO best VALUES (?, 1, ?)", (sha, TASTE[photo_id]))
            conn.execute(f"INSERT INTO style (sha256, version, {', '.join(mix.COLUMNS)})"
                         f" VALUES (?, 1{', ?' * len(mix.COLUMNS)})",
                         (sha, *(STYLE[photo_id].get(name, 0.0) for name in mix.COLUMNS)))
        if photo_id in PEOPLE:
            conn.execute("INSERT INTO people (sha256, version, found, subjects) VALUES (?, 1, x'', ?)",
                         (sha, PEOPLE[photo_id]))
        if photo_id in PAIRED:
            # 'e' first, so a member sha cannot collide with a representative's:
            # every one of those is an id in hex and starts with a zero.
            second = f"e{photo_id:063x}"
            conn.execute(
                "INSERT INTO file (sha256, size, ext, kind, state, feature_ver) "
                "VALUES (?, 1, '.rw2', 'raw_image', 'published', 'test')", (second,)
            )
            conn.execute("INSERT INTO photo_member (sha256, photo_id) VALUES (?, ?)",
                         (second, photo_id))
        if photo_id in NEAR_DUP:
            conn.execute("INSERT INTO near_dup (sha256, group_id) VALUES (?, ?)",
                         (sha, NEAR_DUP[photo_id]))
        for index, root in enumerate(ROOTS.get(photo_id, [])):
            conn.execute(
                "INSERT INTO origin (id, path, root, ext, size, sha256, seen_at) "
                "VALUES (?, ?, ?, ?, ?, ?, '2026-08-07T00:00:00+00:00')",
                (photo_id * 10 + index, f"G:\\photos\\{root}\\{photo_id}{ext}", root, ext,
                 size, sha),
            )
    conn.execute("COMMIT")
    conn.close()

    read = db.connect(catalog_db, state_db, read_only=True)
    yield read
    read.close()


ALL_KINDS = ("image", "raw_image", "video")


def view(**params) -> browse.Query:
    """A `browse.Query` from the query-string form the client would send.

    `kind` is passed through as-is rather than through `parse_kinds`, so a test
    can select `image` without raw coming with it. The expansion has its own
    test.
    """
    values = {key: value if isinstance(value, list) else [value] for key, value in params.items()}
    kinds = tuple(values.pop("kind", ())) or ALL_KINDS
    return browse.parse(values, kinds=kinds)


def ids(conn, query: browse.Query, limit: int = 100) -> list[int]:
    sql, params = browse.page_sql(query, None)
    return [row[0] for row in conn.execute(sql, [*params, limit])]


def counted(conn, query: browse.Query) -> int:
    sql, params = browse.count_sql(query)
    return conn.execute(sql, params).fetchone()[0]


# -- the filters ---------------------------------------------------------


@pytest.mark.parametrize(
    "params, expected",
    [
        # Newest first throughout. Tiles 1 and 7 share a capture time, so the id
        # tiebreak decides them, and it runs the same way as the key: 7 then 1.
        ({}, [5, 7, 1, 2, 3, 4, 6, 8]),
        ({"kind": ["video"]}, [3]),
        ({"kind": ["raw_image"]}, [2]),
        ({"ext": ".jpg"}, [1, 6, 8]),
        ({"ext": ["", ".png"]}, [5, 4]),
        ({"camera": "Cam A"}, [7, 1, 2]),
        ({"camera": ""}, [3, 6]),
        ({"camera": ["Cam C", ""]}, [3, 6, 8]),
        ({"lens": "Lens 1"}, [5, 7, 1]),
        ({"lens": ""}, [2, 3, 8]),
        ({"year": "2025"}, [7, 1]),
        ({"year": ["2025", "2010"]}, [7, 1, 8]),
        ({"month": "7"}, [7, 1]),
        ({"day": "2025-07-04"}, [7, 1]),
        ({"day": "2025-07-05"}, []),
        ({"day": "2025-07-04", "camera": "Cam B"}, []),
        ({"month": ["2", "12"]}, [5, 2]),
        ({"orient": "landscape"}, [7, 1, 3, 6, 8]),
        ({"orient": "portrait"}, [2]),
        ({"orient": "square"}, [5]),
        ({"orient": "unknown"}, [4]),
        ({"res": "huge"}, [7, 1]),
        # Tile 3 is absent: an error stub has no resolution class.
        ({"res": ["medium", "small"]}, [5, 6, 8]),
        ({"size": "under1mb"}, [4, 6]),
        ({"size": "1to5mb"}, [5, 8]),
        ({"size": "5to20mb"}, [7, 1]),
        ({"size": "20to100mb"}, [2]),
        ({"size": "over100mb"}, [3]),
        ({"taste": "top10"}, [2, 8]),
        ({"taste": "top25"}, [2, 8]),  # tile 7 is just under it
        ({"taste": "bottom25"}, [5]),
        ({"taste": "top10,bottom25"}, [5, 2, 8]),
        ({"people": "nobody"}, [1]),
        ({"people": "one"}, [2]),
        ({"people": "two"}, [5]),
        ({"people": "more"}, [7, 6]),
        ({"people": "one,two"}, [5, 2]),
        ({"gps": "yes"}, [7, 1, 4]),
        ({"gps": "no"}, [5, 2, 3, 6, 8]),
        ({"pair": "pair"}, [5, 1]),
        ({"pair": "single"}, [7, 2, 3, 4, 6, 8]),
        ({"dup": "dup"}, [7, 1, 2, 4]),
        ({"dup": "unique"}, [5, 3, 6, 8]),
        ({"dated": "exif"}, [5, 7, 1, 4, 8]),
        ({"dated": "filename"}, [2]),
        ({"dated": "mtime"}, [3, 6]),
        ({"root": "sd card"}, [5, 7, 1, 3]),
        ({"root": ["old", "backup"]}, [2, 3, 6, 8]),
        ({"root": "nothing here"}, []),
        # two dimensions narrow, two values within one widen
        ({"camera": "Cam A", "gps": "yes"}, [7, 1]),
        ({"camera": ["Cam A", "Cam B"], "year": ["2025", "2026"]}, [5, 7, 1]),
        ({"kind": ["image"], "ext": ".rw2"}, []),
    ],
    ids=lambda value: str(value),
)
def test_each_filter_selects_exactly(catalog, params, expected):
    query = view(**params)
    assert ids(catalog, query) == expected
    assert counted(catalog, query) == len(expected)


def test_a_tile_with_no_origin_row_is_reachable(catalog):
    """Tile 4 has no `origin` row. It must still be in the unfiltered answer, and
    must not be swept in by a `root` filter it has no evidence for."""
    assert 4 in ids(catalog, view())
    for root in ("sd card", "backup", "old"):
        assert 4 not in ids(catalog, view(root=root))


def test_kind_image_still_means_still_photography(catalog):
    """`image` expands to cover raw -- the one irregularity in the vocabulary, and
    the reason `parse_kinds` stayed in `grid` rather than moving here."""
    from photolib.grid import parse_kinds

    query = browse.parse({}, kinds=parse_kinds(["image"]))
    assert ids(catalog, query) == [5, 7, 1, 2, 4, 6, 8]  # tile 2 is the raw one
    assert 3 not in ids(catalog, query)  # ...and the video is not


# -- the sorts -----------------------------------------------------------


@pytest.mark.parametrize(
    "name, expected",
    [
        ("newest", [5, 7, 1, 2, 3, 4, 6, 8]),
        ("oldest", [8, 6, 4, 3, 2, 1, 7, 5]),
        ("largest", [3, 2, 7, 1, 5, 8, 6, 4]),
        ("smallest", [4, 6, 8, 5, 1, 7, 2, 3]),
        # Tiles 1, 2 and 7 are all 12 Mpx -- 4000x3000 and 3000x4000 -- so this
        # is a three-way tie broken by id, in the direction the key runs.
        ("biggest", [7, 2, 1, 5, 3, 8, 6, 4]),
        ("tiniest", [4, 6, 8, 3, 5, 1, 2, 7]),
        # Tile 3 is a video, which `taste` never scores: last either way.
        ("best", [8, 2, 7, 6, 4, 1, 5, 3]),
        ("worst", [5, 1, 4, 6, 7, 2, 8, 3]),
        ("sharpest", [8, 1, 7, 5, 2, 6, 4, 3]),
        ("softest", [3, 4, 6, 2, 5, 7, 1, 8]),
    ],
)
def test_each_sort_orders_exactly(catalog, name, expected):
    """Every tile, in order, for each ordering. Ties break on `p.id` in the same
    direction as the key, which is what makes the ordering total -- and total is
    what a keyset cursor needs to be able to resume."""
    assert ids(catalog, view(sort=name)) == expected


@pytest.mark.parametrize("name, moved", [*((name, []) for name in sorted(browse.SORTS)),
                                         ("best", "moody:35,warm:-70"), ("worst", "insta:0,moody:33")])
def test_each_sort_pages_to_exhaustion_without_gap_or_repeat(catalog, name, moved):
    """One tile per page, eight pages, off the sort's own keyset cursor.

    A page size of one puts a boundary between every pair of rows, including
    every tie, which is where a cursor that cannot distinguish two equal keys
    either repeats a row for ever or skips the rest of the tie.
    """
    query = view(sort=name, mix=moved)
    sort = query.ordering
    seen: list[int] = []
    cursor = None
    for _ in range(len(TILES) + 1):
        sql, params = browse.page_sql(query, cursor)
        rows = catalog.execute(sql, [*params, 2]).fetchall()
        if not rows:
            break
        photo_id, key = rows[0][0], rows[0][browse.KEY]
        seen.append(photo_id)
        if len(rows) == 1:
            break
        # `str` is what the client does to the key on its way into the query
        # string, so the cursor is parsed back from exactly that.
        cursor = browse.parse_cursor(sort, [str(key)], [str(photo_id)])
    assert seen == ids(catalog, query)
    assert len(seen) == len(TILES)


@pytest.mark.parametrize("moved, best, worst", [
    # Moody alone: 4 and 6 tie on 1, and 7 and 8 on 0.
    ("insta:0,moody:50", [5, 1, 6, 4, 8, 7, 2, 3], [2, 7, 8, 4, 6, 1, 5, 3]),
    # The other way is the other way up, apart from the video, which has no score.
    ("insta:0,moody:-50", [2, 8, 7, 6, 4, 1, 5, 3], [5, 1, 4, 6, 7, 8, 2, 3]),
    ("insta:0,moody:100,warm:-100", [8, 5, 1, 6, 4, 2, 7, 3], [7, 2, 4, 6, 1, 5, 8, 3]),
    # Nothing counts at all, which is a tie and still an order.
    ("insta:0", [8, 7, 6, 5, 4, 2, 1, 3], [1, 2, 4, 5, 6, 7, 8, 3]),
])
def test_the_sliders_reorder_best_and_worst(catalog, moved, best, worst):
    assert ids(catalog, view(sort="best", mix=moved)) == best
    assert ids(catalog, view(sort="worst", mix=moved)) == worst


def test_a_poor_photograph_loses_by_it_in_any_mix_that_does_not_ask_for_poor_ones(catalog):
    conn = sqlite3.connect(":memory:")
    conn.executescript("CREATE TABLE f (sha256); CREATE TABLE best (sha256, score);"
                       "CREATE TABLE style (sha256, moody, quality);"
                       "INSERT INTO f VALUES ('black'), ('good'), ('fair');"
                       "INSERT INTO best VALUES ('black', 0), ('good', 0), ('fair', 0);"
                       "INSERT INTO style VALUES ('black', 3, -3), ('good', 2, 2), ('fair', 1, 0);")

    def order(moved):
        key = mix.score(mix.parse([moved]))
        return [row[0] for row in conn.execute(f"SELECT sha256 FROM f ORDER BY {key} DESC")]

    assert order("insta:0,moody:100") == ["good", "fair", "black"]
    assert order("insta:0,moody:100,quality:-100") == ["black", "fair", "good"]


def test_sliders_left_where_they_start_are_best_photos_as_it_was(catalog):
    untouched = view(sort="best", mix="insta:100,moody:0")
    assert untouched == view(sort="best")
    assert ids(catalog, untouched) == ids(catalog, view(sort="best"))


def test_a_mix_adds_to_the_instagram_score_unless_that_is_turned_down(catalog):
    order = ids(catalog, view(sort="best", mix="moody:1"))
    assert [i for i in order if i not in (4, 6)] == [i for i in ids(catalog, view(sort="best")) if i not in (4, 6)]


@pytest.mark.parametrize("sort, mix_", [
    ("best", "nosuch:10"), ("best", "moody:101"), ("best", "moody:-101"), ("best", "moody:1.5"), ("best", "moody"),
    ("best", "moody:10,moody:20"), ("best", "moody:1) or (1=1"), ("best", "moody:10\n"), ("newest", "moody:10")])
def test_a_mix_that_is_not_one_is_refused(sort, mix_):
    with pytest.raises(browse.BadFilter):
        view(sort=sort, mix=mix_)


def test_the_table_has_a_column_for_every_slider(catalog):
    columns = {row[1] for row in catalog.execute("PRAGMA table_info(style)")}
    assert columns == {"sha256", "version", *mix.COLUMNS}
    offered = [slider for group in browse.facets(catalog)["mix"]["groups"] for slider in group["sliders"]]
    assert [slider["name"] for slider in offered] == ["insta", *mix.COLUMNS]
    assert all(slider["label"] and slider["about"] for slider in offered)


# -- the menu and the filter agree ---------------------------------------


def test_every_option_counts_the_same_two_ways(catalog):
    """Each option's count, from the facet pass, equals what selecting it yields.

    This is the one that has to hold. The counts come from Python reading rows
    and the view comes from SQL reading the same rows, so a band edge, a
    NULL, or an empty string treated differently by one of them shows up here and
    nowhere else until somebody notices the header lying.
    """
    facets = browse.facets(catalog)
    checked = 0
    for dimension in facets["dimensions"]:
        name = dimension["name"]
        if name in ("kind", "month"):
            continue  # neither is a plain count -- both are covered below
        for option in dimension["options"]:
            query = view(**{name: option["value"]})
            assert option["count"] == counted(catalog, query), (name, option)
            checked += 1
    assert checked >= 40  # every option of thirteen dimensions, not a lucky few


def test_the_facet_total_is_every_tile(catalog):
    facets = browse.facets(catalog)
    assert facets["total"] == len(TILES)
    assert facets["kinds"] == {"image": 6, "raw_image": 1, "video": 1}
    # And the per-kind counts are what selecting that kind alone yields, once
    # `image`'s expansion is accounted for.
    assert counted(catalog, view(kind=["raw_image"])) == facets["kinds"]["raw_image"]
    assert counted(catalog, view(kind=["image", "raw_image"])) == (
        facets["kinds"]["image"] + facets["kinds"]["raw_image"]
    )


def test_videos_are_out_in_or_all_there_is(catalog):
    """One choice, whose first option is what the view does when nothing is chosen."""
    kind = next(d for d in browse.facets(catalog)["dimensions"] if d["name"] == "kind")
    assert kind["one"]
    assert [(o["value"], o["label"], o["count"]) for o in kind["options"]] == [
        ("image", "Photos only", 7),
        ("image,video", "Photos and videos", 8),
        ("video", "Videos only", 1),
        ("raw_image", "RAW only", 1),
    ]
    for option in kind["options"]:
        query = browse.parse({}, kinds=parse_kinds([option["value"]]))
        assert counted(catalog, query) == option["count"], option


def test_the_months_are_always_all_twelve(catalog):
    """The one dimension with no count: it is derived from `sort_key`, and a menu
    that hid December because nothing was shot in it would be a worse menu."""
    months = next(d for d in browse.facets(catalog)["dimensions"] if d["name"] == "month")
    assert [option["value"] for option in months["options"]] == [str(n) for n in range(1, 13)]
    assert all(option["count"] is None for option in months["options"])
    assert months["options"][6]["label"] == "July"


def test_every_dimension_the_parser_knows_is_in_the_menu(catalog):
    """A filter the server accepts and the header never offers is dead code; one
    the header offers and the server refuses is a broken control."""
    offered = {d["name"] for d in browse.facets(catalog)["dimensions"]}
    assert offered == set(browse.ENUMS) | set(browse.COLUMNS) | {"kind", "year", "month", "root", "person"}
    # ...and every one of them is titled, because the header renders what it is
    # handed and has no names of its own.
    assert offered == set(browse.TITLES)
    assert set(browse.HINTS) <= offered


def test_a_value_the_corpus_does_not_hold_is_not_offered(catalog):
    facets = browse.facets(catalog)
    extensions = next(d for d in facets["dimensions"] if d["name"] == "ext")
    assert [option["value"] for option in extensions["options"]] == [
        ".jpg", "", ".jpeg", ".mp4", ".png", ".rw2",
    ]
    # The empty extension is a real value here and is labelled as one, which is
    # not what an absent camera means -- see `NULLABLE`.
    assert [o["label"] for o in extensions["options"] if o["value"] == ""] == ["No extension"]
    cameras = next(d for d in facets["dimensions"] if d["name"] == "camera")
    assert [o["label"] for o in cameras["options"] if o["value"] == ""] == ["Not recorded"]


def test_options_are_ordered_for_reading(catalog):
    facets = {d["name"]: d["options"] for d in browse.facets(catalog)["dimensions"]}
    # Free vocabularies lead with the biggest source of photographs, ties by name
    # so the order is stable between runs -- which puts the absent camera, at two
    # tiles, ahead of "Cam B"'s two.
    assert [option["value"] for option in facets["camera"]] == ["Cam A", "", "Cam B", "Cam C"]
    # ...bands keep the order the band is in...
    assert [option["value"] for option in facets["size"]] == [
        "over100mb", "20to100mb", "5to20mb", "1to5mb", "under1mb",
    ]
    assert [option["value"] for option in facets["taste"]] == ["top10", "top25", "bottom25"]
    assert [option["value"] for option in facets["people"]] == ["nobody", "one", "two", "more"]
    # ...and years run backwards, like the default sort.
    assert [option["value"] for option in facets["year"]] == [
        "2026", "2025", "2024", "2023", "2022", "2021", "2010",
    ]


def test_an_undated_tile_is_not_offered_as_a_year(catalog, tmp_path):
    """`sort_key` is '-' for a photo with no date at all -- 0 of 24,536 today, but
    the schema allows it. '-' is not a year the filter can express, so it must not
    appear in the menu as though it were."""
    catalog_db, state_db = tmp_path / "c.sqlite3", tmp_path / "s.sqlite3"
    migrate.apply(catalog_db, state_db)
    conn = sqlite3.connect(catalog_db)
    conn.execute(
        "INSERT INTO file (sha256, size, ext, kind, state, feature_ver) "
        "VALUES ('a', 1, '.jpg', 'image', 'published', 't')"
    )
    conn.execute("INSERT INTO photo (id, rep_sha256, sort_key) VALUES (1, 'a', '-')")
    conn.commit()
    conn.close()
    read = db.connect(catalog_db, state_db, read_only=True)
    try:
        years = next(d for d in browse.facets(read)["dimensions"] if d["name"] == "year")
        assert years["options"] == []
    finally:
        read.close()


# -- validation ----------------------------------------------------------


@pytest.mark.parametrize(
    "params, field",
    [
        ({"orient": "sideways"}, "orient"),
        ({"orient": "portrait,sideways"}, "orient"),
        ({"res": "gigantic"}, "res"),
        ({"size": "3mb"}, "size"),
        ({"taste": "excellent"}, "taste"),
        ({"people": "3"}, "people"),
        ({"gps": "maybe"}, "gps"),
        ({"pair": "triple"}, "pair"),
        ({"dup": "dupe"}, "dup"),
        ({"dated": "guess"}, "dated"),
        ({"orient": "PORTRAIT"}, "orient"),
        ({"year": "25"}, "year"),
        ({"year": "2025-07"}, "year"),
        ({"year": "202x"}, "year"),
        ({"month": "0"}, "month"),
        ({"day": "2025-7-4"}, "day"),
        ({"day": "20250704"}, "day"),
        ({"day": "2025-02-30"}, "day"),
        ({"day": "2025-07-04\n"}, "day"),
        ({"day": ""}, "day"),
        ({"day": ["2025-07-04", "2025-07-05"]}, "day"),
        ({"month": "13"}, "month"),
        ({"month": "july"}, "month"),
        ({"sort": "cheapest"}, "sort"),
        ({"sort": "newest;drop table photo"}, "sort"),
        ({"camera": ["x"] * 65}, "camera"),
        ({"camera": "x" * 201}, "camera"),
        ({"orient": ",".join(["portrait"] * 65)}, "orient"),
    ],
    ids=lambda value: str(value),
)
def test_a_malformed_filter_is_refused_by_name(params, field):
    with pytest.raises(browse.BadFilter) as raised:
        view(**params)
    assert raised.value.field == field


def test_an_unknown_value_of_a_free_vocabulary_selects_nothing(catalog):
    """A camera name is a value, not a token: it comes out of the corpus, so
    there is no list to check it against and nothing to refuse. It selects
    nothing, which is the truthful answer."""
    for params in ({"camera": "Hasselblad"}, {"lens": "Noctilux"}, {"ext": ".tiff"}):
        assert ids(catalog, view(**params)) == []


def test_no_filter_value_reaches_the_sql_text(catalog):
    """Every value is bound. The enum terms are looked up by key in a dict, so
    the only way a token becomes SQL is by being written into `ENUMS`."""
    query = view(camera="Cam'; DROP TABLE photo --", ext="'", root="\\", year="2025")
    sql, params = browse.page_sql(query, None)
    assert "DROP" not in sql
    assert "Cam" not in sql
    assert "2025" not in sql
    assert "Cam'; DROP TABLE photo --" in params
    assert ids(catalog, query) == []
    # ...and the table is still there.
    assert catalog.execute("SELECT count(*) FROM photo").fetchone()[0] == len(TILES)


# -- stacking ------------------------------------------------------------

# A second hand-written corpus, because stacking is about which frames are the
# same photograph and the eight tiles above are eight different ones. Sixteen
# frames over 400 seconds of one afternoon, with the grouping `photolib.stacks`
# would have written for them stored beside them: a four-frame bracket with a
# second body shooting through it, two frames a second apart that are *not* one
# stack, and every way a tile can reach the grid with no membership at all.
#
# `BURST_BASE` is the moment they all hang off. Tile 114 has no capture time,
# so it sorts on the '-' sentinel and its offset is None.
BURST_BASE = datetime(2025, 5, 1, 12, 0, 0)
EXIF = "exif:DateTimeOriginal"

# id, camera, seconds after BURST_BASE, taken_src, ext
BURSTS = [
    (101, "Cam A", 0, EXIF, ".jpg"),
    (102, "Cam B", 0, EXIF, ".jpg"),
    (103, "Cam A", 1, EXIF, ".jpg"),
    (104, "Cam B", 2, EXIF, ".jpg"),
    # An mtime date inside the bracket. Membership places no such frame, and --
    # the part that is easy to get wrong -- it does not split the bracket.
    (105, "Cam A", 1, "mtime", ".jpg"),
    # The one tile with a different extension, so a filter can remove it from
    # the bracket. See `test_a_filter_shrinks_a_stack_and_never_splits_it`.
    (106, "Cam A", 2, EXIF, ".png"),
    (107, "Cam A", 6, EXIF, ".jpg"),
    (108, "Cam A", 11, EXIF, ".jpg"),
    (109, "Cam C", 100, EXIF, ".jpg"),
    # No camera recorded, and two frames the walk kept together anyway.
    (110, None, 200, EXIF, ".jpg"),
    (111, None, 201, EXIF, ".jpg"),
    (112, None, 300, EXIF, ".jpg"),
    (113, "Cam A", 400, None, ".jpg"),  # no date source at all
    (114, "Cam A", None, EXIF, ".jpg"),  # EXIF said so, and there is no time
    # One second apart, one camera, and two stacks: the camera turned to face
    # something else between the presses. No window can express this, which is
    # the whole of why the grouping is read rather than computed.
    (115, "Cam D", 300, EXIF, ".jpg"),
    (116, "Cam D", 301, EXIF, ".jpg"),
]

# The stacks `photolib.stacks` placed these frames in, which the fixture
# stores and the grid reads. 105, 113 and 114 are deliberately absent: a tile the
# filesystem dated gets no row, and reaches the grid as a stack of one on the
# strength of that absence.
PLACED = {
    "bracket": (101, 103, 106, 107),
    "second body": (102, 104),
    "after the bracket": (108,),
    "far away": (109,),
    "unnamed": (110, 111),
    "unnamed later": (112,),
    "turned away": (115,),
    "what it turned to": (116,),
}
UNPLACED = (105, 113, 114)

# What the count pane's first number has to be: one per stored stack, plus one
# apiece for the tiles no assignment holds.
STACKS = len(PLACED) + len(UNPLACED)

# What the `subject` level holds: the same frames, kept less together.
STRICTER_PLACED = {
    "bracket, unpicked": (101, 103),
    "bracket, the rest": (106, 107),
    "second body": (102, 104),
    "after the bracket": (108,),
    "far away": (109,),
    "unnamed": (110,),
    "unnamed, unpicked": (111,),
    "unnamed later": (112,),
    "turned away": (115,),
    "what it turned to": (116,),
}


@pytest.fixture(scope="module")
def bursts(tmp_path_factory) -> sqlite3.Connection:
    directory: Path = tmp_path_factory.mktemp("bursts")
    catalog_db, state_db = directory / "catalog.sqlite3", directory / "state.sqlite3"
    migrate.apply(catalog_db, state_db)

    conn = sqlite3.connect(catalog_db)
    conn.execute("BEGIN")
    for photo_id, camera, offset, taken_src, ext in BURSTS:
        sha = sha_for(photo_id)
        taken_at = None
        if offset is not None:
            taken_at = (BURST_BASE + timedelta(seconds=offset)).strftime("%Y-%m-%dT%H:%M:%S")
        conn.execute(
            "INSERT INTO file (sha256, size, ext, kind, width, height, taken_at, taken_src, "
            "camera, vault_relpath, state, feature_ver) "
            "VALUES (?, 1000, ?, 'image', 100, 80, ?, ?, ?, ?, 'published', 'test')",
            (sha, ext, taken_at, taken_src, camera, f"aa\\bb\\{sha}{ext}"),
        )
        conn.execute("INSERT INTO photo (id, rep_sha256, sort_key) VALUES (?, ?, ?)",
                     (photo_id, sha, taken_at or "-"))
        conn.execute("INSERT INTO photo_member (sha256, photo_id) VALUES (?, ?)", (sha, photo_id))
    # `subject` holds a second, stricter grouping, so a level is seen to be a choice.
    synthetic.store_stacks(
        conn, [[(sha_for(m), 0.0) for m in members] for members in PLACED.values()],
        levels=("row", "day"),
    )
    synthetic.store_stacks(
        conn, [[(sha_for(m), 0.0) for m in members] for members in STRICTER_PLACED.values()],
        levels=("subject",),
    )
    conn.execute("COMMIT")
    conn.close()

    read = db.connect(catalog_db, state_db, read_only=True)
    yield read
    read.close()


def grouped(conn, query: browse.Query) -> list[list[int]]:
    """The stacks, as lists of ids, each in the query's own order."""
    sql, params = browse.assignment_sql(query)
    stacks: dict[str, list[int]] = {}
    for photo_id, _key, stack, _chosen, _score in conn.execute(sql, params):
        stacks.setdefault(stack, []).append(photo_id)
    return list(stacks.values())


def stack_sets(conn, query: browse.Query) -> set[frozenset[int]]:
    return {frozenset(stack) for stack in grouped(conn, query)}


def test_a_stack_is_the_frames_membership_placed_together(bursts):
    """The grouping on screen is the stored one, frame for frame. Every tile is in
    exactly one stack, which is the property that makes a stack count a grid
    length, and a tile no assignment holds is a stack of one."""
    stacks = grouped(bursts, view(stack="on"))
    assert len(stacks) == STACKS
    assert stack_sets(bursts, view(stack="on")) == {
        frozenset(members) for members in PLACED.values()
    } | {frozenset({alone}) for alone in UNPLACED}
    assert sorted(photo_id for stack in stacks for photo_id in stack) == [
        row[0] for row in BURSTS
    ]


def test_a_second_body_shooting_through_a_bracket_is_its_own_stack(bursts):
    """Cam B's two frames land inside Cam A's bracket in capture order, and the
    two stacks stay two. Interleaved in the ordering is not interleaved in the
    grouping: a stack is a set of frames and never a stretch of the page."""
    stacks = stack_sets(bursts, view(stack="on"))
    assert frozenset({101, 103, 106, 107}) in stacks
    assert frozenset({102, 104}) in stacks


def test_the_clock_no_longer_decides_what_is_one_stack(bursts):
    """115 and 116 are one second and one camera apart and are two stacks, where
    every window the slider used to offer made them one. This is the complaint
    ADR 0003 exists for: unrelated frames arriving in one stack, at gaps under
    any window a reader would set."""
    stacks = stack_sets(bursts, view(stack="on"))
    assert frozenset({115}) in stacks
    assert frozenset({116}) in stacks


def test_a_tile_the_filesystem_dated_is_a_stack_of_one(bursts):
    """Three ways to carry no membership, one stack of one each: an mtime date
    (105), no date source at all (113), and a source that says EXIF over no time
    (114). A copy date is not when the photograph was taken, so such a tile can be
    nobody's neighbour.

    105 sits chronologically inside Cam A's bracket, from Cam A, so it is also the
    proof that an unplaced tile does not split the stack it sits inside.
    """
    stacks = stack_sets(bursts, view(stack="on"))
    for alone in UNPLACED:
        assert frozenset({alone}) in stacks
    assert frozenset({101, 103, 106, 107}) in stacks


def test_two_frames_from_an_unnamed_camera_can_share_a_stack(bursts):
    """`camera` is NULL for a body that recorded no name, and the walk read the
    two of them as the same photograph. Nothing about the grouping needs the
    camera to have a name, because nothing here groups by camera."""
    stacks = stack_sets(bursts, view(stack="on"))
    assert frozenset({110, 111}) in stacks
    assert frozenset({112}) in stacks


def test_a_filter_shrinks_a_stack_and_never_splits_it(bursts):
    """The ticket's load-bearing consequence. Tile 106 is the only `.png` and sits
    in the middle of the bracket; without it the bracket is three frames and still
    one stack, where a run cut at query time broke in two around the hole.

    So a narrowed view holds no more stacks than the whole one, and every stack in
    it is a subset of a stack of the whole -- which is what "shrinks and never
    splits" means, asserted over the filters rather than only for the one that
    demonstrates it.
    """
    whole = stack_sets(bursts, view(stack="on"))
    assert frozenset({101, 103, 106, 107}) in whole

    filtered = stack_sets(bursts, view(stack="on", ext=".jpg"))
    assert frozenset({101, 103, 107}) in filtered
    # The bracket is still one stack, so removing a member removed a tile and no
    # stack: one fewer frame on screen, the same number of stacks.
    assert len(filtered) == STACKS

    for narrowing in ({"ext": ".jpg"}, {"camera": "Cam A"}, {"orient": "landscape"},
                      {"ext": [".jpg", ".png"]}, {"dated": "exif"}):
        for stack in stack_sets(bursts, view(stack="on", **narrowing)):
            assert any(stack <= every for every in whole), narrowing


@pytest.mark.parametrize("name", sorted(browse.SORTS))
def test_every_sort_groups_the_same_tiles(bursts, name):
    """Membership is a property of the photographs, so it cannot depend on what
    the page is ordered by. Only which member is drawn first does."""
    query = view(stack="on", sort=name)
    assert stack_sets(bursts, query) == stack_sets(bursts, view(stack="on"))
    assert len(grouped(bursts, query)) == STACKS


def test_the_assignment_lists_a_stacks_members_in_the_pages_order(bursts):
    """`assignment_sql` returns rows in the sort's order, so the first member of
    a stack to appear is where the stack sits: the newest frame on `newest` and
    the oldest on `oldest`."""
    newest = {stack[0]: stack for stack in grouped(bursts, view(stack="on"))}
    assert newest[107] == [107, 106, 103, 101]
    oldest = {
        stack[0]: stack for stack in grouped(bursts, view(stack="on", sort="oldest"))
    }
    assert oldest[101] == [101, 103, 106, 107]


def test_a_view_holding_nothing_has_no_stacks(bursts):
    """The count pane's first number is the assignment's length, and a count pane
    cannot print NULL."""
    assert grouped(bursts, view(stack="on", ext=".nothing")) == []


def test_stacking_does_not_change_which_tiles_are_in_view(bursts):
    """The grouping is over the filtered set and never narrows it."""
    for query in (view(), view(stack="on")):
        assert counted(bursts, query) == len(BURSTS)
        assert sorted(ids(bursts, query)) == [row[0] for row in BURSTS]


@pytest.mark.parametrize(
    "value", ["4", "0", "11", "-1", "4.5", "four", "", " on", "On", "true", "1", "yes"]
)
def test_a_malformed_stack_value_is_refused_by_name(value):
    """`on` and nothing else. A client still sending seconds is a client that
    thinks it is choosing the grouping, so it is told rather than humoured."""
    with pytest.raises(browse.BadFilter) as raised:
        view(stack=value)
    assert raised.value.field == "stack"


def test_a_level_chooses_which_grouping_is_drawn(bursts):
    assert stack_sets(bursts, view(stack="on")) == stack_sets(
        bursts, view(stack="on", level="row")
    )
    tight = stack_sets(bursts, view(stack="on", level="subject"))
    assert {stack for stack in tight if len(stack) > 1} == {
        frozenset(members) for members in STRICTER_PLACED.values() if len(members) > 1
    }


@pytest.mark.parametrize("value", ["", "Subject", "20", "subjects"])
def test_an_unknown_level_is_refused_by_name(value):
    with pytest.raises(browse.BadFilter) as raised:
        view(stack="on", level=value)
    assert raised.value.field == "level"


def test_the_sort_key_is_never_null(catalog):
    """A NULL sort key makes `(key, id) < (?, ?)` unknown, and the page ends
    early with no error. Every sort coalesces, and tile 4 (no dimensions) and
    tile 3 (no quality scalar and no taste) are the rows that prove it."""
    for name in browse.SORTS:
        sort = browse.SORTS[name]
        nulls = catalog.execute(
            f"SELECT count(*) FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256 "
            f"WHERE ({sort.key}) IS NULL"
        ).fetchone()[0]
        assert nulls == 0, name


# -- one day -------------------------------------------------------------


def test_a_day_names_its_nearest_days_that_hold_something(catalog):
    """The neighbours skip empty days, and an end of the library has none."""
    assert browse.around(catalog, "2025-07-04", ALL_KINDS) == {
        "day": "2025-07-04", "count": 2, "previous": "2024-12-25", "next": "2026-02-14",
    }
    assert browse.around(catalog, "2010-08-22", ALL_KINDS)["previous"] is None
    assert browse.around(catalog, "2026-02-14", ALL_KINDS)["next"] is None


def test_a_days_neighbours_are_of_the_kinds_on_screen(catalog):
    """The only photograph of 2023-01-15 is a video, so a view of stills steps over it."""
    stills = ("image", "raw_image")
    assert browse.around(catalog, "2022-06-01", ALL_KINDS)["next"] == "2023-01-15"
    assert browse.around(catalog, "2022-06-01", stills)["next"] == "2024-12-25"


def test_a_photo_knows_its_day(catalog):
    assert browse.day_of(catalog, 1) == ("2025-07-04",)
    assert browse.day_of(catalog, 999) is None


def test_the_day_filter_seeks_the_sort_index(catalog):
    sql, params = browse.page_sql(view(day="2025-07-04"), None)
    plan = " ".join(
        row[3] for row in catalog.execute("EXPLAIN QUERY PLAN " + sql, [*params, 10])
    )
    assert "photo_sort (sort_key>? AND sort_key<?)" in plan
    assert "TEMP B-TREE" not in plan
