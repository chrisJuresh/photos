"""What the owner likes, for `scripts/train_best.py` to learn from, and agents' marks beside it.

    python scripts/liked_photos.py add <list.txt> [--source post]    # what the owner is known to like
    python scripts/liked_photos.py draw <folder> --sets 5            # sheets for agents to mark
    python scripts/liked_photos.py keep <folder> --judge claude-opus-5-6

<list.txt> has one liked photograph on each line: its path as it was imported, or its sha256. More
files of the same photograph, such as the original and an edit, go on the same line after a tab. The
source is `post` for what they would show anybody, `story` for what they only like, and `story-unsaved`
for a guess: `train_best.py` says what each counts for.

`draw` makes one folder for each agent, with `posted-*.jpg` to learn the owner's taste from, numbered
sheets of twelve to mark, and the rules as README.md. Some of what is to be marked is liked too, which
says whether the marks mean anything, and it is on none of that agent's `posted` sheets. key.json,
beside the folders, says which: no agent may see it.

A photograph that looks like a screen or a paper is on no sheet, and nor is one that is hidden from
Claude. Without the weights that know a screen (scripts/train_taste.py) nothing is drawn, unless
`--unscreened` says that the owner has looked. The sheets never go in git or online. Reads the
catalog. `add` and `keep` write to `labels.sqlite3`, and nothing can compute that again: back it up.
"""

from __future__ import annotations

import argparse
import json
import sqlite3
import sys
import zlib
from concurrent.futures import ProcessPoolExecutor
from contextlib import closing
from datetime import UTC, datetime
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from photolib import best, db, hidden, looks, taste, verdicts
from photolib.config import load, substrate_path

RUBRIC = Path(__file__).resolve().parents[1] / "docs" / "methods" / "best-photos-rubric.md"
SOURCES = ("post", "story", "story-unsaved")
EACH, SHEET = 240, 12  # photographs for one agent, and on one sheet
KNOWN = 60  # of an agent's, how many at most are liked already
A_DAY = 4  # photographs, so that one big day does not fill the sheets
SURE, PEOPLE = 0.4, 0.25  # of what is unknown: likely good ones, and ones of people
WORKERS = 6

SCHEMA = """
CREATE TABLE IF NOT EXISTS photo_liked (
  sha256 TEXT NOT NULL,
  source TEXT NOT NULL,      -- 'post', 'story' or 'story-unsaved'
  item   TEXT NOT NULL,      -- one liked photograph; its original and its edits share it
  at     TEXT NOT NULL,
  PRIMARY KEY (source, item, sha256)
);
CREATE TABLE IF NOT EXISTS photo_rating (
  sha256  TEXT NOT NULL,
  score   REAL NOT NULL,     -- out of ten
  judge   TEXT NOT NULL,
  sitting TEXT NOT NULL,     -- one agent's marks, which are compared with one another only
  rubric  TEXT REFERENCES cover_rubric(id),
  at      TEXT NOT NULL,
  PRIMARY KEY (sitting, sha256)
);
"""


def add(listed: Path, source: str) -> int:
    config = load()
    with closing(db.connect(config.catalog_db, config.state_db, read_only=True)) as conn:
        tile = dict(conn.execute("SELECT m.sha256, p.rep_sha256 FROM photo_member AS m JOIN photo AS p ON p.id = m.photo_id"))
        files = {str(Path(path)).lower(): name for name, path in conn.execute("SELECT sha256, path FROM origin")}
    rows, unknown, at = [], [], datetime.now(UTC).date().isoformat()
    for line in filter(None, map(str.strip, listed.read_text(encoding="utf-8-sig").splitlines())):
        said = [part.strip() for part in line.split("\t") if part.strip()]
        found = sorted({tile[name] for part in said if (name := files.get(str(Path(part)).lower(), part)) in tile})
        unknown += [] if found else [line]
        rows += [(name, source, found[0], at) for name in found]
    with closing(sqlite3.connect(verdicts.path(config), timeout=10)) as labels, labels:
        labels.executescript(verdicts.SCHEMA + SCHEMA)
        labels.executemany("INSERT OR IGNORE INTO photo_liked VALUES (?, ?, ?, ?)", rows)
    print(*(f"not in the library: {line}" for line in unknown), f"{len({row[2] for row in rows})} liked photographs", sep="\n")
    return 0


