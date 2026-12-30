"""Finds every face, and works out whose it is from the ones the owner named: `photolib.names`.

    python -m photolib.faces            # look at new photographs, then group and match
    python -m photolib.faces match      # only match, after something was named; the website runs this

SCRFD finds the faces and two networks describe each one: LVFace-B, a transformer, and AdaFace
IR-101, a convolutional network. Of those tried on this library in December 2026 they told its
people apart best, and together better than either. How alike two faces are is the mean of the two
cosines: hardly any two different people reach 0.38, and one person's are mostly over 0.5.

Somebody whose face does not show, or shows too little, is taken for whoever they look most like
by build and clothes among the people of the hour around it. Tried on people whose faces were
hidden from it, that was right nine times in ten and found almost nine in ten of them.

The owner would rather take a wrong face out than miss one, so a face goes to the person it is
most like even when that is not much (`LIKELY`), and the website shows the least sure first.

Reads the 1536px substrates and the catalog, never the vault. Resumable, and only new
photographs take any time. Nothing here leaves the computer.
"""

from __future__ import annotations

import argparse
import json
import sqlite3
import sys
import time
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import NamedTuple

import numpy as np

from photolib import db, looks, names, people, stacks
from photolib.config import load, substrate_path
from photolib.names import absent

VERSION = 1
# From InsightFace's antelopev2, ByteDance and AdaFace's author. For non-commercial use.
FINDER_FILE = "scrfd_10g_bnkps.onnx"
FINDER_URL = "https://huggingface.co/immich-app/antelopev2/resolve/main/detection/model.onnx"
FINDER_SHA256 = "5838f7fe053675b1c7a08b633df49e7af5495cee0493c7dcf6697200b85b5b91"
VIT_FILE = "lvface_b_glint360k.onnx"
VIT_URL = "https://huggingface.co/bytedance-research/LVFace/resolve/main/LVFace-B_Glint360K/LVFace-B_Glint360K.onnx"
VIT_SHA256 = "9d834ed8e927fd35b9123b2bf97c40aad05785b1f9ecfb1c4c1f6242d38d1382"
IR_FILE = "adaface_ir101_webface12m.safetensors"
IR_URL = "https://huggingface.co/minchul/cvlface_adaface_ir101_webface12m/resolve/main/model.safetensors"
IR_SHA256 = "2ea535a43877bd3de8091903935c783ce335be66a9f8917fae9a7a18ae4bbf56"

SIDES = (1280, 480)  # the long edges faces are looked for at: small ones, and ones that fill the frame
SCORE = 0.4  # low, as a face that is none is easier to put right than one never found
OVERLAP = 0.4
LEAST = 16  # pixels of the 1536 across; smaller has nothing to go by
WORKERS = 6
BATCH = 24  # photographs to a commit
CROP = 144
SIZE = 512  # of each network's vector
PROGRESS_SECONDS = 30

GROUPED = 0.38  # the mean likeness at which two groups of faces are one person
CLEAR = 14.0  # the least `clear` a face needs to found a group, and...
FACE = 0.6  # ...the least the detector was sure of it: under that are hats, leaves and backs of heads
JOINS = 0.33
LIKELY = 0.30  # enough to be taken for somebody named
OFTEN = 4  # photographs of a passer-by there would hardly be
TOGETHER = 2  # in this many photographs with somebody, a group is not them
NEAREST = 3  # how many of a person's faces have to look like it
HOUR = 3600  # how far apart in seconds clothes are compared
DRESSED = -1.0  # the least log-odds that two bodies are one person
BY_CLOTHES = 0.2  # how sure that ever makes it: always one to look over

# Where the eyes, nose and mouth corners belong in the 112px square both networks were taught on.
_PLACES = np.array([[38.2946, 51.6963], [73.5318, 51.5014], [56.0252, 71.7366],
                    [41.5493, 92.3655], [70.7299, 92.2041]], np.float32)

_WANTED = """
SELECT DISTINCT p.rep_sha256 FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256
WHERE f.kind IS NOT 'video' AND p.rep_sha256 NOT IN (SELECT sha256 FROM face_seen WHERE version = ?)
ORDER BY 1
"""


class Found(NamedTuple):
    """One face: its box as shares of the frame, how sure, and the pictures made of it."""

    box: tuple[float, float, float, float]
    score: float
    square: np.ndarray  # 112px RGB, turned upright, for the networks
    crop: bytes  # WebP, for the website


