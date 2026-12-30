"""The names the owner gives to faces: rows in `state.sqlite3`, never files.

`photolib.faces` finds the faces, groups them and matches them to whoever is named; this is what
the website reads of that and what it writes. An answer is about faces by photograph and spot,
so it holds however they are grouped afterwards. The catalog is only ever read here.
"""

from __future__ import annotations

import json
import re
import sqlite3
import threading
from collections.abc import Callable, Iterator
from contextlib import closing, contextmanager
from datetime import UTC, datetime
from pathlib import Path

from photolib import rebuild

# How sure a match is, by how alike the face is. Under the least that `faces.LIKELY` takes is
# somebody whose face says too little, known by their build and clothes.
SURE = 0.45  # not worth looking over again
LIKELY = 0.38
UNSURE = 0.25
ACTIONS = ("name", "yes", "not", "nobody", "rename", "forget")
MAX_FACES = 50_000
MAX_NAME = 60
SHOWN = 12  # faces of a group drawn to know it by
MAX_ID = 2**63 - 1
SHA256 = re.compile(r"[0-9a-f]{64}")
SHORT = re.compile(r"[0-9a-f]{16}")  # what the site on the server calls a photograph by
_EITHER = re.compile(r"[0-9a-f]{16}(?:[0-9a-f]{48})?")

# Who is not in a photograph at all. `face_not` is about one face, and with only that the next one
# in the same photograph would be taken for them. Made at the first answer and not by a migration,
# as `photolib.hidden` does.
ABSENT = """
CREATE TABLE IF NOT EXISTS photo_not (
  sha256     TEXT NOT NULL,
  person     INTEGER NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (sha256, person)
) WITHOUT ROWID
"""

# Who somebody is by now whose name was joined to another's, and when somebody was last renamed: an
# answer given on the site on the server may be from before either. Made as `ABSENT` is.
JOINED = "CREATE TABLE IF NOT EXISTS person_joined (old INTEGER PRIMARY KEY, new INTEGER NOT NULL)"
RENAMED = "CREATE TABLE IF NOT EXISTS person_renamed (person INTEGER PRIMARY KEY, created_at TEXT NOT NULL)"

# Whose each face is: what the owner said, else who it was matched to unless they said it is not
# them. Joined to `person`, as somebody forgotten can still be in the catalog until it is matched again.
WHOSE = """
SELECT f.id, f.sha256, f.animal, n.id AS person, s.one AS one, CASE WHEN s.spot IS NULL THEN f.sure END AS sure
FROM main.face AS f
LEFT JOIN state.face_said AS s ON s.sha256 = f.sha256 AND s.spot = f.spot
JOIN state.person AS n ON n.id = CASE WHEN s.spot IS NULL THEN f.person ELSE s.person END
WHERE s.spot IS NOT NULL OR NOT EXISTS (
  SELECT 1 FROM state.face_not AS x WHERE x.sha256 = f.sha256 AND x.spot = f.spot AND x.person = f.person)
"""

# Where a photograph goes in the grid of somebody's, by the surest face of theirs in it. The same
# levels as `level`, in the order of how often they are wrong; what the owner said and what is
# nearly certain are one, as neither is to be looked over. `TIER` is one of `TIERS` by number.
TIERS = (
    ("Sure", ""),
    ("Likely", "Good matches, now and then somebody who looks like them."),
    ("By clothes and build", "Too little of the face shows. They look like this within the hour."),
    ("Unsure", "Looks a little like them. Expect strangers here."),
)
TIER = (f"CASE WHEN sure IS NULL OR sure >= {SURE} THEN 0 WHEN sure >= {LIKELY} THEN 1"
        f" WHEN sure >= {UNSURE} THEN 3 ELSE 2 END")

# The faces nobody has answered for and nobody was matched to.
_UNNAMED = f"""
FROM main.face AS f JOIN main.photo AS p ON p.rep_sha256 = f.sha256
WHERE f.grp IS NOT NULL
  AND NOT EXISTS (SELECT 1 FROM state.face_said AS s WHERE s.sha256 = f.sha256 AND s.spot = f.spot)
  AND f.id NOT IN (SELECT id FROM ({WHOSE}))
"""


