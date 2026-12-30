"""Who else may see the website on the server, and whose photographs each of them sees.

The owner makes an account there, on `/accounts`: a password, and the people it is for. Whoever signs
in with that password gets the photographs any of them is in and nothing else. `photolib.hosted` cuts
its catalogue down to those before it answers anything, so what an account may not see is not there to
be asked for, and a photograph published later comes along by itself.

The accounts are one small file on the server, `out/accounts`. Each is the library key wrapped by a
key that scrypt makes from the account's password, as `key.json` is by the owner's, and what the account
may see, encrypted with the library key. So the file says nothing to whoever reads it, and nobody without
the library key can widen an account, only put an older file back. But the password of an account does open
the library key to somebody who also has the server's disk, which is why it must be as long as the owner's.
"""

from __future__ import annotations

import hashlib
import json
import os
import secrets
import sqlite3
from collections.abc import Iterable
from datetime import UTC, datetime
from pathlib import Path
from typing import NamedTuple

from cryptography.exceptions import InvalidTag

from photolib import browse, names, sealed

FILE = "accounts"
MAX_ACCOUNTS = 50
MAX_PEOPLE = 200


class Taken(ValueError):
    """Somebody has that password already, and a password is all that anybody signs in with."""


class Full(ValueError):
    """There are `MAX_ACCOUNTS`."""


class Account(NamedTuple):
    id: str
    name: str  # what the owner calls it
    people: tuple[int, ...]  # the ids of `state.person`, which are never used twice; see `current`
    unsure: bool  # with the photographs that are less surely theirs
    created: str


# --- the file ------------------------------------------------------------------


def _read(root: Path) -> dict:
    """`{"salt", "accounts": {id: {"key", "about"}}}`. One salt for all, so that a password is tried on
    every account for the price of one."""
    try:
        return json.loads((root / FILE).read_bytes())
    except FileNotFoundError:
        return {"salt": os.urandom(sealed.SALT_BYTES).hex(), "accounts": {}}


def _write(root: Path, held: dict) -> None:
    part = root / f"{FILE}.part"
    with part.open("wb") as handle:
        handle.write(json.dumps(held).encode())
        handle.flush()
        os.fsync(handle.fileno())
    part.replace(root / FILE)


def _about(key: bytes, who: str, entry: dict) -> Account:
    """Raises InvalidTag for one made with another library key."""
    told = json.loads(sealed.unseal(key, f"account {who}", bytes.fromhex(entry["about"])))
    return Account(who, told["name"], tuple(told["people"]), told["unsure"], told["created"])


def _lock_id(who: str, entry: dict) -> str:
    return hashlib.sha256(f"{who} {entry['key']}".encode()).hexdigest()


def lock_ids(root: Path) -> dict[str, str]:
    """That of each account's sessions, which a new password changes."""
    return {who: _lock_id(who, entry) for who, entry in _read(root)["accounts"].items()}


def _wrapping(held: dict, password: str) -> bytes:
    return sealed.password_key(password, bytes.fromhex(held["salt"]), sealed.SCRYPT)


def _opened(held: dict, wrapping: bytes) -> tuple[bytes, str] | None:
    """The library key and the account whose password made `wrapping`."""
    for who, entry in held["accounts"].items():
        try:
            key = sealed.unseal(wrapping, f"account key {who}", bytes.fromhex(entry["key"]))
            _about(key, who, entry)  # not one left from before the library key was replaced
            return key, who
        except InvalidTag:
            continue
    return None


def listed(root: Path, key: bytes) -> list[Account]:
    """All of them, the first made first."""
    found = []
    for who, entry in _read(root)["accounts"].items():
        try:
            found.append(_about(key, who, entry))
        except InvalidTag:
            continue
    return found


# --- signing in ----------------------------------------------------------------


def unlock(root: Path, password: str) -> tuple[bytes, str, str] | None:
    """The library key, the account with this password, and the `lock_id` of its sessions."""
    held = _read(root)
    if not held["accounts"] or len(password) > sealed.MAX_PASSWORD:
        return None
    found = _opened(held, _wrapping(held, password))
    return found and (*found, _lock_id(found[1], held["accounts"][found[1]]))


