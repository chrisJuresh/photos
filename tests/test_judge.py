"""Asking about two photographs. Pictures here are drawn, and no model is loaded."""

from __future__ import annotations

import subprocess
import sys
import time
from pathlib import Path
from unittest.mock import Mock

import numpy as np
import pytest

from photolib import judge, stacks
from photolib.config import substrate_path

NAMES = [f"{i:064x}" for i in range(1, 5)]


PARENT = """
import os, time
from photolib import judge
if __name__ == "__main__":
    net = judge.Apart()  # kept, or its process ends with it
    print(net.pool.submit(os.getpid).result(), flush=True)
    time.sleep(60)
"""


def running(pid: int) -> bool:
    listed = subprocess.run(["tasklist", "/fi", f"PID eq {pid}", "/nh"], capture_output=True, text=True)
    return str(pid) in listed.stdout


class Net:
    """Stands in for the network: sure that everything is the very same subject."""

    def __init__(self, broken=False):
        self.seen, self.asked, self.broken = 0, [], broken

    def compare(self, paths, pairs):
        return judge.compare(self, paths, pairs)

    def close(self):
        self.closed = True

    def look(self, frames):
        self.seen += len(frames)
        return [frame.mean() for frame in frames]

    def ask(self, seen, shapes, pairs):
        if self.broken:
            raise RuntimeError("CUDA error\nand more about it")
        assert all(seen[at] is not None and min(shapes[at]) > 0 for pair in pairs for at in pair)
        self.asked += pairs
        return np.tile(np.float32([5, 0, 0]), (len(pairs), 1))


@pytest.fixture
def previews(tmp_path):
    from PIL import Image

    for name, size in zip(NAMES[:3], ((1536, 1024), (1024, 1536), (1536, 1024))):
        path = substrate_path(tmp_path, name)
        path.parent.mkdir(parents=True, exist_ok=True)
        Image.new("RGB", size, (90, 120, 40)).save(path)
    return tmp_path


def test_a_pair_is_asked_about_once_whichever_way_round(conn, previews):
    net = Net()
    answers = judge.Judged(conn, previews, lambda: net).between(NAMES, [(0, 1), (2, 0)])
    assert answers[:, 0] == pytest.approx([5 - np.log(2)] * 2)
    assert (net.seen, net.asked) == (3, [(0, 1), (2, 0)])

    again = judge.Judged(conn, previews, lambda: pytest.fail("everything was answered"))
    assert again.between(NAMES[::-1], [(3, 2), (3, 1)]) == pytest.approx(answers)
    assert (again.asked, again.missed) == (0, 0)


def test_a_missing_preview_is_passed_over(conn, previews):
    answers = judge.Judged(conn, previews, Net).between(NAMES, [(0, 1), (0, 3)])
    assert np.isnan(answers[1]).all() and not np.isnan(answers[0]).any()


@pytest.mark.parametrize("load", [lambda: None, lambda: Net(broken=True)])
def test_when_nobody_can_be_asked_the_next_run_does(conn, previews, load):
    judged = judge.Judged(conn, previews, load)
    assert np.isnan(judged.between(NAMES, [(0, 1)])).all()
    judged.load = lambda: pytest.fail("it is not tried again in this run")
    assert np.isnan(judged.between(NAMES, [(0, 2)])).all()
    assert judged.missed == 2
    assert not np.isnan(judge.Judged(conn, previews, Net).between(NAMES, [(0, 1), (0, 2)])).any()


def test_a_network_that_dies_is_ended_and_another_goes_on(conn, previews):
    nets = [Net(broken=True), Net()]
    left = list(nets)
    judged = judge.Judged(conn, previews, lambda: left.pop(0))
    assert not np.isnan(judged.between(NAMES, [(0, 1)])).any()
    assert nets[0].closed and not left
    judged.close()
    assert nets[1].closed


def test_any_trouble_in_the_other_process_comes_back_in_words(monkeypatch):
    monkeypatch.setattr(judge, "_net", None)
    for trouble, words in ((OSError("no paging file\nand more"), "no paging file"), (MemoryError(), "MemoryError")):
        monkeypatch.setattr(judge, "Judge", Mock(side_effect=trouble))
        with pytest.raises(RuntimeError, match=f"^{words}$"):
            judge._compare([], [])


@pytest.mark.skipif(sys.platform != "win32", reason="the library is on Windows")
def test_the_other_process_ends_with_the_one_that_started_it():
    parent = subprocess.Popen(
        [sys.executable, "-c", PARENT], cwd=Path(judge.__file__).parents[1], stdout=subprocess.PIPE, text=True)
    child = int(parent.stdout.readline())
    assert running(child)
    parent.kill()
    parent.wait()
    deadline = time.monotonic() + 20
    while running(child) and time.monotonic() < deadline:
        time.sleep(0.1)
    assert not running(child)


def test_a_preview_keeps_its_proportions_in_whole_tokens(tmp_path):
    from PIL import Image

    Image.new("RGB", (1536, 700)).save(tmp_path / "wide.jpg")
    assert judge.prepare(tmp_path / "wide.jpg").shape == (7 * 32, 16 * 32, 3)
    assert judge.prepare(tmp_path / "none.jpg") is None


def test_only_what_is_open_is_asked_and_an_answer_goes_for_both_groups():
    # 0, 1 and 2 are surely one thing, 3 and 4 another. 5 is like nothing.
    table = np.full((6, 6), -8.0)
    table[:3, :3] = table[3:5, 3:5] = 6
    table[:3, 3:5] = table[3:5, :3] = -1
    asked = stacks.questions(table, table)
    assert [(one.tolist(), other.tolist(), len(pairs)) for one, other, pairs in asked] == [([0, 1, 2], [3, 4], 3)]
    pairs = asked[0][2]
    assert {i for i, _ in pairs[:2]} != {pairs[0][0]} and len({j for _, j in pairs[:2]}) == 2

    heard = stacks.heed(table, asked, dict.fromkeys(pairs, 8.0), (1, 1, 0))
    assert (heard == heard.T).all()
    assert (heard[:3, 3:5] == 7).all() and heard[0, 5] == -8 and heard[0, 1] == 6
    assert (stacks.heed(table, asked, {}, (1, 1, 0)) == table).all()
