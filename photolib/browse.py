"""What the grid can be filtered and sorted by, and the SQL that does it.

This is the vocabulary the header offers, and it is deliberately bounded by what
the catalog actually holds *today* rather than by what the schema permits. Every
dimension below was measured against the real 24,536-tile set before it was
added; nothing here filters on a column that is null for the whole corpus.
`file.dims_src` is the one that did not make it -- 0 of 24,536 tiles carry it, so
a "how were the dimensions obtained" facet would be a menu with one empty entry.

Two properties are load-bearing and both are about cost:

  * every filter leaves the default sort on the `photo_sort` index, so a filtered
    page terminates early instead of sorting the library. Measured: 9-15 ms for a
    page under most filters, 100-152 ms for the two that carry a subquery
    (`root`, `grade`), and ~430 ms in the worst case, which is a view narrow
    enough that the index has to be walked to its end to fill one page.
  * `total` costs a full count -- 230-400 ms, because it has to visit every tile
    whatever the filter is -- so it is memoised per filter set by the caller and
    never recomputed per page. See `GridServer.total`.

An alternate sort cannot use the index and pays ~230-290 ms per page to sort
24,536 rows. That is the honest price of "largest first" against this schema and
it is charged only when such a sort is chosen.

Stacking is read and never computed here: `photolib.stacks` wrote which stack every
photograph is in at each level, and the owner's corrections in `state` beat it. One
pass per view gives every stack in the reader's own order; a page is a slice of that.
A filter can only shrink a stack, never split one.

The vocabulary itself is served from `facets`, one pass over the tile set at
startup, so the header can only ever offer a value that exists and can show what
each one would yield.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, replace
from datetime import date

from photolib import mix, names

# The two scalars that live inside `file.quality` as JSON rather than in a
# column of their own. json1 is compiled into the stdlib's SQLite (3.50.4 here),
# and extracting one costs ~50 ms over the tile set on top of the row read --
# acceptable for a filter, which is why `res` exists at all.
SHARPNESS = "json_extract(f.quality, '$.sharpness')"
RESOLUTION = "json_extract(f.quality, '$.resolution_class')"
# How much `photolib.best` thinks the owner would like it. Rounded so that a cursor holding it
# is short enough for `_CURSOR_REAL`.
BEST = "(SELECT round(score, 6) FROM best WHERE sha256 = f.sha256)"
# The index by name: SQLite prefers the primary key, which reads past every `found`.
PEOPLE = "(SELECT subjects FROM people INDEXED BY people_count WHERE sha256 = f.sha256)"

# What a NULL sorts as, so that a sort key is never NULL and a keyset cursor can
# always compare against it. Below every real value in both cases: `best` runs
# -4.1..3.9 and sharpness 0.0..1.24, and a pixel count is never negative.
NULL_NUMBER = -1e9

# Bounds on a request rather than on the data. A dimension nobody could select 64
# distinct values of from a menu of 17 is a request that was not built by the
# header, and a 4 KB camera name is not a camera name. Both are size budgets: the
# values reach SQLite as bound parameters, never as SQL text.
MAX_VALUES = 64
MAX_VALUE_CHARS = 200

STACK_ON = "on"

# The kind `photolib.hosted` gives what was taken out there. Only its catalogue has any.
OUT = "out"

# What a stack is: `photolib.stacks` has the rules and stores one assignment per level;
# `tests/test_stacks.py` asserts these are the levels it writes.
LEVELS = {"subject": "Same subject", "row": "In a row", "day": "Same day"}
LEVEL_HINTS = {
    "subject": "The same thing, however the camera moved.",
    "row": "Photos that look alike, one after another.",
    "day": "Photos that look alike, from the whole day.",
}
DEFAULT_LEVEL = "row"


class BadFilter(ValueError):
    """A malformed filter or sort. `field` names it, and never echoes the value."""

    def __init__(self, field: str) -> None:
        super().__init__(field)
        self.field = field


# --------------------------------------------------------------------------
# sorts


@dataclass(frozen=True)
class Sort:
    """One ordering, as a keyset-pageable (key, id) pair.

    `key` is the SQL expression the rows order by; it must never evaluate to
    NULL, because the cursor comparison `(key, id) < (?, ?)` is unknown against
    one and the page would silently end early. `cursor` says how to validate the
    key coming back from the client, which is a size and type budget and not
    injection defence -- it is bound, not interpolated.

    `indexed` records that this ordering is `photo_sort`'s own, which is the
    difference between a 9 ms page and a 230 ms one. Nothing branches on it: it is
    a claim about the query plan, and the tests are what hold the plan to it.

    `by_cover` places a stack where the photograph drawn for it belongs, rather than
    at whichever of its members comes first.
    """

    key: str
    descending: bool
    cursor: str  # time | int | real
    label: str
    indexed: bool = False
    by_cover: bool = False


SORTS: dict[str, Sort] = {
    # The two the index gives away for free.
    "newest": Sort("p.sort_key", True, "time", "Newest first", indexed=True),
    "oldest": Sort("p.sort_key", False, "time", "Oldest first", indexed=True),
    # Bytes. NOT NULL in the schema, so no coalesce is needed.
    "largest": Sort("f.size", True, "int", "Largest file"),
    "smallest": Sort("f.size", False, "int", "Smallest file"),
    # Pixel count. 22 of 24,536 tiles have no dimensions and sort last either way.
    "biggest": Sort(f"coalesce(f.width * f.height, {NULL_NUMBER})", True, "real", "Most pixels"),
    "tiniest": Sort(f"coalesce(f.width * f.height, {NULL_NUMBER})", False, "real", "Fewest pixels"),
    # The model that picks covers. It scores no videos, and they go last either way.
    "best": Sort(f"coalesce({BEST}, {NULL_NUMBER})", True, "real", "Best photos", by_cover=True),
    "worst": Sort(f"coalesce({BEST}, {-NULL_NUMBER})", False, "real", "Worst photos", by_cover=True),
    # Phase 2b's.
    "sharpest": Sort(f"coalesce({SHARPNESS}, {NULL_NUMBER})", True, "real", "Sharpest"),
    "softest": Sort(f"coalesce({SHARPNESS}, {NULL_NUMBER})", False, "real", "Softest"),
}

DEFAULT_SORT = "newest"
MIXED = ("best", "worst")  # the sorts the sliders move

# A cursor key, per sort. The time pattern is the original one: an ISO timestamp
# and the '-' sentinel undated photos sort on, and nothing else.
_CURSOR_TIME = re.compile(r"^[0-9T:+.Z-]{1,32}$")
_CURSOR_INT = re.compile(r"^-?[0-9]{1,19}$")
_CURSOR_REAL = re.compile(r"^-?[0-9]{1,19}(\.[0-9]{1,10})?(e[+-]?[0-9]{1,3})?$")


def parse_sort(values: list[str]) -> str:
    """The requested sort's name. Unknown is a 400, not a silent fall back to the
    default -- an ordering nobody asked for looks like a bug in the client."""
    if not values:
        return DEFAULT_SORT
    name = values[-1]
    if name not in SORTS:
        raise BadFilter("sort")
    return name


def parse_tier(cursor, values: list[str], query: Query):
    """`parse_cursor`'s answer with the part of the view it is in, where the view has parts."""
    if cursor is None or not query.named:
        return cursor
    if not values or values[-1] not in map(str, range(len(names.TIERS))):
        raise BadFilter("cursor")
    return *cursor, int(values[-1])