def signed_in(root: Path, who: str, key_for) -> tuple[bytes, Account] | None:
    """The library key and the account as it is now, if `key_for(lock_id)` gives the key. An account
    that was removed, or has another password since, has no session."""
    entry = _read(root)["accounts"].get(who)
    if entry is None or (key := key_for(_lock_id(who, entry))) is None:
        return None
    try:
        return key, _about(key, who, entry)
    except InvalidTag:
        return None


# --- the owner's changes ---------------------------------------------------------


def save(root: Path, key: bytes, account: Account, password: str | None) -> None:
    """Add this account, or change it. A `password` signs out whoever used the last one, and a new
    account needs one. Raises Taken where another account has it."""
    held = _read(root)
    before = held["accounts"].get(account.id)
    if before is None and len(held["accounts"]) >= MAX_ACCOUNTS:
        raise Full
    wrapped = before and before["key"]
    if password is not None:
        sealed.strong_enough(password)
        wrapping = _wrapping(held, password)
        if (found := _opened(held, wrapping)) and found[1] != account.id:
            raise Taken
        wrapped = sealed.seal(wrapping, f"account key {account.id}", key).hex()
    if wrapped is None:
        raise names.BadName("password")
    told = {"name": account.name, "people": account.people, "unsure": account.unsure, "created": account.created}
    about = sealed.seal(key, f"account {account.id}", json.dumps(told).encode())
    held["accounts"][account.id] = {"key": wrapped, "about": about.hex()}
    _write(root, held)


def remove(root: Path, who: str) -> None:
    held = _read(root)
    if held["accounts"].pop(who, None) is not None:
        _write(root, held)


def asked(payload: dict, before: Account | None, known: set[int]) -> Account:
    """The account a request describes. Raises BadName with the field that is wrong."""
    people = payload.get("people")
    if (not isinstance(people, list) or not 0 < len(people) <= MAX_PEOPLE
            or any(type(one) is not int or one not in known for one in people)):
        raise names.BadName("people")
    if not isinstance(payload.get("unsure"), bool):
        raise names.BadName("unsure")
    return Account(
        before.id if before else secrets.token_hex(8),
        names.tidy(payload.get("name")),
        tuple(sorted(set(people))),
        payload["unsure"],
        before.created if before else datetime.now(UTC).isoformat(timespec="seconds"),
    )


# --- which photographs -----------------------------------------------------------

# In a catalogue as `photolib.hosted` opens it. Not what was taken out there, which is on its way out.
_THEIRS = f"""
SELECT w.id, w.sha256, w.person, {names.TIER} AS tier FROM ({names.WHOSE}) AS w
JOIN main.photo AS p ON p.rep_sha256 = w.sha256 JOIN main.file AS f ON f.sha256 = w.sha256
WHERE f.kind <> '{browse.OUT}'
"""


def current(conn: sqlite3.Connection, people: Iterable[int]) -> list[int]:
    """Who they are by now: the owner may have said that two are one, and somebody first named on the
    site has another number once home knows of them."""
    return list(dict.fromkeys(names.current(conn, person) for person in people))


def count(conn: sqlite3.Connection, people: Iterable[int]) -> dict[str, int]:
    """How many photographs any of these is in: surely, and at all."""
    if not names.ready(conn):
        return {"sure": 0, "all": 0}
    sure, every = conn.execute(
        f"SELECT count(DISTINCT CASE WHEN tier = 0 THEN sha256 END), count(DISTINCT sha256) FROM ({_THEIRS})"
        " WHERE person IN (SELECT value FROM json_each(?))", (json.dumps(current(conn, people)),)).fetchone()
    return {"sure": sure, "all": every}


def offered(conn: sqlite3.Connection) -> list[dict]:
    """Everybody named, the one surely in most photographs first, and how many that is."""
    if not names.ready(conn):
        return []
    rows = conn.execute(f"""
        SELECT n.id, n.name, count(DISTINCT CASE WHEN tier = 0 THEN sha256 END), count(DISTINCT sha256)
        FROM ({_THEIRS}) JOIN state.person AS n ON n.id = person GROUP BY n.id""")
    found = [{"id": person, "name": name, "sure": sure, "all": every} for person, name, sure, every in rows]
    return sorted(found, key=lambda one: (-one["sure"], -one["all"], one["name"].casefold()))


