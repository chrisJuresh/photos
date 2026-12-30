"""The owner's answers about who is who, given on the website on the server, and how they come home.

They are kept there in one small file beside the one of `photolib.taken_out`, encrypted like it:
`out/names`, the answers in the order they were given. A face is its photograph's short name and its
spot, so an answer holds whatever the faces are numbered by then. `photolib.hosted` gives them again to
its catalogue each time it opens it. Apply to grid here asks for them and gives each once to
`state.sqlite3`, as of when it was given there. The next catalogue says which those were, and the
server forgets them. Somebody may be renamed or joined to another at home in between, so an answer is
about a number wherever there is one, and `names.current` says who that is by now.
"""

from __future__ import annotations

import json
import secrets
import sqlite3
from collections.abc import Callable
from pathlib import Path

from photolib import names, taken_out

FILE = "names"
LABEL = "names"

# Somebody first named there is known by the number of the answer that did it until home has
# given them one of its own, which is always less than this. A browser counts to 2**53.
THERE = 1 << 48


# --- the file, on the server ---------------------------------------------------


def opened(key: bytes, blob: bytes) -> list[dict]:
    """Raises InvalidTag for a file made with another library key."""
    return taken_out.unsealed(key, LABEL, blob)


def read(root: Path, key: bytes) -> list[dict]:
    return opened(key, blob) if (blob := taken_out.held(root / FILE, key, LABEL)) else []


def write(root: Path, key: bytes, entries: list[dict]) -> None:
    taken_out.keep(root / FILE, key, LABEL, entries)


def entry(conn: sqlite3.Connection, payload: dict, *, photos: bool) -> dict:
    """What a page asked, to be kept: checked, and by names that last. `photos` is for the two of
    `names.not_in` and `names.put_back`, and otherwise it is one of `names.apply`'s."""
    action = payload.get("action")
    if action not in (("not", "undo") if photos else names.ACTIONS):
        raise names.BadName("action")
    if not names.ready(conn) or not (photos or names.whole(conn)):
        raise names.BadName("faces")
    said = {"id": secrets.token_hex(6), "at": names.clock(), "action": action}
    if action == "undo":
        said["of"] = payload.get("of")
        if not isinstance(said["of"], str) or len(said["of"]) != len(said["id"]):
            raise names.BadName("of")
        return said
    if photos or action in ("yes", "not", "rename", "forget"):
        said["person"] = names.somebody(conn, payload)
    if photos:
        here = {sha for sha, in conn.execute("SELECT sha256 FROM file")}
        said["photos"] = [sha for sha in names.photos_in(payload, names.SHORT) if sha in here]
        return said
    if action in ("name", "rename"):
        said["name"] = names.tidy(payload.get("name"))
        row = conn.execute("SELECT id FROM person WHERE name = ?", (said["name"],)).fetchone()
        if row and row[0] != said.get("person"):
            said["into"] = row[0]  # somebody who is here, whatever they are called at home
    if action not in ("rename", "forget"):
        said["whole"] = action in ("name", "nobody") and "grp" in payload
        said["faces"] = names.spots_of(conn, payload, said["whole"])
    return said


def give(conn: sqlite3.Connection, entries: list[dict]) -> dict[str, dict | None]:
    """Give the answers again to a catalogue just opened, which has the owner's answers up to when it
    was made. Returns what each comes to, for the page, and None for one about somebody who has gone."""
    came: dict[str, dict | None] = {}
    for said in entries:
        outcome: dict | None = {}
        try:
            if said["action"] == "undo":
                if body := (came.get(said["of"]) or {}).get("body"):  # else home has it, and undoes it there
                    names.put_back(conn, conn, body)
            elif "photos" in said:
                told = names.not_in(conn, conn, said, photos=said["photos"], now=said["at"])
                outcome = {"photos": told["photos"], "undo": {"action": "undo", "of": said["id"]}, "body": told["undo"]}
            else:
                person = names.apply(conn, conn, _called(conn, said), spots=_spots(said), whole=said.get("whole", False),
                                     now=said["at"], number=THERE + int(said["id"], 16))
                if said["action"] == "rename":
                    # If that made two one: at home the faces only matched to the one that went are matched again.
                    conn.execute("UPDATE main.face SET person = ? WHERE person IN"
                                 " (SELECT old FROM person_joined WHERE new = ?)", (person, person))
                outcome = {"person": person}
        except names.BadName:
            outcome = None
        came[said["id"]] = outcome
    return came


def _called(state: sqlite3.Connection, said: dict) -> dict:
    """The answer with the name that whoever it goes by has now, if they are still here."""
    row = "into" in said and state.execute(
        "SELECT name FROM person WHERE id = ?", (names.current(state, said["into"]),)).fetchone()
    return said | {"name": row[0]} if row else said


def _spots(said: dict) -> list[tuple[str, int]]:
    return [(sha, spot) for sha, spot in said.get("faces", ())]


# --- here ------------------------------------------------------------------------

