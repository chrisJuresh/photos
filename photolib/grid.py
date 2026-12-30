"""The grid and the triage screens: one server, two modes of one client.

    GET  /                                                the page
    GET  /tune                                            the page, plus glass controls
    GET  /glass                                           the material comparison
    GET  /api/photos?before=&before_id=&limit=&<filters>  a keyset page
    GET  /api/facets                                      what can be filtered by
    GET  /t/<sha256>.webp                                 a thumbnail, immutable
    GET  /m/<sha256>.webp                                 the 768px one, ditto
    GET  /d/<sha256>.webp                                 a 1536px substrate, ditto
    GET  /x/<sha256>.avif                                 the photograph at its own size: `fullsize`
    GET  /g?s=<sha256>.<sha256>...                        up to 64 textures, `pack`
    GET  /g?l=<sha256>.<sha256>...                        up to 16 of the large ones
    POST /api/reveal {"id": N} | {"origin": N}            select its files in Explorer
    GET  /api/triage/*                                    the survey, read-only
    POST /api/triage/*                                    the only writes there are
    GET  /api/triage/rebuild                              how the last one went
    POST /api/triage/rebuild                              enqueue one
    GET  /people, /api/people, /api/people/faces          whose face is whose, `names`
    GET  /f/<id>                                          one face
    POST /api/people                                      the owner's answer about some
    POST /api/people/in                                   who is in these photographs
    POST /api/people/photos                               that somebody is in none of them, or never mind
    GET  /add, /api/import*, POST /api/import/*           adding photos, `import_api`
    GET  /out, /api/out?list=                             what was triaged out, `hidden`
    GET  /o/<sha256>.webp                                 one of those, and never kept
    GET  /o/<sha256>.webp?show                            one that is hidden, for the owner alone
    POST /api/out {"photos": [...], "hidden": true}       those Claude may not look at

No other address here sends a picture of a photograph marked on `/out` or taken out by a rule: see `photolib.hidden`.

Everything except `/api/triage/*` is read-only, and those writes reach
`state.sqlite3` through a connection that cannot see the catalog — see
`GridServer.state_writer`. Two surfaces leave the process: `/api/reveal`,
whose path proof lives in `photolib.reveal` so it can be read and tested on
its own — `F51` is v1 putting routers, SQL, security and browser launch in one
4,700-line module — and `/api/triage/rebuild`, which starts `photolib.rebuild`'s
job and returns.

Neither of those two lives in `triage_api`'s route tables, and that is the point
rather than an oversight: what makes "triage writes `state.sqlite3` and nothing
else" a fact about the code is that every handler in that module is handed a
connection which can reach nothing else, and a handler that spawns a process is
not that shape. A rebuild is also the one thing here that can change an answer
while the process runs, which the memos below would otherwise be entitled to
assume cannot happen — see `invalidate`.

Four properties carry the stated requirement, that perceived load delay be
small:

  * `file.width`/`height` come back with the page, so justified rows lay out
    before a single image is requested. No measuring, no layout shift.
  * every page carries `total`, so the client can give the scrollbar its final
    length while it still holds only the first page. It is 230-400 ms whatever
    the filter, because a count has to visit every tile, so it is memoised per
    filter set -- once per view the reader makes, never once per page.
    Nothing in this process can make it stale, because no connection here
    writes; the one thing that can is a rebuild, and a rebuild clears it.
  * thumbnail URLs are content hashes, so `immutable` is honest and the browser
    stops asking after the first pass. `F47` is that header on a URL whose
    meaning can change.
  * paging is keyset on the pair `(sort_key, id)`, never OFFSET. 90.5% of photo
    rows share a sort_key with another row and the largest single tie is 9,143,
    so a one-column cursor cannot page through the library at all. An alternate
    ordering pages on `(its own key, id)` the same way -- see `photolib.browse`.

`stack=on` draws photographs that `photolib.stacks` put together as one tile, so a page
carries covers and each says how many it stands for.

`level=` says how eagerly photographs are stacked. POST /api/stack corrects a stack:
see `photolib.stack_fixes`.

What can be filtered and sorted by lives in `photolib.browse`, so the vocabulary
can be read, measured and tested without a server. This module keeps the query
string, the envelope, and the security posture, and holds no filter of its own.
"""

from __future__ import annotations

import argparse
import base64
import json
import re
import socket
import sqlite3
import sys
import threading
import time
from collections.abc import Iterable
from dataclasses import dataclass
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import NamedTuple
from urllib.parse import parse_qs

from photolib import browse, db, fullsize, hidden, import_api, names, pack, rebuild as rebuild_module, reveal as reveal_module, sealed, stack_fixes, triage_api
from photolib.config import hosted_root, load, mid_path, pack_root, substrate_path, thumb_path
from photolib.days import LEDGER as DAYS_LEDGER, day_links

DEFAULT_PORT = 8770  # v1 used 8765 for the dashboard and 8766 for the review API

# `kind` was a query parameter from the first commit, before there was a second
# filter, so the later facets in `photolib.browse` extended that contract instead
# of renegotiating it. It still parses here because its one irregularity is its
# own: `image` means still photography and expands to cover raw.
KINDS = frozenset({"image", "raw_image", "video", browse.OUT})
DEFAULT_KINDS = ("image", "raw_image")

DEFAULT_LIMIT = 500
MAX_LIMIT = 1000

STATIC_DIR = Path(__file__).resolve().parent / "static"
# `bundle.js`, `cards.js` and `bundle.css` are built from `ui/src` by `npm run build` and
# committed, so the server runs from a clean checkout with no node toolchain.
# `index.html` is hand-written and is not a build output.
#
# `/glass` is the material comparison — ten published liquid-glass
# implementations over the real grid, each at its own source's default settings,
# flipped through with the arrow keys. It is
# hand-written, it is not part of the bundle, and it reads `/api/photos` and
# `/t/` like any other client. Nothing else imports it and the app never links
# to it: it is for choosing the header's material and for nothing else.
#
# `/tune` is the settled material's control panel and serves the same document
# as `/`, because it is the same client: the app reads the path once and mounts
# a panel of sliders over the grid. Nothing links to it either.
STATIC_ROUTES = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/tune": ("index.html", "text/html; charset=utf-8"),
    "/add": ("index.html", "text/html; charset=utf-8"),
    "/people": ("index.html", "text/html; charset=utf-8"),
    "/out": ("index.html", "text/html; charset=utf-8"),
    "/bundle.js": ("bundle.js", "text/javascript; charset=utf-8"),
    "/bundle.css": ("bundle.css", "text/css; charset=utf-8"),
    "/cards.js": ("cards.js", "text/javascript; charset=utf-8"),
    "/glass": ("glass.html", "text/html; charset=utf-8"),
    "/glass.css": ("glass.css", "text/css; charset=utf-8"),
    "/glass.js": ("glass.js", "text/javascript; charset=utf-8"),
}

# 64 lowercase hex characters cannot traverse, cannot be absolute and cannot
# hold a separator, so this pattern IS the containment proof for /t/. That is
# structurally stronger than checking a joined path afterwards, and it costs no
# database round-trip — one query per thumbnail would dominate first paint.
THUMB_ROUTE = re.compile(r"^/t/([0-9a-f]{64})\.webp$")
# The 1536px tier, which a stack's overlay draws its frames from. Same proof,
# same tier-per-root split as `thumb_path`/`substrate_path`: a sha can have one
# tier and not the other, and a request for the tier that is missing is a 404
# rather than a fall back to the other one.
SUBSTRATE_ROUTE = re.compile(r"^/d/([0-9a-f]{64})\.webp$")
# And the one between, for a tile that is too large for its thumbnail.
MID_ROUTE = re.compile(r"^/m/([0-9a-f]{64})\.webp$")
# At its own size, where `photolib.publish` has made it.
FULL_ROUTE = re.compile(r"^/x/([0-9a-f]{64})\.avif$")
# A triaged-out photograph for `/out`: its thumbnail, or with `?large` the best there is.
OUT_PICTURE = re.compile(r"^/o/([0-9a-f]{64})\.webp$")
# Every address that names the photograph it is a picture of.
ANY_PICTURE = re.compile(r"^/(?:[tdmo]/([0-9a-f]{64})\.webp|x/([0-9a-f]{64})\.avif)$")

