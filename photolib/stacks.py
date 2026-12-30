"""Decides which photographs are stacked together, and which one goes on top.

    python -m photolib.stacks

There are three rules, and the reader picks one:

- `subject`: the same thing seen again, however the camera moved or was turned. Something
  that only looks like it is left out.
- `row`: photographs that look alike, the same thing or not, taken one after another. One that
  does not look like them ends the stack, but never parts photographs of the same subject.
- `day`: photographs that look alike, from anywhere in the day.

Two photographs score by how alike they look as a whole and in colour and layout (`looks`), and
by how many parts of one are found in the other (`details`, and `matches`, whose larger network
knows a thing again from another side). For `subject` the time between them counts too. Where that
leaves it open whether two groups are of one thing, a vision model looks at the likeliest pairs of
them (`judge`), and what it says moves both groups. The weights are logistic regressions over the
sheets of this library's photographs that agents judged, and what
was said of a pair (`together`) beats all of it. Groups then
merge best-first while they still resemble each other as a whole, which is what stops a chain of
small steps walking across an afternoon. No stack crosses midnight.

A copy of a picture (same image, any date) joins its original whatever the clock says. So does
one made from it (`edits`): edited, framed, or back from Instagram. That one is under its
original at every level, whoever is in it, and never on top of a photograph as the camera took it.

Then the people have the last word. The photograph on top shows everybody who is in the
stack, and a photograph with nobody in it is never stacked with one of somebody. Where
no photograph shows everybody, the stack is divided until each part has one that does, but
never through what a stricter rule holds together.
Only the people a photograph is of count: a passer-by is too small in it to be one.

Among those that show everybody, the one on top is the one that beat the others when somebody
compared them (`verdicts`: Opus's word, then Sonnet's, and the owner's old picks only where neither
looked), and then the one two models like best: `taste`, which scores each photograph by itself,
and `covers`, which looks at the best of them together.

Re-running is cheap and safe. It rewrites `stack` in one transaction and never touches
the owner's own corrections in `state.stack_fix` and `state.stack_cover`. The stackings
before this one are in `archive/`.
"""

from __future__ import annotations

import functools
import sqlite3
import sys
import time
from contextlib import closing
from datetime import datetime
from typing import NamedTuple

import numpy as np

from photolib import best, covers, db, details, edits, judge, looks, matches, people, style, taste, together, verdicts
from photolib.config import Config, load

# How alike two groups must be to merge, as log-odds, and how much of that is the average of
# all their pairs and not the best one.
LEVELS = {"subject": 0.6, "row": 0.0, "day": 0.1}
AVERAGE = {"subject": 0.3, "row": 0.7, "day": 0.7}

SAME = {"alike": -3.2151, "colour": 0.2135, "layout": -0.2554, "whole": 2.0726, "mutual": 5.2724,
        "known": 7.1057, "found": 1.5625, "apart": -0.0947, "pause": -0.1683}
SAME_BIAS = -13.6992
SIMILAR = {"alike": 1.2677, "colour": 1.3128, "layout": 0.0833, "whole": 1.825, "mutual": 4.8511,
           "known": 4.7914, "found": 1.8054}
SIMILAR_BIAS = -15.9110
SAID = 9.0  # what somebody's word counts for, and the most any measurement does
SURE = 2.0  # groups this alike are one burst, and an answer about one of them goes for them all

# Two photographs less alike than this are not compared part by part. What the parts would
# have said is then taken from how alike they are, as (slope, start).
COMPARE = 0.5
WHOLE = (0.4494, 0.5504)
MUTUAL = (0.6161, -0.0451)
# The same for what `matches` says of two that it has not compared.
KNOWN = (0.8419, -0.0163)
FOUND = (2.2670, 3.2023)
# What a pair scores extra when the camera was turned between them, because the measurements know a
# thing less well sideways: they missed one in four of these, and joined almost none wrongly.
TURNED = 0.5

# Which pairs `judge` is asked about: of the groups that are surely one (`TIGHT`), every two that
# could be the same subject (`LOW`) or might look alike or not (`NEAR`), the likeliest few of each.
TIGHT, LOW, NEAR, ASKED = 2.5, -3.0, 2.0, 3
# What a pair scores then, from what was measured, what was answered, and a start.
SAME_HEARD = (0.4225, 0.3709, -0.1432)
SIMILAR_HEARD = (0.3766, 0.3750, 0.3437)

