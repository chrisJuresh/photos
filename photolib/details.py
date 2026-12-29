"""What each part of a photograph looks like, for telling the same thing seen again from
something that only looks like it.

`looks` describes a photograph as a whole, and two castles on two hills are alike as a whole.
Here every part of the frame has a description of its own, so two photographs of one castle
share its towers wherever the camera stood and whichever way up it was held.

One `detail` row per photograph, about 6 KB. Reads the 1536px substrates and the catalog,
never the vault. Resumable: `photolib.stacks` runs it, and it has no command of its own.
"""

from __future__ import annotations

import sqlite3
import time
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor
from functools import cache
from pathlib import Path

import numpy as np

from photolib import looks
from photolib.config import substrate_path

VERSION = 1
PATCH = 14
LONG = 32  # patches along the longer side, averaged two by two
SIZE = 32  # numbers kept for each part, of the encoder's 384
BATCH = 128
WORKERS = 6
PROGRESS_SECONDS = 30
PAIRS = 512  # photographs compared at once

_WANTED = """
SELECT DISTINCT p.rep_sha256 FROM photo AS p JOIN look AS l ON l.sha256 = p.rep_sha256
WHERE p.rep_sha256 NOT IN (SELECT sha256 FROM detail WHERE version = ?) ORDER BY 1
"""


@cache
def basis() -> tuple[np.ndarray, np.ndarray]:
    """The average part, and the directions parts differ in most, measured on this library."""
    rows = np.load(Path(__file__).with_name("details_basis.npy"))
    return rows[0], rows[1:]


def prepare(path: Path) -> np.ndarray | None:
    """A preview in its own proportions, with an even number of patches each way."""
    from PIL import Image

    try:
        with Image.open(path) as image:
            width, height = image.size
            scale = LONG / max(width, height)
            across, down = (max(1, round(side * scale / 2)) * 2 for side in (width, height))
            frame = image.convert("RGB").resize(
                (across * PATCH, down * PATCH), Image.BILINEAR, reducing_gap=2.0)
            return np.asarray(frame)
    except (OSError, ValueError):
        return None


def pack(parts: np.ndarray) -> np.ndarray:
    """The encoder's unit vectors, one a row, as `SIZE` signed bytes each."""
    middle, directions = basis()
    small = (parts - middle) @ directions.T
    small /= np.maximum(np.linalg.norm(small, axis=-1, keepdims=True), 1e-9)
    return np.round(small * 127).astype(np.int8)


def unpack(blob: bytes) -> np.ndarray:
    return np.frombuffer(blob, np.int8).reshape(-1, SIZE).astype(np.float32) / 127


def _device() -> str:
    import torch

    try:
        room = torch.cuda.is_available() and torch.cuda.mem_get_info()[0] > looks.CUDA_FREE_BYTES
    except RuntimeError:  # the driver was restarted, and the card is lost to this process
        room = False
    return "cuda" if room else "cpu"


def load_encoder() -> Callable[[np.ndarray], np.ndarray]:
    """DINOv2 ViT-S/14 over frames of one shape, returning a unit vector for each part."""
    import torch

    model = torch.hub.load("facebookresearch/dinov2", looks.MODEL, verbose=False).eval()
    device = _device()
    model.to(device)
    mean = torch.from_numpy(looks.MEAN).to(device).view(1, 3, 1, 1)
    std = torch.from_numpy(looks.STD).to(device).view(1, 3, 1, 1)

    def encode(frames: np.ndarray) -> np.ndarray:
        down, across = (side // PATCH for side in frames.shape[1:3])
        found = []
        with torch.inference_mode():
            for start in range(0, len(frames), 32):
                planes = torch.from_numpy(frames[start:start + 32]).to(device).permute(0, 3, 1, 2)
                parts = model.forward_features((planes.float() / 255 - mean) / std)["x_norm_patchtokens"]
                parts = torch.nn.functional.normalize(parts, dim=-1)
                grid = parts.transpose(1, 2).reshape(len(parts), -1, down, across)
                found.append(torch.nn.functional.avg_pool2d(grid, 2).flatten(2).transpose(1, 2).cpu())
        return torch.cat(found).numpy()

    return encode


def fill(
    conn: sqlite3.Connection, substrate_root: Path, *, encoder: Callable[[], Callable] = load_encoder
) -> int:
    """Describe the parts of every photograph that has no row yet. Commits as it goes."""
    todo = [row[0] for row in conn.execute(_WANTED, (VERSION,))]
    encode = None
    started = said = time.perf_counter()
    done = 0
    with ThreadPoolExecutor(WORKERS) as pool:
        for start in range(0, len(todo), BATCH):
            names = todo[start:start + BATCH]
            shapes: dict[tuple, list] = {}
            for name, frame in zip(names, pool.map(
                    lambda name: prepare(substrate_path(substrate_root, name)), names)):
                if frame is not None:
                    shapes.setdefault(frame.shape, []).append((name, frame))
            rows = []
            for group in shapes.values():
                encode = encode or encoder()
                parts = pack(encode(np.stack([frame for _, frame in group])))
                rows += [(name, VERSION, one.tobytes()) for (name, _), one in zip(group, parts)]
            conn.execute("BEGIN")
            conn.executemany("INSERT OR REPLACE INTO detail (sha256, version, parts) VALUES (?, ?, ?)", rows)
            conn.execute("COMMIT")
            done += len(rows)
            now = time.perf_counter()
            if now - said > PROGRESS_SECONDS:
                said, seen = now, start + len(names)
                left = (len(todo) - seen) * (now - started) / seen / 60
                print(f"  read the detail of {seen:,}/{len(todo):,}, {left:.0f} min left", flush=True)
    return done


def read(conn: sqlite3.Connection) -> dict[str, bytes]:
    return dict(conn.execute("SELECT sha256, parts FROM detail WHERE version = ?", (VERSION,)))


def compare(parts: list[np.ndarray], one: np.ndarray, other: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """For the pairs `parts[one[i]]` and `parts[other[i]]`: how well the parts of each are found in
    the other, and how many choose each other.

    The first is the average likeness of every part to the likest part of the other photograph.
    The second counts only parts that are each other's likest, weighed by how alike they are.
    """
    import torch

    device = _device()
    size = torch.tensor([len(each) for each in parts], device=device)
    padded = np.zeros((len(parts), max(map(len, parts)), SIZE), np.float32)
    for index, each in enumerate(parts):
        padded[index, :len(each)] = each
    padded = torch.from_numpy(padded).to(device)
    real = torch.arange(padded.shape[1], device=device) < size[:, None]
    whole, mutual = [], []
    with torch.inference_mode():
        for start in range(0, len(one), PAIRS):
            i, j = (torch.from_numpy(np.asarray(side[start:start + PAIRS])).to(device) for side in (one, other))
            score = padded[i] @ padded[j].transpose(1, 2)
            score.masked_fill_(~real[i][:, :, None], -2).masked_fill_(~real[j][:, None], -2)
            there, back = score.max(2), score.max(1)
            whole.append(((there.values * real[i]).sum(1) / size[i] + (back.values * real[j]).sum(1) / size[j]) / 2)
            chosen = real[i] & (back.indices.gather(1, there.indices) == torch.arange(score.shape[1], device=device))
            mutual.append((there.values.clamp(min=0) * chosen).sum(1) / torch.minimum(size[i], size[j]))
        return torch.cat(whole).cpu().numpy(), torch.cat(mutual).cpu().numpy()