# The whole query string of /g: 1 to 64 hashes, or 1 to 16 for the large ones, and nothing else.
TEXTURES_QUERY = re.compile(
    r"s=([0-9a-f]{64}(?:\.[0-9a-f]{64}){0,63})|l=([0-9a-f]{64}(?:\.[0-9a-f]{64}){0,15})"
)

# One face, by its number in the catalog, which nothing but `/api/people` hands out.
FACE_ROUTE = re.compile(r"^/f/([1-9][0-9]{0,17})\Z")

LIMIT_VALUE = re.compile(r"^[0-9]{1,5}$")
PHOTO_ID = re.compile(r"^[0-9]{1,18}$")

# How many distinct filter sets a session may bank a `total` for. Each is one
# integer against a small tuple, so this is not a memory bound -- it is a bound
# on a dict whose keys come from the query string.
MAX_TOTALS = 512

# How many it may bank an *assignment* for, which is a memory bound and therefore a
# different number: one entry is every tile's id in a tuple per stack, ~2 MB
# over the real corpus. Every stacked view banks one — the two default sorts
# collapsed their own runs before and banked none — so 512 of them would be a
# gigabyte held on keys that come from a query string. 32 is ~64 MB, and a reader
# rarely has more than a handful of views in flight; the only cost of evicting
# the wrong one is one re-read.
MAX_ASSIGNMENTS = 32

# More than the catalog, and the most SQLite will map unless it is built otherwise.
MMAP_BYTES = 2_147_418_112

MAX_REVEAL_BODY = 1024
# A rule body carries a predicate value -- a directory path or an `in` list --
# so it is larger than a reveal's `{"id": N}`, and still nowhere near a bulk
# upload. `triage.MAX_IN_VALUES` and `MAX_VALUE_CHARS` bound the same thing
# from the other side.
MAX_TRIAGE_BODY = 64 * 1024
# A rebuild carries no arguments at all — the body is `{}` and exists only so the
# POST goes through the same same-origin and content-type gauntlet as every other
# write in the process.
MAX_REBUILD_BODY = 1024

REBUILD_ROUTE = "/api/triage/rebuild"
STACK_ROUTE = "/api/stack"
MAX_STACK_BODY = 512 * 1024
PEOPLE_ROUTE = "/api/people"
WHO_ROUTE = f"{PEOPLE_ROUTE}/in"
NOT_IN_ROUTE = f"{PEOPLE_ROUTE}/photos"
# Put on every page of a server on a copy of the owner's state, which looks just like the real one.
COPY_BANNER = b'<p class="copy" role="note">Test copy. Nothing you change here reaches your library.</p>'
MAX_PEOPLE_BODY = 128 * 1024
MAX_IN_PHOTOS_BODY = 4 * 1024 * 1024  # every photograph in the grid, by name
OUT_ROUTE = "/api/out"
MAX_OUT_BODY = 1024 * 1024

