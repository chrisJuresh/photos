"""How much the owner would like each photograph, against the whole library.

`taste` learned which of several shots of one moment makes the best cover, which says little about
one moment against another. This learned from what the owner put on Instagram: posts, then stories,
always as "liked" against photographs nothing is known of, because one that was not posted may
only not have been posted yet. `scripts/train_best.py` fits it to the answers in `labels.sqlite3`.

It is one weighted sum over what `taste`'s network sees and over `looks`' vector, so it needs
`taste`'s weights as well as its own few. Plain white frames and bars are cut off first: the
owner put those on for Instagram, and they say nothing about the photograph.

Reads the 1536px substrates and the catalog, never the vault. Resumable. `photolib.stacks` runs it.
"""

from __future__ import annotations

import sqlite3
from collections.abc import Callable, Iterable, Iterator
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

from photolib import looks, taste
from photolib.config import substrate_path

VERSION = 1
MODEL_FILE = "photolib_best_1.pth"
BATCH = 32
WORKERS = 6
WHITE = 225  # the darkest a frame may be
FRAME = 0.005  # of a side: thinner is not a frame
BLEED = 0.004  # cut this much further in, where the frame blends into the photograph

_WANTED = """
SELECT DISTINCT p.rep_sha256, v.vector FROM photo AS p
JOIN fingerprint AS v ON v.sha256 = p.rep_sha256 AND v.model = ? AND v.version = ?
WHERE p.rep_sha256 NOT IN (SELECT sha256 FROM best WHERE version = ?) ORDER BY 1
"""


def model_file() -> Path:
    return taste.model_file().with_name(MODEL_FILE)


def unframed(rgb: np.ndarray) -> np.ndarray:
    """The photograph without the plain white around it: a frame, or bars on two opposite sides."""
    plain = rgb.min(axis=2) >= WHITE
    rows, columns = plain.mean(axis=1) >= 0.985, plain.mean(axis=0) >= 0.985
    if rows.all() or columns.all():
        return rgb
    height, width = plain.shape
    top, bottom, left, right = (int(np.argmin(side)) for side in (rows, rows[::-1], columns, columns[::-1]))
    y, x = round(BLEED * height), round(BLEED * width)
    if min(top, bottom) < FRAME * height:  # white on one side only is a sky or a wall
        top = bottom = y = 0
    if min(left, right) < FRAME * width:
        left = right = x = 0
    if not (top or left):
        return rgb
    inside = rgb[top + y:height - bottom - y, left + x:width - right - x]
    return inside if min(inside.shape[:2]) >= 32 else rgb


def load_seer() -> Callable[[np.ndarray], np.ndarray] | None:
    """A batch of `taste.prepare`d frames to what `taste`'s network sees in them, or None
    where its weights are missing."""
    import torch

    model = taste.network()
    if model is None:
        return None
    model.classifier[-1] = torch.nn.Identity()
    return taste.runner(model)


def features(names: Iterable[str], substrate_root: Path, see: Callable) -> Iterator[tuple[list[str], np.ndarray]]:
    """`(names, what the network sees)`, a batch at a time. One without a readable preview is left out."""
    def read(sha256: str) -> np.ndarray | None:
        rgb = looks._read(substrate_path(substrate_root, sha256))
        return None if rgb is None else taste.prepare(np.ascontiguousarray(unframed(rgb)))

    names = list(names)
    with ThreadPoolExecutor(WORKERS) as pool:
        for start in range(0, len(names), BATCH):
            part = names[start:start + BATCH]
            got = [(name, frame) for name, frame in zip(part, pool.map(read, part)) if frame is not None]
            if got:
                yield [name for name, _ in got], see(np.stack([frame for _, frame in got]))


def fill(conn: sqlite3.Connection, substrate_root: Path, *, seer: Callable[[], Callable | None] = load_seer) -> int:
    """Score every described photograph that has no row yet. Commits as it goes."""
    vectors = dict(conn.execute(_WANTED, (looks.MODEL, looks.MODEL_VERSION, VERSION)))
    if not vectors:
        return 0
    see = seer() if model_file().is_file() else None
    if see is None:
        print(f"Best photos stays as it was: {MODEL_FILE} or {taste.MODEL_FILE} is not in torch hub's cache", flush=True)
        return 0
    weights = load_weights(model_file())
    scored = 0
    for names, seen in features(vectors, substrate_root, see):
        scores = score(seen, np.stack([np.frombuffer(vectors[name], "<f4") for name in names]), weights)
        conn.execute("BEGIN")
        conn.executemany("INSERT OR REPLACE INTO best (sha256, version, score) VALUES (?, ?, ?)",
                         [(name, VERSION, float(value)) for name, value in zip(names, scores)])
        conn.execute("COMMIT")
        scored += len(names)
    print(f"scored {scored:,} photographs for Best photos", flush=True)
    return scored


def load_weights(file: Path) -> dict[str, np.ndarray]:
    import torch

    return {name: value.numpy() for name, value in torch.load(file, map_location="cpu", weights_only=True).items()}


def score(seen: np.ndarray, vectors: np.ndarray, weights: dict[str, np.ndarray]) -> np.ndarray:
    return seen @ weights["seen"] + vectors @ weights["vector"] + weights["bias"]
