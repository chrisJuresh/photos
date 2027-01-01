"""How large a photograph the sign-in page asks for: `ui/src/login/photos.js`."""

from __future__ import annotations

from client_js import call, needs_node

pytestmark = needs_node

QUICK = 1600  # the landing site's `SMALL`: one pixel more, and it starts from the copy that is slow to open


def widths(w: int, h: int, across: int, high: int, dots: float) -> list[int | None]:
    return call("ui/src/login/photos.js", "widths", w, h, across, high, dots)


def test_the_first_is_always_one_that_comes_quickly() -> None:
    for w, h in ((1922, 2560), (1920, 2560), (1440, 2560), (2560, 1707), (2560, 1922)):
        for across, high, dots in ((412, 906, 3.07), (390, 844, 3), (1920, 1080, 1), (2560, 1440, 2)):
            first, _ = widths(w, h, across, high, dots)
            assert max(first, first * h / w) <= QUICK


def test_a_sharper_one_follows_only_where_it_shows() -> None:
    assert widths(1920, 2560, 412, 906, 3.07) == [1200, 1359]
    assert widths(2560, 1707, 1920, 1080, 1) == [1600, 1920]
    assert widths(2560, 1707, 1280, 720, 1) == [1280, None]
    assert widths(2560, 1707, 1620, 900, 1) == [1600, None]  # so little larger that nobody would see it
    assert widths(2560, 1707, 3840, 2160, 2) == [1600, 2560]
