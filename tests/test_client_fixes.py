"""The bodies the client sends to correct a stack, each accepted by the server's own reader."""

from __future__ import annotations

import sqlite3

import pytest

from client_js import call, needs_node
from photolib import stack_fixes

FIXES = "ui/src/lib/fixes.js"
FRAMES = [{"id": i, "s": f"{i:064x}", "w": 3, "h": 2} for i in range(4)]
SHAS = [frame["s"] for frame in FRAMES]


@pytest.fixture
def state():
    conn = sqlite3.connect(":memory:", isolation_level=None)
    conn.execute("CREATE TABLE stack_fix (sha256 TEXT PRIMARY KEY, stack TEXT, created_at TEXT)")
    conn.execute("CREATE TABLE stack_cover (sha256 TEXT PRIMARY KEY, created_at TEXT)")
    yield conn
    conn.close()


def fixed(state):
    return dict(state.execute("SELECT sha256, stack FROM stack_fix"))


@needs_node
def test_a_new_cover_names_the_rest_of_its_stack(state):
    fix = call(FIXES, "cover", FRAMES, FRAMES[2])
    assert fix == {
        "action": "cover",
        "photos": [SHAS[2]],
        "over": [SHAS[0], SHAS[1], SHAS[3]],
    }
    state.execute("INSERT INTO stack_cover VALUES (?, '')", (SHAS[0],))
    stack_fixes.apply(state, fix)
    assert [row[0] for row in state.execute("SELECT sha256 FROM stack_cover")] == [SHAS[2]]


@needs_node
def test_joining_puts_everything_selected_in_the_biggest_stack(state):
    small = {"key": SHAS[0], "ids": [0], "shas": SHAS[:1]}
    big = {"key": SHAS[1], "ids": [1, 2, 3], "shas": SHAS[1:]}
    fix = call(FIXES, "join", [small, big])
    stack_fixes.apply(state, fix)
    assert fixed(state) == dict.fromkeys(SHAS, SHAS[1])


@needs_node
def test_a_reset_brings_back_what_was_just_taken_out(state):
    stack_fixes.apply(state, call(FIXES, "remove", FRAMES[3]))
    name = fixed(state)[SHAS[3]]
    assert call(FIXES, "takenOut", name) is True
    assert call(FIXES, "takenOut", SHAS[3]) is False
    stack_fixes.apply(state, call(FIXES, "reset", FRAMES[:3], [SHAS[3]]))
    assert fixed(state) == {}
