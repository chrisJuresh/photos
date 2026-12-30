"""Sheets of stacked photographs for agents to say which should be on top, and what they answered.

    python scripts/cover_sheets.py draw <work> train=2400 val=400 test=450 again=120
    python scripts/cover_sheets.py take <work>          # what is missing, and how far Opus agrees with itself
    python scripts/cover_sheets.py keep <work> --judge claude-opus-5-6     # into labels.sqlite3

`draw` leaves numbered sheets in <work>/sheets/<part>, with the rules beside them as RUBRIC.md, and
what is on each in <work>/keys, which no judge may see. A judge writes any number of files
<work>/answers/<part>-<anything>.json. Draw again whenever more are wanted: the numbers go on, and
no photograph is drawn twice.

Whole days go to one part for good, so that nothing taught on `train` has seen anything of the days
in `test`. `val` is for choosing settings, and `test` is only for saying how good the result is.
`again` is some of `test` in another order, for a judge who has not seen the first: how often Opus
picks one of its own favourites is the most that a model could do.

A photograph that looks like a screen or a paper is left out, and so is one that is hidden from
Claude. Without the weights that know a screen (scripts/train_taste.py) nothing is drawn, unless
`--unscreened` says that the owner has looked. The sheets are photographs: they never go in git or
online. Reads the catalog, and only `keep` writes to a database.
"""

from __future__ import annotations

import argparse
import json
import random
import shutil
import sys
import zlib
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from contextlib import closing
from datetime import UTC, datetime
from pathlib import Path
from typing import NamedTuple

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from photolib import covers, db, hidden, looks, stacks, taste, verdicts
from photolib.config import load, substrate_path

RUBRIC = Path(__file__).resolve().parents[1] / "docs" / "methods" / "covers-rubric.md"
PARTS = ("train", "val", "test", "again")
TEST, VAL = 15, 30  # of a hundred days, the first for `test` and those up to the second for `val`
SHOWN = covers.MOST  # as many as the site will show the model
WORKERS = 6

_STACKED = """
SELECT s.level, s.stack, s.sha256, s.score, f.phash, l.contrast, v.vector
FROM stack AS s JOIN file AS f ON f.sha256 = s.sha256 JOIN look AS l ON l.sha256 = s.sha256
JOIN fingerprint AS v ON v.sha256 = s.sha256 AND v.model = ? AND v.version = ?
WHERE s.level IN ('row', 'day') ORDER BY s.level DESC, s.stack, s.sha256
"""


class Row(NamedTuple):
    """One stack as it was judged."""

    photos: list[str]
    best: set[str]
    tiers: list[list[int]]  # places in `photos`, the best group first
    sure: int
    why: str
    at: str = ""  # when it was said: of two answers about one pair, the site hears the later


def part_of(day: str) -> str:
    """The same for a day whenever it is asked, so a second round of sheets leaks nothing."""
    at = zlib.crc32(day.encode()) % 100
    return "test" if at < TEST else "val" if at < VAL else "train"


def key_of(photos: list[str]) -> str:
    return "|".join(sorted(photos))


def keys(work: Path, part: str) -> dict[str, list[str]]:
    file = work / "keys" / f"{part}.json"
    return json.loads(file.read_text(encoding="utf-8")) if file.is_file() else {}


def distinct(rows: list[tuple]) -> list[str]:
    """One of each set of copies. The same picture twice is no choice."""
    if len(rows) < 2:
        return [row[0] for row in rows]
    again = {max(pair) for pair in stacks.copies(
        np.stack([np.frombuffer(row[3], "<f4") for row in rows]),
        np.array([(row[1] or 0) & 0xFFFFFFFFFFFFFFFF for row in rows], np.uint64),
        np.array([row[2] if row[1] is not None else 0 for row in rows]))}
    return [row[0] for at, row in enumerate(rows) if at not in again]


