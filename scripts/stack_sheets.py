"""Sheets of photographs for agents to say which belong together, and what they answered.

    python scripts/stack_sheets.py draw <folder> run=220 alike=220
    python scripts/stack_sheets.py draw <folder> near=60 weak=40 random=40
    python scripts/stack_sheets.py draw <folder> split=60 joined=70 random=30 --against <older catalog>
    python scripts/stack_sheets.py score <folder> [--against <older catalog>]   # how the stacks did
    python scripts/stack_sheets.py keep <folder>    # into labels.sqlite3, for scripts/fit_stacks.py

`draw` leaves numbered sheets in <folder>/sheets, the rules as RUBRIC.md, what is on each sheet in
key.json, and a list of sheets for each judge in answers/<judge>-<n>.todo.txt. A judge writes
answers/<judge>-<n>.json. Nobody who judges may see another's answers, or key.json, which says why
each sheet was drawn: give the judges a copy of the folder without it.

Needs scipy for `weak`. The kinds of sheet:

- `run`: photographs as they were taken. `alike`: one photograph and those of its day most like it.
- `near`: two stacks the scoring almost joined. `weak`: the two loosest halves of one stack.
- `split` and `joined`: what the stacks of `--against` held together and these do not, and the other
  way about. Both ways, or whichever is stricter looks the better. Keep a copy of the catalog
  from before a change to compare with.
- `random`: a run from any day, which says how things usually are and not only where they are hard.

Every kind but the first two shows only photographs nobody has judged. A photograph that looks like
a screen or a paper is left out, and so is one that is hidden from Claude. Without the weights that
know a screen nothing is drawn, unless `--unscreened` says that the owner has looked. The sheets are
photographs: they never go in git or online. Reads the catalog, and only `keep` writes.
"""

from __future__ import annotations

import argparse
import json
import random
import shutil
import sqlite3
import sys
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
from datetime import datetime
from itertools import combinations
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import fit_stacks

from photolib import db, hidden, looks, stacks, taste, together, verdicts
from photolib.config import load, substrate_path

RUBRIC = Path(__file__).resolve().parents[1] / "docs" / "methods" / "stacks-rubric.md"
KINDS = ("run", "alike", "near", "weak", "split", "joined", "random")
EVERY = ("run", "alike")  # these may show a photograph again
JUDGES = ("sonnet", "opus")
SHARE = 40  # sheets for one agent
SCREEN = 0.4  # how likely a screen or a paper may be
SAME = 0.93  # two this alike are one shot to a reader, so an `alike` sheet takes others first
MOST_A_DAY = 2  # sheets of one kind, so that one big day does not decide anything
LEVELS = {"subject": "same", "day": "similar"}  # and the question each is judged by


def thin(photos: list, most: int) -> list:
    """No more than `most` of them, spread evenly."""
    if len(photos) <= most:
        return photos
    return [photos[round(at * (len(photos) - 1) / (most - 1))] for at in range(most)]