class BadName(ValueError):
    def __init__(self, field: str) -> None:
        super().__init__(field)
        self.field = field


def ready(conn: sqlite3.Connection) -> bool:
    """Whether anybody was found: not in a library never looked at, nor on a site published before they were."""
    table = conn.execute("SELECT 1 FROM main.sqlite_master WHERE name = 'face'").fetchone()
    return bool(table and conn.execute("SELECT 1 FROM main.face LIMIT 1").fetchone())


def whole(conn: sqlite3.Connection) -> bool:
    """Whether all that the People page needs is here: a site published before it was sent the faces
    only knows who is in which photograph."""
    return ready(conn) and "grp" in _columns(conn)


def _columns(conn: sqlite3.Connection) -> set[str]:
    return {row[1] for row in conn.execute("PRAGMA main.table_info(face)")}


def clock() -> str:
    return datetime.now(UTC).isoformat(timespec="seconds")


# --- reading ------------------------------------------------------------------

# How well a picture shows who it is of: a clear face, or a whole animal, and neither far away.
SHOWS = """CASE WHEN f.animal IS NULL THEN f.clear * min(f.h * 8, 1)
  ELSE f.score * f.clear * min(f.h * 2, 1) * CASE
    WHEN min(f.x, f.y, 1 - f.x - f.w, 1 - f.y - f.h) > 0.02 THEN 1 ELSE 0.8 END END"""


def _shows(conn: sqlite3.Connection) -> str:
    """The same, worked out already on the site on the server, which is not told all that it takes."""
    columns = _columns(conn)
    return "f.shows" if "shows" in columns else SHOWS if "clear" in columns else "NULL"


def counted(conn: sqlite3.Connection) -> list[tuple[int, str, int]]:
    """Everybody named who is in a photograph: id, name and how many, the most first."""
    rows = conn.execute(f"""
        SELECT n.id, n.name, count(DISTINCT w.sha256) FROM ({WHOSE}) AS w
        JOIN main.photo AS p ON p.rep_sha256 = w.sha256
        JOIN state.person AS n ON n.id = w.person GROUP BY n.id""")
    return sorted(rows, key=lambda one: (-one[2], one[1].casefold()))


def everybody(conn: sqlite3.Connection) -> list[dict]:
    """Everybody named, the one in most photographs first."""
    people = {
        person: {"id": person, "name": name, "photos": 0, "unsure": 0, "face": None}
        for person, name in conn.execute("SELECT id, name FROM state.person")}
    rows = conn.execute(f"""
        SELECT person, count(DISTINCT w.sha256), sum(sure < ?) FROM ({WHOSE}) AS w
        JOIN main.photo AS p ON p.rep_sha256 = w.sha256 GROUP BY person""", (SURE,))
    for person, photos, unsure in rows:
        people[person] |= {"photos": photos, "unsure": unsure or 0}
    # The clearest of the faces the owner answered for.
    for person, face, _ in conn.execute(f"""
        SELECT w.person, w.id, max((w.sure IS NULL) * 1000 + {_shows(conn)})
        FROM ({WHOSE}) AS w JOIN main.face AS f ON f.id = w.id GROUP BY w.person"""):
        people[person]["face"] = face
    return sorted(people.values(), key=lambda one: (-one["photos"], one["name"].casefold()))


def groups(conn: sqlite3.Connection) -> list[dict]:
    """The groups nobody has named, whoever looks like a friend first and then by size."""
    found: dict[int, dict] = {}
    for grp, face, sha256, friend, animal, _ in conn.execute(
        f"SELECT f.grp, f.id, f.sha256, f.friend, f.animal, {_shows(conn)} {_UNNAMED} ORDER BY 6 DESC"
    ):
        one = found.setdefault(grp, {"grp": grp, "friend": False, "animal": animal, "faces": [], "shas": set(), "count": 0})
        one["friend"] |= bool(friend)
        one["count"] += 1
        # One face to a photograph, the clearest first.
        if len(one["faces"]) < SHOWN and sha256 not in one["shas"]:
            one["faces"].append(face)
        one["shas"].add(sha256)
    out = [{"grp": one["grp"], "friend": one["friend"], "animal": one["animal"], "faces": one["faces"], "count": one["count"],
            "photos": len(one["shas"])} for one in found.values()]
    return sorted(out, key=lambda one: (not one["friend"], -one["photos"], one["grp"]))


