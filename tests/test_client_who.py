"""Who the selection's bar offers to take off the photographs selected: `ui/src/lib/who.js`."""

from __future__ import annotations

from client_js import call, needs_node

WHO = "ui/src/lib/who.js"
ANN, BOB, CAT = ({"id": at, "name": name, "photos": 9 - at, "face": at} for at, name in enumerate(("Ann", "Bob", "Cat"), 1))

pytestmark = needs_node


def test_one_press_is_enough_where_there_is_one_to_mean():
    assert call(WHO, "choices", [], {}) == {"all": [], "one": None, "theirs": False}
    assert call(WHO, "choices", [ANN], {}) == {"all": [ANN], "one": ANN, "theirs": False}
    assert call(WHO, "choices", [ANN, BOB], {}) == {"all": [ANN, BOB], "one": None, "theirs": False}


def test_whoever_the_view_is_of_comes_first():
    assert call(WHO, "choices", [ANN, BOB], {"person": ["2"]}) == {"all": [BOB, ANN], "one": BOB, "theirs": True}
    of_two = call(WHO, "choices", [ANN, BOB, CAT], {"person": ["2", "3"]})
    assert of_two == {"all": [BOB, CAT, ANN], "one": None, "theirs": False}
    assert call(WHO, "choices", [], {"person": ["2"]})["theirs"]  # before anybody was asked for
    # A selection outlives a filter, and need not hold who it is of.
    assert call(WHO, "choices", [ANN], {"person": ["2"]}) == {"all": [ANN], "one": ANN, "theirs": True}
    assert call(WHO, "choices", [ANN, BOB], {"person": ["friends"]}) == {"all": [ANN, BOB], "one": None, "theirs": False}


def test_a_filter_on_somebody_in_no_photograph_any_more_is_dropped():
    assert call(WHO, "stillThere", {"person": ["1", "2"]}, ["friends", "2"]) == ["2"]
    assert call(WHO, "stillThere", {"person": ["1"]}, ["2"]) == []
    assert call(WHO, "stillThere", {"person": ["1"]}, ["1", "2"]) is None
    assert call(WHO, "stillThere", {}, []) is None