def parse_cursor(sort: Sort, before: list[str], before_id: list[str]):
    """The keyset cursor, or None for the first page.

    Both halves or neither: a half cursor has no defensible interpretation. The
    key half is validated against the *requested* sort, so a numeric cursor
    cannot be handed to a timestamp ordering -- SQLite would compare an integer
    against text by storage class and page through nothing.
    """
    if not before and not before_id:
        return None
    if not before or not before_id:
        raise BadFilter("cursor")
    key, identifier = before[-1], before_id[-1]
    if not _CURSOR_INT.match(identifier):
        raise BadFilter("cursor")
    if sort.cursor == "time":
        if not _CURSOR_TIME.match(key):
            raise BadFilter("cursor")
        return key, int(identifier)
    if sort.cursor == "int":
        if not _CURSOR_INT.match(key):
            raise BadFilter("cursor")
        return int(key), int(identifier)
    if not _CURSOR_REAL.match(key.lower()):
        raise BadFilter("cursor")
    return float(key), int(identifier)


# --------------------------------------------------------------------------
# filters

# The categorical dimensions whose vocabulary is fixed here rather than read from
# the corpus, each mapping one token to one SQL term. Anything not in the mapping
# is a 400 naming the dimension: these are enumerations, so an unknown token is a
# malformed request rather than a view that happens to match nothing.
#
# Byte and taste bands are ranges over a continuum. The taste ones are the p90, p75 and
# p25 of `best` version 1 over this library (1.644 / 0.926 / -0.664), to be measured again
# if the model changes. The top tenth is also in the top quarter.
TOP_TENTH, TOP_QUARTER, BOTTOM_QUARTER = 1.644, 0.926, -0.664
ENUMS: dict[str, dict[str, str]] = {
    "orient": {
        "landscape": "f.width > f.height",
        "portrait": "f.width < f.height",
        "square": "f.width = f.height",
        # 22 tiles. Named so they are reachable, since no other filter finds them.
        "unknown": "f.width IS NULL OR f.height IS NULL",
    },
    "res": {
        name: f"{RESOLUTION} = '{name}'"
        for name in ("huge", "large", "medium", "small", "icon")
    },
    "size": {
        "under1mb": "f.size < 1048576",
        "1to5mb": "f.size >= 1048576 AND f.size < 5242880",
        "5to20mb": "f.size >= 5242880 AND f.size < 20971520",
        "20to100mb": "f.size >= 20971520 AND f.size < 104857600",
        "over100mb": "f.size >= 104857600",
    },
    "taste": {
        "top10": f"{BEST} >= {TOP_TENTH}",
        "top25": f"{BEST} >= {TOP_QUARTER}",
        "bottom25": f"{BEST} < {BOTTOM_QUARTER}",
    },
    "people": {
        "nobody": f"{PEOPLE} = 0",
        "one": f"{PEOPLE} = 1",
        "two": f"{PEOPLE} = 2",
        "more": f"{PEOPLE} >= 3",
    },
    "gps": {
        "yes": "f.gps_lat IS NOT NULL AND f.gps_lon IS NOT NULL",
        "no": "f.gps_lat IS NULL OR f.gps_lon IS NULL",
    },
    # Phase 5 collapsed 13,840 RAW+JPEG pairs into one tile each. Which side of
    # that a tile is on is a property of the group, so it is counted, not joined.
    "pair": {
        "pair": "(SELECT count(*) FROM photo_member m WHERE m.photo_id = p.id) > 1",
        "single": "(SELECT count(*) FROM photo_member m WHERE m.photo_id = p.id) = 1",
    },
    # `near_dup` collapses nothing -- see migration 007. This is the only way to
    # see it from the grid, and it reads the tile's representative alone: a
    # pair's RAW half having a neighbour is not the same claim.
    "dup": {
        "dup": "EXISTS (SELECT 1 FROM near_dup nd WHERE nd.sha256 = f.sha256)",
        "unique": "NOT EXISTS (SELECT 1 FROM near_dup nd WHERE nd.sha256 = f.sha256)",
    },
    # How `capture_time` decided the date, grouped: which EXIF tag it came from
    # is a detail, whether it came from EXIF at all is not. A filename or mtime
    # date is a guess about when the photograph was taken.
    "dated": {
        "exif": "substr(f.taken_src, 1, 5) = 'exif:'",
        "filename": "f.taken_src = 'filename'",
        "mtime": "f.taken_src = 'mtime'",
        "match": "f.taken_src = 'match'",
        "owner": "f.taken_src = 'owner'",
    },
}

