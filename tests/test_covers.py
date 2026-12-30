"""Weighing up a stack. Pictures here are drawn, and no model is loaded."""

from __future__ import annotations

from unittest.mock import Mock

import numpy as np
import pytest

from photolib import covers, stacks, verdicts
from photolib.config import substrate_path
from test_stacks import near, photo, said, scene

NAMES = [f"{i:064x}" for i in range(1, 6)]


@pytest.fixture(autouse=True)
def as_it_answers(monkeypatch):
    monkeypatch.setattr(covers, "SPREAD", 1.0)


class Net:
    """Stands in for the network: the later its name, the better a photograph is."""

    def __init__(self, broken=False):
        self.shown, self.broken, self.closed = [], broken, 0

    def choose(self, stacks):
        if self.broken:
            raise RuntimeError("CUDA error")
        self.shown += [[path.stem for path in stack] for stack in stacks]
        return [None if any(path.stem == NAMES[4] for path in stack) else np.arange(len(stack), dtype=np.float32)
                for stack in stacks]

    def close(self):
        self.closed += 1


def test_a_stack_is_weighed_up_once_whatever_order_it_comes_in(conn, tmp_path):
    net = Net()
    chosen = covers.Chosen(conn, tmp_path, lambda: net)
    assert substrate_path(tmp_path, NAMES[0]).stem == NAMES[0]
    first, second = chosen.among([[NAMES[1], NAMES[0]], NAMES[:3]])
    assert first == {NAMES[0]: 0, NAMES[1]: 1} and second[NAMES[2]] == 2
    assert net.shown == [NAMES[:2], NAMES[:3]] and (chosen.asked, chosen.missed) == (2, 0)

    again = covers.Chosen(conn, tmp_path, lambda: pytest.fail("everything was answered"))
    assert again.among([NAMES[:2], NAMES[2::-1]]) == [first, second]
    chosen.close()
    chosen.close()
    assert net.closed == 1


def test_a_stack_with_a_preview_missing_has_no_answer(conn, tmp_path):
    chosen = covers.Chosen(conn, tmp_path, Net)
    assert chosen.among([NAMES[3:], NAMES[:2]])[0] is None
    assert (chosen.asked, chosen.missed) == (1, 1)


@pytest.mark.parametrize("load, nets", [(lambda: None, 0), (lambda: Net(broken=True), 3)])
def test_without_the_network_nothing_is_said_and_it_is_not_tried_again(conn, tmp_path, load, nets):
    chosen = covers.Chosen(conn, tmp_path, load)
    assert chosen.among([NAMES[:2]]) == [None] and chosen.lost == nets
    chosen.load = lambda: pytest.fail("it is not tried again in this run")
    assert chosen.among([NAMES[1:3]]) == [None]
    assert conn.execute("SELECT count(*) FROM chosen").fetchone() == (0,)


def on_top(photos, chosen, *judged, level="day"):
    names = [row[0] for row in photos]
    place = {name: name for name in names}
    lost = verdicts.beaten(Mock(execute=lambda *_: place.items()), judged) if judged else {}
    rows = stacks.assign(photos, lost, chosen=chosen)[level]
    return [name for name, _, _ in sorted(rows, key=lambda row: -row[2])]


class Says:
    """Stands in for `covers.Chosen`: `scores` of whatever it is shown, and nothing of the rest."""

    def __init__(self, **scores):
        self.scores, self.lists = scores, []

    def among(self, lists):
        self.lists += [sorted(one) for one in lists]
        return [None if not set(one) <= set(self.scores) else {name: self.scores[name] for name in one} for one in lists]


def test_both_models_have_a_say_and_an_agent_still_has_the_last():
    photos = [photo(f"p{i}", i, scene(1), taste=t) for i, t in enumerate([1.0, 0.5, 0.0])]
    assert on_top(photos, None)[0] == "p0"
    assert on_top(photos, Says(p0=0.0, p1=0.4, p2=0.0))[0] == "p0"
    assert on_top(photos, Says(p0=0.0, p1=0.6, p2=0.0)) == ["p1", "p0", "p2"]
    assert on_top(photos, Says())[0] == "p0"
    assert on_top(photos, Says(p0=0.0, p1=0.6, p2=0.0), said(["p0", "p1", "p2"], ["p2"], 3))[0] == "p2"


