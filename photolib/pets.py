"""Finds the pets, and works out which is which from the ones the owner named.

An animal is a row of `face` like a person's, named and put right on the same page. The detector
that finds people finds them, at a larger size, as a bird on a curtain rail is small. It takes a
leaf for a bird and a cockatiel for a cat or a doughnut, so the faintest hint of an animal is looked
at, and the whole photograph where none of them was a pet. What tells
one from another is Avito's SigLIP2-giant, taught on 695,000 cats and dogs to reunite lost pets
with their owners: the picture half of it, which is all that is kept. What each is, and whether it
is a pet at all, is read off the same vector by `KINDS_FILE`, which `scripts/train_pets.py` made.

It was never taught birds, and any animal is harder to tell apart than a person. So one that is
like nobody in particular goes to a named one of its kind that was there within the hour, if only
one was, always as something to look over.

`photolib.faces` runs this after the people. Resumable, and only new photographs take any time.
"""

from __future__ import annotations

import json
import sqlite3
import time
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import NamedTuple

import numpy as np

from photolib import faces, looks, stacks
from photolib.config import substrate_path

VERSION = 1
MODEL_FILE = "avito_siglip2_giant_vision.safetensors"  # made by `_weights` from the whole model
MODEL_URL = "https://huggingface.co/AvitoTech/SigLIP2-giant/resolve/main/model.safetensors"
MODEL_SHA256 = "f89ebe42d5f059c265f68d9bd2edacce3c9819d6b90b49d5723045e59338c90c"
PART = "vision_model."

KINDS_FILE = "photolib_pets_1.pth"

ANIMALS = (*range(16, 26), 88)  # the detector's categories, bird to giraffe and teddy bear
KINDS = ("bird", "cat", "dog", "small pet")  # what is kept; the last column of the weights is the rest
MAYBE = 0.1  # is worth a second look, mirrored
PET = 0.4  # the least chance of being one of them: under it are flowers and gulls
FAINT, FAINT_PET = 0.3, 0.75  # and what it has to be where the detector was hardly sure of anything
SIDES = (960, 1536)  # what the short and the long edge are brought to, at most
SCORE = 0.05  # one a photograph: at 0.3 a bird asleep in a hand was missed
LEAST = 24  # pixels of the 1536 across
SIDE = 384  # what the network looks at
WIDTH, HEADS, LAYERS, INNER, PATCH = 1536, 16, 40, 6144, 16
BATCH = 12
EDGE = 1.1  # how much of what is round it is kept

PLAIN, SURELY = 0.6, 0.8  # the least sure the detector was, and that it is a pet, of one that founds a group
# Measured on 169 pictures of one cockatiel and 72 of one terrier, beside 80 other birds and dogs.
GROUPED = 0.7  # the mean likeness at which two groups are one animal
JOINS = 0.65
MOSTLY = 0.25  # with less of it plain, a group is of feathers and cage bars
ALIKE = (0.55, 0.68, 0.78)  # taken for somebody named, likely them, nearly certain...
ALIKE_BIRDS = (0.76, 0.84, 0.9)  # ...which any two birds nearly are to a network taught cats and dogs...
SURENESS = (faces.LIKELY, 0.38, 0.45)  # ...on the scale `names.level` reads


class Found(NamedTuple):
    box: tuple[float, float, float, float]
    score: float
    square: np.ndarray  # `SIDE` across, for the network
    crop: bytes


# --- the networks -------------------------------------------------------------