SECURITY_HEADERS = (
    ("X-Content-Type-Options", "nosniff"),
    ("Referrer-Policy", "no-referrer"),
    ("X-Frame-Options", "DENY"),
    (
        "Content-Security-Policy",
        # data: is for decoded ThumbHash placeholders and blob: for a photograph at
        # its own size, which a script fetches to say how much of it is here. Every
        # other source is 'none' or 'self', and script/style are separate files
        # so no 'unsafe-inline' is needed anywhere.
        "default-src 'none'; img-src 'self' data: blob:; script-src 'self'; style-src 'self'; "
        "connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    ),
)


class BadRequest(ValueError):
    """A malformed query. `field` names what to tell the client, and nothing else."""

    def __init__(self, field: str) -> None:
        super().__init__(field)
        self.field = field


@dataclass(frozen=True)
class Roots:
    """Every path the server reads, so tests and the bench never touch E: or G:."""

    catalog_db: Path
    state_db: Path
    thumb_root: Path
    substrate_root: Path
    # What a `file.vault_relpath` is relative to. Step 14 promoted the objects out
    # of MediaVault, so this is the vault root and `reveal_root` is the vault too;
    # they are still two fields because the base and the containment root are
    # different questions, and before the promotion they were different
    # directories. Moving one without the other 403s every reveal.
    vault_root: Path
    reveal_root: Path
    # Triage's containment root, and only triage's. A triage subject is an
    # `origin` path under `G:\photos`, which is a different tree from the vault
    # objects `reveal_root` covers. Which of the two applies is decided by the
    # kind of id the request carries, before anything resolves -- never by
    # trying one and falling back to the other.
    photos_root: Path
    # The by-day tree of hardlinks. None: reveal the vault objects themselves.
    days_root: Path | None = None
    # The owner's own state, when `state_db` is a copy of it: a mark in either counts.
    marks_db: Path | None = None
    # The photographs at their own size. None: there are none.
    full_root: Path | None = None

    @classmethod
    def from_config(cls) -> Roots:
        config = load()
        return cls(
            catalog_db=config.catalog_db,
            state_db=config.state_db,
            thumb_root=config.thumb_root,
            substrate_root=config.substrate_root,
            vault_root=config.vault_root,
            reveal_root=config.reveal_root,
            photos_root=config.photos_root,
            days_root=config.days_root,
            marks_db=config.state_db,
            full_root=config.full_root,
        )


# --------------------------------------------------------------------------
# query parsing


def parse_kinds(values: list[str]) -> tuple[str, ...]:
    """The media kinds a request selects.

    `image` always means still photography, which is `image` and `raw_image`
    both. `file.kind` has three values, not two, and reading the default as
    `image` alone would silently hide 16,388 RAW photos — the Lumix and Sony
    corpus. Video is what "hidden by default" is actually for.

    RAW-versus-not is a property of the extension, not of the media kind, so it
    is a later facet rather than a second meaning for this one.
    """
    if not values:
        return DEFAULT_KINDS
    tokens = [token.strip() for value in values for token in value.split(",")]
    tokens = [token for token in tokens if token]
    if not tokens or any(token not in KINDS for token in tokens):
        raise BadRequest("kind")
    kinds = set(tokens)
    if "image" in kinds:
        kinds.update(DEFAULT_KINDS)
    return tuple(sorted(kinds))


def parse_limit(values: list[str]) -> int:
    """Page size. Clamped rather than refused — an over-large limit is a budget."""
    if not values:
        return DEFAULT_LIMIT
    raw = values[-1]
    if not LIMIT_VALUE.match(raw):
        raise BadRequest("limit")
    return min(max(int(raw), 1), MAX_LIMIT)


class Stack(NamedTuple):
    """One row of a stacked view."""

    photo_id: int  # of the member that places the stack: the first, or the cover if `by_cover`
    key: object  # that member's sort key, which a keyset cursor compares
    members: tuple
    name: str  # stable across filters, sorts and rebuilds, unlike the ids
    cover: int
    tier: int = 0  # the surest of its members': see `names.TIERS`


def build_assignment(conn: sqlite3.Connection, query: browse.Query) -> tuple:
    """Every stack of one view, in the page's own order.

    The cover is the member the owner chose, else the best-scoring one present, so a
    filter that hides the cover promotes the next best. While the Style sliders are moved
    it is the best match for them, of those with as good a claim to the top, and it is the
    same one in Worst photos, which is Best photos backwards.
    """
    sort = query.ordering
    sql, params = browse.assignment_sql(query)
    stacks: dict[str, list] = {}
    tiers: dict[str, int] = {}
    for photo_id, key, name, chosen, score, *tier in conn.execute(sql, params):
        if query.mix:
            match = key if abs(key) < -browse.NULL_NUMBER else browse.NULL_NUMBER
            rank = (chosen, browse.standing(score), match, score)
        else:
            rank = (chosen, score)
        stack = stacks.get(name)
        if tier:
            tiers[name] = min(tiers.get(name, tier[0]), tier[0])
        if stack is None:
            stacks[name] = [photo_id, key, [photo_id], photo_id, rank]
            continue
        stack[2].append(photo_id)
        if rank > stack[4]:
            stack[3], stack[4] = photo_id, rank
            if sort.by_cover:
                stack[0], stack[1] = photo_id, key
    placed = [
        Stack(photo_id, key, tuple(members), name, cover, tiers.get(name, 0))
        for name, (photo_id, key, members, cover, _) in stacks.items()
    ]
    if sort.by_cover:
        placed.sort(key=lambda stack: (stack.key, stack.photo_id), reverse=sort.descending)
    if tiers:
        placed.sort(key=lambda stack: stack.tier)
    return tuple(placed)


def _photo(row) -> dict:
    return {
        "id": row[0],
        "s": row[1],
        "w": row[2],
        "h": row[3],
        # Always present, null until step 9 computes ThumbHash. A key that
        # gains a value is not a contract change; a key that appears is.
        "th": base64.b64encode(row[4]).decode("ascii") if row[4] is not None else None,
        "d": browse.day_in(row[5]),  # null when undated
    }


def _frame(row) -> dict:
    """One member of a stack, as the overlay draws it.

    `_photo` without the ThumbHash: a frame is drawn from `/d/`, which is a
    1536px read behind a click that has already happened, and a placeholder for
    it would be a second decode of a hash the cover has already shown.

    These four keys are also spelled out in `App.svelte`'s `activate`, which
    builds this shape from a tile when the tile is its own only frame. Renaming
    one of them here is a change in two files, and the second one is in Svelte.
    """
    return {"id": row[0], "s": row[1], "w": row[2], "h": row[3]}


def _frames(rows, members: tuple | list) -> dict:
    """`{"m": [...]}` for a stack the tile cannot stand in for on its own.

    A stack of one is its own only frame, and the cover already carries an id, a
    hash and dimensions — which is the whole of a frame — so the client builds
    that list rather than being sent it. The key is absent rather than a
    one-element list saying what the row beside it already says. That is 5,200
    of the 9,338 rows the stored assignment leaves.
    """
    if len(members) < 2:
        return {}
    return {"m": [_frame(rows[photo_id]) for photo_id in members]}


def _plain_page(conn: sqlite3.Connection, query: browse.Query, cursor, limit: int):
    """One keyset page of tiles, and whether another follows.

    Reads `limit + 1` rows and returns `limit`. Whether the extra row existed is
    what sets `next`, so exhaustion is a fact rather than an inference — a page
    that happens to hold exactly `limit` rows is not the end, and deriving it
    that way is a bug that only reproduces at particular corpus sizes.
    """
    sql, params = browse.page_sql(query, cursor)
    rows = conn.execute(sql, [*params, limit + 1]).fetchall()
    has_more = len(rows) > limit
    rows = rows[:limit]
    following = None
    if has_more and rows:
        following = {"before": rows[-1][browse.KEY], "before_id": rows[-1][0]}
        if query.named:
            following["before_tier"] = rows[-1][browse.KEY + 1]
    return [{**_photo(row), **_tier(*row[browse.KEY + 1:])} for row in rows], following


def _tier(tier: int = 0) -> dict:
    """`{"t": ...}` for a tile that is not in the first part of its view."""
    return {"t": tier} if tier else {}


def _assigned(
    conn: sqlite3.Connection, query: browse.Query, cursor, limit: int, stacks
):
    """One page of covers, sliced out of an assignment read in one pass.

    Every sort takes this path: a stack's members can sit anywhere in an ordering,
    so there is no run to collapse as a page streams. `stacks` is every stack in
    this sort's order, read once per view — see
    `GridServer.assignment`. Paging is then a slice, which is what returns a stack
    whole on one page, and the cursor is found by walking to it rather than by
    looking it up, so a key that survived a round trip through the query string
    compares the way SQL would.

    The cursor is the `(key, id)` of the member that places the stack, which is the
    cover only on a `by_cover` sort: on the others the drawn frame is chosen from
    readings the ordering knows nothing about, and could sit anywhere in it.
    """
    start = 0
    if cursor is not None:
        descending = query.ordering.descending
        while start < len(stacks):
            stack, tier = stacks[start], cursor[2] if query.named else 0
            here = (stack.key, stack.photo_id)
            if stack.tier > tier or (
                stack.tier == tier and (here < cursor[:2] if descending else here > cursor[:2])
            ):
                break
            start += 1
    wanted = stacks[start:start + limit]
    rows = _by_id(conn, [photo_id for stack in wanted for photo_id in stack.members])
    photos = [
        {
            **_photo(rows[stack.cover]),
            "n": len(stack.members),
            "k": stack.name,
            **_tier(stack.tier),
            **_frames(rows, stack.members),
        }
        for stack in wanted
    ]
    following = None
    if wanted and start + limit < len(stacks):
        following = {"before": wanted[-1].key, "before_id": wanted[-1].photo_id}
        if query.named:
            following["before_tier"] = wanted[-1].tier
    return photos, following


def _by_id(conn: sqlite3.Connection, ids: list[int]) -> dict:
    """The page's tiles, by primary key. The ids come from `photo`, not a request."""
    if not ids:
        return {}
    sql = (
        "SELECT p.id, f.sha256, f.width, f.height, f.thumbhash, p.sort_key "
        "FROM photo AS p JOIN file AS f ON f.sha256 = p.rep_sha256 "
        f"WHERE p.id IN ({', '.join('?' * len(ids))})"
    )
    return {row[0]: row for row in conn.execute(sql, ids)}


def page(
    conn: sqlite3.Connection,
    query: browse.Query,
    cursor,
    limit: int,
    *,
    total: int | None = None,
    assignment: tuple | None = None,
) -> dict:
    """One page, stacked or not, with an honest end-of-stream marker.

    `total` is how many *tiles* the whole query has, which the client needs in
    order to give the scrollbar its final length on the first page instead of
    growing it under the reader on every page. It is carried rather than
    computed here: it costs 230-400 ms and it is the same number for every page
    of one view, so it is counted once per view — see
    `GridServer.total`.

    With stacking on, `total` still counts photographs and `stacks` counts the rows they
    collapse to, of which `stacked` hold more than one. Each photo gains `n`, its stack's size; `k`, the stack's name, which is
    the handle that survives a change of view; and, when `n` > 1, `m`, every frame in it.
    """
    if not query.stack:
        photos, following = _plain_page(conn, query, cursor, limit)
    else:
        photos, following = _assigned(conn, query, cursor, limit, assignment)
    envelope = {
        "photos": photos,
        "next": following,
        "kind": list(query.kinds),
        "sort": query.sort,
        "limit": limit,
        "total": total,
    }
    if query.stack:
        envelope["stack"] = True
        envelope["stacks"] = len(assignment)
        envelope["stacked"] = sum(len(stack.members) > 1 for stack in assignment)
        envelope["level"] = query.level
    if query.named and cursor is None:
        parts = _parts(conn, query, assignment)
        if len(parts) > 1 or (parts and parts[0]["t"]):
            envelope["parts"] = parts
    return envelope


def _parts(conn: sqlite3.Connection, query: browse.Query, assignment: tuple | None) -> list[dict]:
    """The parts of somebody's photographs, the surest first: `t` as their tiles have it, and how
    many photographs and tiles each holds. A stack is all in one."""
    if query.stack:
        held = [(tier, sum(len(stack.members) for stack in own), len(own))
                for tier in range(len(names.TIERS))
                if (own := [stack for stack in assignment if stack.tier == tier])]
    else:
        held = [(tier, count, count) for tier, count in conn.execute(*browse.tiers_sql(query))]
    return [{"t": tier, "title": names.TIERS[tier][0], "about": names.TIERS[tier][1],
             "photos": photos, "tiles": tiles} for tier, photos, tiles in held]


def reveal_relpath(conn: sqlite3.Connection, photo_id: int) -> tuple | None:
    """The stored object path for one photo, as a row, or None if there is none.

    A row rather than the value, because "no such photo" and "a photo whose
    path was never recorded" are different answers and a bare None conflates
    them into one.
    """
    return conn.execute(
        "SELECT f.vault_relpath FROM photo AS p "
        "JOIN file AS f ON f.sha256 = p.rep_sha256 WHERE p.id = ?",
        (photo_id,),
    ).fetchone()


def reveal_siblings(conn: sqlite3.Connection, photo_id: int) -> list[str]:
    """The stored object paths of the tile's other members, in a stable order.

    A tile is a group of files rather than a file — `migrations/007_photo_groups.sql`
    — and on this corpus a group of two is always one RAW beside one JPEG.
    `photolib.pipeline.group.representative` picks the JPEG, so the sibling is
    the RAW, which the reader cannot otherwise reach.

    Kept out of `reveal_relpath` rather than folded into it. That function
    answers with a row or None so that "no such photo" stays distinguishable
    from "a photo whose path was never recorded", and a list cannot carry both.
    The representative is still read from `photo.rep_sha256` and never from
    `photo_member`, so a photo with no member rows reveals exactly what it
    revealed before — the two are one file in 10,678 tiles, and the membership
    invariant is 007's to keep rather than this handler's to depend on.
    """
    return [
        row[0]
        for row in conn.execute(
            "SELECT f.vault_relpath FROM photo AS p "
            "JOIN photo_member AS m ON m.photo_id = p.id AND m.sha256 <> p.rep_sha256 "
            "JOIN file AS f ON f.sha256 = m.sha256 "
            "WHERE p.id = ? ORDER BY f.sha256",
            (photo_id,),
        )
    ]


def origin_source_path(conn: sqlite3.Connection, origin_id: int) -> tuple | None:
    """The source path one `origin` row records, as a row, or None.

    Triage's subject is a path, not a photo: most of what it looks at has no
    `photo` row and 85% of it has no thumbnail either. `origin.path` is NOT NULL,
    so unlike `vault_relpath` there is no "recorded but empty" case to tell
    apart from "no such row".
    """
    return conn.execute("SELECT path FROM origin WHERE id = ?", (origin_id,)).fetchone()


# --------------------------------------------------------------------------
# server


def on_a_copy(roots: Roots) -> bool:
    """Whether what is answered here goes to a copy of the owner's state, not to the state itself."""
    return roots.marks_db is not None and roots.state_db.resolve() != roots.marks_db.resolve()


def serves_config(roots: Roots) -> bool:
    """Whether this server is serving the databases `config.toml` names.

    The rebuild's steps read `config.toml` for themselves — they are
    command-line programs and always were — so a server started against another
    pair would rebuild a catalog it is not showing. That is not a hypothetical:
    `--catalog`/`--state` exist, and every test in `tests/test_grid.py` is a
    server on a temporary pair. Comparing the two databases that matter is what
    turns "do not press that here" into a 409.

    A config that will not load is not a server that may rebuild.
    """
    try:
        config = load()
    except (OSError, ValueError):
        return False
    return (
        config.catalog_db.resolve() == roots.catalog_db.resolve()
        and config.state_db.resolve() == roots.state_db.resolve()
    )


class Memos:
    """What is remembered of one tile set: its facets, and how each view counts and stacks."""

    def __init__(self) -> None:
        self._facets: dict | None = None
        self._totals: dict[browse.Query, int] = {}
        self._assignments: dict[browse.Query, tuple] = {}
        self._totals_lock = threading.Lock()

    def connection(self) -> sqlite3.Connection:
        raise NotImplementedError

    def facets(self) -> dict:
        """The filter vocabulary, built once and served from memory after.

        Every dimension the header offers, with a count per value, from one pass
        over the tile set — ~700 ms over the real corpus. Thirteen GROUP BY
        queries would be ~250 ms each, because each one visits every tile.

        Every connection in this process is read-only, so nothing served from
        here can change the answer; the rebuild job can, from another process,
        and clears this through `invalidate` when it does. Counted under the
        lock rather than around it, so two threads arriving together pay for one
        pass and not two; `main` warms it before the browser opens, which is why
        no request ever waits on it.
        """
        with self._totals_lock:
            if self._facets is None:
                self._facets = browse.facets(self.connection())
            return self._facets

    def kind_totals(self) -> dict[str, int]:
        """`photo` rows per media kind. A view of `facets`, not a second query."""
        return self.facets()["kinds"]

    def total(self, query: browse.Query) -> int:
        """How many tiles one view holds, counted once per view.

        The sheet reserves scrollbar height for the pages it has not asked for
        yet, so it needs the size of the whole answer while it still holds only
        the first page. A count visits every tile whatever the filter is —
        230-400 ms — and it is the same number for every page of one view,
        so paying it per page would put it in front of every scroll.

        Memoised on the `Query` itself: it is frozen and its fields are sorted
        tuples, so two requests that mean the same view are the same key
        however the query string was spelled. The stacking mode is dropped from
        the key first, because this counts tiles and grouping tiles changes how
        many rows a page holds rather than how many tiles there are.

        The cap is on the number of distinct keys a session can
        bank, because those keys come from a query string; when it is reached
        the oldest is dropped, and the only cost of being wrong about which is
        one recount.
        """
        key = query.unstacked()
        with self._totals_lock:
            if key not in self._totals:
                sql, params = browse.count_sql(key)
                if len(self._totals) >= MAX_TOTALS:
                    del self._totals[next(iter(self._totals))]
                self._totals[key] = self.connection().execute(sql, params).fetchone()[0]
            return self._totals[key]

    def assignment(self, query: browse.Query) -> tuple:
        """How one view stacks, read once per view and sort.

        Every stacked page is a slice of this, and the count pane's stack figure
        is its length — so a view pays one pass and gets both, where the
        window grouping paid one to count and another to assign. It is the same
        answer for every page of one view, so paying it per page would put it
        in front of every scroll. Same eviction as the count memo and a cap of its
        own: an entry here is ~2 MB where a total is one integer, and every stacked
        view banks one — see `MAX_ASSIGNMENTS`.

        The sort is part of the key, unlike `total`'s: the assignment is in the
        reader's own order, because that is where each stack sits and what a cursor
        compares against.
        """
        with self._totals_lock:
            if query not in self._assignments:
                if len(self._assignments) >= MAX_ASSIGNMENTS:
                    del self._assignments[next(iter(self._assignments))]
                self._assignments[query] = build_assignment(self.connection(), query)
            return self._assignments[query]

    def warm(self) -> None:
        """Count and stack the view a browser opens on, which takes about a second."""
        view = browse.parse({"stack": [browse.STACK_ON]}, kinds=parse_kinds([]))
        self.total(view)
        self.assignment(view)

    def invalidate(self) -> None:
        """Drop everything memoised from the tile set. Called by a finished rebuild.

        The memos above are each justified by the same sentence — the answer
        cannot change while a read-only process runs — and a rebuild is the one
        event that makes that sentence false. It changes `photo` from outside this
        process, so the counts, the facet vocabulary and the stack assignments all
        describe a tile set that no longer exists.

        Clearing is enough; nothing here has to reconnect. A connection opened
        `mode=ro` sees whatever was committed before its next read transaction
        begins, and every one of these connections is between statements by the
        time this runs. The next request pays for one recount, which is what a
        first request after startup pays anyway.
        """
        with self._totals_lock:
            self._facets = None
            self._totals.clear()
            self._assignments.clear()

    def restack(self) -> None:
        """Forget how views stack, after the owner corrected one."""
        with self._totals_lock:
            self._assignments.clear()


class GridServer(Memos, ThreadingHTTPServer):
    """Threaded because keep-alive plus one thread is a hang, not a slowdown.

    A single-threaded HTTPServer serves one connection until the *client* closes
    it, and the handler timeout defaults to None — so the browser's first socket
    would hold the server while the other five sat in the backlog. Turning
    keep-alive off instead means a TCP handshake per thumbnail, which is the
    opposite of what this step is for.
    """

    daemon_threads = True

    # How many connections may wait to be accepted. The default is 5, and a page of photographs
    # opens more than that at once: Windows refuses the rest, which the client takes for a
    # server that has stopped, and Linux leaves them to try again a second later.
    request_queue_size = 128

    _marks: hidden.Marks | None = None  # the hosted site has none: what it has was never triaged out

    # http.server sets this to 1. On Windows SO_REUSEADDR does not mean what it
    # means on POSIX: it lets a second process bind the same address and take
    # over connections. Silently.
    allow_reuse_address = False

    def __init__(self, address, handler, roots: Roots, spawn, rebuild=None, select=None) -> None:
        self.roots = roots
        self.spawn = spawn
        self.select = select or reveal_module.select
        # Defaulted rather than required, so every existing construction of this
        # server keeps working — and defaulted to a job that checks it is serving
        # the configured databases before it runs, so the ones that pass
        # temporary roots (every test, and `--catalog`) get a refusal instead of
        # a rebuild of the real catalog. Opting *in* to a live rebuild is a
        # deliberate act at the call site; opting out is not something anybody
        # has to remember.
        self.rebuild = rebuild or rebuild_module.Rebuild(
            permitted=lambda: serves_config(self.roots),
            after=self.invalidate,
        )
        self.imports = import_api.ImportJob(
            permitted=lambda: serves_config(self.roots), after=self.invalidate
        )
        self.matcher = names.Matcher(
            permitted=lambda: serves_config(self.roots), after=self.invalidate
        )
        self.textures = pack.Reader(pack_root(roots.thumb_root))
        self.large_textures = pack.Reader(pack_root(roots.thumb_root), pack.LARGE)
        self._local = threading.local()
        Memos.__init__(self)
        ThreadingHTTPServer.__init__(self, address, handler)
        self._marks = hidden.Marks(roots.catalog_db, roots.state_db, *([roots.marks_db] if roots.marks_db else []))
        port = self.server_address[1]
        # Literal, built after binding. The Origin check compares against this
        # too and never derives an expected origin from the Host header, which
        # is what v1 did and what only worked because a host check ran first.
        self.allowed_hosts = frozenset({f"127.0.0.1:{port}", f"localhost:{port}"})
        self.allowed_origins = frozenset({f"http://127.0.0.1:{port}", f"http://localhost:{port}"})

    def connection(self) -> sqlite3.Connection:
        """This thread's read-only connection, opened on first use.

        Per-thread rather than pooled or shared: a connection never crosses a
        thread, which settles the sqlite thread-safety question instead of
        arguing about it. The /t/ route never calls this, so the handful of
        threads that exist because of thumbnails never open the database.
        """
        conn = getattr(self._local, "conn", None)
        if conn is None:
            conn = db.connect(self.roots.catalog_db, self.roots.state_db, read_only=True)
            conn.execute("PRAGMA query_only = ON")
            # Read from the system's own copy of the file. SQLite's 2 MB cache holds far less
            # than one pass over the tiles, and every connection would start with it empty.
            conn.execute(f"PRAGMA mmap_size = {MMAP_BYTES}")
            self._local.conn = conn
        return conn

    def hide(self, payload: dict) -> list[str]:
        """Mark some, or take the mark off, before another picture is sent."""
        return hidden.mark(self.state_writer(), self.connection(), payload)

    @property
    def hidden(self) -> frozenset[str]:
        """The photographs the owner marked."""
        return self._marks.now() if self._marks else frozenset()

    def refused(self, photos: Iterable[str]) -> set[str]:
        """Those of `photos` no picture may be sent of: marked, or taken out by a rule."""
        return self._marks.among(photos) if self._marks else set()

    def refuses(self, sha256: str) -> bool:
        return bool(self.refused([sha256]))

    def server_close(self) -> None:
        super().server_close()
        if self._marks:
            self._marks.close()

    def state_writer(self) -> sqlite3.Connection:
        """This thread's write connection -- to `state.sqlite3` and nothing else.

        The catalog is not attached, so no `/api/triage/*` handler has a name
        that reaches `origin`, `file`, `photo` or the survey. "Triage writes
        metadata only" is then a fact about the connection rather than a rule
        somebody has to keep obeying.
        """
        conn = getattr(self._local, "writer", None)
        if conn is None:
            conn = triage_api.writer(self.roots.state_db)
            self._local.writer = conn
        return conn


# How long a refused client has to stop sending and read why.
REFUSED_SECONDS = 1.0


class GridHandler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    timeout = 30
    server_version = "photolib-grid"
    sys_version = ""

    server: GridServer
    _refused = False

    # -- plumbing ---------------------------------------------------------

    def log_request(self, code="-", size="-") -> None:
        """Quiet on success. 500 thumbnails per paint is not a log."""
        if isinstance(code, int) and code >= 400:
            self.log_message('"%s" %s', self.requestline, code)

    def _respond(self, status: int, body: bytes = b"", headers: tuple = ()) -> None:
        self.send_response(status)
        for name, value in SECURITY_HEADERS:
            self.send_header(name, value)
        for name, value in headers:
            self.send_header(name, value)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD" and body:
            self.wfile.write(body)

    def _json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, separators=(",", ":")).encode("utf-8")
        self._respond(status, body, (("Content-Type", "application/json"),))

    def _fail(self, status: int, field: str | None = None) -> None:
        """A refusal that says which field, and never what was in it.

        Echoing a rejected value hands back the one thing the check withheld,
        and turns a JSON body into a reflection sink if a client ever mistakes
        the content type.
        """
        if field is None:
            self._respond(status)
            return
        self._json(status, {"error": field})

    def _host_ok(self) -> bool:
        host = (self.headers.get("Host") or "").strip().lower()
        return host in self.server.allowed_hosts

    def _refuse_body(self) -> None:
        """Refuse without reading the body, so close rather than desynchronise."""
        self.close_connection = True
        self._refused = True

    def finish(self) -> None:
        """Let a refusal arrive: closing on unread bytes resets the connection, and the client loses it.

        What still comes is thrown away, until the client hangs up or its time is over.
        """
        if self._refused:
            until = time.monotonic() + REFUSED_SECONDS
            try:
                self.connection.shutdown(socket.SHUT_WR)
                while (left := until - time.monotonic()) > 0:
                    self.connection.settimeout(left)
                    if not self.connection.recv(65536):
                        break
            except OSError:  # it hung up, or its time is over
                pass
        super().finish()

    # -- routing ----------------------------------------------------------

    def do_GET(self) -> None:
        # Host first, before anything looks at the path. F48 is this missing:
        # a name an attacker controls that resolves to 127.0.0.1 is same-origin
        # as far as the browser is concerned, so CSP does not help.
        if not self._host_ok():
            self._fail(403, "host")
            return

        path, _, query = self.path.partition("?")

        thumbnail = THUMB_ROUTE.match(path)
        substrate = SUBSTRATE_ROUTE.match(path)
        named = ANY_PICTURE.match(path)
        asked = query.split("&")
        # The owner's switch on `/out`. Only a browser drawing a page says it is for an image.
        shown = "show" in asked and OUT_PICTURE.match(path) and self.headers.get("Sec-Fetch-Dest") == "image"
        if named and not shown and self.server.refuses(named.group(1) or named.group(2)):
            self._fail(403, "hidden")
        elif path in STATIC_ROUTES:
            self._static(path)
        elif out := OUT_PICTURE.match(path):
            self._out_picture(out.group(1), large="large" in asked)
        elif path == OUT_ROUTE:
            self._out(query)
        elif path == "/api/photos":
            self._photos(query)
        elif path == "/api/facets":
            self._json(200, self.server.facets())
        elif path == "/api/day":
            self._day(query)
        elif thumbnail:
            sha256 = thumbnail.group(1)
            self._tile(thumb_path(self.server.roots.thumb_root, sha256), sha256, keep=not query)
        elif substrate:
            sha256 = substrate.group(1)
            self._tile(substrate_path(self.server.roots.substrate_root, sha256), sha256, keep=not query)
        elif mid := MID_ROUTE.match(path):
            sha256 = mid.group(1)
            self._tile(mid_path(self.server.roots.thumb_root, sha256), sha256, keep=not query)
        elif full := FULL_ROUTE.match(path):
            self._full(full.group(1), keep=not query)
        elif path == "/g":
            self._textures(query)
        elif path == PEOPLE_ROUTE:
            self._people()
        elif path == f"{PEOPLE_ROUTE}/faces":
            self._faces(query)
        elif face := FACE_ROUTE.match(path):
            self._face(int(face.group(1)))
        elif path == REBUILD_ROUTE:
            self._json(200, self.server.rebuild.status())
        elif path.startswith("/api/import"):
            self._import_read(path)
        elif path in triage_api.READ_ROUTES:
            self._triage_read(path, query)
        elif path in ("/api/reveal", STACK_ROUTE) or path in triage_api.WRITE_ROUTES:
            self._respond(405, b"", (("Allow", "POST"),))
        else:
            self._fail(404)

    do_HEAD = do_GET

    def do_POST(self) -> None:
        if not self._host_ok():
            self._refuse_body()
            self._fail(403, "host")
            return
        path = self.path.partition("?")[0]
        if path == "/api/reveal":
            self._reveal()
        elif path == STACK_ROUTE:
            self._fix_stack()
        elif path == PEOPLE_ROUTE:
            self._name()
        elif path == WHO_ROUTE:
            self._who_in()
        elif path == NOT_IN_ROUTE:
            self._not_in()
        elif path == OUT_ROUTE:
            self._hide()
        elif path == REBUILD_ROUTE:
            self._rebuild()
        elif path.startswith("/api/import/"):
            self._import_write(path)
        elif path in triage_api.WRITE_ROUTES:
            self._triage_write(path)
        else:
            self._refuse_body()
            self._fail(404)

    def _method_not_allowed(self) -> None:
        if not self._host_ok():
            self._refuse_body()
            self._fail(403, "host")
            return
        self._refuse_body()
        self._respond(405, b"", (("Allow", "GET, HEAD, POST"),))

    do_PUT = do_DELETE = do_PATCH = do_OPTIONS = _method_not_allowed

    # -- handlers ---------------------------------------------------------

    def _static(self, route: str) -> None:
        name, content_type = STATIC_ROUTES[route]
        try:
            body = (STATIC_DIR / name).read_bytes()
        except OSError:
            self._fail(404)
            return
        if name == "index.html" and on_a_copy(self.server.roots):
            body = body.replace(b"<body>", b"<body>\n" + COPY_BANNER, 1)
        self._respond(
            200,
            body,
            (("Content-Type", content_type), ("Cache-Control", "no-cache")),
        )

    @property
    def library(self) -> Memos:
        """What this request is about. `photolib.hosted` has one for each account."""
        return self.server

    def _photos(self, query: str) -> None:
        params = parse_qs(query, keep_blank_values=True)
        try:
            limit = parse_limit(params.get("limit", []))
            view = browse.parse(params, kinds=parse_kinds(params.get("kind", [])))
            if view.people and not names.ready(self.library.connection()):
                raise browse.BadFilter("person")
            cursor = browse.parse_cursor(
                view.ordering, params.get("before", []), params.get("before_id", [])
            )
            cursor = browse.parse_tier(cursor, params.get("before_tier", []), view)
        except (BadRequest, browse.BadFilter) as exc:
            self._fail(400, exc.field)
            return
        payload = page(
            self.library.connection(),
            view,
            cursor,
            limit,
            total=self.library.total(view),
            # Only when stacking is on: a reader who has not turned it on never
            # pays for the pass, and an unstacked page is a keyset read as before.
            assignment=(
                self.library.assignment(view) if view.stack else None
            ),
        )
        self._json(200, self._told(payload, payload["photos"]))

    def _told(self, payload: dict, photos: list[dict], in_grid: bool = True) -> dict:
        """With which of `photos` are hidden. A browser may have kept a picture of one from before,
        so the client must not use its ordinary address: see `pictures.js`. Nothing a rule took out
        is in the grid, whose pages are too long to ask about each."""
        shown = {frame["s"] for photo in photos for frame in (photo, *photo.get("m", ()))}
        back = shown & self.server.hidden if in_grid else self.server.refused(shown)
        return {**payload, "hidden": sorted(back)} if back else payload

    def _day(self, query: str) -> None:
        """One day, by `day=` or by a `photo=` taken on it, and its non-empty neighbours."""
        params = parse_qs(query, keep_blank_values=True)
        conn = self.library.connection()
        try:
            kinds = parse_kinds(params.get("kind", []))
            day = browse.parse_day(params.get("day", []))
        except (BadRequest, browse.BadFilter) as exc:
            self._fail(400, exc.field)
            return
        if day is None:
            photo = params.get("photo", [""])[-1]
            if not PHOTO_ID.match(photo):
                self._fail(400, "photo" if "photo" in params else "day")
                return
            row = browse.day_of(conn, int(photo))
            if row is None:
                self._fail(404, "photo")
                return
            day = row[0]
        if day is None:  # an undated photo was taken on no day
            self._json(200, {"day": None, "count": 0, "previous": None, "next": None})
            return
        self._json(200, browse.around(conn, day, kinds))

    def _tile(self, path: Path, sha256: str, keep: bool = True) -> None:
        """One content-addressed webp off the NVMe: a thumbnail or a substrate.

        The two tiers differ only in which root the caller resolved the sha
        against — the caching, the revalidation and the 404 are the same answer
        to the same question, so they are one handler rather than a near-clone.
        With any query it is not kept by the browser, for a page that cannot say whether the
        photograph is hidden. Which root applies is fixed by the route that matched, before anything
        touches the disk, and neither tier ever falls back to the other.
        """
        etag = f'"{sha256}"'
        if self.headers.get("If-None-Match") == etag:
            self._respond(304, b"", (("ETag", etag),))
            return
        try:
            body = path.read_bytes()
        except OSError:
            # Expected: 22,531 stills have no thumbnail — step 12's problem —
            # and 23 tiles have no 1536px substrate in either source tree.
            self._fail(404)
            return
        self._respond(
            200,
            body,
            (
                ("Content-Type", "image/webp"),
                # Safe only because the name is the content hash. F47 is this
                # header on a URL that means "whatever is current".
                ("Cache-Control", "private, max-age=31536000, immutable" if keep else "no-store"),
                ("ETag", etag),
            ),
        )

    def _full(self, sha256: str, keep: bool) -> None:
        """The file the hosted site shows, opened with this computer's key."""
        roots = self.server.roots
        try:
            key = (hosted_root(roots.catalog_db) / "key").read_bytes()
            body = fullsize.read(roots.full_root, key, sha256) if roots.full_root else None
        except (FileNotFoundError, sealed.InvalidTag):  # not made yet, or with a key since replaced
            body = None
        if body is None:
            self._fail(404)
            return
        self._respond(200, body, (
            ("Content-Type", "image/avif"),
            ("Cache-Control", "private, max-age=31536000, immutable" if keep else "no-store"),
        ))

    def _textures(self, query: str) -> None:
        """A flag byte per hash, 1 if it is packed, then the textures of those that are."""
        asked = TEXTURES_QUERY.fullmatch(query)
        if asked is None:
            self._fail(400, "s")
            return
        small, large = asked.groups()
        reader = self.server.textures if small else self.server.large_textures
        asked_for = (small or large).split(".")
        kept_back = self.server.refused(asked_for)
        tiles = [
            None if sha256 in kept_back else tile
            for sha256, tile in zip(asked_for, reader.read(asked_for))
        ]
        flags = bytes(tile is not None for tile in tiles)
        self._respond(
            200,
            b"".join([flags, *(tile for tile in tiles if tile is not None)]),
            # Not stored: one that is absent now may be packed a moment later.
            (("Content-Type", "application/octet-stream"), ("Cache-Control", "no-store")),
        )

    def _json_body(self, max_bytes: int) -> dict | None:
        """A validated JSON object body, or None having already answered.

        Same gauntlet for every POST in the process: same-origin, an explicit
        JSON content type so any cross-origin attempt needs a preflight there is
        no handler for, and a size budget checked *before* a byte is read --
        `F45` is that budget arriving after the read.
        """
        origin = self.headers.get("Origin")
        if origin is None or origin not in self.server.allowed_origins:
            self._refuse_body()
            self._fail(403, "origin")
            return None
        content_type = (self.headers.get("Content-Type") or "").split(";")[0].strip().lower()
        if content_type != "application/json":
            self._refuse_body()
            self._fail(415, "content-type")
            return None
        if self.headers.get("Transfer-Encoding"):
            self._refuse_body()
            self._fail(400, "body")
            return None
        raw_length = self.headers.get("Content-Length")
        if raw_length is None or not raw_length.strip().isdigit():
            self._refuse_body()
            self._fail(411, "body")
            return None
        length = int(raw_length)
        if length > max_bytes:
            self._refuse_body()
            self._fail(413, "body")
            return None
        try:
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
        except (ValueError, UnicodeDecodeError):
            self._fail(400, "body")
            return None
        if not isinstance(payload, dict):
            self._fail(400, "body")
            return None
        return payload

    def _triage_read(self, path: str, query: str) -> None:
        params = parse_qs(query, keep_blank_values=True)
        try:
            status, payload = triage_api.READ_ROUTES[path](self.server.connection(), params)
        except triage_api.Refused as exc:
            self._fail(exc.status, exc.field)
            return
        self._json(status, self._told(payload, payload["photos"], in_grid=False) if "photos" in payload else payload)

    def _triage_write(self, path: str) -> None:
        """The only write in the process, and the only one there will be.

        The connection it is handed reaches `state.sqlite3` and nothing else --
        see `GridServer.state_writer`. Invariant 3 on a new surface: a triage
        decision is a row, never a file operation.
        """
        payload = self._json_body(MAX_TRIAGE_BODY)
        if payload is None:
            return
        try:
            status, body = triage_api.WRITE_ROUTES[path](self.server.state_writer(), payload)
        except triage_api.Refused as exc:
            self._fail(exc.status, exc.field)
            return
        self._json(status, body)

    def _import_read(self, path: str) -> None:
        conn = self.server.connection()
        try:
            if wanted := import_api.PICTURE.match(path):
                if self.server.refuses(wanted.group(2)):
                    self._fail(403, "hidden")
                    return
                found = import_api.picture(conn, self.server.roots, *wanted.groups())
                self._tile(found, wanted.group(2), keep=False) if found else self._fail(404)
                return
            payload = import_api.read(path, self.server)
        except import_api.Refused as exc:
            self._json(exc.status, {"error": str(exc)})
            return
        self._json(200, payload) if payload is not None else self._fail(404)

    def _import_write(self, path: str) -> None:
        payload = self._json_body(import_api.MAX_BODY)
        if payload is None:
            return
        try:
            answer = import_api.write(path, self.server, payload)
        except import_api.Refused as exc:
            self._json(exc.status, {"error": str(exc)})
            return
        self._json(200, answer) if answer is not None else self._fail(404)

    def _fix_stack(self) -> None:
        """One correction to the stacks: metadata in `state.sqlite3`, never a file."""
        payload = self._json_body(MAX_STACK_BODY)
        if payload is None:
            return
        try:
            stack_fixes.apply(self.server.state_writer(), payload)
        except stack_fixes.BadFix as exc:
            self._fail(400, exc.field)
            return
        self.server.restack()
        self._respond(204)

    def _people(self) -> None:
        """Everybody named, and the groups of faces nobody has named."""
        conn = self.library.connection()
        ready = names.whole(conn)
        self._json(200, {
            "ready": ready,
            "people": names.everybody(conn) if ready else [],
            "groups": names.groups(conn) if ready else [],
            "matching": self.server.matcher.busy,
            "failed": self.server.matcher.failed,
        })

    def _faces(self, query: str) -> None:
        params = parse_qs(query)
        which = [field for field in ("person", "grp") if field in params]
        if len(which) != 1 or not PHOTO_ID.match(params[which[0]][-1]):
            self._fail(400, "person")
            return
        conn = self.library.connection()
        field, value = which[0], int(params[which[0]][-1])
        found = names.of(conn, **{field: value}) if names.whole(conn) else []
        wrong = names.not_them(conn, value) if field == "person" and names.whole(conn) else []
        self._json(200, self._told({"faces": found, "wrong": wrong}, found + wrong))

    def _face(self, face: int) -> None:
        conn = self.server.connection()
        picture = None
        if names.ready(conn):
            row = conn.execute("SELECT sha256 FROM main.face WHERE id = ?", (face,)).fetchone()
            if row and self.server.refuses(row[0]):
                self._fail(403, "hidden")
                return
            picture = names.crop(conn, face)
        if picture is None:
            self._fail(404)
            return
        # Not kept: whose photograph it is from may be hidden, and a number may become another face's.
        self._respond(200, picture, (("Content-Type", "image/webp"), ("Cache-Control", "no-store")))

    def _name(self) -> None:
        """One answer about whose faces these are: metadata in `state.sqlite3`, never a file."""
        payload = self._json_body(MAX_PEOPLE_BODY)
        if payload is None:
            return
        conn = self.server.connection()
        if not names.ready(conn):
            self._fail(409, "faces")
            return
        try:
            person = names.apply(self.server.state_writer(), conn, payload)
        except names.BadName as exc:
            self._fail(400, exc.field)
            return
        self.server.invalidate()
        self.server.matcher.soon()
        self._json(200, {"person": person})

    def _who_in(self) -> None:
        """Who is in the photographs selected in the grid. A POST, as an address has no room for so many."""
        payload = self._json_body(MAX_IN_PHOTOS_BODY)
        if payload is None:
            return
        conn = self.server.connection()
        try:
            # A library where nobody was looked for has nobody in it.
            people = names.in_photos(conn, payload) if names.ready(conn) else []
        except names.BadName as exc:
            self._fail(400, exc.field)
            return
        self._json(200, {"people": people, "matching": self.server.matcher.busy})

    def _not_in(self) -> None:
        payload = self._json_body(MAX_IN_PHOTOS_BODY)
        if payload is None:
            return
        conn = self.server.connection()
        if not names.ready(conn):
            self._fail(409, "faces")
            return
        answer = {}
        try:
            if payload.get("action") == "not":
                answer = names.not_in(self.server.state_writer(), conn, payload)
            elif payload.get("action") == "undo":
                names.put_back(self.server.state_writer(), conn, payload)
            else:
                raise names.BadName("action")
        except names.BadName as exc:
            self._fail(400, exc.field)
            return
        self.server.invalidate()
        self.server.matcher.soon()
        self._json(200, answer)

    def _out(self, query: str) -> None:
        """Some of what was triaged out."""
        params = {name: values[-1] for name, values in parse_qs(query).items()}
        try:
            found = hidden.page(
                self.server.connection(), params.get("list", ""), params.get("after"), params.get("after_sha")
            )
        except hidden.BadRequest as exc:
            self._fail(400, exc.field)
            return
        self._json(200, found)

    def _out_picture(self, sha256: str, large: bool) -> None:
        """Not kept by the browser, so that marking one leaves no copy there."""
        roots = self.server.roots
        paths = [thumb_path(roots.thumb_root, sha256)]
        if large:
            paths.insert(0, substrate_path(roots.substrate_root, sha256))
        for path in paths:
            try:
                body = path.read_bytes()
            except OSError:
                continue
            self._respond(200, body, (("Content-Type", "image/webp"), ("Cache-Control", "no-store")))
            return
        self._fail(404)

    def _hide(self) -> None:
        """Whether Claude may look at some photographs: metadata in `state.sqlite3`, never a file."""
        payload = self._json_body(MAX_OUT_BODY)
        if payload is None:
            return
        try:
            files = self.server.hide(payload)
        except hidden.BadRequest as exc:
            self._fail(400, exc.field)
            return
        self._json(200, {"photos": files, "hidden": payload["hidden"], "marked": len(self.server.hidden)})

    def _rebuild(self) -> None:
        """Enqueue the rebuild and answer with its status. Never runs it here.

        Invariant 4 is the whole design of this handler: grouping 787,798 files
        is not something a request does, so this one takes a lock, starts a
        thread and returns in microseconds. The client learns how it went by
        polling the GET.

        The body is `{}` and is read only so that this POST passes through the
        same origin and content-type checks as every other write — a rebuild
        started by a cross-origin page would be an odd attack and a real one.
        """
        if self._json_body(MAX_REBUILD_BODY) is None:
            return
        if self.server.imports.action:
            refusal = {"state": "failed", "error": "photos are being added"}
            self._json(409, {**self.server.rebuild.status(), **refusal})
            return
        status, payload = self.server.rebuild.start()
        self._json(status, payload)

    def _reveal(self) -> None:
        payload = self._json_body(MAX_REVEAL_BODY)
        if payload is None:
            return

        # Two id kinds: `id` is a photo and resolves under the vault, `origin`
        # is a triage subject and resolves under the photos root. Exactly one
        # may be present, and which one it is fixes the containment root before
        # anything resolves. Accepting both and preferring one would be a silent
        # choice, and trying one root then the other is the `F05`/`F13` shape.
        keys = [key for key in ("id", "origin") if key in payload]
        if len(keys) != 1:
            self._fail(400, "id")
            return
        key = keys[0]
        identifier = payload[key]
        # isinstance(True, int) is True, so bool has to be excluded by type.
        if type(identifier) is not int or identifier <= 0:
            self._fail(400, key)
            return

        roots = self.server.roots
        conn = self.server.connection()
        try:
            if key == "origin":
                row = origin_source_path(conn, identifier)
                if row is None:
                    self._fail(404, key)
                    return
                # One path, because a triage subject is a path and not a group:
                # its RAW sibling, if it has one, is a second `origin` row and a
                # tile it is not yet part of. Pairing there is a lookup on disk
                # by (directory, stem) rather than a join, and this handler does
                # not go looking for one.
                targets = [reveal_module.resolve_absolute(row[0], roots.photos_root)]
            else:
                row = reveal_relpath(conn, identifier)
                if row is None:
                    self._fail(404, key)
                    return
                if not row[0]:
                    self._fail(409, "path")
                    return
                # The representative first, then the rest of the tile — the JPEG
                # and the RAW beside it. Every one of them resolves before any of
                # them spawns, so a refusal leaves no window open rather than
                # half a pair; Windows decides which of the two ends up in front,
                # and `/select,` takes one path per invocation, so a pair is two
                # windows. They are two windows and not two tabs because Explorer
                # exposes no command line for a tab.
                targets = [
                    reveal_module.resolve(relpath, roots.vault_root, roots.reveal_root)
                    for relpath in (row[0], *reveal_siblings(conn, identifier))
                ]
        except reveal_module.RevealRefused:
            # The reason is in the server log. The client gets a field name.
            self._fail(403, "path")
            return
        if key == "id":
            # The same files under their day folder, in one window, if linked.
            ledger = roots.catalog_db.parent / DAYS_LEDGER
            if links := day_links(targets, roots.days_root, ledger):
                self.server.select(links)
                self._respond(204)
                return
        try:
            for target in targets:
                reveal_module.reveal(target, spawn=self.server.spawn)
        except (reveal_module.RevealRefused, OSError):
            self._fail(500, "spawn")
            return
        self._respond(204)