def _where(conn: sqlite3.Connection) -> str:
    """Where a face is in its photograph, as shares of it: nowhere on a site published before it was told."""
    return "f.x, f.y, f.w, f.h" if "x" in _columns(conn) else "NULL, NULL, NULL, NULL"


def _listed(face: int, sha256: str, *box: float | None) -> dict:
    """A face for the People page, which rings it in its photograph."""
    return {"id": face, "s": sha256} | ({} if None in box else {"box": [round(one, 4) for one in box]})


def level(sure: float | None) -> str:
    """How a face came to be somebody's: `said` by the owner, or matched."""
    if sure is None:
        return "said"
    return "certain" if sure >= SURE else "likely" if sure >= LIKELY else "unsure" if sure >= UNSURE else "clothes"


def of(conn: sqlite3.Connection, *, person: int | None = None, grp: int | None = None) -> list[dict]:
    """Every face of somebody, the least sure first, or of an unnamed group, the vaguest first."""
    if person is not None:
        rows = conn.execute(f"""
            SELECT w.sure, w.id, w.sha256, {_where(conn)} FROM ({WHOSE}) AS w
            JOIN main.photo AS p ON p.rep_sha256 = w.sha256 JOIN main.face AS f ON f.id = w.id WHERE w.person = ?
            ORDER BY w.sure IS NULL, coalesce(w.one, 0), w.sure, w.id""", (person,))
        return [{**_listed(*face), "level": level(sure)} for sure, *face in rows]
    rows = conn.execute(f"SELECT f.id, f.sha256, {_where(conn)} {_UNNAMED} AND f.grp = ? ORDER BY f.clear, f.id", (grp,))
    return [_listed(*face) for face in rows]


def not_them(conn: sqlite3.Connection, person: int) -> list[dict]:
    """The faces taken for somebody that the owner said are not theirs, the latest first."""
    rows = conn.execute(f"""
        SELECT f.id, f.sha256, {_where(conn)} FROM state.face_not AS x
        JOIN main.face AS f ON f.sha256 = x.sha256 AND f.spot = x.spot
        JOIN main.photo AS p ON p.rep_sha256 = f.sha256
        WHERE x.person = ? AND NOT EXISTS (  -- both can be there once two names are joined
          SELECT 1 FROM state.face_said AS s WHERE s.sha256 = x.sha256 AND s.spot = x.spot AND s.person = x.person)
        ORDER BY x.created_at DESC, f.id""", (person,))
    return [_listed(*face) for face in rows]


def among(conn: sqlite3.Connection, photos: list[str]) -> list[dict]:
    """Everybody named who is in these photographs, the one in most of them first: in how many, and
    the clearest of the faces there that are taken for them, where there are pictures of faces."""
    face, best = ("w.id", f"max({_shows(conn)})") if whole(conn) else ("NULL", "NULL")
    rows = conn.execute(f"""
        SELECT n.id, n.name, count(DISTINCT w.sha256), {face}, {best} FROM ({WHOSE}) AS w
        JOIN main.face AS f ON f.id = w.id JOIN state.person AS n ON n.id = w.person
        WHERE w.sha256 IN (SELECT value FROM json_each(?)) GROUP BY n.id""", (json.dumps(photos),))
    found = [{"id": person, "name": name, "photos": count, "face": face} for person, name, count, face, _ in rows]
    return sorted(found, key=lambda one: (-one["photos"], one["name"].casefold()))


def absent(conn: sqlite3.Connection) -> set[tuple[str, int]]:
    """Every photograph the owner said somebody is not in, with who."""
    if not conn.execute("SELECT 1 FROM state.sqlite_master WHERE name = 'photo_not'").fetchone():
        return set()
    return set(conn.execute("SELECT sha256, person FROM state.photo_not"))


def crop(conn: sqlite3.Connection, face: int) -> bytes | None:
    row = conn.execute("SELECT crop FROM main.face WHERE id = ?", (face,)).fetchone()
    return row and row[0]


# --- matching, after something was said ---------------------------------------


