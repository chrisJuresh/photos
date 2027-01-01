"""When the sign-in page asks for its photograph again, sharper: `ui/src/login/photos.js`."""

from __future__ import annotations

from client_js import call, needs_node

pytestmark = needs_node


def sharper(w: int, h: int, across: float, high: float, here: int) -> int | None:
    return call("ui/src/login/photos.js", "sharper", w, h, across, high, here)


def test_only_where_it_would_show() -> None:
    assert sharper(2560, 1707, 1920, 1080, 1600) == 1920
    assert sharper(2560, 1707, 1280, 720, 1280) is None
    assert sharper(2560, 1707, 1620, 900, 1600) is None


def test_it_fills_the_window_either_way_and_is_no_larger_than_one_is_lent() -> None:
    assert sharper(1920, 2560, 824, 1812, 1200) == 1359  # an upright window is filled by its height
    assert sharper(2560, 1707, 7680, 4320, 1600) == 2560