# Dimensions whose vocabulary IS the data. The header only ever offers values
# `facets` found, so no list of camera names is written down anywhere -- an
# unrecognised value here selects nothing rather than being refused, because it
# is a value and not a token.
#
# The empty string means different things in different columns and both are what
# the data says: `file.ext` genuinely holds '' for the 4 tiles whose object has
# no extension, while `camera` and `lens` are NULL when no EXIF recorded one.
COLUMNS: dict[str, str] = {"ext": "f.ext", "camera": "f.camera", "lens": "f.lens"}
NULLABLE = frozenset({"camera", "lens"})

# Who is in a photograph: somebody named, by id, anybody the owner seems to know, or any pet.
FRIENDS = "friends"
PETS = "pets"
_PERSON = re.compile(r"^(friends|pets|[1-9][0-9]{0,17})\Z")
_WITH = f"f.sha256 IN (SELECT sha256 FROM ({names.WHOSE}) WHERE person IN ({{}}))"
_NOBODY = """NOT EXISTS (
    SELECT 1 FROM state.face_said AS b WHERE b.sha256 = a.sha256 AND b.spot = a.spot AND b.person IS NULL)"""
_WITH_ANY = {
    FRIENDS: f"""f.sha256 IN (
  SELECT a.sha256 FROM main.face AS a WHERE a.friend = 1 AND a.animal IS NULL AND {_NOBODY}
  UNION SELECT sha256 FROM ({names.WHOSE}) WHERE animal IS NULL)""",
    PETS: f"f.sha256 IN (SELECT a.sha256 FROM main.face AS a WHERE a.animal IS NOT NULL AND {_NOBODY})",
}

_YEAR = re.compile(r"^[0-9]{4}$")
_DAY = re.compile(r"^[0-9]{4}-[0-9]{2}-[0-9]{2}\Z")
_DIGITS = re.compile(r"^[0-9]{1,9}$")


def parse_stack(values: list[str]) -> bool:
    """Whether the grid draws stacks.

    One token and no number, because the grouping is stored: what used to be a
    window is now the fence the Match rows were computed behind. Any other value is
    refused by name rather than read as "on", in the same sense as an unknown
    `orient` token -- a client that still sends seconds is a client that thinks it
    is choosing the grouping.
    """
    if not values:
        return False
    if values[-1] != STACK_ON:
        raise BadFilter("stack")
    return True


def parse_level(values: list[str]) -> str:
    """Which stored assignment to draw. Unknown is refused rather than defaulted."""
    level = values[-1] if values else DEFAULT_LEVEL
    if level not in LEVELS:
        raise BadFilter("level")
    return level