def _sheet(job: tuple[list[str], str, int, int, bool]) -> None:
    """Photographs in a table, without the frames people put round them, numbered or not."""
    from PIL import Image, ImageDraw, ImageFont

    paths, target, across, down, numbered = job
    width, height = 1600 // across, (1200 if numbered else 1100) // down
    page = Image.new("RGB", (width * across, height * down), (40, 40, 40))
    draw, font = ImageDraw.Draw(page), ImageFont.load_default(26)
    for at, path in enumerate(paths):
        image = Image.fromarray(np.ascontiguousarray(best.unframed(np.asarray(Image.open(path).convert("RGB")))))
        image.thumbnail((width - 8, height - 8), Image.LANCZOS)
        x, y = at % across * width + (width - image.width) // 2, at // across * height + (height - image.height) // 2
        page.paste(image, (x, y))
        if numbered:
            draw.rectangle((x, y, x + 40, y + 32), fill=(0, 0, 0))
            draw.text((x + 4, y), str(at + 1), font=font, fill=(255, 255, 0))
    page.save(target, quality=90)


def spread(some: list[str], day: dict[str, str], many: int, rng: np.random.Generator, used: set[str],
           days: dict[str, int]) -> list[str]:
    """`many` of them that are not used yet, and few of any one day. `days` counts for one agent."""
    out = []
    for name in rng.permutation(some).tolist():
        if len(out) == many:
            break
        if name not in used and days.get(day[name], 0) < A_DAY:
            days[day[name]] = days.get(day[name], 0) + 1
            out.append(name)
            used.add(name)
    return out


