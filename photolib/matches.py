"""Whether two photographs of one day are of the very same thing, as a larger network sees it.

`looks` and `details` lose track of a thing when the camera goes round it. DINOv3 (ViT-L/16) knows
it again from another side, and ELViS (github.com/pavelsuma/ELViS, Apache 2.0) says how much of
one photograph can be found in the other: each part of one is given to at most one part of the
other, or to none, by optimal transport. Neither knows or is told what the thing is.

One `match_look` row per photograph and one `match_pair` row for every two of one day that look at
all alike. Reads the 1536px substrates and the catalog, never the vault. Resumable, and only what
is new takes any time: `photolib.stacks` runs it, and it has no command of its own.
"""

from __future__ import annotations

import sqlite3
import time
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

from photolib import looks, taste
from photolib.config import substrate_path

VERSION = 1
CODE = "facebookresearch/dinov3:6876159a11b4df116f30f667f8c9888617df0751"
MODEL = "dinov3_vitl16"
MODEL_FILE = "dinov3_vitl16_pretrain_lvd1689m-8aa4cbdd.pth"  # Meta's, under the DINOv3 licence
HEAD_FILE = "photolib_match_1.pth"  # ELViS's published weights, and the detector it picks parts with
PATCH = 16
LONG = 32  # patches along the longer side
KEPT = 500  # parts of a photograph that are compared, the most telling ones
ROUNDS = 10  # of Sinkhorn's
ALIKE = 0.5  # two photographs less alike than this, by `looks`, are not compared
WORKERS = 6
BATCH = 24  # photographs in the network at once
PAIRS = 128  # and pairs
PROGRESS_SECONDS = 30

_DATED = """
SELECT DISTINCT p.sort_key, p.rep_sha256, v.vector FROM photo AS p
JOIN file AS f ON f.sha256 = p.rep_sha256
JOIN fingerprint AS v ON v.sha256 = f.sha256 AND v.model = ? AND v.version = ?
WHERE f.taken_src IS NOT NULL AND f.taken_src NOT IN ('mtime', 'none')
ORDER BY p.sort_key, p.rep_sha256
"""


def prepare(path: Path) -> np.ndarray | None:
    """A preview in its own proportions, with an even number of patches each way."""
    from PIL import Image

    try:
        with Image.open(path) as image:
            width, height = image.size
            scale = LONG / max(width, height)
            across, down = (max(1, round(side * scale / 2)) * 2 for side in (width, height))
            return np.asarray(image.convert("RGB").resize(
                (across * PATCH, down * PATCH), Image.BICUBIC, reducing_gap=2.0))
    except (OSError, ValueError):
        return None


def transport(score, reach: float, one_bin, other_bin, corner):
    """How surely each part of one photograph is each part of the other, or is in neither: the
    bins are what it takes for a part to be matched with nothing. Sinkhorn, in logarithms."""
    import torch

    batch, m, n = score.shape
    full = score.new_empty(batch, m + 1, n + 1)
    full[:, :m, :n] = score
    full[:, m, :-1], full[:, :-1, n], full[:, m, n] = other_bin, one_bin, corner
    full /= reach
    share = -np.log(m + n)
    rows, columns = score.new_full((m + 1,), share), score.new_full((n + 1,), share)
    rows[-1] += np.log(n)
    columns[-1] += np.log(m)
    down, across = score.new_zeros(batch, m + 1), score.new_zeros(batch, n + 1)
    for _ in range(ROUNDS):
        down = rows - torch.logsumexp(full + across[:, None], 2)
        across = columns - torch.logsumexp(full + down[:, :, None], 1)
    return (full + down[:, :, None] + across[:, None] - share)[:, :-1, :-1].exp()


