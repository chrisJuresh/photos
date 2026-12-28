"""Finds the photographs that were made from another one here, and which one.

An edit from Lightroom or Snapseed, one with a white frame round it, a copy that came back off
Instagram, a screenshot of a photograph: each is stacked under its original whatever its date,
and never goes on top of it. `photolib.stacks` does that; this says what was made from what.

Only a photograph with a sign of having been made is compared with anything: where it was kept,
what it is called, no camera in it, or an editor's name in it. That is what tells an edit from
the next frame of a burst, which can match just as well. It is laid over each photograph it
resembles, moved, turned and scaled to fit, and is of the same shot where the detail agrees
nearly everywhere. A collage agrees over too little of itself, and stays on its own.

One `edit` row per photograph. Reads the 1536px substrates and the catalog, never the vault.
Resumable: `photolib.stacks` runs it, and it has no command of its own.
"""

from __future__ import annotations

import re
import sqlite3
from collections import defaultdict
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
from pathlib import Path

import numpy as np

from photolib import looks
from photolib.config import substrate_path

VERSION = 1
EDITED, FRAMED = 1, 2
RAW = (".rw2", ".arw", ".dng")

# Folders and names that editors, borders and apps leave behind.
KEPT = re.compile(
    r"\bedit(s|ed)?\b|snapseed|lightroom|instagram|\bborder|snapchat|whatsapp|-WA\d{4}|telegram"
    r"|facebook|messenger|twitter|reddit|\bdownloads?\b|screenshot|screener|klwp|image combiner"
    r"|zombodroid|prisma|vsco", re.I)
# A camera's name with a number after it: P1160816-2, 20180801_090113-01.
AGAIN = re.compile(r"(DSC\d+|P\d{7}|IMG_[\d_]+|NEX.*|\d{8}_\d+(\(\d\))?)(-\d+)+$", re.I)

SIDE = 384
POINTS = 500
WHITE = 244  # of 255, in every channel
EDGE = 0.008  # of the side; a white border on two opposite sides, at least this deep, is a frame
RESEMBLE = 0.4  # cosine; less alike than this is not worth laying over
NEAREST = 8
RATIO = 0.72
FITTED = 12  # points that must agree on how one lies over the other
COVERED = 0.55  # of the edit, by its original
SETTLED = 0.95  # so nearly the same that no other needs trying
AGREE = 0.7  # mean local correlation. Other shots of one scene reach 0.6, edits start at 0.73
WORKERS = 6

_PHOTOS = """
SELECT DISTINCT p.rep_sha256, p.sort_key, f.ext, f.camera, v.vector,
       json_extract(f.quality, '$.edit_likelihood') = 1.0
         AND f.feature_ver NOT LIKE '%mediavault%'  -- which says it of every photograph
FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256
JOIN fingerprint AS v ON v.sha256 = f.sha256 AND v.model = ? AND v.version = ?
WHERE f.kind IS NOT 'video' ORDER BY p.sort_key, p.rep_sha256
"""


def is_made(ext: str, camera: str | None, by_editor: bool, paths: list[str]) -> bool:
    """Whether a file has any sign of not being what a camera wrote."""
    if ext in RAW:
        return False
    return bool(
        not camera or by_editor
        or any(KEPT.search(path) or AGAIN.search(re.split(r"[\\/]", path)[-1].rsplit(".", 1)[0])
               for path in paths))


def frame(rgb: np.ndarray) -> tuple[int, int, int, int] | None:
    """What a white frame leaves of a picture, as top, bottom, left, right, or None."""
    white = rgb.min(axis=2) >= WHITE
    if white.all():
        return None

    def deep(lines: np.ndarray) -> tuple[int, int]:
        full = lines > 0.985
        return (0, 0) if full.all() else (int(np.argmin(full)), int(np.argmin(full[::-1])))

    (top, bottom), (left, right) = deep(white.mean(1)), deep(white.mean(0))
    height, width = white.shape
    if min(top, bottom) <= EDGE * height and min(left, right) <= EDGE * width:
        return None
    # Two more off each side, which the preview blurred into the frame.
    box = (top + 2 * (top > 0), height - bottom - 2 * (bottom > 0),
           left + 2 * (left > 0), width - right - 2 * (right > 0))
    return box if box[1] - box[0] >= 16 and box[3] - box[2] >= 16 else None


