"""Fit the numbers in `photolib.stacks` to what agents said belongs together, and test them.

    python scripts/fit_stacks.py            # prints the constants to put in photolib/stacks.py
    python scripts/fit_stacks.py basis <file.npy>   # what `details` keeps of each part, from this library

Needs scikit-learn, and `basis` does not. Run `python -m photolib.stacks` first, so that every photograph has been described, and keep some
answers with `scripts/stack_sheets.py`. Reads the catalog and `labels.sqlite3` and changes neither.

Two logistic regressions: one says how likely two photographs are of the same subject, and one how
likely they are to look alike. Then every threshold is tried by how well whole stacks agree with
the answers. Days are split in five, and each day is scored by weights that never saw it, because
two photographs of one day are too alike to be a fair test of each other. `row` and `day` are tried
here without the groups of the stricter level, which the site starts them from, so what this says of
them is a little rough.
"""

from __future__ import annotations

import sys
from collections.abc import Iterable
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from typing import NamedTuple

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from photolib import db, details, edits, looks, matches, stacks, together, verdicts
from photolib.config import load, substrate_path

FOLDS = 5
WORKERS = 6
SAMPLED = 100  # days on which every two photographs are compared, for `line`
ONE_SHEET = 12  # photographs, so no answer about a run is longer
LOOKS = tuple(stacks.SIMILAR)  # the measures `similar` weighs; `same` weighs the time as well
LINES = {"WHOLE": "whole", "MUTUAL": "mutual", "KNOWN": "known", "FOUND": "found"}
GRID = {
    "subject": ((0.15, 0.3, 0.45), (0.0, 0.3, 0.6, 0.9, 1.2, 1.6)),
    "row": ((0.35, 0.5, 0.7, 0.85), (-1.0, -0.6, -0.3, 0.0, 0.3, 0.6)),
    "day": ((0.35, 0.5, 0.7, 0.85), (-1.2, -0.8, -0.5, -0.2, 0.1, 0.4)),
}
ANSWER = {"subject": 3, "day": 4, "row": 5}  # the column of `truth` each level is tested on


class Day(NamedTuple):
    names: list[str]
    times: np.ndarray
    measures: dict[str, np.ndarray]  # one table for each, in capture order
    turned: np.ndarray | float = 0.0  # what `stacks` adds where the camera was turned between them


def timed(times: np.ndarray) -> dict[str, np.ndarray]:
    """How long between each two, and the longest pause on the way, as `stacks.same` counts them."""
    n = len(times)
    pause = np.zeros((n, n))
    for k in range(1, n):
        pause[:k, k] = np.maximum(pause[:k, k - 1], times[k] - times[k - 1])
    return {
        "apart": np.log1p(np.abs(times[:, None] - times[None])),
        "pause": np.log1p(np.maximum(pause, pause.T)),
    }


def measured(config, wanted: Iterable[str] | None = None, compare: float = stacks.COMPARE) -> list[Day]:
    """Every day with one of the `wanted` photographs in it, or all, as `photolib.stacks` measures it.

    Two less alike than `compare` are not compared part by part."""
    usual, stacks.COMPARE = stacks.COMPARE, compare
    try:
        return _measured(config, wanted)
    finally:
        stacks.COMPARE = usual


def _measured(config, wanted: Iterable[str] | None) -> list[Day]:
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    made, parts, found = edits.read(conn), details.read(conn), matches.Found(conn)
    days: dict[str, list[tuple]] = {}
    for row in conn.execute(stacks._PHOTOS, (looks.MODEL, looks.MODEL_VERSION, looks.VERSION)):
        if row[0] not in made and not np.isnan(stacks.taken(row[1], row[2])):
            days.setdefault(row[1][:10], []).append(row)
    conn.close()
    keep = None if wanted is None else set(wanted)
    out = []
    for rows in days.values():
        names = [row[0] for row in rows]
        if len(rows) < 2 or keep is not None and not keep.intersection(names):
            continue
        table = stacks.measure(
            np.stack([np.frombuffer(row[4], "<f4") for row in rows]),
            *(np.stack([np.frombuffer(row[at], "<f2") for row in rows]).astype(np.float32) for at in (5, 6)),
            [details.unpack(parts[name]) if name in parts else None for name in names],
            found.among(names))
        times = np.array([stacks.taken(row[1], row[2]) for row in rows])
        wide = np.array([np.nan if row[19] is None else row[19] for row in rows], float)
        turned = stacks.TURNED * (np.abs(wide[:, None] - wide) == 1)
        out.append(Day(names, times, table | timed(times), turned))
    return out


