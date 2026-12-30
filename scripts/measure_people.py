"""Measure how well faces and pets are told apart here, from the names the owner has given.

    python scripts/measure_people.py [<catalog.sqlite3> <state.sqlite3>]

The likenesses that count as one person or one animal, in `photolib.faces` and `photolib.pets`,
were fitted to one library. Name a dozen people and each pet on `/people`, put right what is wrong
there, run this, and change the constants if they do not fit yours. `docs/methods/people-and-pets.md`
says how to read what it prints.

It reads what is stored, so it takes a minute and no model, and it changes neither database. It
prints counts and nobody's name.
"""

from __future__ import annotations

import sqlite3
import sys
from collections import Counter
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from photolib import db, faces, pets

MOST = 150  # faces of one person looked at, or whoever is photographed most decides everything
WRONG = (0.01, 0.001, 0.0001)  # shares of different pairs let through
CUTS = (0.30, 0.34, 0.38, 0.42, 0.46, 0.50)
CUTS_OF_PETS = (0.50, 0.60, 0.65, 0.70, 0.75, 0.80, 0.85)
FEW = (5, 15)  # examples somebody might be named by
ROUNDS = 20
NOBODY = -1  # the owner said it is nobody to be named

Seen = tuple[np.ndarray, list[tuple[str, int]], np.ndarray, np.ndarray]


def whose(names: list[tuple[str, int]], said: dict) -> np.ndarray:
    """The person of each face the owner spoke for, `NOBODY`, or 0 where nothing was said."""
    return np.array([(said[name] or NOBODY) if name in said else 0 for name in names], int)


def others(who: np.ndarray, person: int, denied: dict[int, np.ndarray]) -> np.ndarray:
    """The faces that are certainly not that person's: another's, nobody's, or said not to be theirs."""
    return (who != person) & ((who != 0) | denied.get(person, np.zeros(len(who), bool)))


def people_of(who: np.ndarray) -> list[int]:
    return sorted(set(who[who > 0].tolist()))