def test_only_the_best_few_that_may_be_on_top_are_shown_and_the_rest_stay_below():
    many = [photo(f"p{i}", i, scene(1), taste=1 - i / 10, who="A") for i in range(covers.MOST + 2)]
    lacks = photo("nobody", 40, scene(1), taste=9.0, told="s1:", who="")
    chosen = Says(**{f"p{i}": -float(i) for i in range(covers.MOST)})
    order = on_top([*many, lacks], chosen)
    assert set(map(tuple, chosen.lists)) == {tuple(f"p{i}" for i in range(covers.MOST))}
    rows = [name for name in order if name != "nobody"]
    assert rows == [f"p{i}" for i in range(covers.MOST + 2)]


def test_a_copy_goes_where_the_photograph_it_is_of_goes():
    photos = [photo("p", 0, scene(1), phash=0, taste=2.0), photo("q", 5, near(scene(1), 0.05), phash=(1 << 24) - 1 << 20, taste=0.5),
              photo("copy", None, scene(1), phash=0, taste=1.99)]
    assert on_top(photos, None) == ["p", "copy", "q"]
    chosen = Says(p=-1.0, q=1.0)
    assert on_top(photos, chosen) == ["q", "p", "copy"]
    assert all(one == ["p", "q"] for one in chosen.lists)


def test_the_memory_is_what_a_word_at_a_time_would_leave(monkeypatch):
    torch = pytest.importorskip("torch")
    for name, value in dict(MEMORIES=2, KEYS=1, WIDE=3, CHUNK=4).items():
        monkeypatch.setattr(covers, name, value)
    torch.manual_seed(0)
    net = object.__new__(covers.Chooser)
    net.w = {f"m.{part}.weight": torch.randn(out, 5) for part, out in (
        ("in_proj_qkv", 12), ("in_proj_z", 6), ("in_proj_b", 2), ("in_proj_a", 2))}
    net.w |= {"m.out_proj.weight": torch.eye(6), "m.conv1d.weight": torch.randn(12, 1, 4),
              "m.dt_bias": torch.randn(2), "m.A_log": torch.randn(2), "m.norm.weight": torch.rand(3) + 1}
    words = torch.randn(1, 10, 5)
    silu, unit = torch.nn.functional.silu, lambda v: v / (v.pow(2).sum() + 1e-6).sqrt()
    mixed = torch.nn.functional.pad(words[0] @ net.w["m.in_proj_qkv.weight"].T, (0, 0, 3, 0))
    kernel = net.w["m.conv1d.weight"][:, 0].T
    memory, expected = torch.zeros(2, 3, 3), []
    for at in range(10):
        q, k, v = silu((mixed[at:at + 4] * kernel).sum(0)).split((3, 3, 6))
        q, k, v = unit(q) * 3**-0.5, unit(k), v.view(2, 3)
        write = (words[0, at] @ net.w["m.in_proj_b.weight"].T).sigmoid()
        fade = -net.w["m.A_log"].exp() * torch.nn.functional.softplus(
            words[0, at] @ net.w["m.in_proj_a.weight"].T + net.w["m.dt_bias"])
        memory = memory * fade.exp()[:, None, None]
        memory = memory + write[:, None, None] * k[None, :, None] * (v - k @ memory)[:, None]
        out = q @ memory
        out = out / (out.pow(2).mean(-1, keepdim=True) + 1e-6).sqrt() * net.w["m.norm.weight"]
        expected.append((out * silu((words[0, at] @ net.w["m.in_proj_z.weight"].T).view(2, 3))).flatten())
    assert torch.allclose(net._remember(words, "m")[0], torch.stack(expected), atol=1e-4)