def offered(unscreened: bool, drawn: set[str], rng: random.Random) -> dict[str, list[list[str]]]:
    """Every sheet there could be, by part. Stacks of the stricter level first, and then what only
    the looser one puts together. An edit is left out: it is never on top."""
    config = load()
    with closing(db.connect(config.catalog_db, config.state_db, read_only=True)) as conn:
        rows = conn.execute(_STACKED, (looks.MODEL, looks.MODEL_VERSION)).fetchall()
        day = dict(conn.execute("SELECT rep_sha256, substr(sort_key, 1, 10) FROM photo"))
        screen = taste.screens()
        names = sorted({row[2] for row in rows})
        vector = {row[2]: row[6] for row in rows}
        likely = screen(np.stack([np.frombuffer(vector[name], "<f4") for name in names])) if names else []
        may = set(hidden.allowed(conn, [
            name for name, screened in zip(names, likely) if unscreened or screened <= verdicts.PRIVATE]))
    print(f"{len(may):,} of {len(names):,} stacked photographs may be shown")
    whole: dict[tuple, list[tuple]] = defaultdict(list)
    for level, stack, name, score, *about in rows:
        if name in may and score > -stacks.MADE / 2:
            whole[level, stack].append((name, *about))
    out: dict[str, list[list[str]]] = {"train": [], "val": [], "test": []}
    used = set(drawn)
    for members in whole.values():  # `row` before `day`, as they were read
        fresh = [name for name in distinct(members) if name not in used]
        rng.shuffle(fresh)
        for start in range(0, len(fresh), SHOWN):
            some = fresh[start:start + SHOWN]
            if len(some) > 1:
                used.update(some)
                out[part_of(day[members[0][0]])].append(some)
    return out


def _sheet(job: tuple[list[str], str]) -> None:
    verdicts.sheet([Path(photo) for photo in job[0]], Path(job[1]))


def draw(work: Path, want: dict[str, int], unscreened: bool, seed: int) -> int:
    root, rng = load().substrate_root, random.Random(seed)
    before = {part: keys(work, part) for part in PARTS}
    drawn = {name for part in before.values() for photos in part.values() for name in photos}
    sheets = offered(unscreened, drawn, rng)
    if not any(sheets.values()):
        print("Nothing to show. Without the weights that know a screen, see --unscreened.")
        return 1
    chosen = {part: rng.sample(some, min(want.get(part, 0), len(some))) for part, some in sheets.items()}
    twice = {key_of(photos) for photos in before["again"].values()}
    once = [photos for photos in (*before["test"].values(), *chosen["test"]) if key_of(photos) not in twice]
    chosen["again"] = rng.sample(once, min(want.get("again", 0), len(once)))
    (work / "keys").mkdir(parents=True, exist_ok=True)
    (work / "answers").mkdir(exist_ok=True)
    jobs = []
    for part, some in chosen.items():
        folder = work / "sheets" / part
        folder.mkdir(parents=True, exist_ok=True)
        for number, first in enumerate(some, len(before[part]) + 1):
            photos = rng.sample(first, len(first))
            while part == "again" and photos == first:
                photos = rng.sample(first, len(first))
            before[part][f"{number:04}"] = photos
            jobs.append(([str(substrate_path(root, name)) for name in photos], str(folder / f"{number:04}.jpg")))
        (work / "keys" / f"{part}.json").write_text(json.dumps(before[part]), encoding="utf-8")
        print(f"{part:5} {len(some)} new sheets of {len(sheets.get(part, once))} there could be, {len(before[part])} in all")
    shutil.copyfile(RUBRIC, work / "sheets" / "RUBRIC.md")
    with ProcessPoolExecutor(min(WORKERS, len(jobs) or 1)) as pool:
        list(pool.map(_sheet, jobs, chunksize=8))
    return 0