def serve(
    roots: Roots,
    port: int = DEFAULT_PORT,
    *,
    spawn=reveal_module._popen,
    rebuild=None,
) -> GridServer:
    """Bind and return the server. The caller runs it."""
    return GridServer(("127.0.0.1", port), GridHandler, roots, spawn, rebuild)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python -m photolib.grid", description=__doc__)
    parser.add_argument("--port", type=int, default=DEFAULT_PORT)
    parser.add_argument("--open", action="store_true", help="open a browser once bound")
    for name in (
        "catalog",
        "state",
        "thumb-root",
        "substrate-root",
        "vault-root",
        "reveal-root",
        "photos-root",
    ):
        parser.add_argument(f"--{name}", type=Path, default=None)
    args = parser.parse_args(argv)

    roots = Roots.from_config()
    roots = Roots(
        catalog_db=args.catalog or roots.catalog_db,
        state_db=args.state or roots.state_db,
        thumb_root=args.thumb_root or roots.thumb_root,
        substrate_root=args.substrate_root or roots.substrate_root,
        vault_root=args.vault_root or roots.vault_root,
        reveal_root=args.reveal_root or roots.reveal_root,
        photos_root=args.photos_root or roots.photos_root,
        days_root=roots.days_root,
        marks_db=roots.marks_db,
        full_root=roots.full_root,
    )

    server = serve(roots, args.port)
    url = f"http://127.0.0.1:{server.server_address[1]}/"
    counts = server.connection().execute(
        "SELECT kind, count(*) FROM file GROUP BY kind ORDER BY kind"
    ).fetchall()
    # Built here rather than on the first request, which would put its ~700 ms
    # in front of the first paint the reader sees.
    totals = server.kind_totals()
    dimensions = server.facets()["dimensions"]
    threading.Thread(target=server.warm, daemon=True).start()
    print(f"grid on {url}")
    print(f"  host allowlist  {sorted(server.allowed_hosts)}")
    print(f"  catalog         {roots.catalog_db}")
    print(f"  thumbnails      {roots.thumb_root}")
    print(f"  substrates      {roots.substrate_root}")
    print(f"  reveal root     {roots.reveal_root}")
    print(f"  triage root     {roots.photos_root}")
    print("  kinds           " + ", ".join(f"{kind} {count:,}" for kind, count in counts))
    print("  grid photos     " + ", ".join(f"{kind} {n:,}" for kind, n in sorted(totals.items())))
    print(
        "  filters         "
        + ", ".join(f"{d['name']} {len(d['options'])}" for d in dimensions)
    )
    # Said at startup rather than discovered by pressing the button: a server on
    # a database pair other than the configured one refuses to rebuild, and the
    # reason is a choice made on this command line.
    print(
        "  rebuild         "
        + ("available from triage" if serves_config(roots) else "refused: not the configured databases")
    )
    # `photolib.pack` reads config.toml for itself too.
    packing = pack.start() if serves_config(roots) else None
    print("  textures        " + ("being brought up to date" if packing else "left as they are"))
    if args.open:
        import webbrowser

        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
