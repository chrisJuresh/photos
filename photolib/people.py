"""Finds the people in each photograph, so that a stack is always of the same ones.

One `people` row per photograph: every body tall enough to matter, with what tells one
person from another within a few minutes (the face, the build and pose, the clothes).
Nobody is named, and nothing is matched across the library: `photolib.stacks` compares
the people of one stack and nothing else.

Reads the 1536px substrates and the catalog, never the vault. Resumable, and only new
photographs take any time. `photolib.stacks` runs it; it has no command of its own.
"""

from __future__ import annotations

import sqlite3
import time
from collections.abc import Callable, Iterable
from pathlib import Path

import numpy as np

from photolib import looks
from photolib.config import substrate_path

VERSION = 1
BODY_FILE = "fasterrcnn_resnet50_fpn_v2_coco-dd69338a.pth"
FACE_FILE = "47534e2_face_recognition_sface_2021dec.onnx"
FACE_MODEL = "https://github.com/opencv/opencv_zoo/raw/47534e2/models/face_recognition_sface/face_recognition_sface_2021dec.onnx"
FACE_SHA256 = "0ba9fbfa01b5270c96627c4ef784da859931e02f04419c829e83484087c34e79"

SIDE = 640  # the long edge bodies are looked for at
FACE_SIDE = 1024
BODY_SCORE = 0.4
FACE_SCORE = 0.7
TALL = 0.15  # of the frame's height; anyone smaller is scenery and is not kept
PERSON = 1  # of the detector's categories
BATCH = 16
PROGRESS_SECONDS = 30

# Every length is a share of the frame's. `face` is its height, 0 with none.
FOUND = np.dtype([
    ("x", "<f4"), ("y", "<f4"), ("w", "<f4"), ("h", "<f4"), ("score", "<f4"), ("face", "<f4"),
    ("body", "<f2", (384,)), ("features", "<f2", (128,)), ("clothes", "<f2", (256,)),
])

_WANTED = """
SELECT DISTINCT p.rep_sha256 FROM photo AS p JOIN look AS l ON l.sha256 = p.rep_sha256
WHERE p.rep_sha256 NOT IN (SELECT sha256 FROM people WHERE version = ?) ORDER BY 1
"""


def unpack(blob: bytes | None) -> np.ndarray:
    return np.frombuffer(blob or b"", FOUND)


def unit(vector: np.ndarray) -> np.ndarray:
    return vector / max(float(np.linalg.norm(vector)), 1e-9)


