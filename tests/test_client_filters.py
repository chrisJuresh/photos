"""What the headers offer to filter by, and the chips for what is filtered on."""

from __future__ import annotations

from client_js import call, needs_node

FILTERS = "ui/src/lib/filters.js"


def dimension(name, *options):
    return {
        "name": name,
        "title": name.title(),
        "options": [{"value": v, "label": v.upper(), "count": n} for v, n in options],
    }


FACETS = {
    "total": 10,
    "dimensions": [
        dimension("year", ("2025", 4), ("2026", 6)),
        dimension("gps", ("yes", 3)),
        dimension("kind", ("image", 10)),
        dimension("lens"),
    ],
}


def names(filters):
    return [found["name"] for found in call(FILTERS, "offered", FACETS, filters)]


@needs_node
def test_a_filter_that_cannot_narrow_anything_is_offered_only_while_it_is_on():
    assert names({}) == ["year", "gps"]
    assert names({"kind": ["image"]}) == ["year", "gps", "kind"]
    assert call(FILTERS, "offered", None, {}) == []


@needs_node
def test_every_value_filtered_on_has_a_chip_even_one_no_photograph_has_now():
    chips = call(FILTERS, "chosen", FACETS["dimensions"], {"year": ["2026", "1999"]})
    assert [(chip["dimension"], chip["value"], chip["label"]) for chip in chips] == [
        ("year", "2026", "2026"), ("year", "1999", "1999"),
    ]


@needs_node
def test_one_choice_replaces_another_and_its_first_is_no_filter():
    media = dimension("kind", ("image", 7), ("image,video", 8), ("video", 1)) | {"one": True}

    def on(filters):
        return [o["value"] for o in media["options"] if call(FILTERS, "isOn", media, filters, o["value"])]

    assert on({}) == on({"kind": []}) == ["image"]
    assert on({"kind": ["video"]}) == ["video"]
    assert call(FILTERS, "pick", media, {"kind": ["video"]}, "image,video") == ["image,video"]
    assert call(FILTERS, "pick", media, {"kind": ["video"]}, "video") == ["video"]
    assert call(FILTERS, "pick", media, {"kind": ["video"]}, "image") == []


@needs_node
def test_the_other_filters_tick_as_many_as_you_like():
    year = FACETS["dimensions"][0]
    assert call(FILTERS, "isOn", year, {}, "2025") is False
    assert call(FILTERS, "pick", year, {"year": ["2025"]}, "2026") == ["2025", "2026"]
    assert call(FILTERS, "pick", year, {"year": ["2025", "2026"]}, "2025") == ["2026"]
