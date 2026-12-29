"""Whole suites take turns, and files given by name do not wait."""

from __future__ import annotations

import subprocess
import sys
import threading
from pathlib import Path

import pytest

SCRIPTS = Path(__file__).resolve().parents[1] / "scripts"
sys.path.insert(0, str(SCRIPTS))

import run_tests  # noqa: E402

HOLD = """
import pathlib, sys, time, run_tests
turn = run_tests.take_turn(pathlib.Path(sys.argv[1]))
print("held", flush=True)
time.sleep(60)
"""


@pytest.fixture
def held(tmp_path: Path):
    """The lock, and another process that has it."""
    lock = tmp_path / "lock"
    other = subprocess.Popen(
        [sys.executable, "-c", HOLD, str(lock)], cwd=SCRIPTS,
        stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, text=True)
    assert other.stdout.readline() == "held\n"
    yield lock, other
    other.kill()
    other.communicate()


def test_a_killed_suite_gives_up_its_turn(held, capsys):
    lock, other = held
    threading.Timer(1.5, other.kill).start()
    turn = run_tests.take_turn(lock, limit=30)
    assert turn is not None
    turn.close()
    assert capsys.readouterr().out.splitlines() == ["waiting: another whole suite is running on this computer"]


def test_the_wait_has_an_end(held, capsys):
    assert run_tests.take_turn(held[0], limit=0) is None
    assert "running anyway" in capsys.readouterr().out


@pytest.mark.parametrize(("asked", "turns"), [([], 1), (["tests"], 1), (["tests/test_db.py"], 0)])
def test_only_a_whole_suite_takes_a_turn(asked, turns, monkeypatch):
    taken = []
    monkeypatch.setattr(run_tests, "take_turn", lambda: taken.append(1))
    monkeypatch.setattr(run_tests, "run", lambda target: (target, 0, 0.0, ""))
    assert run_tests.main(asked) == 0
    assert len(taken) == turns