SESSION_GAP = 600  # seconds; an import looks no further than this for a photograph's twin
COPY_ALIKE = 0.95  # vectors this close...
COPY_BITS = 6  # ...and perceptual hashes this close are the same picture
COPY_CONTRAST = 0.06  # flat frames all hash alike, so they prove nothing

# Somebody the photograph is of, and not a passer-by: this tall, and found this surely.
# Anyone less may still count as being there, but never divides a stack.
SUBJECT_TALL = 0.25  # of the frame's height
SUBJECT_SCORE = 0.9
# Whether two people in one stack are the same one, as log-odds. Fitted to who is in 178
# sets of this library's photographs.
PERSON = {"face": 8.0, "body": 3.5, "clothes": 5.0, "place": 2.5}
PERSON_BIAS = -5.6
SAME_FACE = 0.5  # how alike two faces are when that says nothing either way
READABLE_FACE = 0.04  # of the frame's height; a smaller one says nothing
CLEAR_FACE = 0.1  # one this tall has its full say, a smaller one half, a larger up to double
TWICE = 0.8  # of a body inside another: the detector found one person twice
EVERYBODY = 100.0  # what each person adds to a cover's score: more than taste and verdicts ever can
MADE = 1e6  # what an edit is behind its original by: more than people, taste and verdicts together
# What `faces.known` says of each body. Only people the owner knows have to be in the photograph on top.
STRANGER, UNSURE, FRIEND = -1, 0, 1
BEATEN = 0.5  # how far above a photograph the ones that beat it go
RAISED, PASSES = 20.0, 8  # as high as that can take one: less than half of what being an edit costs
UNSCORED = -20.0  # a photograph `taste` has not seen goes under every one it has

