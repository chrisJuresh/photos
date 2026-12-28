"""Looking for people: what is asked for, stored and resumed. No model is loaded."""

from __future__ import annotations

import numpy as np
from PIL import Image
from test_stacks import add, crowd, person

from photolib import people
from photolib.config import substrate_path


def test_each_photograph_is_looked_at_once_and_nobody_is_an_answer(conn, tmp_path):
    names = [f"{i:064x}" for i in range(1, 5)]
    for name in names:
        add(conn, name)
        conn.execute("INSERT INTO look VALUES (?, 1, x'', x'', 0, 0, 0, 0, 0, 0, 0, 0, NULL)", (name,))
    for i, name in enumerate(names[:3]):
        path = substrate_path(tmp_path, name)
        path.parent.mkdir(parents=True, exist_ok=True)
        Image.new("RGB", (90, 60), (i * 80,) * 3).save(path, lossless=True)
    seen = []

    def finder():
        def find(rgb):
            seen.append(int(rgb[0, 0, 0]) // 80)
            return np.frombuffer(crowd(person("A")) if seen[-1] else b"", people.FOUND)
        return find

    assert people.fill(conn, tmp_path, finder=finder) == 4
    stored = {sha256: len(people.unpack(found))
              for sha256, found in conn.execute("SELECT sha256, found FROM people")}
    assert stored == {names[0]: 0, names[1]: 1, names[2]: 1}
    people.fill(conn, tmp_path, finder=finder)  # the one with no preview is tried again
    assert sorted(seen) == [0, 1, 2]


def test_a_face_belongs_to_the_smallest_body_that_holds_it():
    bodies = np.array([[0, 0, 100, 200], [40, 20, 80, 120], [200, 0, 260, 100]], "f4")
    faces = np.array([[50, 25, 15, 20], [10, 10, 20, 25], [210, 80, 10, 12]], "f4")
    assert people.pair_faces(bodies, faces) == {1: 0, 0: 1}  # the last is at somebody's feet
    assert people.pair_faces(bodies, np.empty((0, 4))) == {}