def load_finder() -> Callable[[np.ndarray], list[Found]]:
    """An RGB frame to its animals, each once."""
    import torch
    from torchvision.models.detection import (
        FasterRCNN_ResNet50_FPN_V2_Weights,
        fasterrcnn_resnet50_fpn_v2,
    )

    device = _device(looks.CUDA_FREE_BYTES)
    detect = fasterrcnn_resnet50_fpn_v2(
        weights=FasterRCNN_ResNet50_FPN_V2_Weights.COCO_V1, progress=False,
        box_score_thresh=SCORE, min_size=SIDES[0], max_size=SIDES[1],
    ).eval().to(device)

    def find(rgb: np.ndarray) -> list[Found]:
        with torch.inference_mode():
            planes = torch.from_numpy(rgb.copy()).to(device).permute(2, 0, 1).float() / 255
            seen = {name: value.cpu().numpy() for name, value in detect([planes])[0].items()}
        rows = np.array([
            [score, *box, *[0] * 10] for label, score, box in zip(seen["labels"].tolist(), seen["scores"], seen["boxes"])
            if label in ANIMALS and min(box[2] - box[0], box[3] - box[1]) >= LEAST], np.float32).reshape(-1, 15)
        # Two kinds are often seen in one animal.
        return [cut(rgb, row[1:5], float(row[0])) for row in faces.distinct(rows)]

    return find


def cut(rgb: np.ndarray, box: np.ndarray, score: float) -> Found:
    import cv2

    height, width = rgb.shape[:2]
    x0, y0, x1, y1 = (float(value) for value in box)
    across, down, side = (x0 + x1) / 2, (y0 + y1) / 2, EDGE * max(x1 - x0, y1 - y0)
    left, top = int(max(across - side / 2, 0)), int(max(down - side / 2, 0))
    inside = rgb[top:int(min(down + side / 2, height)) + 1, left:int(min(across + side / 2, width)) + 1]
    shrinks = max(inside.shape[:2]) > SIDE
    square = cv2.resize(inside, (SIDE, SIDE), interpolation=cv2.INTER_AREA if shrinks else cv2.INTER_LINEAR)
    return Found((x0 / width, y0 / height, (x1 - x0) / width, (y1 - y0) / height), score, square,
                 faces.picture(rgb, across, down, side))


def _device(free: int) -> str:
    import torch

    return "cuda" if torch.cuda.is_available() and torch.cuda.mem_get_info()[0] > free else "cpu"


def _weights() -> Path:
    """The picture half of the model in half precision, 2.3 GB of its 7.5, made the first time."""
    import torch

    path = Path(torch.hub.get_dir()) / "checkpoints" / MODEL_FILE
    if not path.is_file():
        whole = path.with_suffix(".whole")
        path.parent.mkdir(parents=True, exist_ok=True)
        torch.hub.download_url_to_file(MODEL_URL, str(whole), hash_prefix=MODEL_SHA256)
        halve(whole, path)
        whole.unlink()
    return path


def halve(whole: Path, path: Path) -> None:
    """Write the picture half of a safetensors file: a length, a JSON header, and the numbers."""
    with whole.open("rb") as file:
        start = 8 + int.from_bytes(file.read(8), "little")
        about = json.loads(file.read(start - 8))
    kept = {name.split(PART, 1)[1]: tensor for name, tensor in about.items()
            if PART in name and tensor["dtype"] == "F32"}
    header, at = {}, 0
    for name, tensor in kept.items():
        size = (tensor["data_offsets"][1] - tensor["data_offsets"][0]) // 2
        header[name] = {"dtype": "F16", "shape": tensor["shape"], "data_offsets": [at, at + size]}
        at += size
    numbers = np.memmap(whole, np.uint8, "r", start)
    part = path.with_suffix(".part")
    with part.open("wb") as file:
        written = json.dumps(header).encode()
        file.write(len(written).to_bytes(8, "little") + written)
        for tensor in kept.values():
            first, last = tensor["data_offsets"]
            file.write(np.frombuffer(numbers[first:last], "<f4").astype("<f2").tobytes())
    del numbers
    part.replace(path)


