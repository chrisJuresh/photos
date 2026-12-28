"""Shows the published set in the owner's Immich, one way, and remembers what is there.

`python -m photolib.backup` puts the photographs on the server, and Immich reads its
by-day tree in place, read-only, as the external library whose import path is
`LIBRARY_ROOT`. So there is nothing to upload. What Immich cannot know is which
photographs belong together, or which of its photographs are these: this pass has it
scan for new files, mirrors the grid's stacks, and puts every tile in the album `ALBUM`.

**Not in use since 2026-12-28.** The owner took the vault out of Immich, because whatever
Immich can read, everybody with sudo on that server can read. Do not run this, or `--upload`,
against it. The backup is locked away (`photolib.volume`), and the website is the way to see
the photographs from elsewhere (`photolib.publish`).

An Immich *stack* here is one stack of the grid at its default level, the owner's
corrections and chosen covers included, with every RAW beside its JPEG and the cover on
top. A tile the grid stacks with nothing is a stack only if it has a RAW. The ledger
remembers what each was sent as, so only what changed since is sent, and a stack taken
apart there by hand stays apart until it changes here. A stack Immich has that is not in
the ledger was made there by hand: it is left as it is, and its photographs stay in it.

The album holds each tile's representative and not its RAW, so it counts what the grid
counts, and the RAW is in the stack behind it. The ledger remembers the album by id and
what was put in it, so it can be renamed there, and a photograph taken out of it there
stays out. If the album is deleted, the next run makes it again.

`--upload` is the other way, for a server that cannot see the backup: it sends every
file. To the owner's own Immich that would add every photograph a second time.

The vault is browsed here; Immich is somewhere else to browse the same photographs
from: a phone, another machine. Both ways only read the catalog and the vault, and
**nothing here deletes a photograph**, on the server or in the vault, so a tile excluded
later stays in Immich until someone removes it there by hand. Taking a stack apart
ungroups its photographs and no more.

What `--upload` sends is every member of every tile: `photo_member`, which is the
triage-kept set and nothing else. A RAW and its JPEG are one tile here and two
files there, so both go up and are made one Immich *stack* with the
representative as its primary, which is the nearest thing Immich has to a tile.
The grid's own stacks are not mirrored that way.
Each file goes up under its original name, read from `origin`, because a vault
object is named by its sha256 and a sha256 is no name to browse by.

A ledger of its own, `immich.sqlite3` beside the catalog, records which sha256 is
which Immich asset on which server. It is not a migrated database: this pass
creates it. It is what makes the pass resumable — 435 GB over a home uplink is a
day, and an interruption costs the file in flight — and what makes a re-run of a
finished pass upload nothing. Immich deduplicates by checksum on its own, and an
upload it already holds comes back as `duplicate` with the existing asset's id;
that is recorded like any other, so a photograph the phone app already sent is
stacked rather than sent twice.

The API key is read from `IMMICH` in the environment, or failing that from the
`.env` beside this checkout, which git ignores. It is sent as a header and never
printed. `--dry-run` reports what is owed and opens no connection at all.

This reads `G:`. Run it in the background and leave the drive alone while it does.
"""

from __future__ import annotations

import argparse
import http.client
import itertools
import json
import ntpath
import os
import sqlite3
import ssl
import sys
import time
import uuid
from collections.abc import Callable, Iterable, Iterator, Mapping
from dataclasses import dataclass, field
from datetime import UTC, datetime
from pathlib import Path
from urllib.parse import urlsplit

from photolib import browse, days, db
from photolib.config import Config, load
from photolib.reveal import RevealRefused, resolve

DEFAULT_URL = "https://photos.chrisj.uk"
KEY = "IMMICH"
DOTENV = Path(__file__).resolve().parent.parent / ".env"
LIBRARY_ROOT = "/vault"  # where that server sees the backup's by-day tree
ALBUM = "Photo vault"  # what the album is called when it is made
LEDGER = "immich.sqlite3"  # beside the catalog, on the NVMe
KINDS = ("image", "raw_image", "video")  # everything the grid can show
DEVICE_ID = "photolib"
CHUNK = 1 << 20
TIMEOUT_SECONDS = 600
PROGRESS_SECONDS = 30
SCAN_SECONDS = 180  # how long a scan gets to find the new files
POLL_SECONDS = 5
MANY_FOLDERS = 40  # past this, listing the whole library takes fewer requests
ALBUM_BATCH = 1000  # photographs put in the album per request