# Every answer given here, so that it is once: who it was about by now, and how to undo it.
TABLE = "names_brought"
SCHEMA = f"""
CREATE TABLE IF NOT EXISTS {TABLE} (
  entry      TEXT PRIMARY KEY,
  person     INTEGER,
  undo       TEXT,
  created_at TEXT NOT NULL
) WITHOUT ROWID
"""


def brought(conn: sqlite3.Connection) -> list[str]:
    """Those the server may forget."""
    if not conn.execute("SELECT 1 FROM state.sqlite_master WHERE name = ?", (TABLE,)).fetchone():
        return []
    return [one for one, in conn.execute(f"SELECT entry FROM state.{TABLE}")]


def joined(conn: sqlite3.Connection) -> list[tuple[int, int]]:
    """Who everybody is here that the server may still know by another number."""
    tables = {name for name, in conn.execute("SELECT name FROM state.sqlite_master")}
    found = dict(conn.execute("SELECT old, new FROM state.person_joined")) if "person_joined" in tables else {}
    if TABLE in tables:
        for one, person in conn.execute(f"SELECT entry, person FROM state.{TABLE} WHERE person IS NOT NULL"):
            found[THERE + int(one, 16)] = found.get(person, person)
    return list(found.items())


def bring(state: sqlite3.Connection, catalog: sqlite3.Connection, entries: list[dict],
          before: Callable[[], object] = lambda: None) -> int:
    """Give here what was given there. Returns how many answers were new.

    `state` has `state.sqlite3` as its `main`; `catalog` is only read. `before` runs ahead of the
    first change, if there is one. What the owner has since said here of the same face stands."""
    for table in (SCHEMA, names.RENAMED):
        state.execute(table)
    had = {one for one, in state.execute(f"SELECT entry FROM {TABLE}")}
    new = [said for said in entries if said["id"] not in had]
    if not new:
        return 0
    before()
    # By any of its files, as in `taken_out`; who is in it goes by the one that stands for it now.
    fronts = {sha[:16]: front for sha, front in catalog.execute(
        "SELECT m.sha256, p.rep_sha256 FROM photo_member AS m JOIN photo AS p ON p.id = m.photo_id")}
    for said in new:
        # One at a time, as `catalog` sees the one before only once it is written.
        with names.writing(state):
            person = undo = None
            try:
                person, undo = _bring(state, catalog, said, fronts)
            except names.BadName:
                pass  # whoever it was about has gone from here
            state.execute(f"INSERT INTO {TABLE} VALUES (?, ?, ?, ?)",
                          (said["id"], person, undo and json.dumps(undo), names.clock()))
    return len(new)


def _bring(state, catalog, said: dict, fronts: dict[str, str]) -> tuple[int | None, dict | None]:
    if said["action"] == "undo":
        row = state.execute(f"SELECT undo FROM {TABLE} WHERE entry = ?", (said["of"],)).fetchone()
        if row and row[0]:
            names.put_back(state, catalog, json.loads(row[0]))
        return None, None
    at = said["at"]
    said = said | {field: _here(state, said[field]) for field in ("person", "into") if field in said}
    person = said.get("person")
    if said["action"] == "rename" and state.execute(
            "SELECT 1 FROM person_renamed WHERE person = ? AND created_at > ?", (person, at)).fetchone():
        return person, None
    if said["action"] == "forget" and state.execute(
            "SELECT 1 FROM face_said WHERE person = ? AND created_at > ?", (person, at)).fetchone():
        return person, None
    payload = _called(state, said)
    if "photos" in said:
        later = {sha for sha, in state.execute(
            "SELECT sha256 FROM face_said WHERE person = ? AND created_at > ?", (person, at))}
        photos = [sha for short in said["photos"] if (sha := fronts.get(short) or _full(catalog, "file", short))]
        told = names.not_in(state, catalog, payload, photos=[sha for sha in photos if sha not in later], now=at)
        return person, told["undo"]
    about = person
    if said["action"] == "name":
        row = state.execute("SELECT id FROM person WHERE name = ?", (payload["name"],)).fetchone()
        about = row and row[0]
    spots = [(sha, spot) for short, spot in _spots(said) if (sha := _full(catalog, "face", short))
             and not state.execute(
                 "SELECT 1 FROM face_said WHERE sha256 = ?1 AND spot = ?2 AND created_at > ?4 UNION ALL "
                 "SELECT 1 FROM face_not WHERE sha256 = ?1 AND spot = ?2 AND person = ?3 AND created_at > ?4",
                 (sha, spot, about, at)).fetchone()]
    return names.apply(state, catalog, payload, spots=spots, whole=said.get("whole", False), now=at), None


def _here(state: sqlite3.Connection, person: int) -> int:
    """Somebody's number here, given the one they had there."""
    if person >= THERE:
        row = state.execute(f"SELECT person FROM {TABLE} WHERE entry = ?", (f"{person - THERE:012x}",)).fetchone()
        person = row[0] if row and row[0] is not None else person
    return names.current(state, person)


def _full(catalog: sqlite3.Connection, table: str, short: str) -> str | None:
    row = catalog.execute(f"SELECT sha256 FROM main.{table} WHERE sha256 >= ? AND sha256 < ? LIMIT 1",
                          (short, f"{short}g")).fetchone()
    return row and row[0]
