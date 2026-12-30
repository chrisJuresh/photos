"""The measurements `docs/methods/people-and-pets.md` asks for, on made-up vectors."""

from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import measure_people

from photolib import faces

pytest.importorskip("scipy")


def test_two_people_are_told_apart_and_nobody_is_named_in_what_is_printed(conn, migrated, capsys):
    rng = np.random.default_rng(1)
    them = rng.normal(size=(3, 2, faces.SIZE))
    for photo in range(60):
        who = photo % 3  # the third is a stranger
        parts = them[who] + 0.6 * rng.normal(size=(2, faces.SIZE))
        vector = (parts / np.linalg.norm(parts, axis=1, keepdims=True)).ravel().astype("<f2").tobytes()
        sha, spot = f"{photo:064x}", faces.spot((0.4, 0.4, 0.1, 0.1))
        conn.execute("INSERT INTO file (sha256, size, ext, kind, state, feature_ver) "
                     "VALUES (?, 1, '.jpg', 'image', 'published', 't')", (sha,))
        conn.execute("INSERT INTO photo (id, rep_sha256, sort_key) VALUES (?, ?, ?)",
                     (photo + 1, sha, f"2025-01-{1 + photo // 3:02}T10:00:00"))
        conn.execute("INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop) "
                     "VALUES (?, ?, 0.4, 0.4, 0.1, 0.1, 1, 20, ?, x'00')", (sha, spot, vector))
        conn.execute("INSERT INTO state.face_said VALUES (?, ?, ?, 0, 't')", (sha, spot, who + 1 if who < 2 else None))
    conn.executemany("INSERT INTO state.person VALUES (?, ?, 't')", [(1, "Someone"), (2, "Another")])

    measure_people.main([str(path) for path in migrated])

    out = capsys.readouterr().out
    assert "faces: 60, 60 of them plain; 40 are of 2 named, 20 are nobody to be named, 0 were turned down" in out
    assert "380 pairs of one, 400 of two" in out
    assert "named by 5: finds 100.0% of theirs on other days, and 0.0% of the others answered for" in out
    assert "cut 0.38:     2 groups hold a named one,   0 of them another too; 100% of the named are in their largest" in out
    assert "Someone" not in out and "Another" not in out