class ImmichRefused(RuntimeError):
    """The server or the setup said no to everything, not to one file. Stop."""


class UploadFailed(RuntimeError):
    """One request failed. Counted and named; a re-run tries it again."""


# --- what to upload ----------------------------------------------------------

# Representative first within a tile, so it is the stack's primary. The origin
# is the alphabetically first path the bytes were ever seen at: any of them is a
# true name for the file, and a fixed choice keeps a re-run's names stable.
_MEMBERS_QUERY = """
SELECT photo.id, photo.rep_sha256, m.sha256, file.size, file.vault_relpath,
       file.taken_at, origin.path, origin.mtime_ns
FROM photo
JOIN photo_member AS m ON m.photo_id = photo.id
JOIN file ON file.sha256 = m.sha256
JOIN origin ON origin.path = (
  SELECT path FROM origin AS o WHERE o.sha256 = m.sha256 ORDER BY path LIMIT 1
)
WHERE file.state = 'published'
ORDER BY photo.sort_key, photo.id, m.sha256 <> photo.rep_sha256, m.sha256
"""


@dataclass(frozen=True)
class Member:
    sha256: str
    size: int
    vault_relpath: str
    filename: str
    created: str
    modified: str


@dataclass(frozen=True)
class Tile:
    photo_id: int
    rep_sha256: str
    members: tuple[Member, ...]  # representative first


def _iso_from_ns(mtime_ns: int | None) -> str:
    seconds = (mtime_ns or 0) / 1e9
    return datetime.fromtimestamp(seconds, UTC).strftime("%Y-%m-%dT%H:%M:%S.000Z")


def tiles(conn: sqlite3.Connection) -> list[Tile]:
    """Every published tile with its members, in capture order."""
    result = []
    rows = conn.execute(_MEMBERS_QUERY)
    for (photo_id, rep), group in itertools.groupby(rows, key=lambda row: (row[0], row[1])):
        members = []
        for _, _, sha256, size, relpath, taken_at, path, mtime_ns in group:
            modified = _iso_from_ns(mtime_ns)
            members.append(
                Member(sha256, size, relpath, ntpath.basename(path), taken_at or modified, modified)
            )
        result.append(Tile(photo_id, rep, tuple(members)))
    return result


Group = tuple[Tile, ...]  # one stack of the grid, the cover first and the next best after it


def groups(conn: sqlite3.Connection, all_tiles: list[Tile]) -> list[Group]:
    """Every tile in the stack the grid shows it in by default, a tile alone being its own."""
    sql, params = browse.assignment_sql(browse.parse({}, kinds=KINDS))
    found: dict[str, list[tuple]] = {}
    for photo_id, _, name, chosen, score in conn.execute(sql, params):
        found.setdefault(name, []).append(((chosen, score), photo_id))
    by_id = {tile.photo_id: tile for tile in all_tiles}
    result = []
    for members in found.values():
        members.sort(key=lambda member: member[0], reverse=True)  # stable, so ties go as in the grid
        result.append(tuple(by_id[photo_id] for _, photo_id in members if photo_id in by_id))
    return [group for group in result if group]


def files(group: Group) -> list[str]:
    """The sha256 of every file in it, the cover's representative first."""
    return [member.sha256 for tile in group for member in tile.members]


# --- the ledger --------------------------------------------------------------

_LEDGER_SCHEMA = """
CREATE TABLE IF NOT EXISTS asset (
  server   TEXT NOT NULL,
  sha256   TEXT NOT NULL,
  asset_id TEXT NOT NULL,
  status   TEXT NOT NULL,   -- created | duplicate, as the server answered; external: its library
  at       TEXT NOT NULL,
  PRIMARY KEY (server, sha256)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS stack (
  server         TEXT NOT NULL,
  primary_sha256 TEXT NOT NULL,
  stack_id       TEXT NOT NULL,
  at             TEXT NOT NULL,
  PRIMARY KEY (server, primary_sha256)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS stack_photo (  -- a stack with none here was sent as its tile
  stack_id TEXT NOT NULL,
  sha256   TEXT NOT NULL,
  PRIMARY KEY (stack_id, sha256)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS album (
  server   TEXT PRIMARY KEY,
  album_id TEXT NOT NULL
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS album_photo (
  album_id TEXT NOT NULL,
  sha256   TEXT NOT NULL,
  at       TEXT NOT NULL,
  PRIMARY KEY (album_id, sha256)
) WITHOUT ROWID;
"""