@dataclass(frozen=True)
class Query:
    """A validated view -- what the filters and the sort put on screen.

    Hashable, so the caller can memoise a count on it.
    """

    kinds: tuple[str, ...]
    enums: tuple[tuple[str, tuple[str, ...]], ...]
    columns: tuple[tuple[str, tuple[str, ...]], ...]
    years: tuple[str, ...]
    months: tuple[int, ...]
    roots: tuple[str, ...]
    sort: str
    stack: bool = False
    level: str = DEFAULT_LEVEL
    day: str | None = None  # YYYY-MM-DD, one calendar day
    people: tuple[str, ...] = ()  # `FRIENDS`, `PETS`, or the ids of `state.person`
    mix: tuple[tuple[str, int], ...] = ()  # the sliders moved, on the sorts `best` scores

    @property
    def named(self) -> tuple[int, ...]:
        """Who was asked for by name, if nobody was asked for any other way. The view is then in
        parts, the surest of them first: `names.TIERS`."""
        return () if _WITH_ANY.keys() & set(self.people) else tuple(map(int, self.people))

    @property
    def ordering(self) -> Sort:
        sort = SORTS[self.sort]
        if not self.mix:
            return sort
        last = NULL_NUMBER if sort.descending else -NULL_NUMBER
        return replace(sort, key=f"coalesce({mix.score(self.mix)}, {last})")

    def unstacked(self) -> Query:
        """The same view ungrouped. `total` counts photographs, which no grouping changes, nor
        any mix."""
        return replace(self, stack=False, level=DEFAULT_LEVEL, mix=())


def _tokens(field: str, values: list[str], *, split: bool) -> tuple[str, ...]:
    """The distinct values a repeated query parameter selects.

    Repeated parameters are the form (`camera=a&camera=b`), because a value can
    contain anything. `split` additionally accepts the comma-joined form, and is
    on only for the fixed vocabularies, whose tokens are known not to contain
    one -- `kind` has taken that form since the first commit.
    """
    raw = [part for value in values for part in (value.split(",") if split else [value])]
    if len(raw) > MAX_VALUES:
        raise BadFilter(field)
    if any(len(value) > MAX_VALUE_CHARS for value in raw):
        raise BadFilter(field)
    return tuple(dict.fromkeys(raw))


def parse(params: dict[str, list[str]], *, kinds: tuple[str, ...]) -> Query:
    """The whole view, validated."""
    enums = []
    for field, vocabulary in ENUMS.items():
        tokens = _tokens(field, params.get(field, []), split=True)
        if not tokens:
            continue
        if any(token not in vocabulary for token in tokens):
            raise BadFilter(field)
        enums.append((field, tuple(sorted(tokens))))

    columns = []
    for field in COLUMNS:
        tokens = _tokens(field, params.get(field, []), split=False)
        if tokens:
            columns.append((field, tuple(sorted(tokens))))

    years = _tokens("year", params.get("year", []), split=True)
    if any(not _YEAR.match(value) for value in years):
        raise BadFilter("year")

    raw_months = _tokens("month", params.get("month", []), split=True)
    if any(not value.isdigit() or not 1 <= int(value) <= 12 for value in raw_months):
        raise BadFilter("month")

    people = _tokens("person", params.get("person", []), split=True)
    if any(not _PERSON.match(value) for value in people):
        raise BadFilter("person")

    sort = parse_sort(params.get("sort", []))
    moved = mix.parse(params.get("mix", []))
    if moved is None or (moved and sort not in MIXED):
        raise BadFilter("mix")

    return Query(
        kinds=kinds,
        enums=tuple(enums),
        columns=tuple(columns),
        years=tuple(sorted(years)),
        months=tuple(sorted({int(value) for value in raw_months})),
        roots=_tokens("root", params.get("root", []), split=False),
        sort=sort,
        stack=parse_stack(params.get("stack", [])),
        level=parse_level(params.get("level", [])),
        day=parse_day(params.get("day", [])),
        people=tuple(sorted(people)),
        mix=moved,
    )


def parse_day(values: list[str]) -> str | None:
    """One real calendar day as `YYYY-MM-DD`, or None when none was asked for."""
    if not values:
        return None
    day = values[-1]
    # The pattern as well as the parse: `fromisoformat` also takes `20250704`.
    if len(values) > 1 or not _DAY.match(day):
        raise BadFilter("day")
    try:
        date.fromisoformat(day)
    except ValueError:
        raise BadFilter("day") from None
    return day


def _placeholders(count: int) -> str:
    return ", ".join("?" * count)


def _direction(sort: Sort) -> str:
    return "DESC" if sort.descending else "ASC"


# `substr(p.sort_key, 1, 10) = ?`, written as a range so it is a seek on `photo_sort`
# rather than a walk of it. '~' sorts after every character a timestamp holds.
_IN_DAY = "p.sort_key >= ? AND p.sort_key < ?"


def _day_range(day: str) -> list[str]:
    return [day, day + "~"]


def day_in(sort_key: str) -> str | None:
    """The day in a sort key, or None for the '-' an undated photo sorts on."""
    return sort_key[:10] if _DAY.match(sort_key[:10]) else None


def day_of(conn, photo_id: int) -> tuple[str | None] | None:
    """The day a photo was taken, as a row: `(None,)` if undated, None if no such photo."""
    row = conn.execute("SELECT sort_key FROM photo WHERE id = ?", (photo_id,)).fetchone()
    return None if row is None else (day_in(row[0]),)


