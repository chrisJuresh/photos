"""Where a stack's cards are drawn when there is no painter, as on a phone."""

from __future__ import annotations

import pytest

from client_js import call, needs_node

DECK = "ui/src/lib/deck.js"
APART = "ui/src/lib/apart.js"


@needs_node
@pytest.mark.parametrize("size", [(300, 200), (120, 210), (1100, 700)])
def test_each_card_stands_above_the_one_before_it_and_is_centred_behind_the_cover(size):
    w, h = size
    boxes = call(DECK, "cardBoxes", "deck", 5, w, h)
    assert len(boxes) == 5
    before = {"y": 0, "w": w}
    for box in boxes:
        assert box["y"] < before["y"]
        assert box["w"] < before["w"]
        assert box["x"] + box["w"] / 2 == pytest.approx(w / 2)
        assert box["w"] / box["h"] == pytest.approx(w / h)
        before = box


@needs_node
def test_a_stack_of_two_has_one_card():
    assert len(call(DECK, "cardBoxes", "deck", 1, 300, 200)) == 1


@needs_node
def test_an_answer_of_many_cards_is_taken_apart():
    pictures = [b"one", b"", b"three" * 60]
    body = b"".join(len(one).to_bytes(4, "big") + one for one in pictures)
    assert call(APART, "apart", list(body)) == [[4, 7], None, [15, 315]]
    # One that was cut short is not a picture.
    assert call(APART, "apart", list(body[:-1])) == [[4, 7], None, None]
    assert call(APART, "apart", []) == []