def open_ledger(path: Path) -> sqlite3.Connection:
    conn = sqlite3.connect(path, isolation_level=None)
    conn.execute("PRAGMA journal_mode = WAL")
    conn.executescript(_LEDGER_SCHEMA)
    return conn


def _now() -> str:
    return datetime.now(UTC).isoformat(timespec="seconds")


def sent(ledger: sqlite3.Connection, server: str) -> dict[str, str]:
    """sha256 -> Immich asset id, for everything this server already holds."""
    return dict(ledger.execute("SELECT sha256, asset_id FROM asset WHERE server = ?", (server,)))


def stacked(ledger: sqlite3.Connection, server: str) -> set[str]:
    rows = ledger.execute("SELECT primary_sha256 FROM stack WHERE server = ?", (server,))
    return {row[0] for row in rows}


def made(ledger: sqlite3.Connection, server: str, all_tiles: list[Tile]) -> dict[str, list[str]]:
    """Stack id -> the sha256s it was sent as, primary first, for every stack made there."""
    as_tile = {t.rep_sha256: [m.sha256 for m in t.members] for t in all_tiles}
    held: dict[str, set[str]] = {}
    for stack_id, sha256 in ledger.execute("SELECT stack_id, sha256 FROM stack_photo"):
        held.setdefault(stack_id, set()).add(sha256)
    result = {}
    rows = ledger.execute("SELECT stack_id, primary_sha256 FROM stack WHERE server = ?", (server,))
    for stack_id, primary in rows:
        if stack_id in held:
            result[stack_id] = [primary, *sorted(held[stack_id] - {primary})]
        else:
            result[stack_id] = as_tile.get(primary, [primary])
    return result


def forget(ledger: sqlite3.Connection, stack_ids: Iterable[str]) -> None:
    ids = [(stack_id,) for stack_id in stack_ids]
    ledger.executemany("DELETE FROM stack WHERE stack_id = ?", ids)
    ledger.executemany("DELETE FROM stack_photo WHERE stack_id = ?", ids)


def in_album(ledger: sqlite3.Connection, server: str) -> set[str]:
    """The sha256s already put in this server's album."""
    rows = ledger.execute(
        "SELECT sha256 FROM album_photo JOIN album USING (album_id) WHERE server = ?", (server,)
    )
    return {row[0] for row in rows}


# --- the key -----------------------------------------------------------------


def api_key(env: Mapping[str, str] = os.environ, dotenv: Path = DOTENV) -> str:
    """`IMMICH` from the environment, else from `.env`. Never echoed anywhere."""
    if env.get(KEY):
        return env[KEY]
    if dotenv.is_file():
        for line in dotenv.read_text(encoding="utf-8").splitlines():
            name, sep, value = line.partition("=")
            if sep and name.strip() == KEY:
                value = value.strip().strip("'\"")
                if value:
                    return value
    raise ImmichRefused(f"no API key: set {KEY} in the environment or in {dotenv}")


# --- the server --------------------------------------------------------------


def _field(boundary: str, name: str, value: str) -> bytes:
    return (
        f'--{boundary}\r\nContent-Disposition: form-data; name="{name}"\r\n\r\n{value}\r\n'
    ).encode()


def _safe_filename(name: str) -> str:
    """A header value cannot carry a quote or a line break; a filename can."""
    return "".join("_" if c in '"\r\n' else c for c in name)