def truth(days: list[Day], said: dict) -> np.ndarray:
    """A row for each pair somebody answered: day, the two places in it, and whether they are the
    same, look alike, and are in one run. -1 where two judges disagreed or it cannot be told."""
    where = {name: (at, i) for at, day in enumerate(days) for i, name in enumerate(day.names)}
    rows = []
    for pair, answers in said.items():
        (one, i), (other, j) = (where.get(name, (-1, -1)) for name in pair)
        if one == other >= 0:
            rows.append((one, *sorted((i, j)), *(-1 if answer is None else int(answer) for answer in answers)))
    alike = {(day, i, j): like for day, i, j, _, like in rows}
    # A run is known only where everything between the two was on the sheet too.
    runs = []
    for day, i, j, *_ in rows:
        between = [alike.get((day, i, k), -1) for k in range(i + 1, j + 1)] if j - i < ONE_SHEET else [-1]
        runs.append(min(between, key=lambda answer: (answer >= 0, answer)))  # not known goes before no
    return np.c_[np.array(rows, int).reshape(-1, 5), np.array(runs, int)]


def split(rows: np.ndarray, folds: int = FOLDS) -> dict[int, int]:
    """Which fold each whole day is in, so that each fold has about as many pairs."""
    days, count = np.unique(rows[:, 0], return_counts=True)
    full, fold = np.zeros(folds), {}
    for at in np.argsort(-count, kind="stable"):
        fold[int(days[at])] = int(full.argmin())
        full[full.argmin()] += count[at]
    return fold


def features(days: list[Day], rows: np.ndarray, names: Iterable[str]) -> np.ndarray:
    names = list(names)
    out = np.zeros((len(rows), len(names)))
    for at in np.unique(rows[:, 0]):
        here = rows[:, 0] == at
        i, j = rows[here, 1], rows[here, 2]
        out[here] = np.stack([days[at].measures[name][i, j] for name in names], 1)
    return out


def regress(x: np.ndarray, yes: np.ndarray, day: np.ndarray) -> tuple[np.ndarray, float]:
    """Weights and a start, on the measures as they are. A day with a thousand pairs does not count
    a thousand times: each pair weighs one over the square root of how many its day has."""
    from sklearn.linear_model import LogisticRegression

    _, place, count = np.unique(day, return_inverse=True, return_counts=True)
    middle, spread = x.mean(0), np.maximum(x.std(0), 1e-9)
    model = LogisticRegression(max_iter=1000).fit((x - middle) / spread, yes, sample_weight=1 / np.sqrt(count[place]))
    weights = model.coef_[0] / spread
    return weights, float(model.intercept_[0] - (weights * middle).sum())


def teach(days: list[Day], rows: np.ndarray) -> tuple[tuple[np.ndarray, float], tuple[np.ndarray, float]]:
    """The two regressions, for `stacks.SAME` and `stacks.SIMILAR`."""
    out = []
    for column, names in ((3, stacks.SAME), (4, stacks.SIMILAR)):
        some = rows[rows[:, column] >= 0]
        out.append(regress(features(days, some, names), some[:, column] > 0, some[:, 0]))
    return tuple(out)


def scored(day: Day, taught) -> tuple[np.ndarray, np.ndarray]:
    """What `stacks.look_alike` would start from with these weights."""
    return tuple(
        np.clip(start + sum(weight * day.measures[name] for name, weight in zip(names, weights)),
                -stacks.SAID, stacks.SAID) + day.turned
        for (weights, start), names in zip(taught, (stacks.SAME, stacks.SIMILAR)))


def count(labels: np.ndarray, rows: np.ndarray, column: int) -> np.ndarray:
    """Pairs rightly together, wrongly together, wrongly apart and rightly apart."""
    rows = rows[rows[:, column] >= 0]
    together_, yes = labels[rows[:, 1]] == labels[rows[:, 2]], rows[:, column] > 0
    return np.array([(together_ & yes).sum(), (together_ & ~yes).sum(), (~together_ & yes).sum(),
                     (~together_ & ~yes).sum()])


def f1(counted: np.ndarray) -> float:
    right, wrong, missed, _ = counted
    return 2 * right / max(1, 2 * right + wrong + missed)


def attempt(job: tuple[np.ndarray, np.ndarray, np.ndarray]) -> dict:
    """One day stacked with every threshold there is to try."""
    same, similar, rows = job
    out = {}
    for level, (averages, thresholds) in GRID.items():
        table, merge = same if level == "subject" else similar, stacks.runs if level == "row" else stacks.group
        for average in averages:
            for threshold in thresholds:
                out[level, average, threshold] = count(merge(table, threshold, average), rows, ANSWER[level])
    return out