def around(conn, day: str, kinds: tuple[str, ...]) -> dict:
    """How many tiles a day holds, and the nearest days either side that hold any."""
    source = (
        "FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256 "
        f"WHERE f.kind IN ({_placeholders(len(kinds))}) AND "
    )
    first, last = _day_range(day)

    def nearest(term: str, bound: str, direction: str) -> str | None:
        row = conn.execute(
            f"SELECT substr(p.sort_key, 1, 10) {source} {term} "
            f"ORDER BY p.sort_key {direction} LIMIT 1",
            [*kinds, bound],
        ).fetchone()
        return row[0] if row else None

    return {
        "day": day,
        "count": conn.execute(
            f"SELECT count(*) {source} {_IN_DAY}", [*kinds, first, last]
        ).fetchone()[0],
        # Undated photos sort on '-', which is below every digit and is not a day.
        "previous": nearest("p.sort_key >= '0' AND p.sort_key < ?", first, "DESC"),
        "next": nearest("p.sort_key >= ?", last, "ASC"),
    }


def where(query: Query) -> tuple[list[str], list]:
    """The WHERE terms and their bound parameters.

    One AND per dimension, one OR within it: ticking two cameras widens, ticking
    a camera and a year narrows. No token from the request reaches the SQL text --
    the enum terms are looked up by key in a dict written above, and every value
    is bound.
    """
    terms: list[str] = [f"f.kind IN ({_placeholders(len(query.kinds))})"]
    params: list = list(query.kinds)

    for field, tokens in query.enums:
        vocabulary = ENUMS[field]
        terms.append(" OR ".join(f"({vocabulary[token]})" for token in tokens))

    for field, tokens in query.columns:
        column = COLUMNS[field]
        values = [value for value in tokens if not (value == "" and field in NULLABLE)]
        parts = []
        if values:
            parts.append(f"{column} IN ({_placeholders(len(values))})")
            params += values
        if len(values) != len(tokens):
            parts.append(f"{column} IS NULL")
        terms.append(" OR ".join(parts))

    if query.day is not None:
        terms.append(_IN_DAY)
        params += _day_range(query.day)

    if query.people:
        ids = [int(value) for value in query.people if value not in _WITH_ANY]
        parts = [_WITH.format(_placeholders(len(ids)))] if ids else []
        parts += [term for value, term in _WITH_ANY.items() if value in query.people]
        terms.append(" OR ".join(parts))
        params += ids

    if query.years:
        terms.append(f"substr(p.sort_key, 1, 4) IN ({_placeholders(len(query.years))})")
        params += list(query.years)

    if query.months:
        # `sort_key` is the capture timestamp, so the month is a substring of it.
        # cast rather than comparing '07' as text, so the client can send 7.
        terms.append(
            "cast(substr(p.sort_key, 6, 2) AS INTEGER) IN "
            f"({_placeholders(len(query.months))})"
        )
        params += list(query.months)

    if query.roots:
        # The representative's own paths. A source root holding only the RAW half
        # of a pair is not reported, which is why the facet counts come from the
        # same expression -- the menu and the filter agree by construction.
        terms.append(
            "EXISTS (SELECT 1 FROM origin o WHERE o.sha256 = f.sha256 "
            f"AND o.root IN ({_placeholders(len(query.roots))}))"
        )
        params += list(query.roots)

    return terms, params


# Where the caller finds the sort key of a `page_sql` row, which is what a keyset
# cursor is built from. By position, so a column added in the middle would break
# the paging silently.
KEY = 6

# How sure it is that somebody asked for by name is in a photograph.
_TIERED = f"""
JOIN (SELECT sha256, min({names.TIER}) AS tier FROM ({names.WHOSE}) WHERE person IN ({{}})
  GROUP BY sha256) AS sr ON sr.sha256 = f.sha256"""


def _tiered(query: Query) -> tuple[str, list]:
    """What a view in parts joins to, for `sr.tier`, and its parameters. They come first."""
    ids = list(query.named)
    return (_TIERED.format(_placeholders(len(ids))), ids) if ids else ("", [])


# Which stack a tile is in: the owner's correction, else the computed one, else alone.
_STACK = "coalesce(sx.stack, st.stack, f.sha256)"
_STACKED = """LEFT JOIN stack AS st ON st.level = ? AND st.sha256 = f.sha256
LEFT JOIN state.stack_fix AS sx ON sx.sha256 = f.sha256
LEFT JOIN state.stack_cover AS sc ON sc.sha256 = f.sha256"""


def page_sql(query: Query, cursor) -> tuple[str, list]:
    """The page query and its parameters, minus the LIMIT value.

    Unstacked only: a stacked page is a
    slice of `assignment_sql`'s own pass and never a keyset read of its own, so
    there is nothing left for this to carry on a grouping's behalf.
    """
    sort = query.ordering
    terms, params = where(query)
    direction = _direction(sort)
    tiers, ids = _tiered(query)
    if cursor is not None:
        comparison = "<" if sort.descending else ">"
        after = f"({sort.key}, p.id) {comparison} (?, ?)"
        if tiers:
            terms.append(f"sr.tier > ? OR (sr.tier = ? AND {after})")
            params += [cursor[2], cursor[2]]
        else:
            terms.append(after)
        params += [cursor[0], cursor[1]]
    columns = f"p.id, f.sha256, f.width, f.height, f.thumbhash, p.sort_key, {sort.key}"
    sql = (
        f"SELECT {columns}{', sr.tier' if tiers else ''}\n"
        "FROM photo AS p\n"
        f"JOIN file AS f ON f.sha256 = p.rep_sha256{tiers}\n"
        f"WHERE {' AND '.join(f'({term})' for term in terms)}\n"
        f"ORDER BY {'sr.tier, ' if tiers else ''}{sort.key} {direction}, p.id {direction}\n"
        "LIMIT ?"
    )
    return sql, [*ids, *params]