class Immich:
    """The few calls these passes make, and nothing else of Immich's API."""

    def __init__(self, url: str, key: str, *, timeout: float = TIMEOUT_SECONDS) -> None:
        parts = urlsplit(url)
        if parts.scheme not in ("http", "https") or not parts.hostname:
            raise ImmichRefused(f"not an http(s) URL: {url!r}")
        self.scheme = parts.scheme
        self.host = parts.hostname
        self.port = parts.port
        self.key = key
        self.timeout = timeout

    def _connection(self) -> http.client.HTTPConnection:
        if self.scheme == "https":
            return http.client.HTTPSConnection(
                self.host, self.port, timeout=self.timeout, context=ssl.create_default_context()
            )
        return http.client.HTTPConnection(self.host, self.port, timeout=self.timeout)

    def _send(self, method: str, path: str, body, headers: dict[str, str]) -> tuple[int, dict]:
        conn = self._connection()
        try:
            conn.request(method, path, body=body, headers={**headers, "x-api-key": self.key})
            response = conn.getresponse()
            payload = response.read()
        except (OSError, http.client.HTTPException) as exc:
            raise UploadFailed(f"{method} {path}: {exc}") from exc
        finally:
            conn.close()
        if response.status in (401, 403):
            raise ImmichRefused(
                f"{method} {path} answered {response.status}: check the key and that it carries"
                " the asset, library, stack and album permissions"
            )
        if not 200 <= response.status < 300:
            raise UploadFailed(f"{method} {path} answered {response.status}: {payload[:200]!r}")
        try:
            return response.status, json.loads(payload) if payload else {}
        except ValueError as exc:
            raise UploadFailed(f"{method} {path}: response was not JSON") from exc

    def upload(self, source: Path, member: Member) -> tuple[str, str]:
        """Stream one file up. Returns (asset id, created | duplicate)."""
        boundary = uuid.uuid4().hex
        head = b"".join(
            [
                _field(boundary, "deviceAssetId", member.sha256),
                _field(boundary, "deviceId", DEVICE_ID),
                _field(boundary, "fileCreatedAt", member.created),
                _field(boundary, "fileModifiedAt", member.modified),
                (
                    f"--{boundary}\r\nContent-Disposition: form-data; name=\"assetData\";"
                    f' filename="{_safe_filename(member.filename)}"\r\n'
                    "Content-Type: application/octet-stream\r\n\r\n"
                ).encode(),
            ]
        )
        tail = f"\r\n--{boundary}--\r\n".encode()
        size = source.stat().st_size

        def body() -> Iterator[bytes]:
            yield head
            with source.open("rb") as handle:
                while chunk := handle.read(CHUNK):
                    yield chunk
            yield tail

        _, answer = self._send(
            "POST",
            "/api/assets",
            body(),
            {
                "Content-Type": f"multipart/form-data; boundary={boundary}",
                "Content-Length": str(len(head) + size + len(tail)),
                "Accept": "application/json",
            },
        )
        return answer["id"], answer.get("status", "created")

    def stack(self, asset_ids: list[str]) -> str:
        """One Immich stack of these assets, the first as its primary."""
        _, answer = self._send(
            "POST",
            "/api/stacks",
            json.dumps({"assetIds": asset_ids}).encode(),
            {"Content-Type": "application/json", "Accept": "application/json"},
        )
        return answer["id"]

    def stacks(self) -> dict[str, list[str]]:
        """Stack id -> asset ids, primary first, of every stack the owner has."""
        _, found = self._send("GET", "/api/stacks", None, {"Accept": "application/json"})
        return {stack["id"]: [asset["id"] for asset in stack["assets"]] for stack in found}

    def unstack(self, stack_id: str) -> None:
        """Take a stack apart. Its photographs stay."""
        self._send("DELETE", f"/api/stacks/{stack_id}", None, {})

    def library(self, root: str) -> str:
        """The id of the external library that reads `root`."""
        _, found = self._send("GET", "/api/libraries", None, {"Accept": "application/json"})
        for library in found:
            if root in library["importPaths"]:
                return library["id"]
        raise ImmichRefused(f"no external library there has the import path {root}")

    def scan(self, library_id: str) -> None:
        """Ask for new files to be looked for. It answers before they are found."""
        self._send("POST", f"/api/libraries/{library_id}/scan", None, {})

    def in_folder(self, library_id: str, folder: str) -> dict[str, str]:
        """Path -> asset id, of what the library holds under `folder`."""
        found: dict[str, str] = {}
        page: str | None = "1"
        while page:
            query = {"libraryId": library_id, "originalPath": f"{folder}/", "size": 1000}
            _, answer = self._send(
                "POST",
                "/api/search/metadata",
                json.dumps({**query, "page": int(page)}).encode(),
                {"Content-Type": "application/json", "Accept": "application/json"},
            )
            found.update((item["originalPath"], item["id"]) for item in answer["assets"]["items"])
            page = answer["assets"]["nextPage"]
        return found

    def albums(self) -> set[str]:
        _, found = self._send("GET", "/api/albums", None, {"Accept": "application/json"})
        return {album["id"] for album in found}

    def make_album(self, name: str) -> str:
        _, answer = self._send(
            "POST",
            "/api/albums",
            json.dumps({"albumName": name}).encode(),
            {"Content-Type": "application/json", "Accept": "application/json"},
        )
        return answer["id"]

    def add_to_album(self, album_id: str, asset_ids: list[str]) -> dict[str, str]:
        """Asset id -> why not, for each it would not add. Already being there is no failure."""
        _, answer = self._send(
            "PUT",
            f"/api/albums/{album_id}/assets",
            json.dumps({"ids": asset_ids}).encode(),
            {"Content-Type": "application/json", "Accept": "application/json"},
        )
        return {
            item["id"]: item.get("error", "no reason given")
            for item in answer
            if not item["success"] and item.get("error") != "duplicate"
        }