class Matcher:
    """Runs `photolib.faces match` in the background after an answer, and once more if another
    came meanwhile. It writes the catalog, which a request never does."""

    def __init__(self, *, permitted: Callable[[], bool], after: Callable[[], None] = lambda: None,
                 run=rebuild._spawn) -> None:
        self._permitted, self._after, self._run = permitted, after, run
        self._lock = threading.Lock()
        self._asked = False
        self.busy = False
        self.failed = False

    def soon(self) -> None:
        with self._lock:
            self._asked = True
            if self.busy or not self._permitted():
                return
            self.busy = True
        threading.Thread(target=self._work, daemon=True).start()

    def _work(self) -> None:
        while True:
            with self._lock:
                if not self._asked:
                    self.busy = False
                    return
                self._asked = False
            try:
                code = self._run(rebuild.REPO_ROOT, ("-m", "photolib.faces", "match"), lambda line: None)
            except OSError:
                code = 1
            self.failed = code != 0
            self._after()


# --- writing ------------------------------------------------------------------


@contextmanager
def writing(state: sqlite3.Connection) -> Iterator[None]:
    """All of it or none. Inside another, it is that one's to finish."""
    if state.in_transaction:
        yield
        return
    state.execute("BEGIN IMMEDIATE")
    try:
        yield
        state.execute("COMMIT")
    except BaseException:
        state.execute("ROLLBACK")
        raise


def apply(state: sqlite3.Connection, catalog: sqlite3.Connection, payload: dict, *, spots: list | None = None,
          whole: bool = False, now: str | None = None, number: int | None = None) -> int | None:
    """Carry out one answer. Returns who it was about, where it was about somebody.

    `{"action": "name", "name": <new or known>, "grp": <id> | "faces": [<id>, ...]}`
    `{"action": "yes" | "not", "person": <id>, "faces": [...]}`
    `{"action": "nobody", "grp": <id> | "faces": [...]}`     not somebody to be named
    `{"action": "rename", "person": <id>, "name": ...}`      a name already used joins the two
    `{"action": "forget", "person": <id>}`

    `state` has `state.sqlite3` as its `main`; `catalog` is read to turn face ids into spots. The
    rest is for `photolib.answers`, whose answers were given elsewhere: of which `spots`, whether
    those are a `whole` group, when, and the `number` for somebody new.
    """
    action = payload.get("action")
    if action not in ACTIONS:
        raise BadName("action")
    now = now or clock()
    person = _id(payload, "person") if action in ("yes", "not", "rename", "forget") else None
    name = tidy(payload.get("name")) if action in ("name", "rename") else None
    if spots is None:
        whole = action in ("name", "nobody") and "grp" in payload
        spots = spots_of(catalog, payload, whole) if action not in ("rename", "forget") else []

    with writing(state):
        for table in (ABSENT, JOINED, RENAMED):
            state.execute(table)
        if person is not None:
            person = current(state, person)
            _known(state, person)
        if action == "name":
            state.execute("INSERT INTO person (id, name, created_at) VALUES (?, ?, ?) ON CONFLICT(name) DO NOTHING",
                          (number, name, now))
            person = state.execute("SELECT id FROM person WHERE name = ?", (name,)).fetchone()[0]
        if action in ("name", "yes", "nobody"):
            # What was said of one face stands when its whole group is answered for.
            keep = "WHERE face_said.one = 0" if whole else ""
            state.executemany(
                "INSERT INTO face_said (sha256, spot, person, one, created_at) VALUES (?, ?, ?, ?, ?) "
                "ON CONFLICT(sha256, spot) DO UPDATE SET person = excluded.person, one = excluded.one, "
                f"created_at = excluded.created_at {keep}",
                [(sha256, spot, person, int(not whole), now) for sha256, spot in spots])
            state.executemany("DELETE FROM face_not WHERE sha256 = ? AND spot = ? AND person = ?",
                              [(sha256, spot, person) for sha256, spot in spots])
            state.executemany("DELETE FROM photo_not WHERE sha256 = ? AND person = ?",
                              [(sha256, person) for sha256, _ in spots])
        elif action == "not":
            state.executemany("DELETE FROM face_said WHERE sha256 = ? AND spot = ? AND person = ?",
                              [(sha256, spot, person) for sha256, spot in spots])
            state.executemany("INSERT OR IGNORE INTO face_not VALUES (?, ?, ?, ?)",
                              [(sha256, spot, person, now) for sha256, spot in spots])
        elif action == "rename":
            state.execute("INSERT OR REPLACE INTO person_renamed VALUES (?, ?)", (person, now))
            other = state.execute("SELECT id FROM person WHERE name = ? AND id <> ?", (name, person)).fetchone()
            if other is None:
                state.execute("UPDATE person SET name = ? WHERE id = ?", (name, person))
            else:
                state.execute("UPDATE face_said SET person = ? WHERE person = ?", (other[0], person))
                state.execute("UPDATE OR IGNORE face_not SET person = ? WHERE person = ?", (other[0], person))
                # Where one of the two was not, the other may well have been.
                state.execute("DELETE FROM photo_not WHERE person = ?", (other[0],))
                _drop(state, person)
                state.execute("UPDATE person_joined SET new = ? WHERE new = ?", (other[0], person))
                state.execute("INSERT OR REPLACE INTO person_joined VALUES (?, ?)", (person, other[0]))
                person = other[0]
        elif action == "forget":
            state.execute("DELETE FROM face_said WHERE person = ?", (person,))
            _drop(state, person)
    return person


