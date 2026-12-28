"""What each part of a photograph looks like. Pictures here are drawn, and no model is loaded."""

from __future__ import annotations

import numpy as np

from photolib import details
from photolib.config import substrate_path

RNG = np.random.default_rng(11)


def parts(count: int) -> np.ndarray:
    vectors = RNG.normal(size=(count, 384)).astype(np.float32)
    return details.unpack(details.pack(vectors / np.linalg.norm(vectors, axis=1, keepdims=True)).tobytes())


def test_a_part_of_the_same_thing_matches_and_another_thing_does_not():
    thing = parts(160)
    whole, mutual = details.compare(
        [thing, thing[::-1], thing[:60], parts(160)], np.zeros(3, int), np.arange(1, 4))
    assert whole[0] > 0.99 and mutual[0] > 0.99  # turned round, every part is still there
    assert mutual[1] > 0.99 > 0.5 > mutual[2]


def test_only_new_photographs_are_read_and_each_keeps_its_own_shape(conn, tmp_path):
    from PIL import Image

    names = [f"{i:064x}" for i in range(1, 5)]
    for name, size in zip(names, [(1536, 1024), (1024, 1536), (1536, 1024), None]):
        conn.execute("INSERT INTO file (sha256, size, ext, kind, state, feature_ver)"
                     " VALUES (?, 1, '.jpg', 'image', 'published', '{}')", (name,))
        conn.execute("INSERT INTO photo (rep_sha256, sort_key) VALUES (?, '2024-06-01T10:00:00')", (name,))
        conn.execute("INSERT INTO look VALUES (?, 1, x'', x'', 0, 0, 0, 0, 0, 0, 0, 0, NULL)", (name,))
        if size:  # the last has no preview
            path = substrate_path(tmp_path, name)
            path.parent.mkdir(parents=True, exist_ok=True)
            Image.new("RGB", size, (90, 120, 40)).save(path)
    seen = []

    def encoder():
        def encode(frames):
            seen.append(frames.shape)
            down, across = (side // details.PATCH // 2 for side in frames.shape[1:3])
            return RNG.normal(size=(len(frames), down * across, 384)).astype(np.float32)
        return encode

    assert details.fill(conn, tmp_path, encoder=encoder) == 3
    assert details.fill(conn, tmp_path, encoder=encoder) == 0
    assert sorted(shape[:3] for shape in seen) == [(1, 448, 308), (2, 308, 448)]
    read = details.read(conn)
    assert sorted(read) == names[:3] and {details.unpack(one).shape for one in read.values()} == {(176, 32)}
