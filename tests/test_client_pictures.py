"""Which picture the client asks for: `ui/src/lib/pictures.js`."""

import json
import subprocess

import pytest
from client_js import ROOT, call, needs_node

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


@needs_node
def test_a_hidden_photograph_has_an_address_no_browser_kept():
    script = ("import('./ui/src/lib/pictures.js').then((p) => { p.holdBack(['a']); p.holdBack();"
              "console.log(JSON.stringify([p.thumb('a'), p.large('a'), p.sliver('a'), p.thumb('b')])) })")
    done = subprocess.run(["node", "-e", script], cwd=ROOT, stdin=subprocess.DEVNULL, capture_output=True,
                          text=True, check=True)
    assert json.loads(done.stdout) == ["/t/a.webp?hidden", "/d/a.webp?hidden", "/t/a.webp?hidden", "/t/b.webp"]


def test_zoomed_into_it_is_the_photograph_at_its_own_size():
    assert call(MODULE, "full", "ab", False) == "/x/ab.avif"
    assert call(MODULE, "full", "ab", True) == "/p/full/ab"
    assert call(MODULE, "wantsFull", 1706) is False
    assert call(MODULE, "wantsFull", 1707) is True