def picture(path: Path, unframe: bool = False) -> np.ndarray | None:
    """A small RGB preview, without its white frame if asked."""
    import cv2

    small = cv2.imread(str(path), cv2.IMREAD_REDUCED_COLOR_4) if path.exists() else None
    if small is None:
        return None
    rgb = cv2.cvtColor(small, cv2.COLOR_BGR2RGB)
    box = frame(rgb) if unframe else None
    return rgb[box[0]:box[1], box[2]:box[3]] if box else rgb


def points(rgb: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """The picture in grey, with where its details are and what each looks like."""
    import cv2

    scale = SIDE / max(rgb.shape[:2])
    size = [max(16, round(side * scale)) for side in rgb.shape[1::-1]]
    grey = cv2.cvtColor(cv2.resize(rgb, size, interpolation=cv2.INTER_AREA), cv2.COLOR_RGB2GRAY)
    found, said = cv2.SIFT_create(POINTS, contrastThreshold=0.02).detectAndCompute(grey, None)
    if said is None:
        return grey, np.zeros((0, 2), np.float32), np.zeros((0, 128), np.float32)
    said = np.sqrt(said / (said.sum(1, keepdims=True) + 1e-6))
    return grey, np.float32([one.pt for one in found]), said.astype(np.float32)


def agreement(edit: tuple, other: tuple) -> float:
    """How far one picture is the other's shot, laid over it to fit: 1 is everywhere, and 0 is
    also what one that cannot be laid over it gets."""
    import cv2

    (grey, at, said), (under, places, words) = edit, other
    if min(len(said), len(words)) < FITTED:
        return 0.0
    alike = said @ words.T
    best = np.argpartition(-alike, 1, axis=1)[:, :2]
    near = np.take_along_axis(alike, best, 1)
    first = best[np.arange(len(best)), near.argmax(1)]
    good = (1 - near.max(1)) < RATIO * (1 - near.min(1))
    if good.sum() < FITTED:
        return 0.0
    move, fitted = cv2.estimateAffinePartial2D(
        places[first[good]], at[good], ransacReprojThreshold=2.5, maxIters=2000)
    if move is None or fitted.sum() < FITTED:
        return 0.0
    size = grey.shape[::-1]
    laid = cv2.warpAffine(under, move, size)
    inside = cv2.erode(cv2.warpAffine(np.ones_like(under), move, size), np.ones((9, 9), np.uint8)) > 0
    if inside.mean() < COVERED:
        return 0.0

    def mean(values: np.ndarray) -> np.ndarray:
        return cv2.blur(values, (17, 17))

    one, two = (cv2.GaussianBlur(each.astype(np.float32), (0, 0), 1) for each in (grey, laid))
    one_mean, two_mean = mean(one), mean(two)
    one_spread, two_spread = mean(one * one) - one_mean ** 2, mean(two * two) - two_mean ** 2
    match = (mean(one * two) - one_mean * two_mean) / np.sqrt(np.maximum(one_spread * two_spread, 1e-3))
    telling = inside & (one_spread > 12) & (two_spread > 4)  # a blank sky agrees with anything
    return float(match[telling].mean()) if telling.sum() >= 200 else 0.0


def fill(
    conn: sqlite3.Connection, substrate_root: Path, *, encoder: Callable[[], Callable] = looks.load_encoder
) -> int:
    """Look for what every new photograph was made from, and for what was made from it.
    Returns how many were found."""
    photos = conn.execute(_PHOTOS, (looks.MODEL, looks.MODEL_VERSION)).fetchall()
    names = [row[0] for row in photos]
    known = dict(
        (name, (made, original)) for name, made, original in
        conn.execute("SELECT sha256, made, original FROM edit WHERE version = ?", (VERSION,)))
    here = set(names)
    # One whose original has gone is looked at again.
    known = {name: row for name, row in known.items() if name in here and (row[1] is None or row[1] in here)}
    new = np.array([name not in known for name in names])
    if not new.any():
        return 0

    paths: dict[str, list[str]] = defaultdict(list)
    for name, path in conn.execute(
            "SELECT o.sha256, o.path FROM origin AS o WHERE o.sha256 IN (SELECT rep_sha256 FROM photo)"):
        paths[name].append(path)
    made = np.array([
        known[name][0] if name in known else EDITED * is_made(ext, camera, bool(by_editor), paths[name])
        for name, _, ext, camera, _, by_editor in photos])
    vectors = np.stack([np.frombuffer(row[4], "<f4") for row in photos])

    # A frame changes how the whole picture looks, so one is described again without it.
    want = [i for i in np.flatnonzero(made) if new[i] or known[names[i]][1] is None]
    unframed = []
    with ThreadPoolExecutor(WORKERS) as pool:
        for index, rgb in zip(want, pool.map(
                lambda i: picture(substrate_path(substrate_root, names[i])), want)):
            box = None if rgb is None else frame(rgb)
            if box:
                made[index] = FRAMED
                unframed.append((index, looks.preprocess(rgb[box[0]:box[1], box[2]:box[3]])))
    if unframed:
        encode = encoder()
        for start in range(0, len(unframed), looks.BATCH):
            some = unframed[start:start + looks.BATCH]
            vectors[[i for i, _ in some]] = encode(np.stack([one for _, one in some]))

    moments: dict[str, list[int]] = defaultdict(list)
    for index, row in enumerate(photos):
        moments[row[1][:19]].append(index)

    def possible(index: int) -> list[int]:
        """What it may have been made from, the likeliest first: whatever was taken at the same
        second or resembles it, and is less made than it."""
        allowed = made < made[index]
        if not new[index]:
            allowed &= new  # it has been laid over the others before
        alike = np.where(allowed, vectors @ vectors[index], -1)
        near = np.argpartition(-alike, min(NEAREST, len(alike) - 1))[:NEAREST]
        moment = {i for i in moments[photos[index][1][:19]] if allowed[i]}
        chosen = moment | {int(i) for i in near if alike[i] > RESEMBLE}
        return sorted(chosen, key=lambda i: (made[i], i not in moment, -alike[i]))

    @lru_cache(2048)
    def seen(index: int) -> tuple | None:
        rgb = picture(substrate_path(substrate_root, names[index]), made[index] == FRAMED)
        return None if rgb is None else points(rgb)

    def original(index: int) -> str | None:
        mine = seen(index)
        fits = []
        for other in possible(index) if mine else ():
            theirs = seen(other)
            fit = agreement(mine, theirs) if theirs else 0.0
            if fit >= AGREE:
                # The camera's own before a cleaner edit of it.
                fits.append((made[other] == 0, fit, other))
            if fit >= SETTLED:
                break
        return names[max(fits)[2]] if fits else None

    with ThreadPoolExecutor(WORKERS) as pool:
        found = dict(zip(want, pool.map(original, want)))
    rows = [
        (name, VERSION, int(made[i]), found.get(i))
        for i, name in enumerate(names) if new[i] or found.get(i)
    ]
    conn.execute("BEGIN")
    conn.executemany("INSERT OR REPLACE INTO edit (sha256, version, made, original) VALUES (?, ?, ?, ?)", rows)
    conn.execute("COMMIT")
    return sum(one is not None for one in found.values())


def read(conn: sqlite3.Connection) -> dict[str, str | None]:
    """`{photograph: what it was made from}` for all that were edited, framed or downloaded.
    An edit of an edit goes to the first of them, and None is one whose original is not here."""
    found = dict(conn.execute("SELECT sha256, original FROM edit WHERE version = ? AND made > 0", (VERSION,)))
    for name, original in found.items():
        while found.get(original):
            original = found[original]
        found[name] = original
    return found
