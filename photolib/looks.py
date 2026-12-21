"""Describes every photograph once, for stacking: a DINOv2 vector (`fingerprint`)
and a row of colour, layout and quality measurements (`look`).

Reads the 1536px substrates and the catalog, never the vault. Resumable: only
photographs missing a row are touched, so after an import this is seconds.
`photolib.stacks` runs it first; it has no command of its own.
"""

from __future__ import annotations

import os
import sqlite3
import time
from collections.abc import Callable, Sequence
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

from photolib.config import substrate_path

MODEL = "dinov2_vits14"
MODEL_VERSION = "1"
VERSION = 1
SIDE = 224  # what the encoder sees: 16 patches of 14
BATCH = 32
MEAN = np.array([0.485, 0.456, 0.406], dtype=np.float32)
STD = np.array([0.229, 0.224, 0.225], dtype=np.float32)

FACE_MODEL = "https://github.com/opencv/opencv_zoo/raw/47534e2/models/face_detection_yunet/face_detection_yunet_2023mar.onnx"
FACE_FILE = "47534e2_face_detection_yunet_2023mar.onnx"
FACE_SHA256 = "8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4"
FACE_SHARE = 0.06  # of the frame's height; smaller is background
CUDA_FREE_BYTES = 3 << 30  # leave a card somebody else is using alone

_WANTED = """
SELECT DISTINCT p.rep_sha256 FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256
WHERE f.kind IS NOT 'video' AND p.rep_sha256 NOT IN ({done}) ORDER BY 1
"""
LOOK_COLUMNS = (
    "sha256", "version", "colour", "layout", "focus", "brightness", "contrast",
    "blown", "crushed", "vivid", "faces", "frontal", "face_focus",
)


def _detail(gray: np.ndarray) -> float:
    """Log detail in the sharpest tenth of the frame, relative to its contrast.

    The sharpest tenth and not the mean, because a portrait against a blurred
    background is in focus. Relative to contrast, because a darker exposure of the
    same scene is not a blurrier one.
    """
    import cv2

    edges = cv2.Laplacian(gray, cv2.CV_32F)
    h, w = edges.shape
    if min(h, w) < 16:
        return 0.0
    cells = cv2.resize(edges * edges, (12, 12), interpolation=cv2.INTER_AREA)
    return float(np.log((np.percentile(cells, 90) + 1e-6) / (gray.var() + 1e-4)))


def describe(rgb: np.ndarray, faces: Sequence[Sequence[float]] = ()) -> dict:
    """The `look` measurements of one 8-bit RGB frame.

    `faces` is YuNet's output scaled to this frame: x, y, w, h, then five landmark
    pairs (eyes, nose, mouth corners).
    """
    import cv2

    height, width = rgb.shape[:2]
    scale = 384 / max(height, width)
    small = cv2.resize(
        rgb, (max(16, round(width * scale)), max(16, round(height * scale))),
        interpolation=cv2.INTER_AREA,
    )
    lab = cv2.cvtColor(small, cv2.COLOR_RGB2LAB).astype(np.float32)
    luma, a, b = lab[..., 0] / 255, lab[..., 1], lab[..., 2]

    colour = np.histogram2d(a.ravel(), b.ravel(), bins=16, range=[[78, 178]] * 2)[0]
    colour = np.sqrt(colour / max(colour.sum(), 1))
    layout = cv2.resize(lab, (8, 8), interpolation=cv2.INTER_AREA)
    light = layout[..., 0]
    layout[..., 0] = (light - light.mean()) / (light.std() + 8)
    layout[..., 1:] = (layout[..., 1:] - 128) / 16

    gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY).astype(np.float32) / 255
    frontal, face_focus = [], []
    for face in faces:
        x, y, w, h = (int(round(v)) for v in face[:4])
        if h < FACE_SHARE * height or w <= 0:
            continue
        right_eye, left_eye, nose = face[4], face[6], face[8]
        span = abs(left_eye - right_eye)
        # Square on, the nose sits midway between the eyes and the eyes are wide apart.
        off = abs(nose - (left_eye + right_eye) / 2) / (span + 1e-3)
        frontal.append(max(0.0, 1 - 2 * off) * min(1.0, span / (0.35 * w)))
        crop = gray[max(y, 0):y + h, max(x, 0):x + w]
        if crop.size and min(crop.shape) >= 16:
            face_focus.append(_detail(cv2.resize(crop, (96, 96), interpolation=cv2.INTER_AREA)))
    return {
        "colour": colour.astype("<f2").tobytes(),
        "layout": layout.astype("<f2").tobytes(),
        "focus": _detail(gray),
        "brightness": float(luma.mean()),
        "contrast": float(luma.std()),
        "blown": float((luma > 0.98).mean()),
        "crushed": float((luma < 0.02).mean()),
        "vivid": float(np.hypot(a - 128, b - 128).mean() / 128),
        "faces": len(frontal),
        "frontal": float(np.mean(frontal)) if frontal else 0.0,
        "face_focus": float(np.mean(face_focus)) if face_focus else None,
    }