class Matcher:
    """The two networks. `look` describes photographs of one shape, `found` compares pairs."""

    def __init__(self) -> None:
        import torch

        room = torch.cuda.is_available() and torch.cuda.mem_get_info()[0] > looks.CUDA_FREE_BYTES
        self.device = "cuda" if room else "cpu"
        weights = taste.model_file()
        # The weights stay in full precision: halved, the network answers with NaN.
        self.net = torch.hub.load(
            CODE, MODEL, pretrained=False, skip_validation=True, trust_repo=True, verbose=False)
        self.net.load_state_dict(
            torch.load(weights.with_name(MODEL_FILE), map_location="cpu", weights_only=True))
        self.net.eval().to(self.device)
        head = torch.load(weights.with_name(HEAD_FILE), map_location=self.device, weights_only=True)
        self.head = {name: value.float() for name, value in head.items()}
        self.mean, self.std = (
            torch.from_numpy(each).to(self.device).view(1, 3, 1, 1) for each in (looks.MEAN, looks.STD))

    def _layer(self, value, name: str):
        return value @ self.head[f"{name}.weight"].T + self.head[f"{name}.bias"]

    def _norm(self, value, name: str, eps: float):
        import torch

        weight, bias = self.head[f"{name}.weight"], self.head[f"{name}.bias"]
        return torch.nn.functional.layer_norm(value, weight.shape, weight, bias, eps)

    def _telling(self, parts):
        """How much each part has to say, by the detector ELViS was trained with."""
        import torch

        value = self._layer(parts, "detector.conv1")
        value = (value - self.head["detector.bn.running_mean"]) / (
            self.head["detector.bn.running_var"] + 1e-5).sqrt()
        value = value * self.head["detector.bn.weight"] + self.head["detector.bn.bias"]
        return torch.nn.functional.softplus(self._layer(value.relu(), "detector.conv2")).squeeze(-1)

    def look(self, frames: np.ndarray) -> tuple[np.ndarray, list]:
        """A unit vector for each photograph, and its most telling parts."""
        import torch

        normalize = torch.nn.functional.normalize
        vectors, parts = [], []
        for start in range(0, len(frames), BATCH):
            with torch.inference_mode():
                planes = torch.from_numpy(frames[start:start + BATCH]).to(self.device)
                planes = (planes.permute(0, 3, 1, 2).float() / 255 - self.mean) / self.std
                with torch.autocast(self.device, torch.float16, enabled=self.device == "cuda"):
                    seen = self.net.forward_features(planes)
                vector = normalize(seen["x_norm_clstoken"].float(), dim=-1)
                each = seen["x_norm_patchtokens"].float()
                best = self._telling(each).topk(min(KEPT, each.shape[1]), 1).indices
                each = normalize(self._norm(self._layer(each, "remap.0"), "remap.1", 1e-5), dim=-1)
                each = each.gather(1, best[..., None].expand(-1, -1, each.shape[2]))
                if not (torch.isfinite(vector).all() and torch.isfinite(each).all()):
                    raise RuntimeError("the matching network answered with something that is not a number")
                vectors.append(vector.cpu().numpy())
                parts += list(torch.round(each * 127).to(torch.int8).cpu())
        return np.concatenate(vectors), parts

    def found(self, parts: list, one: np.ndarray, other: np.ndarray) -> np.ndarray:
        """For the pairs `parts[one[i]]` and `parts[other[i]]`: how many parts are in both, as a
        logarithm."""
        import torch

        functional, longest = torch.nn.functional, max(map(len, parts))
        padded = torch.zeros(len(parts), longest, parts[0].shape[1], device=self.device)
        real = torch.zeros(len(parts), longest, dtype=torch.bool, device=self.device)
        for index, each in enumerate(parts):
            padded[index, :len(each)], real[index, :len(each)] = each.to(self.device).float() / 127, True

        def bins(side):
            hidden = functional.gelu(self._layer(side, "bin.0"))
            return torch.tanh(self._layer(hidden, "bin.2")).squeeze(-1)

        out = []
        with torch.inference_mode():
            for start in range(0, len(one), PAIRS):
                i, j = (torch.from_numpy(np.asarray(side[start:start + PAIRS])).to(self.device) for side in (one, other))
                a, b, here, there = padded[i], padded[j], real[i], real[j]
                score = (a @ b.transpose(1, 2)).masked_fill(~(here[:, :, None] & there[:, None]), -1e4)
                sure = transport(score, 1 / float(self.head["reach"].exp()), bins(a), bins(b), self.head["corner"])
                each = torch.cat([sure.amax(2), sure.amax(1)], 1)[..., None]
                each = functional.gelu(self._norm(self._layer(each, "vote.0"), "vote.1", 1e-6))
                each = torch.sigmoid(self._layer(each, "vote.3")).squeeze(-1)
                out.append(torch.log1p((each * torch.cat([here, there], 1)).sum(1)))
        return torch.cat(out).cpu().numpy()


def load_matcher() -> Matcher | None:
    """The networks, or None where their weights are missing."""
    if all(taste.model_file().with_name(name).is_file() for name in (MODEL_FILE, HEAD_FILE)):
        return Matcher()
    return None