def pairs(seen: Seen, who: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """How alike the plain faces of one person are, in different photographs; those of two named
    people; and those of any other two in one photograph.

    Two in one photograph are two people whoever they are, unless it shows a mirror or a picture.
    The ones of one person flatter the model a little, as it had a say in what was named together."""
    rng = np.random.default_rng(0)
    _, names, plain, vectors = seen
    photo = np.array([sha256 for sha256, _ in names])
    some = [rng.permutation(np.flatnonzero(plain & (who == person)))[:MOST] for person in people_of(who)]
    rows = np.concatenate([np.zeros(0, int), *some])
    alike = faces.likeness(vectors[rows], vectors[rows])
    above = np.triu(np.ones_like(alike, bool), 1)
    apart = photo[rows][:, None] != photo[rows][None]
    one = who[rows][:, None] == who[rows][None]
    used = np.isin(np.arange(len(who)), rows)
    together: dict[str, list[int]] = {}
    for row in np.flatnonzero(plain).tolist():
        together.setdefault(names[row][0], []).append(row)
    beside = [np.zeros(0, np.float32)]
    for found in together.values():
        a, b = np.triu_indices(len(found), 1)
        counted = used[found][a] & used[found][b] & (who[found][a] != who[found][b])
        beside.append(faces.likeness(vectors[found], vectors[found])[a, b][~counted])
    return alike[above & apart & one], alike[above & ~one], np.concatenate(beside)


def held_back(seen: Seen, who: np.ndarray, denied: dict[int, np.ndarray], day: np.ndarray, least: float) -> list[str]:
    """Name each by a few faces, and look for the rest of them on other days.

    For animals this says more than `pairs`: one day's pictures of a pet are nearly one picture."""
    rng = np.random.default_rng(0)
    _, _, plain, vectors = seen
    out = []
    for few in FEW:
        found, taken, asked = [], [], 0
        for person in people_of(who):
            theirs = np.flatnonzero(plain & (who == person))
            answered = (who == person) | others(who, person, denied)
            if len(theirs) < 2 * few:
                continue
            for _ in range(ROUNDS):
                known = rng.choice(theirs, few, replace=False)
                rest = plain & answered & ~np.isin(day, day[known])
                if not (rest & (who == person)).any():
                    continue
                alike = faces.nearest(vectors[rest], vectors[known])
                right = who[rest] == person
                found.append((alike[right] >= least).mean())
                if (~right).any():
                    taken.append((alike[~right] >= least).mean())
                asked += 1
        if asked:
            wrong = f"{np.mean(taken):.1%} of the others answered for" if taken else "there is no other to compare"
            out.append(f"  named by {few}: finds {np.mean(found):.1%} of theirs on other days, and {wrong}")
    return out


def groupings(seen: Seen, who: np.ndarray, denied: dict[int, np.ndarray], cuts: tuple[float, ...]) -> list[str]:
    """What each cut would do to the groups. Good is few groups a person and few with two people."""
    from scipy.cluster.hierarchy import fcluster, linkage

    plain, vectors = seen[2], seen[3]
    if plain.sum() < 2:
        return []
    # As `faces.group` does it, once for every cut.
    far = np.maximum(1 - faces.likeness(vectors[plain], vectors[plain]), 0)
    joined = linkage(far[np.triu_indices(len(far), 1)], "average")
    out = []
    for cut in cuts:
        labels = fcluster(joined, 1 - cut, "distance")
        theirs = {key: count for key, count in Counter(zip(labels.tolist(), who[plain].tolist())).items() if key[1] > 0}
        strange = {person: set(labels[others(who, person, denied)[plain]].tolist()) for person in people_of(who)}
        mixed = len({label for label, person in theirs if label in strange[person]})
        largest: dict[int, int] = {}
        for (_, person), count in theirs.items():
            largest[person] = max(largest.get(person, 0), count)
        out.append(f"  cut {cut:.2f}: {len({label for label, _ in theirs}):5} groups hold a named one, {mixed:3} of them another too; "
                   f"{sum(largest.values()) / max(sum(theirs.values()), 1):.0%} of the named are in their largest")
    return out


def by_clothes(conn: sqlite3.Connection, who: dict) -> str:
    """Hide half of the named faces, and see who their build and clothes say they are. Only what
    the owner said is given to it, not the matches, so a real run finds no fewer."""
    rng = np.random.default_rng(0)
    # `faces.dress` reads `face`, which is this copy while it is there.
    conn.execute("CREATE TEMP TABLE face AS SELECT id, sha256, spot, x, y, w, h, score, clear, vector, grp, animal "
                 "FROM main.face WHERE animal IS NULL")
    try:
        found, _ = faces._rows(conn)
        named = {}
        for sha256, bodies in faces._bodies(conn).items():
            for face in faces._whose(bodies, found.get(sha256, []), {}):
                if face is not None:
                    named[face] = sha256
        place = dict(conn.execute("SELECT id, spot FROM temp.face"))
        named = {face: who[sha256, place[face]] for face, sha256 in named.items() if who.get((sha256, place[face]))}
        hidden = {face for face in named if rng.random() < 0.5}
        conn.executemany("UPDATE temp.face SET clear = 0 WHERE id = ?", [(face,) for face in hidden])
        said = {(sha256, spot): person for face, sha256, spot in conn.execute("SELECT id, sha256, spot FROM temp.face")
                if face not in hidden and (person := who.get((sha256, spot), 0)) != 0}
        guess = {face: person for face, (person, _) in faces.dress(conn, {}, said).items() if face in hidden and person}
    finally:
        conn.execute("DROP TABLE temp.face")
    right = sum(named[face] == person for face, person in guess.items())
    return (f"  build and clothes: of {len(hidden):,} people whose face was hidden, {len(guess):,} were taken for somebody named, "
            f"{right / max(len(guess), 1):.0%} of them rightly, which finds {right / max(len(hidden), 1):.0%}")


def told_apart(seen: Seen, who: np.ndarray) -> list[str]:
    same, named, beside = pairs(seen, who)
    other = np.concatenate([named, beside])
    if not len(same) or not len(other):
        return []
    out = [f"  {len(same):,} pairs of one, {len(other):,} of two: {len(named):,} of two named, "
           f"and {len(beside):,} others in one photograph"]
    for share in WRONG:
        if len(other) * share >= 1:
            cut = np.quantile(other, 1 - share)
            out.append(f"  letting {share:.2%} of two through is {cut:.2f}, and takes {(same >= cut).mean():.1%} of one")
    for name in ("GROUPED", "JOINS", "LIKELY"):
        cut = getattr(faces, name)
        out.append(f"  {name} = {cut:.2f} now, and takes {(same >= cut).mean():.1%} of one and {(other >= cut).mean():.2%} of two"
                   + (f" ({(beside >= cut).mean():.2%} of those in one photograph)" if len(beside) else ""))
    return out


def main(argv: list[str]) -> None:
    conn = db.connect(*(Path(path).resolve() for path in argv), read_only=True)
    said = faces.said_of(conn)
    turned_down: dict[int, set] = {}
    for sha256, spot, person in conn.execute("SELECT sha256, spot, person FROM state.face_not"):
        turned_down.setdefault(person, set()).add((sha256, spot))
    days = dict(conn.execute("SELECT rep_sha256, substr(sort_key, 1, 10) FROM photo"))
    for kind in (None, *pets._kinds(conn)):
        seen = pets._animals(conn, kind) if kind else faces._faces(conn)
        who = whose(seen[1], said)
        denied = {person: np.array([name in names for name in seen[1]], bool) for person, names in turned_down.items()}
        no = sum(denied.values(), np.zeros(len(who), bool)) > 0
        print(f"\n{kind or 'faces'}: {len(who):,}, {seen[2].sum():,} of them plain; {(who > 0).sum():,} are of "
              f"{len(people_of(who))} named, {(who == NOBODY).sum():,} are nobody to be named, {no.sum():,} were turned down", flush=True)
        if not len(people_of(who)):
            continue
        day = np.array([days.get(sha256, "") for sha256, _ in seen[1]])
        least = faces.LIKELY if not kind else (pets.ALIKE_BIRDS if kind == "bird" else pets.ALIKE)[0]
        # Two of a pet in one photograph are often one animal found twice, so only faces are paired.
        lines = [*([] if kind else told_apart(seen, who)), *held_back(seen, who, denied, day, least),
                 *groupings(seen, who, denied, CUTS_OF_PETS if kind else CUTS), *([] if kind else [by_clothes(conn, said)])]
        print(*lines, sep="\n", flush=True)
    conn.close()


if __name__ == "__main__":
    main(sys.argv[1:])