def _unnamed(who: str, stack: str | None) -> str | None:
    """Another name for a stack, always the same one."""
    if stack is None:
        return None
    name, alone, _ = stack.partition("-alone")
    return hashlib.sha256(f"{who} {name}".encode()).hexdigest()[:16] + alone


def digest(conn: sqlite3.Connection) -> bytes:
    """Of all that a catalogue cut down by `only` says. It changes when that does, and not when
    something changed that the account may not know of."""
    told = hashlib.sha256()
    for schema in ("main", "state"):
        for (table,) in conn.execute(
            f"SELECT name FROM {schema}.sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name").fetchall():
            told.update(f"{schema}.{table}".encode())
            # In an order of its own, as nothing says in which they come.
            for row in sorted(map(repr, conn.execute(f'SELECT * FROM {schema}."{table}"'))):
                told.update(row.encode())
    return told.digest()


def only(conn: sqlite3.Connection, account: Account) -> frozenset[str]:
    """Leave in an open catalogue only what this account may see, and return those photographs.

    Everything else goes: every other photograph, the name of anybody else in these ones, where they
    were copied from, whether there is another like one, and any table that this does not know, so that
    one `photolib.publish` starts to send is not seen by everybody until somebody has thought about it.
    What is left does not hint at the rest either: a stack is named after a photograph that may not be
    here, and the numbers of the photographs say how many there are.
    """
    people = json.dumps(current(conn, account.people))
    conn.execute("PRAGMA query_only = OFF")
    conn.execute("PRAGMA temp_store = MEMORY")
    conn.execute("CREATE TEMP TABLE theirs (face INTEGER PRIMARY KEY, sha256 TEXT)")
    if names.ready(conn):
        conn.execute(
            f"INSERT INTO theirs SELECT id, sha256 FROM ({_THEIRS})"
            " WHERE person IN (SELECT value FROM json_each(?)) AND (tier = 0 OR ?)",
            (people, account.unsure))
    seen = "(SELECT sha256 FROM theirs)"
    keep = {
        "face": "id IN (SELECT face FROM theirs)",
        "photo": f"rep_sha256 IN {seen}",
        "photo_member": f"photo_id IN (SELECT id FROM main.photo WHERE rep_sha256 IN {seen})",
        "person": "id IN (SELECT value FROM json_each(?))",
        "origin": "0",
        "near_dup": "0",
        **{table: f"sha256 IN {seen}" for table in (
            "file", "stack", "best", "style", "people", "stack_fix", "stack_cover", "face_said", "face_not")},
    }
    for schema in ("main", "state"):
        tables = [name for (name,) in conn.execute(
            f"SELECT name FROM {schema}.sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")]
        for table in tables:
            if table in keep:
                given = (people,) if table == "person" else ()
                conn.execute(f'DELETE FROM {schema}."{table}" WHERE ({keep[table]}) IS NOT 1', given)
            else:
                conn.execute(f'DROP TABLE {schema}."{table}"')
    photos = frozenset(sha for (sha,) in conn.execute("SELECT DISTINCT sha256 FROM theirs"))
    conn.execute("DROP TABLE theirs")
    # One with no stack goes by its own name, which would then differ from what the others were given.
    conn.executemany("INSERT OR IGNORE INTO main.stack SELECT ?, sha256, sha256, NULL FROM main.file",
                     [(level,) for level in browse.LEVELS])
    conn.create_function("unnamed", 1, lambda name: _unnamed(account.id, name), deterministic=True)
    for table in ("main.stack", "state.stack_fix"):
        conn.execute(f"UPDATE {table} SET stack = unnamed(stack)")
    conn.execute("CREATE TEMP TABLE numbered AS SELECT id AS old, row_number() OVER (ORDER BY sort_key, id) AS new FROM main.photo")
    conn.execute("CREATE INDEX temp.numbered_old ON numbered(old)")
    conn.execute("UPDATE main.photo_member SET photo_id = (SELECT new FROM numbered WHERE old = photo_id)")
    conn.execute("UPDATE main.photo SET id = -(SELECT new FROM numbered WHERE old = id)")  # clear of those not yet done
    conn.execute("UPDATE main.photo SET id = -id")
    conn.execute("DROP TABLE numbered")
    conn.execute("VACUUM main")  # what was dropped is not kept in memory for as long as they look
    conn.execute("PRAGMA query_only = ON")
    return photos