# --- the library pass --------------------------------------------------------


@dataclass
class Mirrored:
    stacks: int = 0  # made, or made again because they changed
    apart: int = 0  # taken apart, and not only to be made again as something else
    kept: int = 0  # left out, because the owner stacked those photographs there by hand
    added: int = 0  # to the album
    waiting: int = 0  # tiles with a file Immich has not found yet; the next run tries again
    failed: list[str] = field(default_factory=list)


def outdated(wanted: list[Group], ours: Mapping[str, list[str]]) -> tuple[list[Group], list[str]]:
    """The stacks to send, and the ids of those to take apart first.

    Immich folds a stack into a new one that takes its primary, so one that only grew is
    not taken apart. One whose photographs have gone separate ways is.
    """
    sent_as = {(shas[0], frozenset(shas)) for shas in ours.values()}
    belongs = {}
    owed = []
    for number, group in enumerate(wanted):
        shas = files(group)
        belongs.update(dict.fromkeys(shas, number if len(shas) > 1 else None))
        if len(shas) > 1 and (shas[0], frozenset(shas)) not in sent_as:
            owed.append(group)
    apart = []
    for stack_id, shas in ours.items():
        now_in = [belongs[sha] for sha in shas if sha in belongs]
        if None in now_in or len(set(now_in)) > 1:
            apart.append(stack_id)
    return owed, apart


def unshown(all_tiles: list[Tile], shown: set[str]) -> list[Tile]:
    """Tiles with nothing in the album. Any member counts, as the representative can change."""
    return [t for t in all_tiles if not any(m.sha256 in shown for m in t.members)]


def open_album(ledger: sqlite3.Connection, client: Immich, server: str) -> str:
    """The id of the album this pass keeps, made if it was never made or is gone."""
    row = ledger.execute("SELECT album_id FROM album WHERE server = ?", (server,)).fetchone()
    if row and row[0] in client.albums():
        return row[0]
    album_id = client.make_album(ALBUM)
    ledger.execute("INSERT OR REPLACE INTO album VALUES (?, ?)", (server, album_id))
    return album_id


def show(
    found: list[tuple[str, str]], album_id: str, ledger: sqlite3.Connection, client: Immich, report: Mirrored
) -> None:
    """Put these (sha256, asset id) in the album, and remember which went in."""
    for batch in itertools.batched(found, ALBUM_BATCH):
        try:
            refused = client.add_to_album(album_id, [asset for _, asset in batch])
        except UploadFailed as exc:
            report.failed.append(f"album, {len(batch):,} photographs: {exc}")
            continue
        added = [(album_id, sha256, _now()) for sha256, asset in batch if asset not in refused]
        ledger.executemany("INSERT OR REPLACE INTO album_photo VALUES (?, ?, ?)", added)
        report.added += len(added)
        report.failed += [f"album {sha}: {refused[asset]}" for sha, asset in batch if asset in refused]