_PHOTOS = """
SELECT p.rep_sha256, p.sort_key, f.taken_src, f.phash, v.vector, l.colour, l.layout,
       l.focus, l.brightness, l.contrast, l.blown, l.crushed, l.vivid,
       l.faces, l.frontal, l.face_focus, w.found, w.who, t.score,
       CASE WHEN f.width <> f.height THEN f.width > f.height END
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
    if not source or source in ("mtime", "none"):
        return float("nan")
    try:
        return (datetime.fromisoformat(sort_key[:19]) - datetime(1970, 1, 1)).total_seconds()
    except ValueError:
        return float("nan")


def measure(
    vectors, colours, layouts, parts: list[np.ndarray | None],
    matched: tuple[np.ndarray, np.ndarray] | None = None,
) -> dict[str, np.ndarray]:
    """Everything about how alike each two photographs look, as one table for each measure.

    `matched` is `matches.Found.among`."""
    alike = vectors @ vectors.T
    layout = np.stack([np.abs(layouts - row).mean(1) for row in layouts])
    whole, mutual = (slope * alike + start for slope, start in (WHOLE, MUTUAL))
    known = np.array([part is not None for part in parts])
    one, other = np.nonzero(np.triu((alike >= COMPARE) & known & known[:, None], 1))
    if len(one):
        filled = [np.zeros((1, details.SIZE), np.float32) if part is None else part for part in parts]
        whole[one, other], mutual[one, other] = details.compare(filled, one, other)
        whole[other, one], mutual[other, one] = whole[one, other], mutual[one, other]
    thing, found = (slope * alike + start for slope, start in (KNOWN, FOUND))
    if matched is not None:
        thing, found = (np.where(np.isnan(told), guess, told) for told, guess in zip(matched, (thing, found)))
    return {
        "alike": alike, "colour": colours @ colours.T, "layout": np.log(layout + 0.05),
        "whole": whole, "mutual": mutual, "known": thing, "found": found,
    }


def similar(measures: dict[str, np.ndarray]) -> np.ndarray:
    """Log-odds that each two look alike at a glance, the same thing or not."""
    score = SIMILAR_BIAS + sum(weight * measures[name] for name, weight in SIMILAR.items())
    return np.clip(score, -SAID, SAID)


def same(measures: dict[str, np.ndarray], times: np.ndarray) -> np.ndarray:
    """Log-odds that each two, in capture order, are the same subject seen again."""
    n = len(times)
    pause = np.zeros((n, n))
    for k in range(1, n):
        pause[:k, k] = np.maximum(pause[:k, k - 1], times[k] - times[k - 1])
    timed = {
        "apart": np.log1p(np.abs(times[:, None] - times[None])),
        "pause": np.log1p(np.maximum(pause, pause.T)),
    }
    score = SAME_BIAS + sum(weight * {**measures, **timed}[name] for name, weight in SAME.items())
    return np.clip(score, -SAID, SAID)


def group(score: np.ndarray, threshold: float, average: float, start: np.ndarray | None = None) -> np.ndarray:
    """Merge the most alike groups until none reach `threshold`. One label per row.

    `start` is groups to begin from, as a label per row."""
    _, labels = np.unique(np.arange(len(score)) if start is None else start, return_inverse=True)
    n = labels.max() + 1
    order = np.argsort(labels, kind="stable")
    size = np.bincount(labels).astype(float)
    edges = np.concatenate([[0], np.cumsum(size[:-1])]).astype(int)
    ordered = score[np.ix_(order, order)].astype(float)
    mean = np.add.reduceat(np.add.reduceat(ordered, edges, 0), edges, 1) / np.outer(size, size)
    best = np.maximum.reduceat(np.maximum.reduceat(ordered, edges, 0), edges, 1)
    alive, into = np.ones(n, bool), np.arange(n)
    link = average * mean + (1 - average) * best
    np.fill_diagonal(link, -np.inf)
    while True:
        i, j = np.unravel_index(np.argmax(link), link.shape)
        if not link[i, j] >= threshold:
            return into[labels]
        mean[i] = mean[:, i] = (mean[i] * size[i] + mean[j] * size[j]) / (size[i] + size[j])
        best[i] = best[:, i] = np.maximum(best[i], best[j])
        size[i] += size[j]
        alive[j] = False
        row = np.where(alive, average * mean[i] + (1 - average) * best[i], -np.inf)
        row[i] = -np.inf
        link[i], link[:, i] = row, row
        link[j], link[:, j] = -np.inf, -np.inf
        into[into == j] = i


def runs(score: np.ndarray, threshold: float, average: float) -> np.ndarray:
    """The same, but only ever merging a group with the one before or after it in time."""
    groups = [[index] for index in range(len(score))]

    def link(one: list[int], other: list[int]) -> float:
        between = score[one[0]:one[-1] + 1, other[0]:other[-1] + 1]
        return average * between.mean() + (1 - average) * between.max()

    links = [link(*pair) for pair in zip(groups, groups[1:])]
    while links and max(links) >= threshold:
        at = links.index(max(links))
        groups[at:at + 2] = [groups[at] + groups[at + 1]]
        links[at:at + 1] = []
        if at > 0:
            links[at - 1] = link(groups[at - 1], groups[at])
        if at < len(links):
            links[at] = link(groups[at], groups[at + 1])
    return np.repeat(np.arange(len(groups)), [len(one) for one in groups])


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
        PERSON_BIAS
        + PERSON["body"] * (body @ body.T)
        + PERSON["clothes"] * (clothes @ clothes.T)
        + PERSON["place"] * shared / np.maximum(np.add.outer(area, area) - shared, 1e-9)
        + PERSON["face"] * clear * (face @ face.T - SAME_FACE)
    )


def recognise(
    photos: list[np.ndarray], known: list[np.ndarray | None] | None = None, answers: list[str | None] | None = None
) -> list[Cast]:
    """Who is in each photograph of one stack.

    The likest two are taken for one person until none are likely to be, and two people
    in one photograph never are. `known` has `faces.known` of each photograph, or None where
    nobody looked at its faces, and then everybody in it counts. A stranger does not, and somebody
    whose face says nothing counts only where they are one of those known in another photograph.
    What a reviewer said of one photograph holds in any stack: that there is nobody in it, or only
    passers-by, who count if they have a name.
    """
    photos = [once(found) for found in photos]
    known = [
        np.array([(FRIEND, 0)] * len(found), int).reshape(-1, 2) if one is None else one
        for found, one in zip(photos, known or [None] * len(photos))
    ]
    for at, answer in enumerate(answers or ()):
        if answer is not None and not any(map(str.isupper, answer.split(":")[1])):
            known[at] = known[at].copy()
            known[at][known[at][:, 1] <= 0, 0] = UNSURE
            if answer.endswith(":"):
                known[at][:, 0] = STRANGER
    kind, name = np.concatenate(known).T
    everyone = np.concatenate(photos)
    photo = np.repeat(np.arange(len(photos)), [len(found) for found in photos])
    who = np.arange(len(everyone))
    if len(everyone):
        score = same_person(everyone).astype(float)
        both = (name[:, None] != 0) & (name != 0)
        score[both & (name[:, None] == name)] = SAID
        score[both & (name[:, None] != name) & (name[:, None] > 0) & (name > 0)] = -np.inf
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
    friends = np.isin(who, who[kind == FRIEND])
    here = friends | ~np.isin(who, who[kind == STRANGER])
    sure = is_subject(everyone) & friends
    return [
        Cast(frozenset(who[(photo == index) & sure].tolist()), frozenset(who[(photo == index) & here].tolist()))
        for index in range(len(photos))
    ]


def told(answers: list[str | None], known: list[np.ndarray | None] | None = None) -> list[Cast] | None:
    """The same from `people.who`, where one reviewer has seen the whole stack.

    They could tell people apart, but not who the owner knows. So a letter is a stranger if one of its
    photographs shows only strangers, and counts only if one shows somebody who is known."""
    if any(answer is None for answer in answers) or len({a.split(":")[0] for a in answers}) != 1:
        return None
    letters = [answer.split(":")[1] for answer in answers]
    kinds = [{FRIEND} if one is None else set(one[:, 0].tolist()) for one in known or [None] * len(answers)]
    for kind, one, here in zip(kinds, known or (), letters):
        if one is not None and len(one) < len(here):
            kind.add(UNSURE)  # the reviewer saw somebody the detector missed
    shown = {one: [kind for kind, here in zip(kinds, letters) if one in here.upper()]
             for one in "".join(letters).upper()}
    here = {one for one, where in shown.items() if all(kind & {FRIEND, UNSURE} for kind in where)}
    friends = {one for one in here if any(FRIEND in kind for kind in shown[one])}
    return [Cast(friends.intersection(one), here.intersection(one.upper())) for one in letters]


def originals(pairs: list[tuple[int, int]], when: np.ndarray) -> np.ndarray:
    """Which photograph each one is a copy of: the earliest with a date of its own, or itself."""
    first = np.arange(len(when))
    for one, other in pairs:
        first[first == first[other]] = first[one]
    for name in np.unique(first[[i for pair in pairs for i in pair]]) if pairs else ():
        copied = np.flatnonzero(first == name)
        first[copied] = copied[np.argmin(np.where(np.isnan(when[copied]), np.inf, when[copied]))]
    return first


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


def believe(score: np.ndarray, said: list[tuple[int, int, bool]]) -> np.ndarray:
    """The scores with somebody's answers in place of what was measured.

    An answer about two photographs goes for the others of their bursts as well, unless
    somebody was asked about those."""
    burst = group(score, SURE, AVERAGE["subject"])
    score = score.copy()
    for one, other, yes in said:
        if burst[one] != burst[other]:
            block = np.ix_(burst == burst[one], burst == burst[other])
            score[block] = score.T[block] = SAID if yes else -SAID
    for one, other, yes in said:
        score[one, other] = score[other, one] = SAID if yes else -SAID
    return score


def questions(thing: np.ndarray, look: np.ndarray) -> list[tuple[np.ndarray, np.ndarray, list[tuple[int, int]]]]:
    """What to ask `judge` about one day: two groups, and the pairs between them that settle
    whether they join. No photograph comes twice while there are others."""
    groups = group(thing, TIGHT, AVERAGE["subject"])
    groups = [np.flatnonzero(groups == name) for name in np.unique(groups)]
    share = AVERAGE["subject"], AVERAGE["day"]
    asked = []
    for at, one in enumerate(groups):
        for other in groups[at + 1:]:
            block = np.ix_(one, other)
            same, like = (
                part * table[block].mean() + (1 - part) * table[block].max()
                for part, table in zip(share, (thing, look)))
            if not (same > LOW or -NEAR < like < NEAR):
                continue
            score = (thing if same > LOW else look)[block]
            pairs: list[tuple[int, int]] = []
            rows, columns = set(), set()
            for best in np.argsort(-score, axis=None):
                i, j = divmod(int(best), len(other))
                if (i in rows or j in columns) and len(rows) < len(one) and len(columns) < len(other):
                    continue
                rows.add(i)
                columns.add(j)
                pairs.append((int(one[i]), int(other[j])))
                if len(pairs) == ASKED:
                    break
            asked.append((one, other, pairs))
    return asked


def heed(
    table: np.ndarray, asked: list[tuple[np.ndarray, np.ndarray, list[tuple[int, int]]]],
    answers: dict[tuple[int, int], float], weights: tuple[float, float, float],
) -> np.ndarray:
    """The scores with what `judge` answered. What the pairs it saw move by, on average, the rest
    of their two groups move by too."""
    table = table.copy()
    measured, heard, start = weights
    for one, other, pairs in asked:
        known = [pair for pair in pairs if pair in answers]
        if not known:
            continue
        i, j = np.array(known).T
        told = np.clip(
            measured * table[i, j] + heard * np.array([answers[pair] for pair in known]) + start, -SAID, SAID)
        block = np.ix_(one, other)
        table[block] = np.clip(table[block] + (told - table[i, j]).mean(), -SAID, SAID)
        table[i, j] = told
        table[np.ix_(other, one)] = table[block].T
    return table


def look_alike(
    names: list[str], days: np.ndarray, times: np.ndarray, vectors, colours, layouts,
    parts: list[np.ndarray | None], wide: np.ndarray,
    said: dict[tuple[str, str], tuple[bool | None, bool | None]],
    matched: matches.Found | None = None, judged: judge.Judged | None = None,
) -> dict[str, np.ndarray]:
    """A label for every photograph at each level, by looks alone. `days` is -1 for one that has
    no date, or is a copy, and is left on its own. `wide` is 1, 0, or NaN for a square."""
    labels = {level: np.arange(len(names)) for level in LEVELS}
    dated = np.flatnonzero(days >= 0)
    dated = dated[np.lexsort((dated, times[dated]))]
    heard: dict[str, list[tuple[str, tuple[bool | None, bool | None]]]] = {}
    for (one, other), answer in said.items():
        heard.setdefault(one, []).append((other, answer))
    for day in np.unique(days[dated]):
        shots = dated[days[dated] == day]
        if len(shots) < 2:
            continue
        measures = measure(vectors[shots], colours[shots], layouts[shots], [parts[i] for i in shots],
                           matched and matched.among([names[i] for i in shots]))
        turned = TURNED * (np.abs(wide[shots][:, None] - wide[shots]) == 1)
        thing, look = same(measures, times[shots]) + turned, similar(measures) + turned
        if judged:
            asked = questions(thing, look)
            pairs = [pair for *_, some in asked for pair in some]
            answers = judged.between([names[index] for index in shots], pairs)
            thing, look = (
                heed(table, asked, {pair: said for pair, said in zip(pairs, column) if said == said}, weights)
                for table, column, weights in zip(
                    (thing, look), answers.T.tolist(), (SAME_HEARD, SIMILAR_HEARD)))
        place = {names[index]: at for at, index in enumerate(shots)}
        pairs = [
            (at, place[other], answer) for one, at in place.items()
            for other, answer in heard.get(one, ()) if other in place
        ]
        if pairs:
            thing, look = (
                believe(table, [(one, other, answer[which]) for one, other, answer in pairs
                                if answer[which] is not None])
                for which, table in enumerate((thing, look)))
        subject = group(thing, LEVELS["subject"], AVERAGE["subject"])
        row = runs(look, LEVELS["row"], AVERAGE["row"])
        # Something else in between parts what only looks alike, never the same subject. So each
        # level holds together whatever the one before it does.
        whole = subject.copy()
        for name in np.unique(row):
            for one in np.unique(whole[row == name]):
                whole[whole == one] = whole[np.argmax(row == name)]
        found = {"subject": subject, "row": whole,
                 "day": group(look, LEVELS["day"], AVERAGE["day"], whole)}
        for level, mine in found.items():
            _, first = np.unique(mine, return_index=True)
            labels[level][shots] = shots[first[np.unique(mine, return_inverse=True)[1]]]
    return labels


def by_people(
    stack: list[int], found: list, answers: list[str | None], known: list[np.ndarray | None]
) -> list[tuple[list[int], list[int]]]:
    """Divide a stack until everybody the owner knows in each part is in the photograph on top of it.

    Each part comes with what its members add to their score for the people they show."""
    looked = [index for index in stack if found[index] is not None]
    casts = []
    if len(stack) > 1 and looked:
        said, whom = [answers[index] for index in looked], [known[index] for index in looked]
        casts = told(said, whom) or recognise([found[index] for index in looked], whom, said)
    if not any(one.seen for one in casts):
        return [(stack, [0] * len(stack))]
    tops = divide(casts)
    under = dict(zip(looked, tops))
    for index in set(stack) - set(looked):  # not looked at yet, so with the nearest that was
        under[index] = under[min(looked, key=lambda one: abs(one - index))]
    crowd = dict.fromkeys(stack, 0)
    for top in set(tops):
        here = [i for i, one in enumerate(tops) if one == top]
        everybody = frozenset().union(*(casts[i].sure for i in here))
        for i in here:
            # Only a photograph that shows everybody can be on top.
            shows = everybody <= casts[i].seen
            crowd[looked[i]] = len(casts[i].sure) + shows * (len(everybody) + 1)
    parts: dict[int, list[int]] = {}
    for index in stack:
        parts.setdefault(under[index], []).append(index)
    return [(part, [crowd[index] for index in part]) for part in parts.values()]


def keeping(
    stack: list[int], held: np.ndarray, shown: np.ndarray, found: list, answers: list[str | None],
    known: list[np.ndarray | None],
) -> list[tuple[list[int], list[int]]]:
    """`by_people`, but what the level before holds together, as `held` names it, stays together.

    Where who is in it would cut through one of its stacks, that stack comes out whole. The
    photograph on top of it there shows everybody in it, by `shown`, and does here."""
    parts = by_people(stack, found, answers, known)
    under = {index: at for at, (part, _) in enumerate(parts) for index in part}
    whole: dict[int, list[int]] = {}
    for index in stack:
        whole.setdefault(int(held[index]), []).append(index)
    cut = [part for part in whole.values() if len({under[index] for index in part}) > 1]
    if not cut:
        return parts
    rest = [index for index in stack if index not in set().union(*cut)]
    return [(part, [shown[index] for index in part]) for part in cut] + (
        keeping(rest, held, shown, found, answers, known) if rest else [])


def shortlists(
    scores: np.ndarray, labels: np.ndarray, crowd: np.ndarray, able: np.ndarray
) -> list[tuple[list[int], list[int]]]:
    """Of each stack, the best few of those that may go on top of it, and the rest of those."""
    stacks: dict[int, list[int]] = {}
    for index in able:
        stacks.setdefault(int(labels[index]), []).append(int(index))
    out = []
    for stack in stacks.values():
        most = max(crowd[index] for index in stack)
        may = sorted((index for index in stack if crowd[index] == most), key=lambda index: (-scores[index], index))
        if len(may) > 1:
            out.append((may[:covers.MOST], may[covers.MOST:]))
    return out


def weigh(
    scores: np.ndarray, names: list[str], lists: list[tuple[list[int], list[int]]], chosen: covers.Chosen,
    first: np.ndarray,
) -> np.ndarray:
    """The scores with what `covers` said of each shortlist added. The rest of its stack stays below
    it, and a copy goes wherever the photograph it is of (`first`) goes."""
    weighed, highest = scores.copy(), scores.copy()
    np.maximum.at(highest, first, scores)
    answers = chosen.among([[names[index] for index in shown] for shown, _ in lists])
    for (shown, rest), answer in zip(lists, answers):
        if answer is None:
            continue
        weighed[shown] += [answer[names[index]] for index in shown]
        if rest:
            weighed[shown] += max(0.0, highest[rest].max() + BEATEN - weighed[shown].min())
    return np.minimum(scores + (weighed - scores)[first], RAISED)


def raised(scores: np.ndarray, contests: list[tuple[int, list[int]]]) -> np.ndarray:
    """The scores with the winners of each `(loser, winners)` above the loser and in the order they
    were in. One raised may have beaten another, so it is gone over again; a few that beat each
    other in a ring would go on rising, so not for ever, and never past `RAISED`."""
    scores = scores.copy()
    for _ in range(PASSES):
        settled = True
        for loser, winners in contests:
            short = scores[loser] + BEATEN - scores[winners].min()
            if short > 1e-9:
                scores[winners] += short
                settled = False
        if settled:
            break
    return np.minimum(scores, RAISED)


def assign(
    photos: list[tuple],
    lost: dict[str, list[frozenset[str]]] | None = None,
    parts: dict[str, bytes] | None = None,
    said: dict[tuple[str, str], tuple[bool | None, bool | None]] | None = None,
    made: dict[str, str | None] | None = None,
    matched: matches.Found | None = None,
    judged: judge.Judged | None = None,
    known: dict[str, np.ndarray] | None = None,
    chosen: covers.Chosen | None = None,
) -> dict[str, list[tuple[str, str, float]]]:
    """`{level: [(sha256, stack, score)]}` for every photograph `_PHOTOS` returned.

    `lost` is `verdicts.beaten`: the photographs one lost to, if they are in its stack and show as
    many of its people, go up until they are above it. So they do above a copy of it, which nobody
    was shown. Going up and not down keeps them above everything `taste` put below it, too.
    `parts` is `details.read`, `said` is `together.pairs`, `made` is `edits.read`, `matched`
    is what `matches` found, `judged` answers what is left open, `known` is `faces.known`, and
    `chosen` looks at the best of each stack together.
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
    answers = [row[17] for row in photos]
    whom = [(known or {}).get(name) for name in names]
    wide = np.array([np.nan if row[19] is None else row[19] for row in photos], dtype=float)
    detail = [None if (blob := (parts or {}).get(name)) is None else details.unpack(blob) for name in names]

    hashed = np.array([row[3] is not None for row in photos])
    twice = copies(vectors, hashes, np.where(hashed, measured[:, 2], 0))
    twins: dict[int, set[int]] = {}
    for one, other in twice:
        twins.setdefault(one, set()).add(other)
        twins.setdefault(other, set()).add(one)
    place = {name: index for index, name in enumerate(names)}
    made = {place[one]: place.get(other) for one, other in (made or {}).items() if one in place}
    under = {one: other for one, other in made.items() if other is not None}
    losses = []
    for name, defeats in (lost or {}).items():
        for best in defeats if name in place else ():
            winners = {place[one] for one in best if one in place} - set(made)
            copied = {i for i in twins.get(place[name], ()) if not winners & {i, *twins[i]}}
            # A copy of one that won goes up with it, unless it is a copy of the one that lost too.
            theirs = {place[name], *twins.get(place[name], ())}
            winners |= {i for one in winners for i in twins.get(one, ())} - theirs - set(made)
            losses += [(loser, winners) for loser in sorted({place[name], *copied})]

    days = np.where(np.isnan(times), -1, np.nan_to_num(times) // 86400).astype(int)
    # Two moments of one day are two photographs, however alike: a burst is not copies.
    first = originals(
        [(one, other) for one, other in twice
         if not {one, other} & set(under)
         and (days[one] != days[other] or days[one] < 0 or times[one] == times[other])], times)
    alone = first != np.arange(len(photos))
    alone[list(under)] = True
    whole = np.flatnonzero(~np.isin(np.arange(len(photos)), list(under)))
    # An edit whose original is not here gives way too, but not to one that lacks its people.
    behind = np.zeros(len(photos))
    behind[list(made)] = EVERYBODY / 2
    behind[list(under)] = MADE
    looks_alike = look_alike(
        names, np.where(alone, -1, days), times, vectors, colours, layouts, detail, wide, said or {},
        matched, judged)
    if judged:
        judged.close()  # it has answered, and `chosen` needs its memory

    result = {}
    held, shown_before = np.arange(len(photos)), np.zeros(len(photos))
    for level, labels in looks_alike.items():
        labels = labels[first]
        order = whole[np.argsort(labels[whole], kind="stable")]
        crowd = np.zeros(len(photos))
        for stack in np.split(order, np.flatnonzero(np.diff(labels[order])) + 1):
            for part, shown in keeping(stack.tolist(), held, shown_before, found, answers, whom):
                labels[part], crowd[part] = part[0], shown
        held, shown_before = labels.copy(), crowd
        for one, original in under.items():
            labels[one] = labels[original]
        contests = []
        for loser, winners in losses:
            here = [one for one in sorted(winners) if labels[one] == labels[loser] and crowd[one] >= crowd[loser]]
            if here:
                contests.append((loser, here))
        weighed = scores if chosen is None else weigh(
            scores, names, shortlists(scores, labels, crowd, np.flatnonzero(~alone & (behind == 0) & ~np.isnan(tasted))), chosen, first)
        liked = raised(weighed, contests)
        earliest: dict[int, str] = {}
        for index in whole:  # photos are in capture order
            earliest.setdefault(int(labels[index]), names[index])
        result[level] = [
            (names[index], earliest[int(label)], float(liked[index] + EVERYBODY * crowd[index] - behind[index]))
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
    reader=details.load_encoder, seer=best.load_seer, matcher=matches.load_matcher,
    judge_loader=judge.load_judge, chooser=covers.load_chooser, facer=None, **fill
) -> int:
    from photolib import faces  # it reads this module

    config = config or load()
    conn = db.connect(config.catalog_db, config.state_db)
    try:
        report = looks.fill(conn, config.substrate_root, **fill)
        print(f"described {report['described']:,} new photographs", flush=True)
        for sha256 in report["unreadable"]:
            print(f"  no readable preview: {sha256}")
        people.fill(conn, config.substrate_root, finder=finder)
        count_people(conn)
        try:  # first, as who the owner knows decides what can be on top
            (facer or faces.everything)(conn, config.substrate_root)
        except Exception as exc:  # onnxruntime and cv2 raise their own
            if conn.in_transaction:
                conn.execute("ROLLBACK")
            # The stacks do without, and the next run looks at whatever this did not.
            print(f"The faces and pets were not all looked at: {exc}", flush=True)
        if "torch" in sys.modules:  # what comes next looks at how much of the card is free
            sys.modules["torch"].cuda.empty_cache()
        taste.fill(conn, config.substrate_root, taster=taster)
        details.fill(conn, config.substrate_root, encoder=reader)
        matches.fill(conn, config.substrate_root, matcher=matcher)
        edits.fill(conn, config.substrate_root, encoder=fill.get("encoder", looks.load_encoder))
        seer = functools.cache(seer)  # both look through one network, loaded only if there is something new
        best.fill(conn, config.substrate_root, seer=seer)
        style.fill(conn, config.substrate_root, seer=seer)
        started = time.perf_counter()
        photos = conn.execute(
            _PHOTOS, (looks.MODEL, looks.MODEL_VERSION, looks.VERSION)
        ).fetchall()
        labels = verdicts.path(config)
        with (closing(judge.Judged(conn, config.substrate_root, judge_loader)) as judged,
              closing(covers.Chosen(conn, config.substrate_root, chooser)) as chosen):
            assigned = assign(
                photos, verdicts.beaten(conn, verdicts.read(labels)), details.read(conn),
                together.pairs(conn, together.read(labels)), edits.read(conn), matches.Found(conn), judged,
                faces.known(conn), chosen)
        print(f"asked the vision model about {judged.asked:,} pairs"
              + (f", and {judged.missed:,} are left for the next run" if judged.missed else ""))
        print(f"weighed up {chosen.asked:,} stacks"
              + (f", and {chosen.missed:,} are left for the next run" if chosen.missed else ""))
        store(conn, assigned)
        for level, rows in assigned.items():
            print(f"{level:9} {len(rows):,} photographs in {len({r[1] for r in rows}):,} tiles")
        print(f"grouped in {time.perf_counter() - started:.0f}s")
        return 0
    finally:
        conn.close()


if __name__ == "__main__":
    sys.exit(run())
