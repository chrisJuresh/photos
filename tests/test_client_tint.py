"""The sign-in button's colour, from the pixels of the photograph behind it."""

from __future__ import annotations

import re

from client_js import call, needs_node

pytestmark = needs_node


def tint(*runs: tuple[int, tuple[int, int, int]]) -> tuple[float, float, float]:
    """What a photograph with so many pixels of each colour gives: lightness, chroma and hue."""
    pixels = [v for count, colour in runs for _ in range(count) for v in (*colour, 255)]
    said = call("ui/src/login/tint.js", "tint", pixels)
    return tuple(float(v) for v in re.fullmatch(r"oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)", said).groups())


def test_it_is_the_main_colour_and_light_enough_for_dark_words() -> None:
    for colour, hue in (((30, 90, 200), 262), ((20, 90, 30), 145), ((200, 90, 30), 46), ((90, 10, 20), 20)):
        light, chroma, got = tint((60, colour), (30, (128, 128, 128)), (10, (60, 160, 150)))
        assert abs((got - hue + 180) % 360 - 180) < 8
        assert light >= 0.84
        assert 0.07 < chroma <= 0.13


def test_reds_either_side_of_nought_are_one_colour() -> None:
    _, _, hue = tint((50, (200, 40, 110)), (50, (200, 40, 60)), (40, (40, 90, 200)))
    assert hue < 30 or hue > 340


def test_what_cannot_be_seen_does_not_count() -> None:
    _, _, hue = tint((20, (40, 90, 200)), (200, (8, 0, 0)), (200, (255, 252, 240)))
    assert 250 < hue < 275


def test_a_photograph_without_colour_has_a_nearly_white_button() -> None:
    for photograph in (((100, (128, 128, 128)),), ((100, (0, 0, 0)),), ((100, (255, 255, 255)),)):
        light, chroma, _ = tint(*photograph)
        assert light > 0.93
        assert chroma < 0.005