def answered(work: Path, part: str) -> tuple[dict[str, Row], dict[str, str]]:
    """`{sheet: what was said of it}`, and what is wrong with the rest."""
    given: dict[str, dict] = {}
    when: dict[str, str] = {}
    for file in sorted((work / "answers").glob(f"{part}-*.json")):
        try:
            said = dict(json.loads(file.read_text(encoding="utf-8")))
        except (ValueError, TypeError):
            print(f"{file} cannot be read, so its sheets are missing")
            continue
        given |= said
        when |= dict.fromkeys(said, datetime.fromtimestamp(file.stat().st_mtime, UTC).isoformat())
    rows, wrong = {}, {}
    for number, photos in keys(work, part).items():
        answer = given.get(number)
        try:
            if answer is None:
                wrong[number] = "missing"
            elif not answer["best"]:
                wrong[number] = "private"
            elif (sorted(at for group in answer["order"] for at in group) != list(range(1, len(photos) + 1))
                  or set(answer["order"][0]) != set(answer["best"]) or answer["sure"] not in verdicts.SURE):
                wrong[number] = "unreadable"
            else:
                tiers = [[at - 1 for at in group] for group in answer["order"]]
                best = {photos[at] for at in tiers[0]}
                sure = answer["sure"] if len(best) < len(photos) else 0
                rows[number] = Row(photos, best, tiers, sure, str(answer.get("why", ""))[:200], when[number])
        except (KeyError, IndexError, TypeError):
            wrong[number] = "unreadable"
    return rows, wrong


def chance(rows: list[Row]) -> float:
    """How often a photograph picked blindly is one of the best."""
    return float(np.mean([len(row.best) / len(row.photos) for row in rows]))


def take(work: Path) -> int:
    said = {part: answered(work, part) for part in PARTS}
    for part, (rows, wrong) in said.items():
        if not rows and not wrong:
            continue
        sure = Counter(row.sure for row in rows.values())
        print(f"{part:5} {len(rows)} answered; sure {dict(sorted(sure.items()))}; {dict(Counter(wrong.values())) or 'none wrong'}")
        for number, problem in wrong.items():
            if problem != "missing":
                print(f"      {number} {problem}")
    first = {key_of(row.photos): row for row in said["test"][0].values()}
    for least, name in ((1, "any preference"), (2, "a clear one")):
        both = [(first[key_of(row.photos)], row) for row in said["again"][0].values()
                if key_of(row.photos) in first and first[key_of(row.photos)].sure >= least]
        if both:
            hits = np.mean([len(second.best & row.best) / len(second.best) for row, second in both])
            print(f"asked again about {len(both)} stacks with {name}: one of the same favourites {hits:.1%},"
                  f" by chance {chance([row for row, _ in both]):.1%}")
    return 0


def keep(work: Path, judge: str) -> int:
    rubric = (work / "sheets" / "RUBRIC.md").read_text(encoding="utf-8")
    given = [
        verdicts.Verdict(tuple(row.photos), frozenset(row.best), row.sure, row.why, judge, verdicts.rubric_id(rubric), row.at)
        for part in PARTS for row in answered(work, part)[0].values()]
    old = {(verdict.shown, verdict.judge) for verdict in verdicts.read(verdicts.path(load()))}
    new = [verdict for verdict in given if (verdict.shown, judge) not in old]
    print(f"kept {verdicts.keep(verdicts.path(load()), new, [rubric])} new answers of {len(given)}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("do", choices=("draw", "take", "keep"))
    parser.add_argument("work", type=Path)
    parser.add_argument("parts", nargs="*", metavar="part=sheets")
    parser.add_argument("--judge")
    parser.add_argument("--unscreened", action="store_true")
    parser.add_argument("--seed", type=int, default=1)
    args = parser.parse_args(argv)
    if args.do == "take":
        return take(args.work)
    if args.do == "keep":
        if not args.judge:
            parser.error("say who judged, such as --judge claude-opus-5-6")
        return keep(args.work, args.judge)
    want = {part: int(many) for part, _, many in (each.partition("=") for each in args.parts)}
    if not want or not set(want) <= set(PARTS):
        parser.error(f"say how many sheets of which parts: {', '.join(PARTS)}")
    return draw(args.work, want, args.unscreened, args.seed)


if __name__ == "__main__":
    sys.exit(main())