class Stacks:
    """What is stacked on the server, kept in step as this pass changes it."""

    def __init__(
        self, ledger: sqlite3.Connection, client: Immich, server: str, ours: dict[str, list[str]]
    ) -> None:
        self.ledger, self.client, self.server, self.ours = ledger, client, server, ours
        self.live = client.stacks()
        self.stack_of = {asset: stack_id for stack_id, held in self.live.items() for asset in held}
        self.sent_in: dict[str, set[str]] = {}  # sha256 -> the stacks of ours it was sent in
        for stack_id, shas in ours.items():
            for sha256 in shas:
                self.sent_in.setdefault(sha256, set()).add(stack_id)

    def _by_hand(self, asset: str) -> bool:
        """Whether the owner put this photograph in a stack there."""
        return asset in self.stack_of and self.stack_of[asset] not in self.ours

    def _drop(self, stack_ids: Iterable[str]) -> None:
        for stack_id in stack_ids:
            for sha256 in self.ours.pop(stack_id, ()):
                self.sent_in[sha256].discard(stack_id)
            for asset in self.live.pop(stack_id, ()):
                self.stack_of.pop(asset, None)
        forget(self.ledger, stack_ids)

    def take_apart(self, stack_id: str) -> None:
        if stack_id in self.live:  # else it was taken apart there
            self.client.unstack(stack_id)
        self._drop([stack_id])

    def _already(self, assets: list[str]) -> str | None:
        """The stack that is exactly these, the first on top, if there is one."""
        there = self.stack_of.get(assets[0])
        if there and self.live[there][0] == assets[0] and set(self.live[there]) == set(assets):
            return there
        return None

    def put(self, found: list[tuple[str, str]], report: Mirrored) -> None:
        """Make these (sha256, asset id) one stack, the first on top, if they are not already."""
        assets = [asset for _, asset in found]
        there = self._already(assets)
        if not there:
            free = [(sha256, asset) for sha256, asset in found if not self._by_hand(asset)]
            if len(free) < len(found):
                report.kept += 1
            found, assets = free, [asset for _, asset in free]
            if len(found) < 2:
                return
            there = self._already(assets)
        shas = [sha256 for sha256, _ in found]
        if not there:
            there = self.client.stack(assets)
            report.stacks += 1
        self._drop({there}.union(*(self.sent_in.get(sha256, ()) for sha256 in shas)))
        self.ledger.executemany("INSERT INTO stack_photo VALUES (?, ?)", [(there, sha) for sha in shas])
        self.ledger.execute(
            "INSERT OR REPLACE INTO stack VALUES (?, ?, ?, ?)", (self.server, shas[0], there, _now())
        )
        self.ours[there], self.live[there] = shas, assets
        self.stack_of.update(dict.fromkeys(assets, there))
        for sha256 in shas:
            self.sent_in.setdefault(sha256, set()).add(there)


def mirror(
    wanted: list[Group],
    paths: Mapping[str, str],
    ledger: sqlite3.Connection,
    client: Immich,
    server: str,
    *,
    sleep: Callable[[float], None] = time.sleep,
    clock: Callable[[], float] = time.monotonic,
) -> Mirrored:
    """Have Immich look for new files, then stack them as `wanted` and put each tile in the album.

    `paths` is sha256 -> path below the by-day tree. A file Immich once had and has no
    longer was removed there, so nothing waits for it.
    """
    report = Mirrored()
    all_tiles = [tile for group in wanted for tile in group]
    library_id = client.library(LIBRARY_ROOT)
    client.scan(library_id)
    album_id = open_album(ledger, client, server)
    known = sent(ledger, server)
    ours = made(ledger, server, all_tiles)
    to_stack, apart = outdated(wanted, ours)
    to_show = unshown(all_tiles, in_album(ledger, server))
    stacks = Stacks(ledger, client, server, ours) if to_stack or apart else None
    for stack_id in apart:
        try:
            stacks.take_apart(stack_id)
            report.apart += 1
        except UploadFailed as exc:
            report.failed.append(f"stack {stack_id}: {exc}")

    deadline = clock() + SCAN_SECONDS
    while to_stack or to_show:
        left = {t.rep_sha256: t for t in itertools.chain(to_show, *to_stack)}.values()
        where = {m.sha256: f"{LIBRARY_ROOT}/{paths[m.sha256]}" for t in left for m in t.members}
        listed: dict[str, str] = {}
        if len({path.rpartition("/")[0] for path in where.values()}) > MANY_FOLDERS:
            listed.update(client.in_folder(library_id, LIBRARY_ROOT))
        # That many pages miss a few, as files taken in the same second can change places
        # between one and the next. What is still not listed is asked for by folder.
        folders = {path.rpartition("/")[0] for path in where.values() if path not in listed}
        for folder in sorted(folders):
            listed.update(client.in_folder(library_id, folder))
        held = {sha256: listed[path] for sha256, path in where.items() if path in listed}
        news = [(server, sha, asset, _now()) for sha, asset in held.items() if known.get(sha) != asset]
        ledger.executemany("INSERT OR REPLACE INTO asset VALUES (?, ?, ?, 'external', ?)", news)
        unfound = {
            t.rep_sha256 for t in left if any(m.sha256 not in held and m.sha256 not in known for m in t.members)
        }
        report.waiting = len(unfound)
        last = not unfound or clock() >= deadline

        ready = [t.rep_sha256 for t in to_show if t.rep_sha256 not in unfound and t.rep_sha256 in held]
        show([(sha256, held[sha256]) for sha256 in ready], album_id, ledger, client, report)
        to_show = [t for t in to_show if t.rep_sha256 in unfound]
        later = []
        for group in to_stack:
            if not last and any(t.rep_sha256 in unfound for t in group):
                later.append(group)
                continue
            found = [(sha256, held[sha256]) for sha256 in files(group) if sha256 in held]
            if len(found) < 2:
                continue
            try:
                stacks.put(found, report)
            except UploadFailed as exc:
                report.failed.append(f"stack {files(group)[0]}: {exc}")
        to_stack = later
        if last:
            break
        sleep(POLL_SECONDS)
    return report