def not_in(state: sqlite3.Connection, catalog: sqlite3.Connection, payload: dict, *, photos: list[str] | None = None,
           now: str | None = None) -> dict:
    """`{"action": "not", "person": <id>, "photos": [<sha256>, ...]}`: they are in none of these.

    Returns how many of them they were taken to be in, and the body for `put_back` that undoes it."""
    person, now = _id(payload, "person"), now or clock()
    photos = photos_in(payload) if photos is None else photos
    taken = catalog.execute(
        f"SELECT f.sha256, f.spot, f.id, w.one FROM ({WHOSE}) AS w JOIN main.face AS f ON f.id = w.id"
        " WHERE w.person = ? AND w.sha256 IN (SELECT value FROM json_each(?))", (person, json.dumps(photos))).fetchall()
    spots = [(sha, spot) for sha, spot, *_ in taken]
    with writing(state):
        state.execute(ABSENT)
        _known(state, person)
        before = {sha for sha, in state.execute("SELECT sha256 FROM photo_not WHERE person = ?", (person,))}
        new = [sha for sha in dict.fromkeys(photos) if sha not in before]
        state.executemany("DELETE FROM face_said WHERE sha256 = ? AND spot = ? AND person = ?",
                          [(*spot, person) for spot in spots])
        state.executemany("INSERT OR IGNORE INTO face_not VALUES (?, ?, ?, ?)", [(*spot, person, now) for spot in spots])
        # Also where they were not found: they may yet be, by a match that is still running.
        state.executemany("INSERT INTO photo_not VALUES (?, ?, ?)", [(sha, person, now) for sha in new])
    return {"photos": len({sha for sha, _ in spots}), "undo": {
        "action": "undo", "person": person, "photos": new,
        # As each was known: matched, said with its whole group, or said of itself.
        "matched": [face for *_, face, one in taken if one is None],
        "grouped": [face for *_, face, one in taken if one == 0],
        "said": [face for *_, face, one in taken if one == 1],
    }}


def put_back(state: sqlite3.Connection, catalog: sqlite3.Connection, payload: dict) -> None:
    """Undo a `not_in`, by the body it gave. What was only a match is one again, and not an answer."""
    person = _id(payload, "person")
    now = clock()
    found = {field: spots_of(catalog, {"faces": payload[field]}, False) if payload.get(field) else []
             for field in ("matched", "grouped", "said")}
    spots = [spot for some in found.values() for spot in some]
    photos = photos_in(payload, _EITHER) if payload.get("photos") else []
    if not spots and not photos:
        raise BadName("faces")
    with writing(state):
        state.execute(ABSENT)
        _known(state, person)
        state.executemany("DELETE FROM face_not WHERE sha256 = ? AND spot = ? AND person = ?",
                          [(*spot, person) for spot in spots])
        state.executemany("DELETE FROM photo_not WHERE sha256 = ? AND person = ?", [(sha, person) for sha in photos])
        # What was answered since then stands.
        state.executemany("INSERT OR IGNORE INTO face_said (sha256, spot, person, one, created_at) VALUES (?, ?, ?, ?, ?)",
                          [(*spot, person, int(field == "said"), now) for field in ("grouped", "said") for spot in found[field]])


