"""Decides which photographs are stacked together, and which one goes on top.

    python -m photolib.stacks

A stack is photographs that look alike and were taken together, so that seeing one
of them is enough. Two photographs score by how alike they look (the DINOv2 vectors),
by colour and layout, by how long apart they were taken, and by the longest pause in
shooting between them. The weights are a logistic regression over the owner's 151
labelled sets. Groups then merge best-first while they still resemble each other as a
whole, which is what stops a chain of small steps walking across an afternoon.

A copy of a picture (same image, any date) joins its original whatever the clock says.

Then the people have the last word. The photograph on top shows everybody who is in the
stack, and a photograph with nobody in it is never stacked with one of somebody. Where
no photograph shows everybody, the stack is divided until each part has one that does.
Only the people a photograph is of count: a passer-by is too small in it to be one.

Among those that show everybody, the one on top is the one that beat the others when somebody
compared them (`verdicts`), and then the one `taste` scores highest.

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
from typing import NamedTuple

import numpy as np

from photolib import best, db, looks, people, taste, verdicts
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

# Somebody the photograph is of, and not a passer-by: this tall, and found this surely.
# Anyone less may still count as being there, but never divides a stack.
SUBJECT_TALL = 0.25  # of the frame's height
SUBJECT_SCORE = 0.9
# Whether two people in one stack are the same one, as log-odds. Fitted to who is in 178
# sets of this library's photographs.
SAME = {"face": 8.0, "body": 3.5, "clothes": 5.0, "place": 2.5}
SAME_BIAS = -5.6
SAME_FACE = 0.5  # how alike two faces are when that says nothing either way
READABLE_FACE = 0.04  # of the frame's height; a smaller one says nothing
CLEAR_FACE = 0.1  # one this tall has its full say, a smaller one half, a larger up to double
TWICE = 0.8  # of a body inside another: the detector found one person twice
EVERYBODY = 100.0  # what each person adds to a cover's score: more than taste and verdicts ever can
UNSCORED = -20.0  # a photograph `taste` has not seen goes under every one it has

_PHOTOS = """
SELECT p.rep_sha256, p.sort_key, f.taken_src, f.phash, v.vector, l.colour, l.layout,
       l.focus, l.brightness, l.contrast, l.blown, l.crushed, l.vivid,
       l.faces, l.frontal, l.face_focus, w.found, w.who, t.score
FROM photo AS p  -- CROSS JOIN keeps `photo` outermost, since `rep_sha256` has no index
CROSS JOIN file AS f ON f.sha256 = p.rep_sha256
CROSS JOIN fingerprint AS v ON v.sha256 = f.sha256 AND v.model = ? AND v.version = ?
CROSS JOIN look AS l ON l.sha256 = f.sha256 AND l.version = ?
LEFT JOIN people AS w ON w.sha256 = f.sha256
LEFT JOIN taste AS t ON t.sha256 = f.sha256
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


class Cast(NamedTuple):
    """Who is in one photograph, as names that mean nothing outside its stack."""

    sure: frozenset  # the people it is of
    seen: frozenset  # and anyone else who may be

    def fits(self, top: Cast) -> bool:
        """Whether it can be under `top`: everybody it is of is there too, and a
        photograph of nobody is not under one of somebody, nor the other way about."""
        if not self.seen or not top.seen:
            return not self.sure and not top.sure
        return self.sure <= top.seen


