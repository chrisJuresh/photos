"""Which picture the client asks for: `ui/src/lib/pictures.js`."""

import pytest
from client_js import call, needs_node

MODULE = "ui/src/lib/pictures.js"
pytestmark = needs_node


def test_at_home_a_tile_has_the_thumbnail_the_middle_size_or_the_largest():
    assert call(MODULE, "thumb", "ab", False) == "/t/ab.webp"
    assert call(MODULE, "sliver", "ab", False) == "/t/ab.webp"
    assert call(MODULE, "large", "ab", 853, False) == "/m/ab.webp"
    assert call(MODULE, "large", "ab", 854, False) == "/d/ab.webp"


@pytest.mark.parametrize(
    ("px", "edge"), [(400, 768), (768, 768), (853, 768), (854, 1536), (1290, 1536), (9000, 1536)]
)
def test_the_hosted_site_sends_the_smallest_that_is_sharp(px, edge):
    assert call(MODULE, "large", "ab", px, True) == f"/p/{edge}/ab"


def test_the_hosted_site_draws_a_stack_from_slivers():
    assert call(MODULE, "sliver", "ab", True) == "/p/160/ab"
    assert call(MODULE, "thumb", "ab", True) == "/p/384/ab"