def in_photos(catalog: sqlite3.Connection, payload: dict) -> list[dict]:
    """`{"photos": [<sha256>, ...]}`: `among`."""
    return among(catalog, photos_in(payload))


def current(state: sqlite3.Connection, person: int) -> int:
    """Who that is by now."""
    if not state.execute("SELECT 1 FROM sqlite_master WHERE name = 'person_joined'").fetchone():
        return person
    row = state.execute("SELECT new FROM person_joined WHERE old = ?", (person,)).fetchone()
    return row[0] if row else person


def carry(old: Path, new: Path) -> None:
    """Have one state database give nobody a number that another has given, so that rolling triage back
    makes nobody somebody else, least of all to an account of the hosted site that is for them."""
    with closing(sqlite3.connect(f"{old.as_uri()}?mode=ro", uri=True)) as conn:
        if not conn.execute("SELECT 1 FROM sqlite_master WHERE name = 'sqlite_sequence'").fetchone():
            return
        given = conn.execute("SELECT seq FROM sqlite_sequence WHERE name = 'person'").fetchone()
    if not given:
        return
    with closing(sqlite3.connect(new)) as conn, conn:
        # From before there were people, it may have no such table, which only SQLite can make.
        conn.execute("CREATE TABLE _counted (id INTEGER PRIMARY KEY AUTOINCREMENT)")
        conn.execute("DROP TABLE _counted")
        last = conn.execute("SELECT max(seq) FROM sqlite_sequence WHERE name = 'person'").fetchone()[0] or 0
        conn.execute("DELETE FROM sqlite_sequence WHERE name = 'person'")
        conn.execute("INSERT INTO sqlite_sequence VALUES ('person', ?)", (max(last, *given),))


def _known(state: sqlite3.Connection, person: int) -> None:
    if not state.execute("SELECT 1 FROM person WHERE id = ?", (person,)).fetchone():
        raise BadName("person")


def somebody(conn: sqlite3.Connection, payload: dict) -> int:
    person = current(conn, _id(payload, "person"))
    _known(conn, person)
    return person


def photos_in(payload: dict, name: re.Pattern = SHA256) -> list[str]:
    photos = payload.get("photos")
    if (not isinstance(photos, list) or not photos
            or any(not isinstance(one, str) or not name.fullmatch(one) for one in photos)):
        raise BadName("photos")
    return photos


def _drop(state: sqlite3.Connection, person: int) -> None:
    state.execute("DELETE FROM face_not WHERE person = ?", (person,))
    state.execute("DELETE FROM photo_not WHERE person = ?", (person,))
    state.execute("DELETE FROM person WHERE id = ?", (person,))


def _id(payload: dict, field: str) -> int:
    value = payload.get(field)
    if type(value) is not int or not 0 < value <= MAX_ID:
        raise BadName(field)
    return value


def tidy(value) -> str:
    if not isinstance(value, str):
        raise BadName("name")
    name = " ".join(value.split())
    if not name or len(name) > MAX_NAME or not name.isprintable():
        raise BadName("name")
    return name


def spots_of(catalog: sqlite3.Connection, payload: dict, whole: bool) -> list[tuple[str, int]]:
    if whole:
        found = catalog.execute(
            f"SELECT f.sha256, f.spot {_UNNAMED} AND f.grp = ?", (_id(payload, "grp"),)).fetchall()
        if not found:
            raise BadName("grp")
        return found
    ids = payload.get("faces")
    if (not isinstance(ids, list) or not 0 < len(ids) <= MAX_FACES
            or any(type(one) is not int or not 0 < one <= MAX_ID for one in ids)):
        raise BadName("faces")
    found = []
    for one in dict.fromkeys(ids):
        row = catalog.execute("SELECT sha256, spot FROM main.face WHERE id = ?", (one,)).fetchone()
        if row is None:
            raise BadName("faces")
        found.append(row)
    return found
