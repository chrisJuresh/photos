"""What the client says when a request fails: plain words, and Try again only where it helps."""

from __future__ import annotations

import pytest
from client_js import call, needs_node

NOTICE = "ui/src/lib/notice.js"


@needs_node
def test_a_failed_load_names_what_did_not_load_and_can_be_retried():
    said = call(NOTICE, "explain", "Error: /api/photos 500")
    assert said["text"].startswith("The photos did not load.")
    assert said["again"] is True


@needs_node
def test_a_refusal_is_not_worth_asking_twice():
    said = call(NOTICE, "explain", "Error: /api/day 400 (day)")
    assert said == {"text": "That address does not name a day.", "again": False}


@needs_node
def test_a_server_that_is_not_there_says_so():
    said = call(NOTICE, "explain", "TypeError: Failed to fetch")
    assert "stopped answering" in said["text"]
    assert said["again"] is True


@needs_node
def test_the_hosted_site_is_not_something_a_visitor_can_restart():
    for raw in ("Error: /api/photos 500", "TypeError: Failed to fetch"):
        said = call(NOTICE, "explain", raw, True)
        assert "tart" not in said["text"] and said["again"] and not said.get("soon")
    assert call(NOTICE, "explain", "Error: /api/photos 503 (library)", True)["soon"] is True
    assert not call(NOTICE, "explain", "Error: /api/photos 503 (library)")["soon"]


@needs_node
@pytest.mark.parametrize(
    "raw",
    [
        "Error: /api/triage/rules/add 400 (value)",
        "Error: /api/triage/counts 503",
        "Error: /api/reveal 409 (path)",
        "Error: /api/something/new 418",
        "ReferenceError: x is not defined",
    ],
)
def test_nothing_raw_reaches_the_screen(raw):
    text = call(NOTICE, "explain", raw)["text"]
    assert text.endswith(".")
    assert not any(token in text for token in ("/", "Error", "4", "5"))