def tiers_sql(query: Query) -> tuple[str, list]:
    """How many photographs each part of a view in parts has: `(tier, count)`."""
    terms, params = where(query)
    tiers, ids = _tiered(query)
    return (
        f"SELECT sr.tier, count(*) FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256{tiers} "
        f"WHERE {' AND '.join(f'({term})' for term in terms)} GROUP BY sr.tier ORDER BY sr.tier",
        [*ids, *params],
    )


def count_sql(query: Query) -> tuple[str, list]:
    """How many tiles the whole view has. 230-400 ms; memoise it."""
    terms, params = where(query)
    return (
        "SELECT count(*) FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256 "
        f"WHERE {' AND '.join(f'({term})' for term in terms)}",
        params,
    )


def standing(score: float) -> int:
    """How good a claim a photograph has to the top of its stack, by the score `photolib.stacks`
    gave it and leaving out who prefers it: how many of the people it shows, and whether it was
    made from another. Those are steps of 50, and what the agents and `taste` say is never 25
    either way, which `tests/test_stacks.py` holds them to."""
    return int((score + 25) // 50)


def assignment_sql(query: Query) -> tuple[str, list]:
    """Every tile in the view as `(id, sort key, stack, chosen cover, cover score)`, in
    the page's own order but for its parts, whose number comes last where it has them. Memoise
    it per view: it visits every tile the view holds."""
    terms, params = where(query)
    tiers, ids = _tiered(query)
    sort = query.ordering
    direction = _direction(sort)
    return (
        f"SELECT p.id, {sort.key}, {_STACK}, sc.sha256 IS NOT NULL, coalesce(st.score, -1e9){', sr.tier' if tiers else ''}\n"
        "FROM photo AS p\n"
        f"JOIN file AS f ON f.sha256 = p.rep_sha256{tiers}\n"
        f"{_STACKED}\n"
        f"WHERE {' AND '.join(f'({term})' for term in terms)}\n"
        f"ORDER BY {sort.key} {direction}, p.id {direction}",
        [*ids, query.level, *params],
    )


# --------------------------------------------------------------------------
# the vocabulary


# Which dimensions are ordered by count and which keep a meaningful order of
# their own. A resolution class or a taste band read wrong sorted by size.
_ORDERED = {
    "res": ("huge", "large", "medium", "small", "icon"),
    "size": ("over100mb", "20to100mb", "5to20mb", "1to5mb", "under1mb"),
    "kind": ("image", "image,video", "video", "raw_image", OUT),
    "taste": ("top10", "top25", "bottom25"),
    "people": ("nobody", "one", "two", "more"),
    "gps": ("yes", "no"),
    "pair": ("pair", "single"),
    "dup": ("dup", "unique"),
    "dated": ("exif", "filename", "match", "owner", "mtime"),
    "orient": ("landscape", "portrait", "square", "unknown"),
}

LABELS: dict[str, dict[str, str]] = {
    "kind": {
        "image": "Photos only",
        "image,video": "Photos and videos",
        "video": "Videos only",
        "raw_image": "RAW only",
        OUT: "Taken out",
    },
    "orient": {
        "landscape": "Landscape",
        "portrait": "Portrait",
        "square": "Square",
        "unknown": "Unmeasured",
    },
    "res": {
        "huge": "Huge",
        "large": "Large",
        "medium": "Medium",
        "small": "Small",
        "icon": "Icon",
    },
    "size": {
        "under1mb": "under 1 MB",
        "1to5mb": "1 – 5 MB",
        "5to20mb": "5 – 20 MB",
        "20to100mb": "20 – 100 MB",
        "over100mb": "over 100 MB",
    },
    "taste": {"top10": "Top 10%", "top25": "Top 25%", "bottom25": "Bottom 25%"},
    "people": {"nobody": "Nobody", "one": "One person", "two": "Two people", "more": "Three or more"},
    "gps": {"yes": "Has location", "no": "No location"},
    "pair": {"pair": "RAW + JPEG", "single": "Single file"},
    "dup": {"dup": "Has an identical frame", "unique": "Unique"},
    "dated": {"exif": "From EXIF", "filename": "From filename", "match": "From a matching photo",
              "owner": "Set by you", "mtime": "From file date"},
}

# What each dimension is called, and where it needs a sentence. Both live here
# rather than in the client so that the whole vocabulary is one thing: adding a
# dimension is a change to this module and to nothing else, and the header
# renders whatever it is handed.
TITLES: dict[str, str] = {
    "kind": "Videos",
    "year": "Year",
    "month": "Month",
    "camera": "Camera",
    "lens": "Lens",
    "ext": "Format",
    "root": "Came from",
    "orient": "Shape",
    "res": "Resolution",
    "size": "File size",
    "taste": "Best photos",
    "person": "Who",
    "people": "How many people",
    "gps": "Location",
    "pair": "Grouping",
    "dup": "Identical frames",
    "dated": "Date from",
}

HINTS: dict[str, str] = {
    "kind": "Photos includes RAW. Videos are hidden until you ask for them.",
    "month": "Any year. Counts are not shown because this one is derived from the "
             "capture time rather than counted per value.",
    "root": "The drive or card a photograph was found on, from the paths that "
            "carry its bytes.",
    "res": "Phase 2b's resolution class. The few tiles whose quality pass "
           "failed have none.",
    "taste": "Scored by a model that learned from what you put on Instagram. "
             "Videos have no score.",
    "person": "Anybody you named, anybody who looks like a friend, and pets.",
    "people": "How many people a photograph is of. Passers-by do not count.",
    "pair": "Phase 5 collapsed 13,840 RAW+JPEG pairs into one tile each.",
    "dup": "Frames that hash the same at the shipped threshold of 2, which is "
           "copies rather than resemblances — similar frames from one moment are "
           "a stack instead. They are recorded and never collapsed, so both of a "
           "pair are still their own tile.",
    "dated": "Where the capture time came from. A filename or a file date is a "
             "guess about when the photograph was taken.",
    "lens": "As the camera wrote it. Several bodies record a code rather than a "
            "name.",
}

# The dimensions that hold one choice at a time rather than a set of ticks. The first
# option is what the view does when nothing is asked for.
ONE_OF = frozenset({"kind"})

# Everything one pass has to read to count every dimension at once. Thirteen
# GROUP BY queries would be ~250 ms each because each visits every tile; this is
# one 350 ms read and some arithmetic.
_FACET_SQL = f"""
SELECT p.id, p.sort_key, f.kind, f.ext, f.size, f.camera, f.lens, f.taken_src,
       f.gps_lat, f.gps_lon, f.width, f.height, {RESOLUTION}, {BEST}, {PEOPLE}
FROM photo AS p
JOIN file AS f ON f.sha256 = p.rep_sha256
"""


def _band(size: int) -> str:
    if size < 1048576:
        return "under1mb"
    if size < 5242880:
        return "1to5mb"
    if size < 20971520:
        return "5to20mb"
    if size < 104857600:
        return "20to100mb"
    return "over100mb"


def _taste(score: float | None) -> list[str]:
    """Every band `ENUMS['taste']` puts this score in."""
    if score is None:
        return []
    return [name for name, inside in (
        ("top10", score >= TOP_TENTH), ("top25", score >= TOP_QUARTER),
        ("bottom25", score < BOTTOM_QUARTER)) if inside]


def _who(conn) -> list[dict]:
    """Everybody who can be asked for by name, after all of them and whoever else looks known."""
    if not names.ready(conn):
        return []
    any_of = {value: conn.execute(
        f"SELECT count(*) FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256 WHERE {term}"
    ).fetchone()[0] for value, term in _WITH_ANY.items()}
    return [
        *({"value": value, "label": label, "count": any_of[value]}
          for value, label in ((FRIENDS, "Anyone you know"), (PETS, "Any pet")) if any_of[value]),
        *({"value": str(person), "label": name, "count": photos} for person, name, photos in names.counted(conn)),
    ]


def _styled(conn) -> bool:
    """Whether there is anything for the sliders to move. A site published before they were has
    no table for them."""
    table = conn.execute("SELECT 1 FROM main.sqlite_master WHERE name = 'style'").fetchone()
    return bool(table and conn.execute("SELECT 1 FROM style LIMIT 1").fetchone())


def facets(conn) -> dict:
    """Every dimension, its values, and how many tiles each holds.

    One pass over the tile set plus three small joins -- ~700 ms over the real
    corpus, paid once per process because every connection here is read-only and
    the answer cannot change while the server runs. That is the same reasoning
    `GridServer.kind_totals` was built on, and this replaces it: the per-kind
    figures it served are `kinds` below.

    The counts are unconditional -- what the whole library holds, not what the
    current view holds. Cross-filtering them would cost one count per
    dimension per keystroke, and a menu that renumbers itself as you tick
    through it is worse at the one job it has, which is telling you what is
    there before you go looking.
    """
    tally: dict[str, dict] = {name: {} for name in ("kind", "ext", "camera", "lens", "year")}
    tally.update({name: {} for name in ENUMS})
    tally["root"] = {}
    who = _who(conn)

    def bump(dimension: str, value) -> None:
        tally[dimension][value] = tally[dimension].get(value, 0) + 1

    total = 0
    for row in conn.execute(_FACET_SQL):
        (_, sort_key, kind, ext, size, camera, lens, taken_src,
         lat, lon, width, height, resolution, score, subjects) = row
        total += 1
        bump("kind", kind)
        bump("ext", ext)
        bump("camera", camera if camera is not None else "")
        bump("lens", lens if lens is not None else "")
        bump("year", (sort_key or "")[:4])
        bump("res", resolution)
        bump("size", _band(size))
        for band in _taste(score):
            bump("taste", band)
        if subjects is not None:
            bump("people", ("nobody", "one", "two", "more")[min(subjects, 3)])
        bump("gps", "yes" if lat is not None and lon is not None else "no")
        bump(
            "dated",
            "exif" if (taken_src or "").startswith("exif:") else taken_src,
        )
        if width is None or height is None:
            bump("orient", "unknown")
        else:
            bump("orient", "landscape" if width > height else "portrait" if width < height else "square")

    for _, members in conn.execute(
        "SELECT photo_id, count(*) FROM photo_member GROUP BY photo_id"
    ):
        bump("pair", "pair" if members > 1 else "single")

    duplicated = conn.execute(
        "SELECT count(*) FROM photo AS p JOIN near_dup AS nd ON nd.sha256 = p.rep_sha256"
    ).fetchone()[0]
    tally["dup"] = {"dup": duplicated, "unique": total - duplicated}

    # Distinct tiles per source root. A tile counts once per root even when the
    # root holds several of its paths, which is what the `root` filter selects.
    seen: set[tuple[int, str]] = set()
    for photo_id, root in conn.execute(
        "SELECT p.id, o.root FROM photo AS p JOIN origin AS o ON o.sha256 = p.rep_sha256"
    ):
        if (photo_id, root) not in seen:
            seen.add((photo_id, root))
            bump("root", root)

    return {
        "total": total,
        "sorts": [
            {"value": name, "label": sort.label} for name, sort in SORTS.items()
        ],
        "mix": {"sorts": MIXED, "groups": mix.offered()} if _styled(conn) else None,
        "dimensions": [
            {
                "name": name,
                "title": "Videos and taken out" if name == "kind" and OUT in tally["kind"] else TITLES[name],
                "hint": HINTS.get(name),
                "one": name in ONE_OF,
                # `month` is the one dimension with no tally: it is derived from
                # `sort_key` and all twelve are always offered. See `_options`.
                "options": who if name == "person" else _options(
                    name, _media(tally["kind"]) if name == "kind" else tally.get(name, {})
                ),
            }
            for name in (
                "kind", "year", "month", "taste", "person", "people", "camera", "lens", "ext", "root",
                "orient", "res", "size", "gps", "pair", "dup", "dated",
            )
        ],
        # Kept as its own key because `main`'s banner and the page total both want
        # it by kind and neither wants to walk the dimension list to find it.
        "kinds": {kind: count for kind, count in tally["kind"].items() if kind is not None},
        "stacking": {
            "default": DEFAULT_LEVEL,
            "levels": [
                {"value": value, "label": label, "hint": LEVEL_HINTS[value]}
                for value, label in LEVELS.items()
            ],
        },
    }


# Months are the one dimension whose vocabulary is neither a fixed enum nor a
# value read off a row: it is derived from `sort_key`, and all twelve are always
# offered so the menu does not change shape with the library.
MONTHS = (
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
)


def _media(kinds: dict[str, int]) -> dict[str, int]:
    """The choices between photographs and videos, as `kind=` takes them, and what each shows."""
    raw, video = kinds.get("raw_image", 0), kinds.get("video", 0)
    stills = kinds.get("image", 0) + raw
    choices = {"image": stills}
    if video:
        choices |= {"image,video": stills + video, "video": video}
    if raw:
        choices["raw_image"] = raw
    if out := kinds.get(OUT):
        choices[OUT] = out
    return choices


def _options(name: str, counts: dict) -> list[dict]:
    """One dimension's values, labelled and ordered for a menu."""
    if name == "month":
        return [
            {"value": str(number), "label": MONTHS[number - 1], "count": None}
            for number in range(1, 13)
        ]

    labels = LABELS.get(name, {})
    items = [(value, count) for value, count in counts.items() if value is not None]
    if name == "year":
        # `sort_key` is '-' for a photo with no date at all -- 0 of 24,536 today,
        # but the schema allows it. It is not a year the filter can express, so
        # it is not offered as one.
        items = [item for item in items if _YEAR.match(item[0])]
    if name in _ORDERED:
        order = _ORDERED[name]
        items.sort(key=lambda item: order.index(item[0]) if item[0] in order else len(order))
    elif name == "year":
        items.sort(key=lambda item: item[0], reverse=True)
    else:
        # Read the data, so the biggest source of photographs is the first thing
        # in the menu. Ties by name, so the order is stable between runs.
        items.sort(key=lambda item: (-item[1], str(item[0])))

    return [
        {
            "value": value,
            "label": labels.get(value) or _fallback(name, value),
            "count": count,
        }
        for value, count in items
    ]


def _fallback(name: str, value: str) -> str:
    """A label for a value that came out of the corpus rather than a list above."""
    if value == "":
        return "No extension" if name == "ext" else "Not recorded"
    return str(value)
