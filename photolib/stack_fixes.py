"""The owner's corrections to the stacks: rows in `state.sqlite3`, never files.

A fix names the stack one photograph is in, at every level, and beats whatever
`photolib.stacks` computed. The connection these are handed has `state.sqlite3` as its
`main` and cannot see the catalog.
"""

from __future__ import annotations

import re
import sqlite3
from datetime import UTC, datetime

ACTIONS = ("cover", "remove", "join", "reset")
MAX_PHOTOS = 2000
_SHA = re.compile(r"^[0-9a-f]{64}$")
_NAME = re.compile(r"^[0-9a-f]{64}(-alone)?$")


class BadFix(ValueError):
    def __init__(self, field: str) -> None:
        super().__init__(field)
        self.field = field


def apply(conn: sqlite3.Connection, payload: dict) -> int:
    """Carry out one correction and return how many photographs it named.

    `{"action": "remove" | "reset", "photos": [sha256, ...]}`
    `{"action": "join", "photos": [...], "stack": <the stack to put them in>}`
    `{"action": "cover", "photos": [<new cover>], "over": [<the rest of its stack>]}`
    """
    action = payload.get("action")
    if action not in ACTIONS:
        raise BadFix("action")
    photos = _shas(payload.get("photos"), "photos")
    if not photos or (action == "cover" and len(photos) != 1):
        raise BadFix("photos")
    now = datetime.now(UTC).isoformat(timespec="seconds")
    one = [(sha256,) for sha256 in photos]

    if action == "join":
        stack = payload.get("stack")
        if not isinstance(stack, str) or not _NAME.match(stack):
            raise BadFix("stack")
        fixes = [(sha256, stack, now) for sha256 in photos]
    elif action == "remove":
        # Not its own sha256: a stack is named by its earliest member, so that name
        # may be the very stack it is leaving.
        fixes = [(sha256, f"{sha256}-alone", now) for sha256 in photos]
    else:
        fixes = []
    over = [(sha256,) for sha256 in _shas(payload.get("over", []), "over")]

    conn.execute("BEGIN IMMEDIATE")
    try:
        if action == "cover":
            conn.executemany("DELETE FROM stack_cover WHERE sha256 = ?", over)
            conn.execute("INSERT OR REPLACE INTO stack_cover VALUES (?, ?)", (photos[0], now))
        elif action == "reset":
            conn.executemany("DELETE FROM stack_fix WHERE sha256 = ?", one)
            conn.executemany("DELETE FROM stack_cover WHERE sha256 = ?", one)
        else:
            conn.executemany("INSERT OR REPLACE INTO stack_fix VALUES (?, ?, ?)", fixes)
        conn.execute("COMMIT")
    except BaseException:
        conn.execute("ROLLBACK")
        raise
    return len(photos)


def _shas(value, field: str) -> list[str]:
    if (
        not isinstance(value, list)
        or len(value) > MAX_PHOTOS
        or any(not isinstance(item, str) or not _SHA.match(item) for item in value)
    ):
        raise BadFix(field)
    return list(dict.fromkeys(value))
