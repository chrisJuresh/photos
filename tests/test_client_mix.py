"""The sliders behind Best photos, as the client keeps them and sends them."""

from __future__ import annotations

from client_js import call, needs_node

from photolib import mix

MIX = "ui/src/lib/mix.js"
GROUPS = mix.offered()
SLIDERS = {slider["name"]: slider for group in GROUPS for slider in group["sliders"]}


@needs_node
def test_a_slider_put_back_where_it_starts_is_not_in_the_mix():
    turned_down = call(MIX, "moved", {}, SLIDERS["insta"], 0)
    assert turned_down == {"insta": 0}
    both = call(MIX, "moved", turned_down, SLIDERS["moody"], 40)
    assert both == {"insta": 0, "moody": 40}
    assert call(MIX, "moved", both, SLIDERS["insta"], 100) == {"moody": 40}
    assert call(MIX, "valueOf", {}, SLIDERS["insta"]) == 100
    assert call(MIX, "valueOf", both, SLIDERS["insta"]) == 0


@needs_node
def test_the_server_reads_what_the_client_sends():
    sent = call(MIX, "mixParam", {"moody": -40, "insta": 0})
    assert mix.parse([sent]) == (("insta", 0), ("moody", -40))
    assert call(MIX, "changed", {}) is False


@needs_node
def test_a_remembered_slider_the_server_no_longer_has_is_not_sent():
    assert call(MIX, "known", {"moody": 20, "gone": 50}, GROUPS) == {"moody": 20}


@needs_node
def test_surprise_me_is_good_photographs_in_a_style_or_two_and_not_the_owners_own():
    for _ in range(5):
        lot = call(MIX, "shuffled", list(SLIDERS.values()))
        styles = [name for name in lot if SLIDERS[name]["style"]]
        assert lot["insta"] == 0 and lot["quality"] == 100
        assert len(styles) in (2, 3) and len(lot) == len(styles) + 2
        assert mix.parse([call(MIX, "mixParam", lot)]) is not None