def spot(box) -> int:
    """The face's name within its photograph. See migration 025."""
    x, y, w, h = box
    return round(1000 * min(max(x + w / 2, 0), 1)) * 1001 + round(1000 * min(max(y + h / 2, 0), 1))


def likeness(one: np.ndarray, other: np.ndarray) -> np.ndarray:
    return one @ other.T / 2


# --- the networks -------------------------------------------------------------


def _weights(name: str, url: str, sha256: str) -> Path:
    import torch

    path = Path(torch.hub.get_dir()) / "checkpoints" / name
    if not path.is_file():
        path.parent.mkdir(parents=True, exist_ok=True)
        torch.hub.download_url_to_file(url, str(path), hash_prefix=sha256)
    return path


def _session(path: Path, threads: int):
    import onnxruntime

    options = onnxruntime.SessionOptions()
    options.intra_op_num_threads = threads
    options.log_severity_level = 3
    return onnxruntime.InferenceSession(str(path), options, providers=["CPUExecutionProvider"])


def boxes_of(outputs: list[np.ndarray], height: int, width: int) -> np.ndarray:
    """SCRFD's nine outputs as rows of score, x0, y0, x1, y1 and five points, in pixels."""
    rows = []
    for at, stride in enumerate((8, 16, 32)):
        score = outputs[at].reshape(-1)
        keep = score > SCORE
        ys, xs = np.mgrid[:height // stride, :width // stride]
        middle = np.stack([xs, ys], -1).reshape(-1, 2).repeat(2, axis=0)[keep].astype(np.float32) * stride
        edge = outputs[at + 3].reshape(-1, 4)[keep] * stride
        points = outputs[at + 6].reshape(-1, 5, 2)[keep] * stride + middle[:, None]
        rows.append(np.column_stack([
            score[keep], middle - edge[:, :2], middle + edge[:, 2:], points.reshape(-1, 10)]))
    return np.concatenate(rows)


def distinct(rows: np.ndarray) -> np.ndarray:
    """The rows left when every face is there once, the surest first."""
    rows = rows[np.argsort(-rows[:, 0], kind="stable")]
    kept: list[np.ndarray] = []
    for row in rows:
        for other in kept:
            wide = min(row[3], other[3]) - max(row[1], other[1])
            tall = min(row[4], other[4]) - max(row[2], other[2])
            if wide > 0 and tall > 0:
                both = wide * tall
                either = (row[3] - row[1]) * (row[4] - row[2]) + (other[3] - other[1]) * (other[4] - other[2]) - both
                if both > OVERLAP * either:
                    break
        else:
            kept.append(row)
    return np.array(kept, np.float32).reshape(-1, 15)


def picture(rgb: np.ndarray, across: float, down: float, side: float) -> bytes:
    """A square of the photograph about a point, for the website. It may run over the frame's edge."""
    import cv2

    shrink = CROP / side
    move = np.array([[1, 0, side / 2 - across], [0, 1, side / 2 - down]]) * shrink
    crop = cv2.warpAffine(
        rgb, move, (CROP, CROP), flags=cv2.INTER_AREA if shrink < 1 else cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE)
    return cv2.imencode(".webp", crop[:, :, ::-1], [cv2.IMWRITE_WEBP_QUALITY, 80])[1].tobytes()


def cut(rgb: np.ndarray, row: np.ndarray) -> Found | None:
    import cv2

    height, width = rgb.shape[:2]
    x0, y0, x1, y1 = (float(v) for v in row[1:5])
    if min(x1 - x0, y1 - y0) < LEAST:
        return None
    turn = cv2.estimateAffinePartial2D(row[5:].reshape(5, 2), _PLACES, method=cv2.LMEDS)[0]
    if turn is None:
        return None
    side = 1.7 * max(x1 - x0, y1 - y0)  # the whole head and a little round it
    return Found(
        (x0 / width, y0 / height, (x1 - x0) / width, (y1 - y0) / height), float(row[0]),
        cv2.warpAffine(rgb, turn, (112, 112), flags=cv2.INTER_LINEAR),
        picture(rgb, (x0 + x1) / 2, (y0 + y1) / 2 - 0.06 * side, side))


def load_finder() -> Callable[[np.ndarray], list[Found]]:
    """An RGB frame to its faces. Safe to call from several threads."""
    import cv2

    session = _session(_weights(FINDER_FILE, FINDER_URL, FINDER_SHA256), 2)
    name = session.get_inputs()[0].name

    def find(rgb: np.ndarray) -> list[Found]:
        seen = []
        for side in SIDES:
            scale = min(1.0, side / max(rgb.shape[:2]))
            size = (max(1, round(rgb.shape[1] * scale)), max(1, round(rgb.shape[0] * scale)))
            small = cv2.resize(rgb, size, interpolation=cv2.INTER_AREA)
            tall, wide = -(-size[1] // 32) * 32, -(-size[0] // 32) * 32
            frame = np.zeros((tall, wide, 3), np.float32)
            frame[:size[1], :size[0]] = small
            outputs = session.run(None, {name: ((frame - 127.5) / 128).transpose(2, 0, 1)[None]})
            rows = boxes_of(outputs, tall, wide)
            rows[:, 1:] /= scale
            seen.append(rows)
        faces = (cut(rgb, row) for row in distinct(np.concatenate(seen)))
        return [face for face in faces if face is not None]

    return find


def tensors(path: Path) -> dict:
    """A safetensors file: a length, a JSON header, and the numbers."""
    import torch

    raw = path.read_bytes()
    start = 8 + int.from_bytes(raw[:8], "little")
    out = {}
    for name, about in json.loads(raw[8:start]).items():
        if name == "__metadata__":
            continue
        first, last = about["data_offsets"]
        kind = {"F32": np.float32, "F16": np.float16, "I64": np.int64}[about["dtype"]]
        numbers = np.frombuffer(raw[start + first:start + last], kind).reshape(about["shape"])
        out[name] = torch.from_numpy(numbers.copy())
    return out


def _ir101():
    """AdaFace's IR-101, laid out as its weights are named."""
    from torch import nn

    class Unit(nn.Module):
        def __init__(self, came: int, goes: int, stride: int) -> None:
            super().__init__()
            self.shortcut_layer = nn.MaxPool2d(1, stride) if came == goes else nn.Sequential(
                nn.Conv2d(came, goes, 1, stride, bias=False), nn.BatchNorm2d(goes))
            self.res_layer = nn.Sequential(
                nn.BatchNorm2d(came), nn.Conv2d(came, goes, 3, 1, 1, bias=False),
                nn.BatchNorm2d(goes), nn.PReLU(goes),
                nn.Conv2d(goes, goes, 3, stride, 1, bias=False), nn.BatchNorm2d(goes))

        def forward(self, x):
            return self.res_layer(x) + self.shortcut_layer(x)

    units, came = [], 64
    for goes, count in ((64, 3), (128, 13), (256, 30), (512, 3)):
        for at in range(count):
            units.append(Unit(came, goes, 1 if at else 2))
            came = goes
    return nn.ModuleDict({
        "input_layer": nn.Sequential(nn.Conv2d(3, 64, 3, 1, 1, bias=False), nn.BatchNorm2d(64), nn.PReLU(64)),
        "body": nn.Sequential(*units),
        "output_layer": nn.Sequential(
            nn.BatchNorm2d(512), nn.Dropout(0.4), nn.Flatten(), nn.Linear(512 * 7 * 7, SIZE),
            nn.BatchNorm1d(SIZE, affine=False)),
    })


def load_describer() -> Callable[[np.ndarray], tuple[np.ndarray, np.ndarray]]:
    """Upright 112px RGB faces to their vectors, and to how clear each is.

    AdaFace was taught to give a poor picture of a face a short vector, so its length says how
    much there was to go by. Each face is looked at as it is and mirrored."""
    import torch

    vit = _session(_weights(VIT_FILE, VIT_URL, VIT_SHA256), WORKERS)
    vit_input = vit.get_inputs()[0].name
    room = torch.cuda.is_available() and torch.cuda.mem_get_info()[0] > looks.CUDA_FREE_BYTES
    device = "cuda" if room else "cpu"
    layers = _ir101()
    weights = tensors(_weights(IR_FILE, IR_URL, IR_SHA256))
    before = next(name for name in weights if name.endswith("input_layer.0.weight")).removesuffix("input_layer.0.weight")
    layers.load_state_dict({name.removeprefix(before): tensor for name, tensor in weights.items()
                            if name.startswith(before)})
    network = torch.nn.Sequential(layers["input_layer"], layers["body"], layers["output_layer"]).eval().to(device)

    def by_ir(faces: np.ndarray) -> np.ndarray:
        with torch.inference_mode():
            return network(torch.from_numpy(faces).to(device)).float().cpu().numpy()

    def describe(squares: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
        faces = (squares.astype(np.float32) / 127.5 - 1).transpose(0, 3, 1, 2)
        both = [np.ascontiguousarray(faces), np.ascontiguousarray(faces[:, :, :, ::-1])]
        parts = [sum(vit.run(None, {vit_input: one})[0] for one in both), sum(by_ir(one) for one in both)]
        lengths = [np.linalg.norm(part, axis=1, keepdims=True) for part in parts]
        return np.concatenate([part / length for part, length in zip(parts, lengths)], axis=1), lengths[1][:, 0] / 2

    return describe


# --- looking ------------------------------------------------------------------


def fill(
    conn: sqlite3.Connection, substrate_root: Path, *,
    finder: Callable[[], Callable] = load_finder, describer: Callable[[], Callable] = load_describer,
) -> int:
    """Look at every photograph not looked at yet. Commits as it goes."""
    todo = [row[0] for row in conn.execute(_WANTED, (VERSION,))]
    if not todo:
        return 0
    find, describe = finder(), None

    def one(sha256: str) -> list[Found] | None:
        rgb = looks._read(substrate_path(substrate_root, sha256))
        return None if rgb is None else find(rgb)

    started = said = time.perf_counter()
    with ThreadPoolExecutor(WORKERS) as pool:
        for start in range(0, len(todo), BATCH):
            names = todo[start:start + BATCH]
            seen = [(name, faces) for name, faces in zip(names, pool.map(one, names)) if faces is not None]
            faces = [(name, face) for name, found in seen for face in found]
            rows = []
            if faces:
                describe = describe or describer()
                vectors, clear = describe(np.stack([face.square for _, face in faces]))
                rows = [
                    (name, spot(face.box), *face.box, face.score, float(much), vector.astype("<f2").tobytes(), face.crop)
                    for (name, face), vector, much in zip(faces, vectors, clear)]
            conn.execute("BEGIN")
            conn.executemany("DELETE FROM face WHERE sha256 = ? AND animal IS NULL", [(name,) for name, _ in seen])
            conn.executemany(
                "INSERT OR IGNORE INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop) "
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", rows)
            conn.executemany("INSERT OR REPLACE INTO face_seen VALUES (?, ?)", [(name, VERSION) for name, _ in seen])
            conn.execute("COMMIT")
            now, done = time.perf_counter(), start + len(names)
            if now - said > PROGRESS_SECONDS:
                said = now
                left = (len(todo) - done) * (now - started) / done / 60
                print(f"  looked for faces in {done:,}/{len(todo):,}, {left:.0f} min left", flush=True)
    return len(todo)


def _bodies(conn: sqlite3.Connection) -> dict[str, np.ndarray]:
    """Everybody the photographs looked at are of, once each."""
    out = {}
    for sha256, found in conn.execute(
        "SELECT w.sha256, w.found FROM people AS w JOIN face_seen AS s ON s.sha256 = w.sha256 WHERE length(w.found) > 0"
    ):
        bodies = stacks.once(people.unpack(found))
        bodies = bodies[stacks.is_subject(bodies)]
        if len(bodies):
            out[sha256] = bodies
    return out


def _box(body: np.ndarray) -> tuple[float, float, float, float]:
    return tuple(float(body[side]) for side in "xywh")


def _whose(bodies: np.ndarray, faces: list[tuple[int, tuple]], backs: dict[int, int]) -> list[int | None]:
    """The row in `face` each body has: its face's, or its own by its spot, or none yet."""
    corners = np.stack([bodies["x"], bodies["y"], bodies["x"] + bodies["w"], bodies["y"] + bodies["h"]], 1)
    pairs = people.pair_faces(corners, np.array([box for _, box in faces]).reshape(-1, 4))
    return [faces[pairs[at]][0] if at in pairs else backs.get(spot(_box(body))) for at, body in enumerate(bodies)]


def _rows(conn: sqlite3.Connection) -> tuple[dict, dict]:
    """By photograph, every face with its box, and every body without one by its spot."""
    faces, backs = {}, {}
    for face, sha256, place, bare, *box in conn.execute(
        "SELECT id, sha256, spot, length(vector) = 0, x, y, w, h FROM face WHERE animal IS NULL"
    ):
        if bare:
            backs.setdefault(sha256, {})[place] = face
        else:
            faces.setdefault(sha256, []).append((face, tuple(box)))
    return faces, backs


def fill_backs(conn: sqlite3.Connection, substrate_root: Path) -> int:
    """Keep a row for everybody a photograph is of whose face was not found."""
    faces, backs = _rows(conn)
    todo = []
    for sha256, bodies in _bodies(conn).items():
        rows = _whose(bodies, faces.get(sha256, []), backs.get(sha256, {}))
        if missing := [body for body, row in zip(bodies, rows) if row is None]:
            todo.append((sha256, missing))

    def draw(one: tuple[str, list]) -> list[tuple]:
        sha256, missing = one
        rgb = looks._read(substrate_path(substrate_root, sha256))
        if rgb is None:
            return []
        height, width = rgb.shape[:2]
        out = []
        for body in missing:
            x, y, w, h = _box(body)
            side = max(w * width, 0.45 * h * height, 1.0)  # the head and shoulders
            crop = picture(rgb, (x + w / 2) * width, y * height + 0.45 * side, side)
            out.append((sha256, spot((x, y, w, h)), x, y, w, h, float(body["score"]), crop))
        return out

    with ThreadPoolExecutor(WORKERS) as pool:
        for start in range(0, len(todo), 10 * BATCH):
            rows = [row for found in pool.map(draw, todo[start:start + 10 * BATCH]) for row in found]
            conn.execute("BEGIN")
            conn.executemany(
                "INSERT OR IGNORE INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop) "
                "VALUES (?, ?, ?, ?, ?, ?, ?, 0, x'', ?)", rows)
            conn.execute("COMMIT")
    return len(todo)


# --- grouping -----------------------------------------------------------------


def group(
    vectors: np.ndarray, plain: np.ndarray, grouped: float = GROUPED, joins: float = JOINS, mostly: float = 0.5,
) -> np.ndarray:
    """A number for each face, the same for one person's; -1 for one that is like nobody.

    The plain ones are joined while two groups are on average alike. The vague ones look like
    each other more than like anybody, so each only joins the group it is nearest, and a group
    of which less than `mostly` is plain is of nobody."""
    from scipy.cluster.hierarchy import fcluster, linkage

    labels = np.full(len(vectors), -1)
    good = np.flatnonzero(plain)
    if not len(good):
        return labels
    labels[good] = 0
    if len(good) > 1:
        far = np.maximum(1 - likeness(vectors[good], vectors[good]), 0)  # rounding puts copies past 1
        joined = linkage(far[np.triu_indices(len(good), 1)], "average")
        labels[good] = fcluster(joined, 1 - grouped, "distance") - 1
    middles = np.stack([
        vectors[good][labels[good] == name].mean(0) for name in range(labels.max() + 1)])
    vague = np.flatnonzero(~plain)
    if len(vague):
        alike = likeness(vectors[vague], middles)
        near = alike.argmax(1)
        close = alike[np.arange(len(vague)), near] >= joins
        labels[vague[close]] = near[close]
        count = np.bincount(labels[labels >= 0])
        labels[np.isin(labels, np.flatnonzero(np.bincount(labels[good], minlength=len(count)) < mostly * count))] = -1
    return labels


def _faces(conn: sqlite3.Connection) -> tuple[np.ndarray, list[tuple[str, int]], np.ndarray, np.ndarray]:
    """Every face's id, its name, whether it is plain enough to found a group, and its vectors."""
    rows = conn.execute(
        "SELECT id, sha256, spot, clear >= ? AND score >= ?, vector FROM face WHERE length(vector) > 0 AND animal IS NULL "
        "ORDER BY id",
        (CLEAR, FACE)).fetchall()
    vectors = np.frombuffer(b"".join(row[4] for row in rows), "<f2").reshape(-1, 2 * SIZE).astype(np.float32)
    return np.array([row[0] for row in rows], int), [row[1:3] for row in rows], np.array([row[3] for row in rows], bool), vectors


def regroup(conn: sqlite3.Connection) -> int:
    """Put every face in a group again. The groups are named by their first face."""
    ids, _, plain, vectors = _faces(conn)
    if not len(ids):
        return 0
    return keep_groups(conn, ids, group(vectors, plain))


def keep_groups(conn: sqlite3.Connection, ids: np.ndarray, labels: np.ndarray) -> int:
    first: dict[int, int] = {}
    for label, face in zip(labels.tolist(), ids.tolist()):
        first.setdefault(label, face)
    conn.execute("BEGIN")
    conn.executemany("UPDATE face SET grp = ? WHERE id = ?", [
        (None if label < 0 else first[label], face) for label, face in zip(labels.tolist(), ids.tolist())])
    conn.execute("COMMIT")
    return len(first) - (-1 in first)


# --- matching -----------------------------------------------------------------


def nearest(vectors: np.ndarray, known: np.ndarray) -> np.ndarray:
    """How alike each face is to somebody, by the few of their known faces it is most like."""
    alike = likeness(vectors, known)
    count = min(NEAREST, len(known))
    return np.partition(alike, len(known) - count, axis=1)[:, -count:].mean(1)


def said_of(conn: sqlite3.Connection) -> dict[tuple[str, int], int | None]:
    return {(sha256, place): person for sha256, place, person in
            conn.execute("SELECT sha256, spot, person FROM state.face_said")}


def matched(
    conn: sqlite3.Connection, ids: np.ndarray, names: list[tuple[str, int]], plain: np.ndarray, vectors: np.ndarray,
    said: dict[tuple[str, int], int | None], least: float,
) -> dict[int, tuple[int, float]]:
    """Every face nobody spoke for that is at least that much like somebody named: whose, and how alike.

    A photograph has one of each person, so of two faces taken for somebody the likelier is
    theirs. Nor is a group that keeps being photographed with somebody them, however alike, so
    its faces go to them only when they are more like them than like each other. A face the
    owner said is not somebody is never given to them."""
    at = {name: index for index, name in enumerate(names)}
    people = [row[0] for row in conn.execute("SELECT id FROM state.person ORDER BY id")]
    scores = np.full((len(ids), len(people)), -1.0, np.float32)
    grps = dict(conn.execute("SELECT id, grp FROM face WHERE grp IS NOT NULL"))
    grouped: dict[int, list[int]] = {}
    for row, face in enumerate(ids.tolist()):
        if face in grps:
            grouped.setdefault(grps[face], []).append(row)
    answered = {grps.get(int(ids[at[name]])) for name in said if name in at}
    unnamed = {grp: rows for grp, rows in grouped.items() if len(rows) > 1 and grp not in answered}
    held: set[tuple[str, int]] = set()  # who the owner has already pointed to in a photograph, or said is not in it
    for column, person in enumerate(people):
        known = [at[name] for name, who in said.items() if who == person and name in at]
        held |= {(names[index][0], column) for index in known}
        if known:
            # A vague face looks like every other vague one, so it is an example only for want of better.
            scores[:, column] = nearest(vectors, vectors[[row for row in known if plain[row]] or known])
            theirs = {grps.get(int(ids[row])) for row in known} - {None}
            where = {names[row][0] for row in [*known, *(one for grp in theirs for one in grouped[grp])]}
            for rows in unnamed.values():
                if len(where & {names[row][0] for row in rows}) >= TOGETHER:
                    rows = np.array(rows)
                    alike = likeness(vectors[rows], vectors[rows])
                    np.fill_diagonal(alike, -1)
                    few = min(NEAREST, len(rows) - 1)
                    own = np.partition(alike, len(rows) - few, axis=1)[:, -few:].mean(1)
                    scores[rows[own >= scores[rows, column]], column] = -1
    for sha, place, person in conn.execute("SELECT sha256, spot, person FROM state.face_not"):
        if (sha, place) in at and person in people:
            scores[at[sha, place], people.index(person)] = -1
    held |= {(sha, people.index(person)) for sha, person in absent(conn) if person in people}
    answers: dict[int, tuple[int, float]] = {}
    likely = np.argwhere(scores >= least)
    for row, column in likely[np.argsort(-scores[likely[:, 0], likely[:, 1]], kind="stable")].tolist():
        sha = names[row][0]
        if row in answers or names[row] in said or (sha, column) in held:
            continue
        held.add((sha, column))
        answers[row] = (people[column], float(scores[row, column]))
    return {int(ids[row]): answer for row, answer in answers.items()}


def match(conn: sqlite3.Connection) -> int:
    """Give everybody nobody spoke for to the named person they are most like, if any."""
    said = said_of(conn)
    named = matched(conn, *_faces(conn), said, LIKELY)
    friends = _friends(conn)
    known = set()
    for face, answer in dress(conn, named, said).items():
        if answer[0] is None:
            known.add(face)  # like one of a group nobody has named
        else:
            named[face] = answer
    conn.execute("BEGIN")
    conn.executemany("UPDATE face SET person = ?, sure = ?, friend = ? WHERE id = ?", [
        (*named.get(face, (None, None)), int(grp in friends or face in known), face)
        for face, grp in conn.execute("SELECT id, grp FROM face WHERE animal IS NULL").fetchall()])
    conn.execute("COMMIT")
    return len(named)


def dress(
    conn: sqlite3.Connection, named: dict[int, tuple[int, float]], said: dict[tuple[str, int], int | None],
) -> dict[int, tuple[int | None, float]]:
    """Who the people without much of a face are, by their build and clothes: a person, or None
    where it is somebody unnamed who seems known.

    Everybody seen within the hour is a candidate, named or not, so a stranger there is not
    taken for a friend for want of anybody else. Nobody is in one photograph twice."""
    faces, backs = _rows(conn)
    about = {row[0]: row[1:] for row in conn.execute(
        "SELECT id, sha256, spot, grp, clear >= ? AND score >= ? FROM face WHERE animal IS NULL", (CLEAR, FACE))}
    size: dict[int, int] = {}
    for _, _, grp, _ in about.values():
        size[grp] = size.get(grp, 0) + 1
    friends = _friends(conn)
    denied = set(conn.execute("SELECT sha256, spot, person FROM state.face_not"))
    when = {sha256: stacks.taken(key, source) for sha256, key, source in conn.execute(
        "SELECT p.rep_sha256, p.sort_key, f.taken_src FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256")}

    # Each body: its row, and who it is known to be -- a person, a group, or not yet.
    bodies, rows, times, whose = [], [], [], []
    present: dict[str, set] = {}
    for sha256, found in _bodies(conn).items():
        at = when.get(sha256, float("nan"))
        if at != at:
            continue
        for face, body in zip(_whose(found, faces.get(sha256, []), backs.get(sha256, {})), found):
            if face is None:
                continue
            _, place, grp, plain = about[face]
            if (sha256, place) in said:
                who = ("person", said[sha256, place]) if said[sha256, place] is not None else ("nobody", face)
            elif face in named:
                who = ("person", named[face][0])
            elif grp is not None and plain and size[grp] > 1:
                who = ("group", grp)
            else:
                who = None
            bodies.append(body)
            rows.append(face)
            times.append(at)
            whose.append(who)
    if not bodies:
        return {}
    for sha256, person in absent(conn):  # as if they were there already
        present.setdefault(sha256, set()).add(("person", person))
    for (sha256, _), person in said.items():
        present.setdefault(sha256, set()).add(("person", person))
    for face, (person, _) in named.items():
        present.setdefault(about[face][0], set()).add(("person", person))
    for face, who in zip(rows, whose):
        if who:
            present.setdefault(about[face][0], set()).add(who)

    order = np.argsort(np.array(times), kind="stable")
    times = np.array(times)[order]
    seen = np.array(bodies, people.FOUND)[order]
    build, clothes = seen["body"].astype(np.float32), seen["clothes"].astype(np.float32)
    rows, whose = [rows[i] for i in order], [whose[i] for i in order]
    guesses = []
    for i, who in enumerate(whose):
        if who:
            continue
        sha256, place = about[rows[i]][:2]
        first, last = np.searchsorted(times, [times[i] - HOUR, times[i] + HOUR + 1])
        near = [j for j in range(first, last) if whose[j] and whose[j] not in present.get(sha256, ())]
        odds = (stacks.PERSON_BIAS + stacks.PERSON["body"] * (build[near] @ build[i])
                + stacks.PERSON["clothes"] * (clothes[near] @ clothes[i]))
        by: dict[tuple, list[float]] = {}
        for j, value in zip(near, odds.tolist()):
            by.setdefault(whose[j], []).append(value)
        for other, values in by.items():
            score = float(np.mean(sorted(values)[-NEAREST:]))
            if score >= DRESSED and (other[0] != "person" or (sha256, place, other[1]) not in denied):
                guesses.append((score, rows[i], other))
    out: dict[int, tuple[int | None, float]] = {}
    settled = set()
    for score, face, who in sorted(guesses, key=lambda guess: -guess[0]):
        here = present.setdefault(about[face][0], set())
        if face in settled or who in here:
            continue
        settled.add(face)
        here.add(who)
        if who[0] == "person":
            out[face] = (who[1], BY_CLOTHES / (1 + float(np.exp(-score))))
        elif who[0] == "group" and who[1] in friends:
            out[face] = (None, 0.0)
    return out


def _friends(conn: sqlite3.Connection) -> set[int]:
    """The groups that look like somebody the owner knows: any face of it was called a friend,
    or, where nobody was called a stranger, it was seen on two days or in `OFTEN` photographs."""
    rows = conn.execute("""
        SELECT f.grp, sum(s.friend = 1), sum(s.friend = 0), count(DISTINCT substr(p.sort_key, 1, 10)),
               count(DISTINCT f.sha256)
        FROM face AS f
        LEFT JOIN state.face_friend AS s ON s.sha256 = f.sha256 AND s.spot = f.spot
        LEFT JOIN photo AS p ON p.rep_sha256 = f.sha256
        WHERE f.grp IS NOT NULL GROUP BY f.grp""")
    return {grp for grp, friend, stranger, days, photos in rows
            if friend or (not stranger and (days > 1 or photos >= OFTEN))}


def known(conn: sqlite3.Connection) -> dict[str, np.ndarray]:
    """Whether the owner knows each body `stacks.once` keeps of each photograph looked at, and who it is.

    `(FRIEND, STRANGER or UNSURE, name)`: the name is a person, or minus a group, or 0 for neither.
    Somebody is known who has a name, or whose group the owner called a friend. Only having been seen
    often is not enough: of twenty the owner looked at, six were nobody they knew. A stranger has a plain
    face that nobody seems to know, or the owner said they are nobody to be named."""
    likely, said = _friends(conn), said_of(conn)
    friends = {grp for grp, in conn.execute(
        "SELECT DISTINCT f.grp FROM face AS f JOIN state.face_friend AS s ON s.sha256 = f.sha256 AND s.spot = f.spot "
        "WHERE s.friend = 1 AND f.grp IS NOT NULL")}
    named = {face: person for face, _, animal, person, *_ in conn.execute(names.WHOSE) if animal is None}
    about = {row[0]: row[1:] for row in conn.execute(
        "SELECT id, sha256, spot, grp, friend, clear >= ? AND score >= ? FROM face WHERE animal IS NULL",
        (CLEAR, FACE))}
    faces, backs = _rows(conn)
    out = {}
    for sha256, found in conn.execute(
        "SELECT w.sha256, w.found FROM people AS w JOIN face_seen AS s ON s.sha256 = w.sha256"
    ):
        rows = []
        bodies = stacks.once(people.unpack(found))
        for face in _whose(bodies, faces.get(sha256, []), backs.get(sha256, {})) if len(bodies) else ():
            _, place, grp, friend, plain = about.get(face, (None,) * 5)
            name = -grp if grp is not None and plain else 0
            if face in named:
                rows.append((stacks.FRIEND, named[face]))
            elif said.get((sha256, place), 0) is None:
                rows.append((stacks.STRANGER, name))
            elif grp in friends:
                rows.append((stacks.FRIEND, name))
            else:
                stranger = plain and grp is not None and not friend and grp not in likely
                rows.append((stacks.STRANGER if stranger else stacks.UNSURE, name))
        out[sha256] = np.array(rows, int).reshape(-1, 2)
    return out


def run(conn: sqlite3.Connection, substrate_root: Path, **models) -> tuple[int, int, int]:
    """Look at the new photographs, group every face and match them to whoever is named."""
    looked = fill(conn, substrate_root, **models)
    fill_backs(conn, substrate_root)
    return looked, regroup(conn), match(conn)


def everything(conn: sqlite3.Connection, substrate_root: Path) -> None:
    """The people and then the pets, saying what was found."""
    from photolib import pets

    for what, module in (("faces", sys.modules[__name__]), ("pets", pets)):
        looked, groups, named = module.run(conn, substrate_root)
        print(f"looked for {what} in {looked:,} new photographs; {groups:,} groups, {named:,} taken for somebody named",
              flush=True)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python -m photolib.faces", description=__doc__.split("\n")[0])
    parser.add_argument("what", nargs="?", choices=("all", "match"), default="all")
    args = parser.parse_args(argv)
    config = load()
    conn = db.connect(config.catalog_db, config.state_db, busy_timeout_ms=60_000)
    try:
        if args.what == "all":
            everything(conn, config.substrate_root)
        else:
            from photolib import pets

            print(f"{match(conn) + pets.match(conn):,} faces and pets taken for somebody named")
        return 0
    finally:
        conn.close()


if __name__ == "__main__":
    sys.exit(main())