def overlap(found: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """The area every two bodies share, and the area of each."""
    x, y, w, h = (found[name].astype(float) for name in "xywh")
    wide = np.minimum.outer(x + w, x + w) - np.maximum.outer(x, x)
    high = np.minimum.outer(y + h, y + h) - np.maximum.outer(y, y)
    return np.maximum(wide, 0) * np.maximum(high, 0), w * h


def once(found: np.ndarray) -> np.ndarray:
    """Each body once: the surest box, unless both have a face of their own."""
    shared, area = overlap(found)
    kept: list[int] = []
    for one in np.argsort(-found["score"], kind="stable"):
        if not any(
            shared[one, other] > TWICE * min(area[one], area[other])
            and not (found["face"][one] and found["face"][other])
            for other in kept
        ):
            kept.append(int(one))
    return found[sorted(kept)]


def is_subject(found: np.ndarray) -> np.ndarray:
    """Which of these the photograph is of, and not passers-by."""
    return (found["h"] >= SUBJECT_TALL) & (found["score"] >= SUBJECT_SCORE)


def subjects(found: bytes, who: str | None) -> int:
    """How many people one photograph is of, by whoever reviewed it if anybody has."""
    if who is not None:
        return sum(map(str.isupper, who.split(":")[1]))
    return int(is_subject(once(people.unpack(found))).sum())


def count_people(conn: sqlite3.Connection) -> int:
    """Store `subjects` for every photograph looked at since the last time."""
    rows = [
        (subjects(found, who), sha256) for sha256, found, who in
        conn.execute("SELECT sha256, found, who FROM people WHERE subjects IS NULL")
    ]
    conn.execute("BEGIN IMMEDIATE")
    conn.executemany("UPDATE people SET subjects = ? WHERE sha256 = ?", rows)
    conn.execute("COMMIT")
    return len(rows)


def same_person(found: np.ndarray) -> np.ndarray:
    """Log-odds that each two of these are one person, minutes apart at most."""
    body, face, clothes = (
        found[name].astype(np.float32) for name in ("body", "features", "clothes"))
    smaller = np.minimum.outer(found["face"], found["face"])
    clear = np.where(smaller >= READABLE_FACE, np.clip(smaller / CLEAR_FACE, 0.5, 2.0), 0.0)
    shared, area = overlap(found)
    return (
        SAME_BIAS
        + SAME["body"] * (body @ body.T)
        + SAME["clothes"] * (clothes @ clothes.T)
        + SAME["place"] * shared / np.maximum(np.add.outer(area, area) - shared, 1e-9)
        + SAME["face"] * clear * (face @ face.T - SAME_FACE)
    )


def recognise(photos: list[np.ndarray]) -> list[Cast]:
    """Who is in each photograph of one stack.

    The likest two are taken for one person until none are likely to be, and two people
    in one photograph never are.
    """
    photos = [once(found) for found in photos]
    everyone = np.concatenate(photos)
    photo = np.repeat(np.arange(len(photos)), [len(found) for found in photos])
    who = np.arange(len(everyone))
    if len(everyone):
        score = same_person(everyone).astype(float)
        score[photo[:, None] == photo] = -np.inf
        size = np.ones(len(everyone))
        while True:
            i, j = np.unravel_index(np.argmax(score), score.shape)
            if not score[i, j] >= 0:
                break
            score[i] = score[:, i] = (score[i] * size[i] + score[j] * size[j]) / (size[i] + size[j])
            score[j] = score[:, j] = -np.inf
            size[i] += size[j]
            who[who == who[j]] = who[i]
    sure = is_subject(everyone)
    return [
        Cast(frozenset(who[(photo == index) & sure].tolist()), frozenset(who[photo == index].tolist()))
        for index in range(len(photos))
    ]


def told(answers: list[str | None]) -> list[Cast] | None:
    """The same from `people.who`, where one reviewer has seen the whole stack."""
    if any(answer is None for answer in answers) or len({a.split(":")[0] for a in answers}) != 1:
        return None
    letters = [answer.split(":")[1] for answer in answers]
    return [
        Cast(frozenset(filter(str.isupper, here)), frozenset(here.upper())) for here in letters
    ]


def divide(casts: list[Cast]) -> list[int]:
    """Which photograph each one is stacked under, by position: one that shows everybody it
    does. Where several would do, the nearest in time."""
    tops: list[int] = []
    for index in sorted(range(len(casts)), key=lambda i: (-len(casts[i].sure), -len(casts[i].seen))):
        if not any(casts[index].fits(casts[top]) for top in tops):
            tops.append(index)
    alike = {
        top: [i for i, cast in enumerate(casts) if cast.sure == casts[top].sure <= cast.seen]
        for top in tops
    }
    return [
        index if index in tops else min(
            (top for top in tops if cast.fits(casts[top])),
            key=lambda top: min(abs(index - one) for one in alike[top]),
        )
        for index, cast in enumerate(casts)
    ]


def appeal(rows: np.ndarray) -> np.ndarray:
    """How good a cover each photograph would make, where `taste` cannot say.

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


def assign(
    photos: list[tuple], lost: dict[str, list[tuple[frozenset[str], float]]] | None = None
) -> dict[str, list[tuple[str, str, float]]]:
    """`{level: [(sha256, stack, score)]}` for every photograph `_PHOTOS` returned.

    `lost` is `verdicts.beaten`: a photograph goes down by the most it lost by to any that is
    in its stack and shows as many of its people. So does a copy of it, which nobody was shown.
    """
    if not photos:
        return {level: [] for level in LEVELS}
    names = [row[0] for row in photos]
    times = np.array([taken(row[1], row[2]) for row in photos])
    hashes = np.array([(row[3] or 0) & 0xFFFFFFFFFFFFFFFF for row in photos], np.uint64)
    vectors = np.stack([np.frombuffer(row[4], "<f4") for row in photos])
    colours = np.stack([np.frombuffer(row[5], "<f2") for row in photos]).astype(np.float32)
    layouts = np.stack([np.frombuffer(row[6], "<f2") for row in photos]).astype(np.float32)
    measured = np.array([row[7:16] for row in photos], dtype=float)
    tasted = np.array([np.nan if row[18] is None else row[18] for row in photos], dtype=float)
    scores = np.where(np.isnan(tasted), UNSCORED + appeal(measured), tasted)
    # None before anybody has looked: that photograph stays with the nearest one that was.
    found = [None if row[16] is None else people.unpack(row[16]) for row in photos]

    hashed = np.array([row[3] is not None for row in photos])
    same = copies(vectors, hashes, np.where(hashed, measured[:, 2], 0))
    twins: dict[int, set[int]] = {}
    for one, other in same:
        twins.setdefault(one, set()).add(other)
        twins.setdefault(other, set()).add(one)
    place = {name: index for index, name in enumerate(names)}
    losses = []
    for name, defeats in (lost or {}).items():
        for best, by in defeats if name in place else ():
            winners = {place[one] for one in best if one in place}
            copied = {i for i in twins.get(place[name], ()) if not winners & {i, *twins[i]}}
            losses += [(loser, winners, by) for loser in {place[name], *copied}]
    runs = [(run, likeness(times[run], vectors[run], colours[run], layouts[run]))
            for run in sessions(times)]

    result = {}
    for level, threshold in LEVELS.items():
        labels = np.arange(len(photos))
        for run, score in runs:
            labels[run] = run[group(score, threshold)]
        for one, other in same:
            labels[labels == labels[other]] = labels[one]
        crowd = np.zeros(len(photos))
        order = np.argsort(labels, kind="stable")
        for stack in np.split(order, np.flatnonzero(np.diff(labels[order])) + 1):
            looked = [int(index) for index in stack if found[index] is not None]
            if len(stack) < 2 or not looked:
                continue
            casts = told([photos[index][17] for index in looked]) or recognise(
                [found[index] for index in looked])
            if not any(one.seen for one in casts):
                continue
            tops = divide(casts)
            for top in set(tops):
                under = [i for i, one in enumerate(tops) if one == top]
                everybody = frozenset().union(*(casts[i].sure for i in under))
                for i in under:
                    labels[looked[i]] = len(photos) + looked[top]
                    # Only a photograph that shows everybody can be on top.
                    shows = everybody <= casts[i].seen
                    crowd[looked[i]] = len(casts[i].sure) + shows * (len(everybody) + 1)
            for index in set(stack.tolist()) - set(looked):
                labels[index] = labels[min(looked, key=lambda one: abs(one - index))]
        down = np.zeros(len(photos))
        for loser, winners, by in losses:
            if any(labels[one] == labels[loser] and crowd[one] >= crowd[loser] for one in winners):
                down[loser] = max(down[loser], by)
        earliest: dict[int, str] = {}
        for index, label in enumerate(labels):  # photos are in capture order
            earliest.setdefault(int(label), names[index])
        result[level] = [
            (names[index], earliest[int(label)], float(scores[index] - down[index] + EVERYBODY * crowd[index]))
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


def run(
    config: Config | None = None, *, finder=people.load_finder, taster=taste.load_taster,
    seer=best.load_seer, **fill
) -> int:
    config = config or load()
    conn = db.connect(config.catalog_db, config.state_db)
    try:
        report = looks.fill(conn, config.substrate_root, **fill)
        print(f"described {report['described']:,} new photographs", flush=True)
        for sha256 in report["unreadable"]:
            print(f"  no readable preview: {sha256}")
        people.fill(conn, config.substrate_root, finder=finder)
        count_people(conn)
        taste.fill(conn, config.substrate_root, taster=taster)
        best.fill(conn, config.substrate_root, seer=seer)
        started = time.perf_counter()
        photos = conn.execute(
            _PHOTOS, (looks.MODEL, looks.MODEL_VERSION, looks.VERSION)
        ).fetchall()
        assigned = assign(photos, verdicts.beaten(conn, verdicts.read(verdicts.path(config))))
        store(conn, assigned)
        for level, rows in assigned.items():
            print(f"{level:9} {len(rows):,} photographs in {len({r[1] for r in rows}):,} tiles")
        print(f"grouped in {time.perf_counter() - started:.0f}s")
        return 0
    finally:
        conn.close()


if __name__ == "__main__":
    sys.exit(run())