def preprocess(rgb: np.ndarray) -> np.ndarray:
    """A frame as the encoder wants it: 224x224, normalised, channels first."""
    from PIL import Image

    frame = Image.fromarray(rgb).resize((SIDE, SIDE), Image.BICUBIC)
    return ((np.asarray(frame, np.float32) / 255 - MEAN) / STD).transpose(2, 0, 1)


def load_encoder() -> Callable[[np.ndarray], np.ndarray]:
    """DINOv2 ViT-S/14 over a preprocessed batch, returning unit vectors."""
    import torch

    model = torch.hub.load("facebookresearch/dinov2", MODEL, verbose=False).eval()
    room = torch.cuda.is_available() and torch.cuda.mem_get_info()[0] > CUDA_FREE_BYTES
    device = "cuda" if room else "cpu"
    if device == "cpu":
        torch.set_num_threads(max(1, (os.cpu_count() or 4) // 4))
    model.to(device)

    def encode(batch: np.ndarray) -> np.ndarray:
        with torch.inference_mode():
            vectors = model(torch.from_numpy(batch).to(device)).float().cpu().numpy()
        return vectors / np.linalg.norm(vectors, axis=1, keepdims=True)

    return encode


def face_model() -> Path:
    """The face detector's weights, fetched once into torch.hub's cache."""
    import torch

    path = Path(torch.hub.get_dir()) / "checkpoints" / FACE_FILE
    if not path.is_file():
        path.parent.mkdir(parents=True, exist_ok=True)
        torch.hub.download_url_to_file(FACE_MODEL, str(path), hash_prefix=FACE_SHA256)
    return path


def load_faces() -> Callable[[np.ndarray], np.ndarray]:
    """YuNet over an RGB frame, one detector per thread."""
    import threading

    import cv2

    weights, local = str(face_model()), threading.local()

    def detect(rgb: np.ndarray) -> np.ndarray:
        if not hasattr(local, "net"):
            local.net = cv2.FaceDetectorYN.create(weights, "", (320, 320), 0.8)
        height, width = rgb.shape[:2]
        scale = min(1.0, 800 / max(height, width))
        size = (round(width * scale), round(height * scale))
        local.net.setInputSize(size)
        _, found = local.net.detect(
            cv2.cvtColor(cv2.resize(rgb, size, interpolation=cv2.INTER_AREA), cv2.COLOR_RGB2BGR)
        )
        return np.empty((0, 15)) if found is None else found[:, :14] / scale

    return detect


def _read(path: Path) -> np.ndarray | None:
    from PIL import Image

    try:
        with Image.open(path) as image:
            return np.asarray(image.convert("RGB"))
    except (OSError, ValueError):
        return None


def fill(
    conn: sqlite3.Connection,
    substrate_root: Path,
    *,
    encoder: Callable[[], Callable] = load_encoder,
    detector: Callable[[], Callable] = load_faces,
    workers: int = 4,
) -> dict:
    """Describe every photograph that is missing a row. Commits batch by batch."""
    looks = [r[0] for r in conn.execute(
        _WANTED.format(done="SELECT sha256 FROM look WHERE version = ?"), (VERSION,))]
    vectors = {r[0] for r in conn.execute(
        _WANTED.format(done="SELECT sha256 FROM fingerprint WHERE model = ? AND version = ?"),
        (MODEL, MODEL_VERSION))}
    look_todo = set(looks)
    todo = sorted(look_todo | vectors)
    unreadable: list[str] = []
    if not todo:
        return {"described": 0, "unreadable": unreadable}

    detect = detector() if look_todo else None
    encode = None

    def one(sha256: str):
        rgb = _read(substrate_path(substrate_root, sha256))
        if rgb is None:
            return sha256, None, None
        look = describe(rgb, detect(rgb)) if sha256 in look_todo else None
        return sha256, look, preprocess(rgb) if sha256 in vectors else None

    started = said = time.perf_counter()
    done = 0
    with ThreadPoolExecutor(workers) as pool:
        for start in range(0, len(todo), BATCH):
            results = list(pool.map(one, todo[start:start + BATCH]))
            unreadable += [s for s, look, frame in results if look is None and frame is None]
            frames = [(s, frame) for s, _, frame in results if frame is not None]
            embedded = []
            if frames:
                encode = encode or encoder()
                stacked = encode(np.stack([frame for _, frame in frames]))
                embedded = [
                    (MODEL, MODEL_VERSION, s, np.asarray(v, "<f4").tobytes())
                    for (s, _), v in zip(frames, stacked)
                ]
            conn.execute("BEGIN")
            conn.executemany("INSERT OR REPLACE INTO fingerprint (model, version, sha256, vector) VALUES (?, ?, ?, ?)", embedded)
            conn.executemany(
                f"INSERT OR REPLACE INTO look ({', '.join(LOOK_COLUMNS)}) "
                f"VALUES ({', '.join('?' * len(LOOK_COLUMNS))})",
                [(s, VERSION, *(look[c] for c in LOOK_COLUMNS[2:]))
                 for s, look, _ in results if look is not None],
            )
            conn.execute("COMMIT")
            done += len(results)
            now = time.perf_counter()
            if now - said > 30:
                said = now
                rate = done / (now - started)
                print(f"  described {done:,}/{len(todo):,}, {(len(todo) - done) / rate / 60:.0f} min left", flush=True)
    return {"described": done - len(unreadable), "unreadable": unreadable}
