"""Which photographs somebody said are of the same thing, or only look alike.

Each verdict is kept as it was given: the photographs shown, which of them are the same subject
seen again, which look alike at a glance, by whom and against which rubric. It is read as pairs,
which stay true however photographs are grouped, so `photolib.stacks` believes them over its own
measurements wherever both photographs are in the library.

They are in `labels.sqlite3`, beside the catalog, because nothing can make them again.
"""

from __future__ import annotations

import json
import sqlite3
from collections.abc import Iterable
from contextlib import closing
from itertools import combinations
from pathlib import Path
from typing import NamedTuple

from photolib import verdicts

SCHEMA = """
CREATE TABLE IF NOT EXISTS together_verdict (
  id      INTEGER PRIMARY KEY,
  shown   TEXT NOT NULL,      -- JSON: every sha256 on the sheet, in the order drawn
  same    TEXT NOT NULL,      -- JSON: lists of sha256s, each the same subject seen again
  similar TEXT NOT NULL,      -- JSON: lists of sha256s, each looking alike at a glance
  judge   TEXT NOT NULL,      -- 'owner', or the model that looked
  rubric  TEXT REFERENCES cover_rubric(id),
  at      TEXT NOT NULL,
  UNIQUE (shown, judge, at)
);
"""

Groups = tuple[tuple[str, ...], ...]


class Together(NamedTuple):
    shown: tuple[str, ...]
    same: Groups
    similar: Groups
    judge: str
    rubric: str | None
    at: str


def keep(labels: Path, given: Iterable[Together], rubrics: Iterable[str] = ()) -> int:
    """Add verdicts, and the text they were judged by. One already there is left alone."""
    verdicts.keep(labels, (), rubrics)
    with closing(sqlite3.connect(labels, timeout=10)) as conn, conn:
        conn.executescript(SCHEMA)
        before = conn.total_changes
        conn.executemany(
            "INSERT OR IGNORE INTO together_verdict (shown, same, similar, judge, rubric, at)"
            " VALUES (?, ?, ?, ?, ?, ?)",
            [(json.dumps(v.shown), json.dumps(v.same), json.dumps(v.similar), v.judge, v.rubric, v.at)
             for v in given])
        return conn.total_changes - before


def read(labels: Path) -> list[Together]:
    if not labels.is_file():
        return []
    with closing(sqlite3.connect(labels.as_uri() + "?mode=ro", uri=True, timeout=10)) as conn:
        if not conn.execute("SELECT 1 FROM sqlite_master WHERE name = 'together_verdict'").fetchone():
            return []
        return [
            Together(tuple(json.loads(shown)), *(tuple(map(tuple, json.loads(g))) for g in groups), *rest)
            for shown, *groups, judge, rubric, at in conn.execute(
                "SELECT shown, same, similar, judge, rubric, at FROM together_verdict ORDER BY id")
            for rest in [(judge, rubric, at)]
        ]


def pairs(
    conn: sqlite3.Connection, given: Iterable[Together]
) -> dict[tuple[str, str], tuple[bool | None, bool | None]]:
    """`{(one, other): (same subject, looks alike)}`, by each tile's present file, sorted.

    The owner's word is final. Where two agents disagree it is None: neither is right often enough
    to overrule what was measured."""
    tile = dict(conn.execute(
        "SELECT m.sha256, p.rep_sha256 FROM photo_member AS m JOIN photo AS p ON p.id = m.photo_id"))
    heard: dict[tuple[str, str], dict[str, tuple[bool, bool]]] = {}
    for verdict in sorted(given, key=lambda v: v.at):
        same, similar = (
            {photo: number for number, group in enumerate(groups) for photo in group}
            for groups in (verdict.same, verdict.similar)
        )
        for one, other in combinations(verdict.shown, 2):
            answer = tuple(
                one in where and where[one] == where.get(other) for where in (same, similar))
            pair = tuple(sorted((tile.get(one, one), tile.get(other, other))))
            if pair[0] != pair[1]:
                heard.setdefault(pair, {})[verdict.judge] = answer
    return {
        pair: by[verdicts.OWNER] if verdicts.OWNER in by else tuple(
            answers[0] if len(set(answers)) == 1 else None for answers in zip(*by.values()))
        for pair, by in heard.items()
    }
