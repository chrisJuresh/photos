"""The remembered stacking preference, and what it asks the server for."""

from __future__ import annotations

import json

import pytest

from client_js import call, needs_node

STACK = "ui/src/lib/stack.js"

LEVELS = [
    {"value": "tight", "label": "Tighter"},
    {"value": "balanced", "label": "Balanced"},
    {"value": "loose", "label": "Looser"},
]
DEFAULT = {"on": True, "look": "solitaire", "level": None}


def setting(level=None, on=True, look="solitaire"):
    return {"on": on, "look": look, "level": level}


@needs_node
@pytest.mark.parametrize("text", [None, "", "{", "null", "[]", '{"on": "yes", "look": "heap"}'])
def test_nothing_usable_stored_reads_as_the_default(text):
    assert call(STACK, "read", text) == DEFAULT


@needs_node
def test_a_stored_preference_is_read_back():
    stored = setting("loose", look="framed")
    assert call(STACK, "read", json.dumps(stored)) == stored


@needs_node
def test_the_switch_survives_a_preference_stored_before_the_looks():
    old = json.dumps({"on": True, "strictness": 20, "linkage": "majority"})
    assert call(STACK, "read", old) == {**DEFAULT, "on": True}


@needs_node
def test_a_level_the_server_does_not_offer_falls_back_to_its_default():
    assert call(STACK, "settle", setting("loose"), LEVELS) == setting("loose")
    assert call(STACK, "settle", setting("loosest"), LEVELS) == setting(None)
    # A server that offers no levels at all is sent none.
    assert call(STACK, "settle", setting("loose"), []) == setting(None)


@needs_node
def test_a_request_names_a_level_only_when_one_was_chosen():
    assert call(STACK, "params", setting(on=False, level="loose")) == {}
    assert call(STACK, "params", setting()) == {"stack": "on"}
    assert call(STACK, "params", setting("tight")) == {"stack": "on", "level": "tight"}