def draw(folder: Path, sets: int, unscreened: bool, seed: int) -> int:
    config, rng = load(), np.random.default_rng(seed)
    with closing(db.connect(config.catalog_db, config.state_db, read_only=True)) as conn:
        vectors = dict(conn.execute("SELECT sha256, vector FROM fingerprint WHERE model = ? AND version = ?",
                                    (looks.MODEL, looks.MODEL_VERSION)))
        day = {name: when for name, when in conn.execute("SELECT rep_sha256, substr(sort_key, 1, 10) FROM photo") if name in vectors}
        score = (dict(conn.execute("SELECT sha256, score FROM best"))  # there after a first fit
                 or dict(conn.execute("SELECT sha256, score FROM taste")))
        people = {name for name, in conn.execute("SELECT sha256 FROM people WHERE subjects > 0")}
        names = sorted(day)
        likely = taste.screens()(np.stack([np.frombuffer(vectors[name], "<f4") for name in names]))
        may = set(hidden.allowed(conn, [
            name for name, screened in zip(names, likely) if unscreened or screened <= verdicts.PRIVATE]))
    with closing(sqlite3.connect(verdicts.path(config).as_uri() + "?mode=ro", uri=True)) as labels:
        liked: dict[str, list[str]] = {}
        for name, item in labels.execute("SELECT sha256, item FROM photo_liked WHERE source = 'post' ORDER BY item, sha256"):
            liked.setdefault(item, []).append(name)
    known = {name for files in liked.values() for name in files}
    liked_ones = [files[0] for files in liked.values() if files[0] in may]
    if not may or not liked_ones:
        print("Nothing to show: see `add`, and --unscreened for a library without the weights that know a screen.")
        return 1
    unknown = [name for name in names if name in may and name not in known]
    good = sorted((name for name in unknown if name in score), key=lambda name: -score[name])[:len(unknown) // 5]
    if not good:
        print("nothing has a score yet, so what is not liked is drawn by lot, and not likely good ones")
    fold = {name: zlib.crc32(day[name].encode()) % sets for name in liked_ones}  # by day, as `train_best.py` holds out
    used: set[str] = set()
    key, jobs, root = {}, [], config.substrate_root
    folder.mkdir(parents=True)
    for at in range(sets):
        mine = folder / f"set{at + 1}"
        mine.mkdir()
        inside = [name for name in liked_ones if fold[name] == at][:KNOWN]
        left, days = EACH - len(inside), {}
        shown = inside + spread(good, day, round(left * SURE), rng, used, days)
        shown += spread([name for name in unknown if name in people], day, round(left * PEOPLE), rng, used, days)
        shown = rng.permutation(shown + spread(unknown, day, EACH - len(shown), rng, used, days)).tolist()
        posted = rng.permutation([name for name in liked_ones if fold[name] != at]).tolist()
        for start in range(0, len(posted), 40):
            jobs.append((posted[start:start + 40], mine / f"posted-{start // 40 + 1}.jpg", 8, 5, False))
        for start in range(0, len(shown), SHEET):
            jobs.append((shown[start:start + SHEET], mine / f"{start // SHEET + 1:02}.jpg", 4, 3, True))
        (mine / "README.md").write_text(RUBRIC.read_text(encoding="utf-8"), encoding="utf-8")
        key[mine.name] = {"photos": shown, "liked": inside}
    (folder / "key.json").write_text(json.dumps(key), encoding="utf-8")
    with ProcessPoolExecutor(WORKERS) as pool:
        list(pool.map(_sheet, [([str(substrate_path(root, name)) for name in some], str(target), *how) for some, target, *how in jobs]))
    print(f"{len(jobs)} sheets for {sets} agents, who mark {sum(len(one['photos']) for one in key.values()):,} photographs")
    return 0


def keep(folder: Path, judge: str) -> int:
    key = json.loads((folder / "key.json").read_text(encoding="utf-8"))
    rubric, at = RUBRIC.read_text(encoding="utf-8"), datetime.now(UTC).date().isoformat()
    rows = []
    for name, about in key.items():
        file = folder / name / "ratings.json"
        said = json.loads(file.read_text(encoding="utf-8")) if file.is_file() else {}
        said = {int(sheet): marks for sheet, marks in said.items()}
        sheets = [about["photos"][at:at + SHEET] for at in range(0, len(about["photos"]), SHEET)]
        wrong = [at for at, some in enumerate(sheets, 1) if len(said.get(at, ())) != len(some)]
        if wrong:
            print(f"{name}: sheets {wrong} do not have a mark for each photograph, so none of it is kept")
            continue
        marks = [mark for at in range(1, len(sheets) + 1) for mark in said[at]]
        given = [(photo, float(mark)) for photo, mark in zip(about["photos"], marks) if mark is not None]
        liked = set(about["liked"])
        up, rest = ([mark for photo, mark in given if (photo in liked) == yes] for yes in (True, False))
        if up and rest:
            above = np.mean([(one > np.array(rest)).mean() + (one == np.array(rest)).mean() / 2 for one in up])
            print(f"{name}: a liked photograph is marked above another {above:.0%} of the time; 50% would mean nothing")
        rows += [(photo, mark, judge, f"{folder.name}-{name}-{judge}", verdicts.rubric_id(rubric), at) for photo, mark in given]
    with closing(sqlite3.connect(verdicts.path(load()), timeout=10)) as labels, labels:
        labels.executescript(verdicts.SCHEMA + SCHEMA)
        labels.execute("INSERT OR IGNORE INTO cover_rubric VALUES (?, ?)", (verdicts.rubric_id(rubric), rubric))
        new = labels.executemany("INSERT OR IGNORE INTO photo_rating VALUES (?, ?, ?, ?, ?, ?)", rows).rowcount
    print(f"kept {new:,} new marks of {len(rows):,}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("do", choices=("add", "draw", "keep"))
    parser.add_argument("where", type=Path)
    parser.add_argument("--source", choices=SOURCES, default="post")
    parser.add_argument("--sets", type=int, default=5)
    parser.add_argument("--judge")
    parser.add_argument("--unscreened", action="store_true")
    parser.add_argument("--seed", type=int, default=1)
    args = parser.parse_args(argv)
    if args.do == "add":
        return add(args.where, args.source)
    if args.do == "draw":
        return draw(args.where, args.sets, args.unscreened, args.seed)
    if not args.judge:
        parser.error("say who marked them, such as --judge claude-opus-5-6")
    return keep(args.where, args.judge)


if __name__ == "__main__":
    sys.exit(main())