def network(width: int = WIDTH, heads: int = HEADS, layers: int = LAYERS, inner: int = INNER, side: int = SIDE):
    """SigLIP's picture half, laid out as its weights are named."""
    import torch
    from torch import nn
    from torch.nn import functional

    def mlp() -> nn.ModuleDict:
        return nn.ModuleDict({"fc1": nn.Linear(width, inner), "fc2": nn.Linear(inner, width)})

    def through(part: nn.ModuleDict, x):
        return part["fc2"](functional.gelu(part["fc1"](x), approximate="tanh"))

    class Block(nn.Module):
        def __init__(self) -> None:
            super().__init__()
            self.layer_norm1, self.layer_norm2 = nn.LayerNorm(width, 1e-6), nn.LayerNorm(width, 1e-6)
            self.self_attn = nn.ModuleDict(
                {name: nn.Linear(width, width) for name in ("q_proj", "k_proj", "v_proj", "out_proj")})
            self.mlp = mlp()

        def forward(self, x):
            many, long, _ = x.shape
            y = self.layer_norm1(x)
            query, key, value = (self.self_attn[name](y).view(many, long, heads, -1).transpose(1, 2)
                                 for name in ("q_proj", "k_proj", "v_proj"))
            seen = functional.scaled_dot_product_attention(query, key, value).transpose(1, 2)
            x = x + self.self_attn["out_proj"](seen.reshape(many, long, width))
            return x + through(self.mlp, self.layer_norm2(x))

    class Sight(nn.Module):
        def __init__(self) -> None:
            super().__init__()
            self.embeddings = nn.ModuleDict({
                "patch_embedding": nn.Conv2d(3, width, PATCH, PATCH),
                "position_embedding": nn.Embedding((side // PATCH) ** 2, width)})
            self.encoder = nn.ModuleDict({"layers": nn.ModuleList([Block() for _ in range(layers)])})
            self.post_layernorm = nn.LayerNorm(width, 1e-6)
            self.head = nn.ModuleDict({
                "attention": nn.MultiheadAttention(width, heads, batch_first=True),
                "layernorm": nn.LayerNorm(width, 1e-6), "mlp": mlp()})
            self.head.probe = nn.Parameter(torch.zeros(1, 1, width))

        def forward(self, x):
            x = self.embeddings["patch_embedding"](x).flatten(2).transpose(1, 2)
            x = x + self.embeddings["position_embedding"].weight
            for block in self.encoder["layers"]:
                x = block(x)
            x = self.post_layernorm(x)
            y = self.head["attention"](self.head.probe.expand(len(x), -1, -1), x, x, need_weights=False)[0]
            return (y + through(self.head["mlp"], self.head["layernorm"](y)))[:, 0]

    return Sight()


def load_describer() -> Callable[[np.ndarray], np.ndarray]:
    """`SIDE`px RGB squares to vectors: call it again on them mirrored, and add the two."""
    import torch

    path = _weights()
    device = _device(4 << 30)
    kind = torch.float16 if device == "cuda" else torch.float32
    with torch.device("meta"):
        sight = network()
    sight.load_state_dict({name: tensor.to(kind) for name, tensor in faces.tensors(path).items()}, assign=True)
    sight.eval().to(device)

    def describe(squares: np.ndarray) -> np.ndarray:
        out = []
        with torch.inference_mode():
            for start in range(0, len(squares), 8):
                planes = torch.from_numpy(squares[start:start + 8].copy()).to(device).permute(0, 3, 1, 2)
                out.append(sight(planes.to(kind) / 127.5 - 1).float().cpu().numpy())
        return np.concatenate(out)

    return describe


def load_teller() -> Callable[[np.ndarray], np.ndarray]:
    """Vectors to the chance that each is of one of `KINDS`, and in the last column of none."""
    import torch

    weights = torch.load(Path(torch.hub.get_dir()) / "checkpoints" / KINDS_FILE, weights_only=True)
    weight, bias = weights["weight"].numpy(), weights["bias"].numpy()

    def tell(vectors: np.ndarray) -> np.ndarray:
        sums = vectors @ weight.T + bias
        chances = np.exp(sums - sums.max(1, keepdims=True))
        return chances / chances.sum(1, keepdims=True)

    return tell


# --- looking ------------------------------------------------------------------


def _unit(vectors: np.ndarray) -> np.ndarray:
    return vectors / np.linalg.norm(vectors, axis=1, keepdims=True)


def pets_of(found: list[tuple[str, Found]], describe: Callable, tell: Callable) -> list[tuple]:
    """The rows of `face` for those of them that are pets."""
    if not found:
        return []
    squares = np.stack([one.square for _, one in found])
    vectors = describe(squares)
    again = np.flatnonzero(1 - tell(_unit(vectors))[:, -1] >= MAYBE)
    if len(again):
        vectors[again] += describe(squares[again][:, :, ::-1])
    vectors = _unit(vectors)
    return [
        (name, faces.spot(one.box), *one.box, one.score, float(1 - chances[-1]), vector.astype("<f2").tobytes(),
         one.crop, KINDS[int(chances[:-1].argmax())])
        for (name, one), vector, chances in zip(found, vectors, tell(vectors))
        if 1 - chances[-1] >= (PET if one.score >= FAINT else FAINT_PET)]


_WANTED = """
SELECT DISTINCT p.rep_sha256 FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256
WHERE f.kind IS NOT 'video' AND p.rep_sha256 NOT IN (SELECT sha256 FROM pet_seen WHERE version = ?)
ORDER BY 1
"""


def fill(
    conn: sqlite3.Connection, substrate_root: Path, *,
    finder: Callable[[], Callable] = load_finder, describer: Callable[[], Callable] = load_describer,
    teller: Callable[[], Callable] = load_teller,
) -> int:
    """Look for animals in every photograph not looked at yet. Commits as it goes."""
    todo = [row[0] for row in conn.execute(_WANTED, (VERSION,))]
    if not todo:
        return 0
    find, tell, describe = finder(), teller(), describer()
    started = said = time.perf_counter()
    with ThreadPoolExecutor(faces.WORKERS) as pool:
        for start in range(0, len(todo), BATCH):
            names = todo[start:start + BATCH]
            frames = pool.map(lambda name: looks._read(substrate_path(substrate_root, name)), names)
            seen = [(name, rgb) for name, rgb in zip(names, frames) if rgb is not None]
            rows = pets_of([(name, one) for name, rgb in seen for one in find(rgb)], describe, tell)
            some = {row[0] for row in rows}
            rows += pets_of([(name, cut(rgb, np.array([0, 0, rgb.shape[1], rgb.shape[0]]), 0.0))
                             for name, rgb in seen if name not in some], describe, tell)
            conn.execute("BEGIN")
            conn.executemany("DELETE FROM face WHERE sha256 = ? AND animal IS NOT NULL", [(name,) for name, _ in seen])
            conn.executemany(
                "INSERT OR IGNORE INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, animal) "
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", rows)
            conn.executemany("INSERT OR REPLACE INTO pet_seen VALUES (?, ?)", [(name, VERSION) for name, _ in seen])
            conn.execute("COMMIT")
            now, done = time.perf_counter(), start + len(names)
            if now - said > faces.PROGRESS_SECONDS:
                said = now
                left = (len(todo) - done) * (now - started) / done / 60
                print(f"  looked for pets in {done:,}/{len(todo):,}, {left:.0f} min left", flush=True)
    return len(todo)


# --- whose they are -----------------------------------------------------------


def _animals(conn: sqlite3.Connection, animal: str) -> tuple[np.ndarray, list[tuple[str, int]], np.ndarray, np.ndarray]:
    """As `faces._faces`, for one kind of animal. `faces.likeness` is of two vectors a face, so
    these are made as long as those: what it gives is then their cosine."""
    rows = conn.execute(
        "SELECT id, sha256, spot, score >= ? AND clear >= ?, vector FROM face WHERE animal = ? ORDER BY id",
        (PLAIN, SURELY, animal)).fetchall()
    vectors = np.frombuffer(b"".join(row[4] for row in rows), "<f2").reshape(len(rows), -1).astype(np.float32)
    return (np.array([row[0] for row in rows], int), [row[1:3] for row in rows],
            np.array([row[3] for row in rows], bool), vectors * np.float32(2 ** 0.5))


def _kinds(conn: sqlite3.Connection) -> list[str]:
    return [row[0] for row in conn.execute("SELECT DISTINCT animal FROM face WHERE animal IS NOT NULL ORDER BY 1")]


def regroup(conn: sqlite3.Connection) -> int:
    """Put every animal in a group again, each with its own kind."""
    count = 0
    for animal in _kinds(conn):
        ids, _, plain, vectors = _animals(conn, animal)
        count += faces.keep_groups(conn, ids, faces.group(vectors, plain, GROUPED, JOINS, MOSTLY))
    return count


def match(conn: sqlite3.Connection) -> int:
    """Give every animal nobody spoke for to the named one it is most like, and one like
    nobody to a named one of its kind that was there within the hour."""
    said = faces.said_of(conn)
    friends = faces._friends(conn)
    when = {sha256: stacks.taken(key, source) for sha256, key, source in conn.execute(
        "SELECT p.rep_sha256, p.sort_key, f.taken_src FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256")}
    denied = set(conn.execute("SELECT sha256, spot, person FROM state.face_not"))
    absent = faces.absent(conn)
    grps = dict(conn.execute("SELECT id, grp FROM face WHERE animal IS NOT NULL"))
    count = 0
    for animal in _kinds(conn):
        ids, names, plain, vectors = _animals(conn, animal)
        scale = ALIKE_BIRDS if animal == "bird" else ALIKE
        named = {
            face: (person, float(np.interp(alike, scale, SURENESS)))
            for face, (person, alike) in faces.matched(conn, ids, names, plain, vectors, said, scale[0]).items()}
        photos: dict[int | None, set[str]] = {}
        for face, (sha256, _) in zip(ids.tolist(), names):
            photos.setdefault(grps[face], set()).add(sha256)
        # Who was where: only what the owner said or the likeness did, never another guess of this kind.
        whose = [said.get(name) or named.get(face, (None,))[0] for name, face in zip(names, ids.tolist())]
        times = np.array([when.get(sha256, np.nan) for sha256, _ in names])
        there = np.array([row for row, person in enumerate(whose) if person and times[row] == times[row]], int)
        present = {(names[row][0], person) for row, person in enumerate(whose) if person} | absent
        for row in np.argsort(-plain.astype(int), kind="stable").tolist():
            face, name = int(ids[row]), names[row]
            own = grps[face] is not None and len(photos[grps[face]]) >= faces.OFTEN  # another animal, not a few odd views
            if whose[row] or name in said or own or times[row] != times[row] or not len(there):
                continue
            near = [one for one in there[np.abs(times[there] - times[row]) <= faces.HOUR].tolist()
                    if (name[0], whose[one]) not in present and (*name, whose[one]) not in denied]
            if near:
                person = whose[near[int(np.argmax(faces.likeness(vectors[[row]], vectors[near])[0]))]]
                named[face] = (person, faces.BY_CLOTHES)
                present.add((name[0], person))
        conn.execute("BEGIN")
        conn.executemany("UPDATE face SET person = ?, sure = ?, friend = ? WHERE id = ?", [
            (*named.get(face, (None, None)), int(grps[face] in friends), face) for face in ids.tolist()])
        conn.execute("COMMIT")
        count += len(named)
    return count


def run(conn: sqlite3.Connection, substrate_root: Path, **models) -> tuple[int, int, int]:
    return fill(conn, substrate_root, **models), regroup(conn), match(conn)