def line(name: str, days: list[Day]) -> tuple[float, float]:
    """What a measure usually is for two photographs as alike as these, for those never compared.

    `days` has the parts of every two compared, however unlike. `known` is of whole photographs, and
    is only ever missing with one of them, so it goes by all. `found` is never there for the unlike,
    so it goes by the least alike there are. All of these bend, so one line for everything is wrong
    where it is needed."""
    x, y = [], []
    for day in days:
        alike = day.measures["alike"]
        some = np.ones_like(alike, bool) if name == "known" else alike < stacks.COMPARE + 0.1
        if name == "found":
            some &= alike >= stacks.COMPARE
        some = np.triu(some, 1)
        x.append(alike[some])
        y.append(day.measures[name][some])
    slope, start = np.polyfit(np.concatenate(x), np.concatenate(y), 1)
    return float(slope), float(start)


def report(days: list[Day], rows: np.ndarray, unlike: list[Day]) -> None:
    fold = split(rows)
    where = np.array([fold[at] for at in rows[:, 0]])
    held = [teach(days, rows[where != k]) for k in range(FOLDS)]
    jobs = [(*scored(days[at], held[k]), rows[rows[:, 0] == at]) for at, k in fold.items()]
    jobs.sort(key=lambda job: -len(job[0]))
    total: dict = {}
    with ProcessPoolExecutor(WORKERS) as pool:
        for tried in pool.map(attempt, jobs):
            for key, counted in tried.items():
                total[key] = total.get(key, 0) + counted
    best = {level: max((key for key in total if key[0] == level), key=lambda key: f1(total[key])) for level in GRID}
    print("On days the weights were not fitted to:")
    for level, key in best.items():
        now = total.get((level, stacks.AVERAGE[level], stacks.LEVELS[level]))
        print(f"  {level:8} F1 {f1(total[key]):.3f}, {total[key][1]} joined wrongly, {total[key][2]} missed"
              + (f"; with the thresholds there now {f1(now):.3f}" if now is not None else ""))

    print("\n# for photolib/stacks.py")
    print("LEVELS =", {level: key[2] for level, key in best.items()})
    print("AVERAGE =", {level: key[1] for level, key in best.items()})
    for name, names, (weights, start) in zip(("SAME", "SIMILAR"), (stacks.SAME, stacks.SIMILAR), teach(days, rows)):
        print(f"{name} =", {one: round(float(weight), 4) for one, weight in zip(names, weights)})
        print(f"{name}_BIAS = {start:.4f}")
    for constant, name in LINES.items():
        print(f"{constant} = ({', '.join(f'{number:.4f}' for number in line(name, unlike))})")


def basis(target: Path, photos: int = 2000, parts: int = 60_000) -> None:
    """The average part, and the directions parts differ in most, over some of this library's."""
    config = load()
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    names = [row[0] for row in conn.execute("SELECT DISTINCT rep_sha256 FROM photo ORDER BY 1")]  # any order will do
    conn.close()
    rng, encode, seen = np.random.default_rng(0), details.load_encoder(), []
    for name in rng.permutation(names)[:photos]:
        frame = details.prepare(substrate_path(config.substrate_root, str(name)))
        if frame is not None:
            seen.append(encode(frame[None])[0].astype(np.float32))
    every = np.concatenate(seen)
    middle = every.mean(0)
    some = every[rng.permutation(len(every))[:parts]] - middle
    directions = np.linalg.eigh(some.T @ some)[1][:, ::-1][:, :details.SIZE].T
    np.save(target, np.vstack([middle, directions]).astype("<f4"))


def main(argv: list[str]) -> int:
    if argv[:1] == ["basis"] and len(argv) == 2:
        basis(Path(argv[1]))
        return 0
    if argv:
        print(__doc__)
        return 2
    import sklearn  # noqa: F401  # or it would be missed only after everything was measured

    config = load()
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    said = together.pairs(conn, together.read(verdicts.path(config)))
    conn.close()
    days = measured(config, {name for pair in said for name in pair})
    rows = truth(days, said)
    print(f"{len(rows):,} answered pairs on {len(np.unique(rows[:, 0])):,} days")
    if len(np.unique(rows[:, 0])) < FOLDS:
        print("Too few days to test on. Have more sheets judged first.")
        return 1
    some = np.random.default_rng(0).permutation(len(days))[:SAMPLED]
    report(days, rows, measured(config, {days[at].names[0] for at in some}, compare=-1.0))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