def fill(
    conn: sqlite3.Connection, substrate_root: Path, *, matcher: Callable[[], Matcher | None] = load_matcher
) -> int:
    """Compare every two photographs of one day that nobody has. Commits after each day."""
    known = {row[0] for row in conn.execute("SELECT sha256 FROM match_look WHERE version = ?", (VERSION,))}
    compared: dict[str, set[str]] = {}
    for one, other in conn.execute("SELECT one, other FROM match_pair WHERE version = ?", (VERSION,)):
        compared.setdefault(one, set()).add(other)
    days: dict[str, list[tuple[str, bytes]]] = {}
    for when, name, vector in conn.execute(_DATED, (looks.MODEL, looks.MODEL_VERSION)):
        days.setdefault(when[:10], []).append((name, vector))
    todo = []
    for shots in days.values():
        names = [name for name, _ in shots]
        vectors = np.stack([np.frombuffer(vector, "<f4") for _, vector in shots])
        one, other = np.nonzero(np.triu(vectors @ vectors.T >= ALIKE, 1))
        pairs = [(i, j) for i, j in zip(one.tolist(), other.tolist())
                 if names[j] not in compared.get(names[i], ())]
        if len(names) > 1 and (pairs or not known.issuperset(names)):
            todo.append((names, pairs))
    total = sum(len(pairs) for _, pairs in todo)
    net = None
    started = said = time.perf_counter()
    done = 0
    with ThreadPoolExecutor(WORKERS) as pool:
        for names, pairs in todo:
            wanted = sorted({at for pair in pairs for at in pair}
                            | {at for at, name in enumerate(names) if name not in known})
            shapes: dict[tuple, list] = {}
            for at, frame in zip(wanted, pool.map(
                    lambda at: prepare(substrate_path(substrate_root, names[at])), wanted)):
                if frame is not None:
                    shapes.setdefault(frame.shape, []).append((at, frame))
            if not shapes:
                continue
            if net is None and (net := matcher()) is None:
                print("  no weights to match photographs with: stacking by the smaller network alone")
                return 0
            place, parts, rows = {}, [], []
            for group in shapes.values():
                vectors, each = net.look(np.stack([frame for _, frame in group]))
                for (at, _), vector in zip(group, vectors):
                    place[at] = len(place)
                    rows.append((names[at], VERSION, vector.astype("<f2").tobytes()))
                parts += each
            pairs = [(i, j) for i, j in pairs if i in place and j in place]
            scores = net.found(parts, *(np.array([place[pair[side]] for pair in pairs]) for side in (0, 1))) if pairs else []
            conn.execute("BEGIN")
            conn.executemany("INSERT OR REPLACE INTO match_look (sha256, version, vector) VALUES (?, ?, ?)", rows)
            conn.executemany(
                "INSERT OR REPLACE INTO match_pair (one, other, version, found) VALUES (?, ?, ?, ?)",
                [(names[i], names[j], VERSION, float(score)) for (i, j), score in zip(pairs, scores)])
            conn.execute("COMMIT")
            done += len(pairs)
            now = time.perf_counter()
            if now - said > PROGRESS_SECONDS:
                said = now
                print(f"  matched {done:,}/{total:,} pairs, about "
                      f"{(total - done) * (now - started) / max(done, 1) / 60:.0f} min left", flush=True)
    return done


class Found:
    """What `fill` stored, for `stacks.measure`."""

    def __init__(self, conn: sqlite3.Connection) -> None:
        self.vectors = {
            name: np.frombuffer(vector, "<f2").astype(np.float32) for name, vector in
            conn.execute("SELECT sha256, vector FROM match_look WHERE version = ?", (VERSION,))}
        self.pairs: dict[str, list[tuple[str, float]]] = {}
        for one, other, score in conn.execute(
                "SELECT one, other, found FROM match_pair WHERE version = ?", (VERSION,)):
            self.pairs.setdefault(one, []).append((other, score))

    def among(self, names: list[str]) -> tuple[np.ndarray, np.ndarray]:
        """How alike each two are to the larger network, and how much of each is in the other.
        NaN where they have not been compared."""
        found = np.full((len(names), len(names)), np.nan, np.float32)
        place = {name: at for at, name in enumerate(names)}
        for name, at in place.items():
            for other, score in self.pairs.get(name, ()):
                if other in place:
                    found[at, place[other]] = found[place[other], at] = score
        vectors = np.stack([self.vectors.get(name, np.full(1024, np.nan, np.float32)) for name in names])
        return vectors @ vectors.T, found
