"""How good a cover each photograph would make, looked at by itself.

SigLIP2 (so400m, 512px, Apache 2.0), taught on 4,905 public series of near-identical photographs
and then on what Opus said of 2,696 stacks of this library. `covers` weighs its best few of each
stack against each other, and says how often the two are right. The weights are this library's own
and cannot be downloaded: they sit with the other models in torch hub's cache, and every backup
sends them.

The network it had before, a ConvNeXt (`network`), is what `best` and `style` see photographs
through, and it still tells a screen or a paper (`screens`).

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

VERSION = 2
COVER_FILE = "photolib_taste_2.pth"
SQUARE = 512  # the whole frame, squeezed square
PATCH, LAYERS, HEADS = 16, 27, 16
MODEL_FILE = "photolib_taste_1.pth"
SIDE = 384  # the same for the network before
OUTPUTS = 5  # what four published models would say, then the taste there was
BATCH = 16
ROOM = 4 << 30  # of the card's memory, free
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


def squeeze(rgb: np.ndarray) -> np.ndarray:
    from PIL import Image

    return np.asarray(Image.fromarray(rgb).resize((SQUARE, SQUARE), Image.BILINEAR))


def sight(weights: dict, planes):
    """What SigLIP2 with these `weights` makes of each photograph, as one number."""
    import torch

    functional = torch.nn.functional

    def linear(value, name: str):
        return functional.linear(value, weights[f"{name}.weight"], weights[f"{name}.bias"])

    def norm(value, name: str, eps: float = 1e-6):
        return functional.layer_norm(
            value, value.shape[-1:], weights[f"{name}.weight"], weights[f"{name}.bias"], eps)

    def attend(q, k, v):
        q, k, v = (each.unflatten(-1, (HEADS, -1)).transpose(1, 2) for each in (q, k, v))
        return functional.scaled_dot_product_attention(q, k, v).transpose(1, 2).flatten(2)

    def think(value, name: str):
        return linear(functional.gelu(linear(value, f"{name}.fc1"), approximate="tanh"), f"{name}.fc2")

    value = functional.conv2d(planes, weights["patch_embed.proj.weight"], weights["patch_embed.proj.bias"], PATCH)
    value = value.flatten(2).transpose(1, 2) + weights["pos_embed"]
    for layer in range(LAYERS):
        name = f"blocks.{layer}"
        each = attend(*linear(norm(value, f"{name}.norm1"), f"{name}.attn.qkv").chunk(3, -1))
        value = value + linear(each, f"{name}.attn.proj")
        value = value + think(norm(value, f"{name}.norm2"), f"{name}.mlp")
    value = norm(value, "norm")
    asked = linear(weights["attn_pool.latent"].expand(len(value), -1, -1), "attn_pool.q")
    whole = linear(attend(asked, *linear(value, "attn_pool.kv").chunk(2, -1)), "attn_pool.proj")
    whole = (whole + think(norm(whole, "attn_pool.norm"), "attn_pool.mlp"))[:, 0]
    seen = norm(torch.cat((whole.float(), value.float().mean(1)), 1), "judge.norm", 1e-5)
    return linear(functional.gelu(linear(seen, "judge.head.0")), "judge.head.3")[:, 0]


def load_taster() -> Callable[[np.ndarray], np.ndarray] | None:
    """A batch of `squeeze`d frames to their scores, or None where the weights are missing."""
    path = model_file().with_name(COVER_FILE)
    if not path.is_file():
        return None
    import torch

    room = torch.cuda.is_available() and torch.cuda.mem_get_info()[0] > ROOM
    device, kind = ("cuda", torch.float16) if room else ("cpu", torch.float32)
    weights = {name: value.to(device, torch.float32 if name.startswith("judge.") else kind)
               for name, value in torch.load(path, map_location="cpu", weights_only=True).items()}

    def score(frames: np.ndarray) -> np.ndarray:
        with torch.inference_mode():
            planes = (torch.from_numpy(frames).to(device).permute(0, 3, 1, 2).float() / 127.5 - 1).to(kind)
            both = sight(weights, planes) + sight(weights, planes.flip(3))
        return (both / 2).cpu().numpy()

    return score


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
        print(f"covers go by sharpness and exposure: {COVER_FILE} is not in torch hub's cache", flush=True)
        return 0

    def read(sha256: str) -> np.ndarray | None:
        rgb = looks._read(substrate_path(substrate_root, sha256))
        return None if rgb is None else squeeze(rgb)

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