def clothes(crop: np.ndarray) -> np.ndarray:
    """The colours of the middle of a body, as a square-rooted Lab histogram."""
    import cv2

    side = crop.shape[0]
    middle = crop[side // 11:side * 5 // 7, side * 2 // 9:side * 7 // 9]
    lab = cv2.cvtColor(np.ascontiguousarray(middle), cv2.COLOR_RGB2LAB).reshape(-1, 3)
    counts = np.histogramdd(lab, bins=(4, 8, 8), range=((0, 256), (78, 178), (78, 178)))[0]
    return np.sqrt(counts.ravel() / max(counts.sum(), 1))


def pair_faces(bodies: np.ndarray, faces: np.ndarray) -> dict[int, int]:
    """`{body: face}`, each face given to one body: the smallest whose top half holds it."""
    owner: dict[int, int] = {}
    for index in np.argsort(-faces[:, 3]) if len(faces) else []:
        x, y = faces[index, 0] + faces[index, 2] / 2, faces[index, 1] + faces[index, 3] / 2
        holds = [
            body for body, (left, top, right, bottom) in enumerate(bodies)
            if body not in owner and left <= x <= right and top <= y <= top + 0.6 * (bottom - top)
        ]
        if holds:
            owner[min(holds, key=lambda b: np.prod(bodies[b, 2:] - bodies[b, :2]))] = int(index)
    return owner


def face_model() -> Path:
    import torch

    path = Path(torch.hub.get_dir()) / "checkpoints" / FACE_FILE
    if not path.is_file():
        path.parent.mkdir(parents=True, exist_ok=True)
        torch.hub.download_url_to_file(FACE_MODEL, str(path), hash_prefix=FACE_SHA256)
    return path


def load_finder() -> Callable[[np.ndarray], np.ndarray]:
    """An RGB frame to its people, as `FOUND` rows, the largest first."""
    import cv2
    import torch
    from PIL import Image
    from torchvision.models.detection import (
        FasterRCNN_ResNet50_FPN_V2_Weights,
        fasterrcnn_resnet50_fpn_v2,
    )

    room = torch.cuda.is_available() and torch.cuda.mem_get_info()[0] > looks.CUDA_FREE_BYTES
    device = "cuda" if room else "cpu"
    detect = fasterrcnn_resnet50_fpn_v2(
        weights=FasterRCNN_ResNet50_FPN_V2_Weights.COCO_V1, progress=False,
        box_score_thresh=BODY_SCORE, min_size=SIDE * 3 // 4, max_size=SIDE,
        rpn_post_nms_top_n_test=100,
    ).eval().to(device)
    encode = looks.load_encoder()
    find_faces = cv2.FaceDetectorYN.create(str(looks.face_model()), "", (320, 320), FACE_SCORE)
    describe_face = cv2.FaceRecognizerSF.create(str(face_model()), "")

    def shrunk(image: Image.Image, side: int) -> np.ndarray:
        small = image.copy()
        small.thumbnail((side, side), Image.BICUBIC)
        return np.array(small)

    def find(rgb: np.ndarray) -> np.ndarray:
        image = Image.fromarray(rgb)
        width, height = image.size
        small = shrunk(image, SIDE)
        with torch.inference_mode():
            planes = torch.from_numpy(small).to(device).permute(2, 0, 1).float() / 255
            seen = {k: v.cpu().numpy() for k, v in detect([planes])[0].items()}
        boxes = seen["boxes"] * np.tile([width / small.shape[1], height / small.shape[0]], 2)
        keep = (seen["labels"] == PERSON) & (boxes[:, 3] - boxes[:, 1] >= TALL * height)
        boxes, scores = boxes[keep], seen["scores"][keep]
        found = np.zeros(len(boxes), FOUND)
        if not len(boxes):
            return found

        bgr = np.ascontiguousarray(shrunk(image, FACE_SIDE)[:, :, ::-1])
        scale = width / bgr.shape[1]
        find_faces.setInputSize((bgr.shape[1], bgr.shape[0]))
        rows = find_faces.detect(bgr)[1]
        rows = np.empty((0, 15), "f4") if rows is None else rows
        crops = [np.asarray(image.crop(tuple(int(v) for v in box)).resize((224, 224), Image.BICUBIC))
                 for box in boxes]
        found["x"], found["y"] = boxes[:, 0] / width, boxes[:, 1] / height
        found["w"] = (boxes[:, 2] - boxes[:, 0]) / width
        found["h"] = (boxes[:, 3] - boxes[:, 1]) / height
        found["score"] = scores
        found["body"] = encode(np.stack([looks.preprocess(crop) for crop in crops]))
        found["clothes"] = [clothes(crop) for crop in crops]
        for body, face in pair_faces(boxes, rows[:, :4] * scale).items():
            found["face"][body] = rows[face, 3] / bgr.shape[0]
            found["features"][body] = unit(describe_face.feature(describe_face.alignCrop(bgr, rows[face]))[0])
        return found[np.argsort(-found["w"] * found["h"], kind="stable")]

    return find


def fill(
    conn: sqlite3.Connection,
    substrate_root: Path,
    *,
    finder: Callable[[], Callable] = load_finder,
    first: Iterable[str] = (),
) -> int:
    """Look at every described photograph that has no row yet. Commits as it goes.

    `first` are the ones to do before the rest.
    """
    todo = [row[0] for row in conn.execute(_WANTED, (VERSION,))]
    if not todo:
        return 0
    sooner = set(first)
    todo.sort(key=lambda sha256: sha256 not in sooner)
    find = finder()
    started = said = time.perf_counter()
    rows: list[tuple] = []
    for done, sha256 in enumerate(todo, 1):
        rgb = looks._read(substrate_path(substrate_root, sha256))
        if rgb is not None:
            rows.append((sha256, VERSION, find(rgb).tobytes()))
        if len(rows) >= BATCH or done == len(todo):
            conn.execute("BEGIN")
            conn.executemany("INSERT INTO people (sha256, version, found) VALUES (?, ?, ?) ON CONFLICT(sha256) "
                "DO UPDATE SET version = excluded.version, found = excluded.found", rows)
            conn.execute("COMMIT")
            rows = []
        now = time.perf_counter()
        if now - said > PROGRESS_SECONDS:
            said = now
            left = (len(todo) - done) * (now - started) / done / 60
            print(f"  looked for people in {done:,}/{len(todo):,}, {left:.0f} min left", flush=True)
    return len(todo)