def mirror_library(config: Config, url: str = DEFAULT_URL, *, dry_run: bool = False) -> int:
    """The library pass on the real library, in words. Returns the exit code."""
    server = server_name(url)
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    try:
        all_tiles = tiles(conn)
        wanted = groups(conn, all_tiles)
        previous = days.recorded(config.catalog_db.parent / days.LEDGER, config.days_root)
        paths = days.plan(days.tiles(conn), previous)
    finally:
        conn.close()
    ledger = open_ledger(config.catalog_db.parent / LEDGER)
    try:
        if dry_run:
            to_stack, apart = outdated(wanted, made(ledger, server, all_tiles))
            owed_album = len(unshown(all_tiles, in_album(ledger, server)))
            print(
                f"{server}: {len(to_stack):,} stacks to make or change, {len(apart):,} to take apart,"
                f" {owed_album:,} photographs to put in the album. Nothing was sent."
            )
            return 0
        report = mirror(wanted, paths, ledger, Immich(server, api_key()), server)
    except (ImmichRefused, UploadFailed) as exc:
        print(f"Immich was not updated: {exc}. `python -m photolib.immich` tries again.")
        return 2
    finally:
        ledger.close()
    print(
        f"{server}: looking for new photographs; {report.stacks:,} stacks made or changed,"
        f" {report.apart:,} taken apart, {report.added:,} photographs put in the album."
    )
    if report.kept:
        print(f"  {report.kept:,} stacks have photographs you stacked there yourself; those stay as they are.")
    if report.waiting:
        print(
            f"  {report.waiting:,} photographs it has not found yet;"
            " `python -m photolib.immich` tries again."
        )
    for line in report.failed:
        print(f"  failed: {line}")
    return 1 if report.waiting or report.failed else 0


# --- the upload pass ---------------------------------------------------------


@dataclass
class Report:
    tiles: int = 0
    files: int = 0
    owed_files: int = 0
    owed_bytes: int = 0
    owed_stacks: int = 0
    created: int = 0
    duplicate: int = 0
    stacks: int = 0
    missing: list[str] = field(default_factory=list)  # sha256s with no file in the vault
    failed: list[str] = field(default_factory=list)  # "<sha256 or stack>: <reason>"


def owed(all_tiles: list[Tile], done: Mapping[str, str], done_stacks: set[str], report: Report) -> None:
    report.tiles = len(all_tiles)
    for tile in all_tiles:
        report.files += len(tile.members)
        for member in tile.members:
            if member.sha256 not in done:
                report.owed_files += 1
                report.owed_bytes += member.size
        if len(tile.members) > 1 and tile.rep_sha256 not in done_stacks:
            report.owed_stacks += 1


