"""Where each photograph stands in each of `photolib.mix`'s styles.

The moods and styles are what two models that match pictures to words (Perception Encoder and
SigLIP 2) make of photographers' own descriptions, and `quality` is Q-ReAlign's. Those are gigabytes
that nothing else here needs, so `scripts/train_style.py` ran them once over the library and fitted
a weighted sum of what `photolib.best` already looks at to give the same answer for what is added
later. Light, colour and composition are measured. All are spread alike, so the sliders are too.

Reads the 1536px substrates and the catalog, never the vault. Resumable. `photolib.stacks` runs it.
"""

from __future__ import annotations

import sqlite3
from collections.abc import Callable
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

from photolib import best, looks, mix, taste
from photolib.config import substrate_path

VERSION = 1
MODEL_FILE = "photolib_style_1.pth"
MEASURED = ("light", "contrast", "colour", "warm", "space", "symmetry")
LEARNED = tuple(name for name in mix.COLUMNS if name not in (*MEASURED, "unusual"))
SIDE = 640
NEAREST = 50

_WANTED = """
SELECT DISTINCT p.rep_sha256, v.vector FROM photo AS p
JOIN fingerprint AS v ON v.sha256 = p.rep_sha256 AND v.model = ? AND v.version = ?
WHERE p.rep_sha256 NOT IN (SELECT sha256 FROM style WHERE version = ?) ORDER BY 1
"""
_LIBRARY = """
SELECT f.sha256, substr(f.taken_at, 1, 10), v.vector FROM photo AS p
JOIN file AS f ON f.sha256 = p.rep_sha256
JOIN fingerprint AS v ON v.sha256 = p.rep_sha256 AND v.model = ? AND v.version = ?
"""


def model_file() -> Path:
    return taste.model_file().with_name(MODEL_FILE)


def measure(rgb: np.ndarray) -> list[float]:
    """`MEASURED`, before they are put on a common scale."""
    image = Image.fromarray(rgb)
    image.thumbnail((SIDE, SIDE))
    rgb = np.ascontiguousarray(best.unframed(np.asarray(image)))
    lab = cv2.cvtColor(rgb.astype(np.float32) / 255, cv2.COLOR_RGB2LAB)
    light, a, b = lab[..., 0] / 100, lab[..., 1], lab[..., 2]
    chroma = np.hypot(a, b)
    colour = chroma.mean() + chroma.std()
    smooth = cv2.GaussianBlur(light, (0, 0), 1.2)
    edges = np.hypot(cv2.Sobel(smooth, cv2.CV_32F, 1, 0), cv2.Sobel(smooth, cv2.CV_32F, 0, 1))
    blocks = cv2.resize(edges, (16, 16), interpolation=cv2.INTER_AREA)
    small = cv2.resize(light, (48, 48), interpolation=cv2.INTER_AREA)
    mirrored = 0.0
    if small.std() > 0.01:
        mirrored = max(np.corrcoef(small.ravel(), other.ravel())[0, 1] for other in (small[:, ::-1], small[::-1]))
    warm = (b * np.minimum(chroma / 20, 1)).mean() / (chroma.mean() + 4)
    return [float(value) for value in (
        light.mean(), light.std(), np.log(colour + 1), warm, (blocks < 0.06).mean(), mirrored)]


def unlike(vectors: np.ndarray, days: list[str], library: np.ndarray, library_days: np.ndarray) -> np.ndarray:
    """How little each resembles the photographs most like it, leaving out those of its own day."""
    out = np.zeros(len(vectors), np.float32)
    for start in range(0, len(vectors), 256):
        alike = vectors[start:start + 256] @ library.T
        for i, (row, day) in enumerate(zip(alike, days[start:start + 256]), start):
            row[library_days == day] = -np.inf
            nearest = np.partition(row, -min(NEAREST, len(row)))[-NEAREST:]
            nearest = nearest[np.isfinite(nearest)]
            if len(nearest):
                out[i] = -nearest.mean()
    return out


def squash(values: np.ndarray) -> np.ndarray:
    """Nothing further out than 3, so that one freak cannot outvote every other slider."""
    return 3 * np.tanh(values / 3)


def score(seen: np.ndarray, vectors: np.ndarray, measured: np.ndarray, alone: np.ndarray, weights: dict) -> np.ndarray:
    """One row a photograph, one column for each of `mix.COLUMNS`."""
    learned = seen @ weights["seen"] + vectors @ weights["vector"] + weights["bias"]
    plain = (np.c_[measured, alone] - weights["mean"]) / weights["spread"]
    table = dict(zip((*LEARNED, *MEASURED, "unusual"), np.c_[learned, plain].T))
    return squash(np.stack([table[name] for name in mix.COLUMNS], axis=1))


def store(conn: sqlite3.Connection, names: list[str], scores: np.ndarray) -> None:
    conn.execute("BEGIN")
    conn.executemany(
        f"INSERT OR REPLACE INTO style (sha256, version, {', '.join(mix.COLUMNS)}) VALUES ({', '.join('?' * (len(mix.COLUMNS) + 2))})",
        [(name, VERSION, *map(float, row)) for name, row in zip(names, scores)])
    conn.execute("COMMIT")


def fill(conn: sqlite3.Connection, substrate_root: Path, *, seer: Callable[[], Callable | None] = best.load_seer) -> int:
    """Score every described photograph that has no row yet. Commits as it goes."""
    vectors = dict(conn.execute(_WANTED, (looks.MODEL, looks.MODEL_VERSION, VERSION)))
    if not vectors:
        return 0
    see = seer() if model_file().is_file() else None
    if see is None:
        print(f"the style sliders stay as they were: {MODEL_FILE} or {taste.MODEL_FILE} is not in torch hub's cache", flush=True)
        return 0
    weights = best.load_weights(model_file())
    names, days, library = zip(*conn.execute(_LIBRARY, (looks.MODEL, looks.MODEL_VERSION)))
    day_of, days = dict(zip(names, days)), np.array(days, dtype=object)
    library = np.stack([np.frombuffer(vector, "<f4") for vector in library])
    scored = 0
    for part, seen in best.features(vectors, substrate_root, see):
        ours = np.stack([np.frombuffer(vectors[name], "<f4") for name in part])
        measured = np.array([measure(looks._read(substrate_path(substrate_root, name))) for name in part])
        alone = unlike(ours, [day_of[name] for name in part], library, days)
        store(conn, part, score(seen, ours, measured, alone, weights))
        scored += len(part)
    print(f"scored {scored:,} photographs for the style sliders", flush=True)
    return scored