def halves(score: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """The two loosest halves of one stack: what is left when all but the last merge is done."""
    from scipy.cluster.hierarchy import fcluster, linkage
    from scipy.spatial.distance import squareform

    apart = stacks.SAID - (score + score.T) / 2
    np.fill_diagonal(apart, 0)
    half = fcluster(linkage(squareform(apart, checks=False), "average"), 2, "maxclust")
    if len(set(half)) == 1:  # all as alike as can be, so any two halves will do
        half = np.arange(len(score)) * 2 // len(score) + 1
    return np.flatnonzero(half == 1), np.flatnonzero(half != 1)


def stacked(catalog: Path) -> dict[str, dict[str, str]]:
    """`{level: {photograph: its stack}}`"""
    with closing(sqlite3.connect(catalog.as_uri() + "?mode=ro", uri=True)) as conn:
        out: dict[str, dict[str, str]] = {level: {} for level in LEVELS}
        for level, name, stack in conn.execute("SELECT level, sha256, stack FROM stack"):
            if level in out:
                out[level][name] = stack
        return out


def changed(one: dict[str, str], other: dict[str, str], fresh: list[str]) -> list[list[str]]:
    """What is one stack in `one` and several in `other`, a few photographs of each part."""
    whole: dict[str, dict[str, list[str]]] = defaultdict(lambda: defaultdict(list))
    for name in fresh:
        if name in one and name in other:
            whole[one[name]][other[name]].append(name)
    out = []
    for parts in whole.values():
        if len(parts) > 1:
            some = sorted(parts.values(), key=len, reverse=True)[:3]
            shown = {name for part in some for name in thin(part, 4 if len(some) > 2 else 5)}
            out.append([name for name in fresh if name in shown])
    return out


def of_day(day: fit_stacks.Day, may: set[str], seen: set[str], now: dict[str, str], rng: random.Random) -> list[tuple]:
    """Everything one day could be asked about, as `(kind, how good a question, photographs)`."""
    names = day.names
    use = [at for at, name in enumerate(names) if name in may]
    if len(use) < 2:
        return []
    out = []
    if len(use) >= 6:
        start = rng.randrange(max(1, len(use) - verdicts.MOST + 1))
        out.append(("run", rng.random() / len(use), use[start:start + verdicts.MOST]))
        seed, alike = rng.choice(use), day.measures["alike"]
        likest = sorted(use, key=lambda at: -alike[seed, at])[:3 * verdicts.MOST]
        chosen: list[int] = []
        for strict in (True, False):
            for at in likest:
                if len(chosen) < verdicts.MOST and at not in chosen and (
                        not strict or all(alike[at, other] < SAME for other in chosen)):
                    chosen.append(at)
        out.append(("alike", rng.random() / len(use), sorted(chosen)))
    use = [at for at in use if names[at] not in seen]
    if len(use) >= 6:
        start = rng.randrange(len(use) - 5)
        out.append(("random", rng.random() / len(use), use[start:start + 10]))
    score = stacks.same(day.measures, day.times)
    share, threshold = stacks.AVERAGE["subject"], stacks.LEVELS["subject"]
    groups: dict[str, list[int]] = defaultdict(list)
    for at in use:
        if names[at] in now:
            groups[now[names[at]]].append(at)
    for one, other in combinations(groups.values(), 2):
        between = score[np.ix_(one, other)]
        link = share * between.mean() + (1 - share) * between.max()
        if threshold - 2.2 < link < threshold:
            out.append(("near", threshold - link, sorted(thin(one, 5) + thin(other, 5))))
    for group in groups.values():
        if len(group) > 1:
            one, other = ([group[at] for at in half] for half in halves(score[np.ix_(group, group)]))
            out.append(("weak", float(score[np.ix_(one, other)].mean()), sorted(thin(one, 5) + thin(other, 5))))
    return [(kind, worth, [names[at] for at in some]) for kind, worth, some in out]


def choose(offers: list[tuple[str, float, str, list[str]]], want: dict[str, int], rng: random.Random) -> list[tuple]:
    """The sheets to draw, from `(kind, worth, day, photographs)`. The hardest few hundred of each
    kind are mixed, and no photograph is on two sheets of the kinds that must be new."""
    out, used = [], set()
    for kind, many in want.items():
        some = sorted((offer for offer in offers if offer[0] == kind), key=lambda offer: offer[1])
        if kind in ("near", "weak"):
            some = some[:6 * many]
            rng.shuffle(some)
        days: Counter = Counter()
        for _, _, day, shown in some:
            if sum(days.values()) == many:
                break
            if kind not in EVERY and (days[day] >= MOST_A_DAY or used.intersection(shown)):
                continue
            days[day] += 1
            used.update(shown)
            out.append((kind, shown))
        print(f"{kind:7} {sum(days.values())} sheets of {len(some)} there could be, from {len(days)} days")
    rng.shuffle(out)
    return out


def draw(folder: Path, want: dict[str, int], against: Path | None, unscreened: bool, seed: int) -> int:
    config, rng = load(), random.Random(seed)
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    vectors = conn.execute(
        "SELECT p.rep_sha256, v.vector FROM photo AS p JOIN fingerprint AS v ON v.sha256 = p.rep_sha256"
        " WHERE v.model = ? AND v.version = ?", (looks.MODEL, looks.MODEL_VERSION)).fetchall()
    screen = taste.screens()(np.stack([np.frombuffer(vector, "<f4") for _, vector in vectors]))
    may = set(hidden.allowed(conn, [
        name for (name, _), likely in zip(vectors, screen) if unscreened or likely <= SCREEN]))
    tile = dict(conn.execute(  # a photograph may show another file now than when it was judged
        "SELECT m.sha256, p.rep_sha256 FROM photo_member AS m JOIN photo AS p ON p.id = m.photo_id"))
    conn.close()
    if not may:
        print("Nothing may be shown. Without the weights that know a screen, see --unscreened.")
        return 1
    seen = {tile.get(name, name) for one in together.read(verdicts.path(config)) for name in one.shown}
    now, days = stacked(config.catalog_db), fit_stacks.measured(config)
    before = stacked(against) if against else None
    offers = []
    for at, day in enumerate(days):
        # A day that is bigger is offered more often to the first round, which needs many sheets.
        for turn in range(1 + len(day.names) // 50 if set(want) & set(EVERY) else 1):
            offers += [(kind, worth, str(at), shown) for kind, worth, shown in of_day(day, may, seen, now["subject"], rng)
                       if turn == 0 or kind in EVERY]
        if before:
            fresh = [name for name in day.names if name in may and name not in seen]
            for level in LEVELS:
                for kind, one, other in (("split", before, now), ("joined", now, before)):
                    offers += [(kind, rng.random(), str(at), shown) for shown in changed(one[level], other[level], fresh)]
    sheets = choose(offers, want, rng)
    (folder / "sheets").mkdir(parents=True)
    (folder / "answers").mkdir()
    key = {f"{number:04}": {"why": kind, "photos": shown} for number, (kind, shown) in enumerate(sheets, 1)}

    def one(number: str) -> None:
        verdicts.sheet([substrate_path(config.substrate_root, name) for name in key[number]["photos"]],
                       folder / "sheets" / f"{number}.jpg")

    with ThreadPoolExecutor(6) as pool:
        list(pool.map(one, key))
    (folder / "key.json").write_text(json.dumps(key), encoding="utf-8")
    shutil.copyfile(RUBRIC, folder / "RUBRIC.md")
    agents = -(-len(key) // SHARE)
    for judge in JUDGES:
        for agent in range(agents):
            (folder / "answers" / f"{judge}-{agent + 1}.todo.txt").write_text(
                "\n".join(sorted(key)[agent::agents]), encoding="utf-8")
    print(f"{len(key)} sheets, for {agents} agents of each judge")
    return 0


def readable(answer: object, photos: int) -> bool:
    """Whether it is groups of numbers that are on the sheet, as the rubric asks."""
    try:
        numbers = [number for name in ("same", "similar") for group in answer[name] for number in group]
        return {*numbers, *answer.get("private", [])} <= set(range(1, photos + 1))
    except (AttributeError, KeyError, TypeError):
        return False


def answered(folder: Path) -> tuple[dict, dict[str, dict], dict[str, str]]:
    """What is on each sheet, `{judge: {sheet: answer}}`, and the day each judge answered."""
    key = json.loads((folder / "key.json").read_text(encoding="utf-8"))
    said: dict[str, dict] = {}
    when: dict[str, str] = {}
    for path in sorted((folder / "answers").glob("*.json")):
        judge = path.stem.split("-")[0]
        for sheet, answer in json.loads(path.read_text(encoding="utf-8")).items():
            if sheet not in key or not readable(answer, len(key[sheet]["photos"])):
                print(f"  {path.name}: sheet {sheet} has an answer that cannot be read")
                continue
            said.setdefault(judge, {})[sheet] = answer
        when[judge] = datetime.fromtimestamp(path.stat().st_mtime).astimezone().date().isoformat()
    return key, said, when


def heard(key: dict, said: dict[str, dict], question: str) -> dict[str, list[tuple[str, str, bool | None]]]:
    """For each sheet, every pair and whether it belongs together: None where the judges disagree."""
    out: dict[str, list] = {}
    for sheet, about in key.items():
        answers = [by[sheet] for by in said.values() if sheet in by]
        private = {number for answer in answers for number in answer.get("private", [])}
        for one, other in combinations(range(1, len(about["photos"]) + 1), 2):
            if answers and not private & {one, other}:
                each = {any(one in group and other in group for group in answer[question]) for answer in answers}
                out.setdefault(sheet, []).append(
                    (about["photos"][one - 1], about["photos"][other - 1], each.pop() if len(each) == 1 else None))
    return out


def score(folder: Path, against: Path | None) -> int:
    key, said, _ = answered(folder)
    tables = {"these": stacked(load().catalog_db)} | ({"before": stacked(against)} if against else {})
    print({judge: len(by) for judge, by in said.items()}, "sheets answered")
    for level, question in LEVELS.items():
        pairs = heard(key, said, question)
        every = [answer for sheet, some in pairs.items() if sum(sheet in by for by in said.values()) > 1
                 for *_, answer in some]
        if every:
            print(f"{level}: the judges agree on {1 - every.count(None) / max(1, len(every)):.3f} of {len(every):,} pairs")
        for why in ("every", *sorted({about["why"] for about in key.values()})):
            counted: dict[str, list[np.ndarray]] = {name: [] for name in tables}
            for sheet, some in pairs.items():
                some = [(one, other, yes) for one, other, yes in some if yes is not None and all(
                    name in table[level] for table in tables.values() for name in (one, other))]
                if not some or why not in ("every", key[sheet]["why"]):
                    continue
                yes = np.array([answer for *_, answer in some])
                for name, table in tables.items():
                    joined = np.array([table[level][one] == table[level][other] for one, other, _ in some])
                    counted[name].append(np.array([
                        (joined & yes).sum(), (joined & ~yes).sum(), (~joined & yes).sum(), (~joined & ~yes).sum()]))
            for name, sheets in counted.items():
                if sheets:
                    right, wrong, missed, apart = total = np.sum(sheets, 0)
                    whole = np.mean([one[1] + one[2] == 0 for one in sheets])
                    print(f"  {why:7} {name:7} {len(sheets):4} sheets: right {(right + apart) / total.sum():.3f},"
                          f" F1 {fit_stacks.f1(total):.3f}, joined wrongly {wrong}, missed {missed},"
                          f" wholly right {whole:.2f}")
    return 0


def keep(folder: Path) -> int:
    key, said, when = answered(folder)
    rubric = (folder / "RUBRIC.md").read_text(encoding="utf-8")
    given = []
    for judge, by in said.items():
        for sheet, answer in by.items():
            private = set(answer.get("private", []))
            photos = dict(enumerate(key[sheet]["photos"], 1))
            shown = tuple(name for number, name in photos.items() if number not in private)
            groups = (tuple(tuple(photos[number] for number in group if number not in private)
                            for group in answer[question]) for question in ("same", "similar"))
            if len(shown) > 1:
                given.append(together.Together(
                    shown, *(tuple(filter(None, some)) for some in groups), judge, verdicts.rubric_id(rubric), when[judge]))
    print(f"kept {together.keep(verdicts.path(load()), given, [rubric])} new answers of {len(given)}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("do", choices=("draw", "score", "keep"))
    parser.add_argument("folder", type=Path)
    parser.add_argument("kinds", nargs="*", metavar="kind=sheets")
    parser.add_argument("--against", type=Path)
    parser.add_argument("--unscreened", action="store_true")
    parser.add_argument("--seed", type=int, default=1)
    args = parser.parse_args(argv)
    args.against = args.against and args.against.resolve()
    if args.do == "score":
        return score(args.folder, args.against)
    if args.do == "keep":
        return keep(args.folder)
    want = {kind: int(many) for kind, _, many in (each.partition("=") for each in args.kinds)}
    if not want or not set(want) <= set(KINDS):
        parser.error(f"say how many of which kinds: {', '.join(KINDS)}")
    if {"split", "joined"} & set(want) and not args.against:
        parser.error("split and joined need --against, an older copy of the catalog")
    return draw(args.folder, want, args.against, args.unscreened, args.seed)


if __name__ == "__main__":
    sys.exit(main())