def run(
    all_tiles: list[Tile],
    ledger: sqlite3.Connection,
    client: Immich,
    server: str,
    vault_root: Path,
    *,
    say: Callable[[str], None] = print,
    clock: Callable[[], float] = time.monotonic,
) -> Report:
    """Upload what the ledger does not hold, then stack each pair. Resumable."""
    done = sent(ledger, server)
    done_stacks = stacked(ledger, server)
    report = Report()
    owed(all_tiles, done, done_stacks, report)

    started = last = clock()
    sent_bytes = 0
    for tile in all_tiles:
        for member in tile.members:
            if member.sha256 in done:
                continue
            try:
                source = resolve(member.vault_relpath, vault_root, vault_root)
            except RevealRefused:
                report.missing.append(member.sha256)
                continue
            try:
                asset_id, status = client.upload(source, member)
            except UploadFailed as exc:
                report.failed.append(f"{member.sha256}: {exc}")
                continue
            ledger.execute(
                "INSERT OR REPLACE INTO asset VALUES (?, ?, ?, ?, ?)",
                (server, member.sha256, asset_id, status, _now()),
            )
            done[member.sha256] = asset_id
            if status == "duplicate":
                report.duplicate += 1
            else:
                report.created += 1
            sent_bytes += member.size
            if clock() - last >= PROGRESS_SECONDS:
                last = clock()
                rate = sent_bytes / max(last - started, 1e-9)
                left = report.owed_bytes - sent_bytes
                say(
                    f"  {report.created + report.duplicate:,}/{report.owed_files:,} files,"
                    f" {sent_bytes / 1e9:,.1f}/{report.owed_bytes / 1e9:,.1f} GB,"
                    f" {rate / 1e6:,.1f} MB/s, ~{left / max(rate, 1) / 3600:,.1f}h left"
                )

        if len(tile.members) < 2 or tile.rep_sha256 in done_stacks:
            continue
        if not all(member.sha256 in done for member in tile.members):
            continue  # a member is missing or failed; a re-run stacks it
        try:
            stack_id = client.stack([done[member.sha256] for member in tile.members])
        except UploadFailed as exc:
            report.failed.append(f"stack {tile.rep_sha256}: {exc}")
            continue
        ledger.execute(
            "INSERT OR REPLACE INTO stack VALUES (?, ?, ?, ?)",
            (server, tile.rep_sha256, stack_id, _now()),
        )
        done_stacks.add(tile.rep_sha256)
        report.stacks += 1
    return report


def server_name(url: str) -> str:
    """What the ledger is keyed on: the URL without a trailing slash."""
    return url.rstrip("/")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python -m photolib.immich", description=__doc__.split("\n")[0])
    parser.add_argument("--url", default=DEFAULT_URL, help=f"the Immich server (default {DEFAULT_URL})")
    parser.add_argument("--dry-run", action="store_true", help="say what is owed; open no connection")
    parser.add_argument(
        "--upload", action="store_true", help="send every file, to a server that cannot see the backup"
    )
    args = parser.parse_args(argv)
    sys.stdout.reconfigure(errors="backslashreplace")

    config = load()
    if not args.upload:
        return mirror_library(config, args.url, dry_run=args.dry_run)
    server = server_name(args.url)
    conn = db.connect(read_only=True)
    try:
        all_tiles = tiles(conn)
    finally:
        conn.close()
    ledger = open_ledger(config.catalog_db.parent / LEDGER)
    try:
        if args.dry_run:
            report = Report()
            owed(all_tiles, sent(ledger, server), stacked(ledger, server), report)
            print(
                f"{server}: {report.tiles:,} tiles, {report.files:,} files."
                f" Owed: {report.owed_files:,} files ({report.owed_bytes / 1e9:,.1f} GB)"
                f" and {report.owed_stacks:,} stacks. Nothing was sent."
            )
            return 0
        try:
            client = Immich(server, api_key())
            print(f"Uploading to {server}. Leave G: alone until this finishes.")
            report = run(all_tiles, ledger, client, server, config.vault_root)
        except ImmichRefused as exc:
            print(f"Refused: {exc}. What was stored before this is kept; a re-run resumes.")
            return 2
    finally:
        ledger.close()

    print(
        f"{report.created:,} uploaded, {report.duplicate:,} already on the server,"
        f" {report.stacks:,} stacks made."
    )
    for sha256 in report.missing:
        print(f"  missing from the vault: {sha256}")
    for line in report.failed:
        print(f"  failed: {line}")
    if report.missing or report.failed:
        print("A re-run retries every file and stack named above.")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
