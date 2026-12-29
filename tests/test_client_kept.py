"""What a phone keeps: the sums `keeper.js` and `sw.js` both rest on."""

from __future__ import annotations

from client_js import call, needs_node

from photolib import hosted

KEPT = "ui/src/lib/kept.js"


def pack(name, *ids):
    return {"name": name, "ids": list(ids), "sizes": [len(ids) + i for i in range(len(ids))]}


@needs_node
def test_only_what_is_missing_is_fetched():
    whole = pack("one", "b")
    assert call(KEPT, "owed", ["c", "a", "b"], [whole]) == {"good": [whole], "missing": ["c", "a"]}
    assert call(KEPT, "owed", ["b"], [whole]) == {"good": [whole], "missing": []}


@needs_node
def test_nothing_stays_of_a_photograph_that_has_left_the_gallery():
    spoilt, whole = pack("one", "a", "gone"), pack("two", "b")
    assert call(KEPT, "owed", ["a", "b"], [spoilt, whole]) == {"good": [whole], "missing": ["a"]}


@needs_node
def test_a_picture_is_found_in_its_pack():
    packs = [{"name": "one", "ids": ["a", "b"], "sizes": [3, 5]}, {"name": "two", "ids": ["c"], "sizes": [7]}]
    assert call(KEPT, "places", packs) == {"a": ["one", 0, 3], "b": ["one", 3, 8], "c": ["two", 0, 7]}


@needs_node
def test_each_offer_holds_every_smaller_size():
    told = {"photos": ["a"], "bytes": {"768": 30, "160": 1, "1536": 100, "384": 10}}
    offered = call(KEPT, "offers", call(KEPT, "sizesOf", told))
    assert offered == [{"edge": 384, "bytes": 11}, {"edge": 768, "bytes": 41}, {"edge": 1536, "bytes": 141}]


@needs_node
def test_a_photograph_with_none_at_its_own_size_is_not_asked_for():
    told = {"photos": ["a", "video", "b"], "bytes": {"full": 900, "160": 1}, "without": ["video"]}
    small, full = call(KEPT, "sizesOf", told)
    assert (small["edge"], small["photos"]) == (160, ["a", "video", "b"])
    assert (full["bytes"], full["photos"]) == (900, ["a", "b"])  # last, being the largest


@needs_node
def test_another_size_stands_in_the_next_larger_first():
    assert call(KEPT, "instead", 768, [160, 384, 1536, 768]) == [1536, 384, 160]


@needs_node
def test_no_request_is_for_more_than_the_server_answers():
    for edge in (*hosted.EDGES, 1 << 20):  # the last as any larger
        size = call(KEPT, "atOnce", edge)
        assert 0 < size <= hosted.MAX_CARDS
        ids = ["0" * 16] * size
        assert hosted.MANY.fullmatch(f"/many/{edge if edge in hosted.EDGES else 'full'}/{','.join(ids)}")
    assert [len(one) for one in call(KEPT, "batches", list(range(10)), 4)] == [4, 4, 2]
