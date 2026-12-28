"""How good a cover each photograph would make, from a small model of the owner's taste.

A ConvNeXt that learned what four published quality models say of this library, and then which
photograph Sonnet preferred in 2,223 of its stacks (`photolib.verdicts`). It never saw the 100
stacks the owner judged: in the 38 where the owner had a favourite it picks it 79% of the time,
where sharpness and exposure picked it 61%. The weights are this library's own and cannot be
downloaded: they sit with the other models in torch hub's cache, and every backup sends them.

Reads the 1536px substrates and the catalog, never the vault. Resumable, and only new
photographs take any time. `photolib.stacks` runs it; it has no command of its own.
"""

from __future__ import annotations

import sqlite3
import time
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

from photolib import looks
from photolib.config import substrate_path

VERSION = 1
MODEL_FILE = "photolib_taste_1.pth"
SIDE = 384  # the whole frame, squeezed square
OUTPUTS = 5  # what the four models would say, then the taste
BATCH = 32
WORKERS = 6
PROGRESS_SECONDS = 30

_WANTED = """
SELECT DISTINCT p.rep_sha256 FROM photo AS p JOIN look AS l ON l.sha256 = p.rep_sha256
WHERE p.rep_sha256 NOT IN (SELECT sha256 FROM taste WHERE version = ?) ORDER BY 1
"""


def model_file() -> Path:
    import torch

    return Path(torch.hub.get_dir()) / "checkpoints" / MODEL_FILE


def prepare(rgb: np.ndarray) -> np.ndarray:
    from PIL import Image

    return np.asarray(Image.fromarray(rgb).resize((SIDE, SIDE), Image.LANCZOS, reducing_gap=3.0))


def network():
    """The trained network, or None where the weights are missing."""
    import torch
    from torchvision.models import convnext_tiny

    if not model_file().is_file():
        return None
    model = convnext_tiny(weights=None)
    model.classifier[-1] = torch.nn.Linear(model.classifier[-1].in_features, OUTPUTS)
    model.load_state_dict(torch.load(model_file(), map_location="cpu", weights_only=True)["net"])
    return model


def runner(model) -> Callable[[np.ndarray], np.ndarray]:
    """A batch of `prepare`d frames to what `model` says of them, averaged with their mirror images."""
    import torch

    room = torch.cuda.is_available() and torch.cuda.mem_get_info()[0] > looks.CUDA_FREE_BYTES
    device = "cuda" if room else "cpu"
    model = model.float().eval().to(device)
    mean = torch.from_numpy(looks.MEAN).to(device).view(1, 3, 1, 1)
    std = torch.from_numpy(looks.STD).to(device).view(1, 3, 1, 1)

    def run(frames: np.ndarray) -> np.ndarray:
        with torch.inference_mode():
            planes = torch.from_numpy(frames).to(device).permute(0, 3, 1, 2).float() / 255
            planes = (planes - mean) / std
            both = model(planes) + model(planes.flip(3))
        return (both / 2).cpu().numpy()

    return run


def load_taster() -> Callable[[np.ndarray], np.ndarray] | None:
    """A batch of `prepare`d frames to their scores, or None where the weights are missing."""
    model = network()
    if model is None:
        return None
    run = runner(model)
    return lambda frames: run(frames)[:, -1]


def screens() -> Callable[[np.ndarray], np.ndarray]:
    """`looks` vectors to how likely each is a screen or a paper. Everything is, without the weights."""
    import torch

    if not model_file().is_file():
        return lambda vectors: np.ones(len(vectors))
    head = torch.load(model_file(), map_location="cpu", weights_only=True)["screen"].numpy()
    return lambda vectors: 1 / (1 + np.exp(-(vectors @ head[:-1] + head[-1])))


def fill(
    conn: sqlite3.Connection,
    substrate_root: Path,
    *,
    taster: Callable[[], Callable | None] = load_taster,
) -> int:
    """Score every described photograph that has no row yet. Commits as it goes."""
    todo = [row[0] for row in conn.execute(_WANTED, (VERSION,))]
    if not todo:
        return 0
    taste = taster()
    if taste is None:
        print(f"covers go by sharpness and exposure: {MODEL_FILE} is not in torch hub's cache", flush=True)
        return 0

    def read(sha256: str) -> np.ndarray | None:
        rgb = looks._read(substrate_path(substrate_root, sha256))
        return None if rgb is None else prepare(rgb)

    started = said = time.perf_counter()
    scored = 0
    with ThreadPoolExecutor(WORKERS) as pool:
        for start in range(0, len(todo), BATCH):
            names = todo[start:start + BATCH]
            frames = [(name, frame) for name, frame in zip(names, pool.map(read, names)) if frame is not None]
            if frames:
                scores = taste(np.stack([frame for _, frame in frames]))
                conn.execute("BEGIN")
                conn.executemany(
                    "INSERT OR REPLACE INTO taste (sha256, version, score) VALUES (?, ?, ?)",
                    [(name, VERSION, float(score)) for (name, _), score in zip(frames, scores)])
                conn.execute("COMMIT")
                scored += len(frames)
            now = time.perf_counter()
            if now - said > PROGRESS_SECONDS:
                said, done = now, start + len(names)
                left = (len(todo) - done) * (now - started) / done / 60
                print(f"  scored {done:,}/{len(todo):,} covers, {left:.0f} min left", flush=True)
    return scored
