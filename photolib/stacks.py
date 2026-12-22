"""Decides which photographs are stacked together, and which one goes on top.

    python -m photolib.stacks

A stack is photographs that look alike and were taken together, so that seeing one
of them is enough. Two photographs score by how alike they look (the DINOv2 vectors),
by colour and layout, by how long apart they were taken, and by the longest pause in
shooting between them. The weights are a logistic regression over the owner's 151
labelled sets. Groups then merge best-first while they still resemble each other as a
whole, which is what stops a chain of small steps walking across an afternoon.

A copy of a picture (same image, any date) joins its original whatever the clock says.

Cross-validated on those sets this scores 0.87 F1, the same as the SIFT matching and
face clustering it replaced, for seconds of work instead of hours.

Re-running is cheap and safe. It rewrites `stack` in one transaction and never touches
the owner's own corrections in `state.stack_fix` and `state.stack_cover`.
"""

from __future__ import annotations

import sqlite3
import sys
import time
from datetime import datetime

import numpy as np

from photolib import db, looks
from photolib.config import Config, load

# How alike two groups must be to merge, as log-odds. Between them the levels run from
# "the same shot again" to "the same few minutes".
LEVELS = {"tight": 1.2, "balanced": 0.3, "loose": -0.7}

SESSION_GAP = 600  # seconds; nothing is stacked across a longer pause than this
WEIGHTS = {"alike": 4.6517, "apart": -0.1779, "pause": -0.5565, "colour": 2.8961, "layout": -0.1040}
BIAS = -3.2898
# A merge is judged by its best pair, tempered by the average of all of them.
AVERAGE = 0.3

COPY_ALIKE = 0.95  # vectors this close...
COPY_BITS = 6  # ...and perceptual hashes this close are the same picture
COPY_CONTRAST = 0.06  # flat frames all hash alike, so they prove nothing

_PHOTOS = """
SELECT p.rep_sha256, p.sort_key, f.taken_src, f.phash, v.vector, l.colour, l.layout,
       l.focus, l.brightness, l.contrast, l.blown, l.crushed, l.vivid,
       l.faces, l.frontal, l.face_focus
FROM photo AS p  -- CROSS JOIN keeps `photo` outermost, since `rep_sha256` has no index
CROSS JOIN file AS f ON f.sha256 = p.rep_sha256
CROSS JOIN fingerprint AS v ON v.sha256 = f.sha256 AND v.model = ? AND v.version = ?
CROSS JOIN look AS l ON l.sha256 = f.sha256 AND l.version = ?
GROUP BY p.rep_sha256
ORDER BY p.sort_key, p.rep_sha256
"""


def taken(sort_key: str, source: str | None) -> float:
    """When it was taken, in seconds, or NaN where the date is only a file date."""
    if not (source or "").startswith("exif:"):
        return float("nan")
    try:
        return (datetime.fromisoformat(sort_key[:19]) - datetime(1970, 1, 1)).total_seconds()
    except ValueError:
        return float("nan")


def sessions(times: np.ndarray, gap: float = SESSION_GAP) -> list[np.ndarray]:
    """Runs of photographs with no pause longer than `gap`. Undated ones are left out."""
    dated = np.flatnonzero(~np.isnan(times))
    dated = dated[np.argsort(times[dated], kind="stable")]
    if not len(dated):
        return []
    return np.split(dated, np.flatnonzero(np.diff(times[dated]) > gap) + 1)


def likeness(times, vectors, colours, layouts) -> np.ndarray:
    """Log-odds that each pair of one session, in capture order, belongs together."""
    n = len(times)
    pause = np.zeros((n, n))
    for k in range(1, n):
        pause[:k, k] = np.maximum(pause[:k, k - 1], times[k] - times[k - 1])
    pause = np.maximum(pause, pause.T)
    layout = np.stack([np.abs(layouts - row).mean(1) for row in layouts])
    score = (
        BIAS
        + WEIGHTS["alike"] * (vectors @ vectors.T)
        + WEIGHTS["apart"] * np.log1p(np.abs(times[:, None] - times[None]))
        + WEIGHTS["pause"] * np.log1p(pause)
        + WEIGHTS["colour"] * (colours @ colours.T)
        + WEIGHTS["layout"] * np.log(layout + 0.05)
    )
    return np.clip(score, -9.0, 9.0)


def group(score: np.ndarray, threshold: float) -> np.ndarray:
    """Merge the most alike groups until none reach `threshold`. One label per row."""
    n = len(score)
    labels = np.arange(n)
    best, mean = score.astype(float).copy(), score.astype(float).copy()
    size, alive = np.ones(n), np.ones(n, bool)
    link = AVERAGE * mean + (1 - AVERAGE) * best
    np.fill_diagonal(link, -np.inf)
    while True:
        i, j = np.unravel_index(np.argmax(link), link.shape)
        if not link[i, j] >= threshold:
            return labels
        mean[i] = mean[:, i] = (mean[i] * size[i] + mean[j] * size[j]) / (size[i] + size[j])
        best[i] = best[:, i] = np.maximum(best[i], best[j])
        size[i] += size[j]
        alive[j] = False
        row = np.where(alive, AVERAGE * mean[i] + (1 - AVERAGE) * best[i], -np.inf)
        row[i] = -np.inf
        link[i], link[:, i] = row, row
        link[j], link[:, j] = -np.inf, -np.inf
        labels[labels == labels[j]] = labels[i]


def copies(vectors: np.ndarray, hashes: np.ndarray, contrast: np.ndarray) -> list[tuple[int, int]]:
    """Every pair that is one picture twice: an export, a resend, a re-save."""
    pairs = []
    usable = contrast >= COPY_CONTRAST
    for start in range(0, len(vectors), 2048):
        rows, others = np.nonzero(vectors[start:start + 2048] @ vectors.T >= COPY_ALIKE)
        rows += start
        keep = (rows < others) & usable[rows] & usable[others]
        rows, others = rows[keep], others[keep]
        near = np.bitwise_count(hashes[rows] ^ hashes[others]) <= COPY_BITS
        pairs += zip(rows[near].tolist(), others[near].tolist())
    return pairs


def appeal(rows: np.ndarray) -> np.ndarray:
    """How good a cover each photograph would make. Only compared within a stack.

    Columns: focus, brightness, contrast, blown, crushed, vivid, faces, frontal,
    face_focus. Sharp, well exposed, and everybody in it facing the camera.
    """
    focus, brightness, contrast, blown, crushed, vivid, faces, frontal, face_focus = rows.T
    has_face = faces > 0
    detail = np.where(has_face & ~np.isnan(face_focus), 0.4 * focus + 0.6 * face_focus, focus)
    return (
        0.45 * detail
        - 6.0 * np.maximum(np.abs(brightness - 0.46) - 0.08, 0)
        - 5.0 * np.maximum(blown - 0.01, 0)
        - 3.0 * np.maximum(crushed - 0.03, 0)
        + 1.5 * contrast
        + 1.0 * vivid
        + 0.9 * np.log1p(np.minimum(faces, 12))
        + 0.6 * frontal
    )


def assign(photos: list[tuple]) -> dict[str, list[tuple[str, str, float]]]:
    """`{level: [(sha256, stack, score)]}` for every photograph `_PHOTOS` returned."""
    if not photos:
        return {level: [] for level in LEVELS}
    names = [row[0] for row in photos]
    times = np.array([taken(row[1], row[2]) for row in photos])
    hashes = np.array([(row[3] or 0) & 0xFFFFFFFFFFFFFFFF for row in photos], np.uint64)
    vectors = np.stack([np.frombuffer(row[4], "<f4") for row in photos])
    colours = np.stack([np.frombuffer(row[5], "<f2") for row in photos]).astype(np.float32)
    layouts = np.stack([np.frombuffer(row[6], "<f2") for row in photos]).astype(np.float32)
    measured = np.array([row[7:16] for row in photos], dtype=float)
    scores = appeal(measured)

    hashed = np.array([row[3] is not None for row in photos])
    same = copies(vectors, hashes, np.where(hashed, measured[:, 2], 0))
    runs = [(run, likeness(times[run], vectors[run], colours[run], layouts[run]))
            for run in sessions(times)]

    result = {}
    for level, threshold in LEVELS.items():
        labels = np.arange(len(photos))
        for run, score in runs:
            labels[run] = run[group(score, threshold)]
        for one, other in same:
            labels[labels == labels[other]] = labels[one]
        earliest: dict[int, str] = {}
        for index, label in enumerate(labels):  # photos are in capture order
            earliest.setdefault(int(label), names[index])
        result[level] = [
            (names[index], earliest[int(label)], float(scores[index]))
            for index, label in enumerate(labels)
        ]
    return result


def store(conn: sqlite3.Connection, assigned: dict[str, list[tuple[str, str, float]]]) -> None:
    conn.execute("BEGIN IMMEDIATE")
    try:
        conn.execute("DELETE FROM stack")
        for level, rows in assigned.items():
            conn.executemany(
                "INSERT INTO stack (level, sha256, stack, score) VALUES (?, ?, ?, ?)",
                [(level, *row) for row in rows],
            )
        conn.execute("COMMIT")
    except BaseException:
        conn.execute("ROLLBACK")
        raise


def run(config: Config | None = None, **fill) -> int:
    config = config or load()
    conn = db.connect(config.catalog_db, config.state_db)
    try:
        report = looks.fill(conn, config.substrate_root, **fill)
        print(f"described {report['described']:,} new photographs", flush=True)
        for sha256 in report["unreadable"]:
            print(f"  no readable preview: {sha256}")
        started = time.perf_counter()
        photos = conn.execute(
            _PHOTOS, (looks.MODEL, looks.MODEL_VERSION, looks.VERSION)
        ).fetchall()
        assigned = assign(photos)
        store(conn, assigned)
        for level, rows in assigned.items():
            print(f"{level:9} {len(rows):,} photographs in {len({r[1] for r in rows}):,} tiles")
        print(f"grouped in {time.perf_counter() - started:.0f}s")
        return 0
    finally:
        conn.close()


if __name__ == "__main__":
    sys.exit(run())
