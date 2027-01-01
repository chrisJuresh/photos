"""The photographs on the owner's server, for whoever has the password and nobody else.

    python -m photolib.hosted --data DIR --sessions DIR --out DIR --origin https://gallery.example

    GET  /login               the sign-in page, the only thing anybody else can see
    GET  /forget              nothing, and has a browser that is not signed in forget what it was given: the
                              sign-in page asks, so that nobody waits for that to see it
    POST /login               the password, which is what decrypts the library: `photolib.sealed`
    POST /logout              end this session and have the browser forget the photographs, or with
                              `X-Stay` all but what a phone keeps, which `ui/src/sw.js` locks away
    GET  /                    the same client as `photolib.grid`, told it is `data-hosted`
    GET  /api/photos, /api/facets, /api/day      as `photolib.grid` answers them
    GET  /p/<edge>/<id>       one picture, AVIF, 160 to 1536px, or `full`
    GET  /cards/<id>,<id>...  many of the 160px ones, for the cards behind the stacks
    GET  /many/<edge>/<id>,<id>...    many of any size, for a phone that keeps them
    GET  /api/pictures        every photograph's id, about how much each size of them all is, and
                              the same of the `full` ones, once any is here
    GET  /api/mark            which catalogue and which release this is, so that a phone knows
                              whether what it keeps still holds
    GET  /api/key             what a phone encrypts what it keeps with, and forgets on signing out
    GET  /api/here            nothing, or 401 once the session has ended: an open page asks every minute
    GET  /manifest.webmanifest, /icon-*.png      what a phone installs it by; anybody may see them
    POST /api/take-out        take photographs out, or put them back: `photolib.taken_out`
    GET  /people, /api/people, /api/people/faces, /f/<id>      the People page, as at home
    POST /api/people, /api/people/in, /api/people/photos       and its answers: `photolib.answers`
    GET  /app/latest          the Android app, to put on a phone: `python -m photolib.publish app` sends it
    GET  /api/app             where it is to be had for the next minutes with no sign-in, and that is GET /app/<link>.
                              Some phones hand a download to something that is not signed in
    GET  /accounts            who else may see some of it, and of whom: `photolib.accounts`
    GET  /api/accounts, /api/accounts/count?person=      the accounts, who is signed in on which device, and how
                              many photographs that would be
    POST /api/accounts        add one, change it or remove it, or sign somebody out wherever they are
    GET  /as/<account>/       the page as that account has it, and under it the lists and the pictures that
                              page asks for. The session stays the owner's, and nothing can be sent there

The last nine are the owner's alone, and so is taking out. An account has a password of its own and gets a
catalogue cut down to the photographs of the people it is for, so none of the rest can show it anything else.

What it can write is which photographs were taken out, who is who and the accounts, and nothing else. The first
two show at once, and the owner's computer does the same when it next applies its triage. Only there are more
faces matched to somebody. Triage itself, importing, corrections and Explorer are not here, and
neither is any original: `photolib.publish` sends pictures it made and a catalogue without paths or
places. The catalogue does say who the owner named and whose each face is.

It runs behind a Cloudflare tunnel, which carries it to the internet and is not what guards
it: whoever is on the server, or in another container, meets this same sign-in.
"""

from __future__ import annotations

import argparse
import base64
import contextlib
import ctypes
import gzip
import hashlib
import html
import ipaddress
import os
import re
import secrets
import sqlite3
import sys
import threading
import time
import zlib
from collections.abc import Callable, Iterable
from http.server import ThreadingHTTPServer
from pathlib import Path
from typing import NamedTuple
from urllib.parse import parse_qs, urlsplit

from cryptography.exceptions import InvalidTag

from photolib import accounts, answers, browse, fullsize, grid, names, sealed, taken_out

EDGES = (160, 384, 768, 1536)
_SIZES = "|".join(map(str, (*EDGES, fullsize.FULL)))
PICTURE = re.compile(r"/p/(%s)/([0-9a-f]{16})" % _SIZES)
CARD_EDGE = EDGES[0]
MAX_CARDS = 64  # to a request
_LIST = r"([0-9a-f]{16}(?:,[0-9a-f]{16}){0,%d})" % (MAX_CARDS - 1)
CARDS = re.compile("/cards/" + _LIST)
MANY = re.compile(r"/many/(%s)/" % _SIZES + _LIST)
WEIGHED = 400  # pictures of each size, to say how much all of them are
KEY_FILE = "key.json"
CATALOG_FILE = "catalog"
APP_FILE = "app"  # the Android app, after its version in four bytes
CROP = "face"  # what `publish` calls the size of a face's picture, which goes by what is in it
FACES_ROUTE = f"{grid.PEOPLE_ROUTE}/faces"
COMMIT = os.environ.get("PHOTOLIB_COMMIT", "")  # the release, from deploy/hosted/Dockerfile

COOKIE = "__Host-photos"
MAX_FORM = 8192  # a password of MAX_PASSWORD, percent-encoded, is smaller than this
MAX_ACCOUNT = 1 << 16  # bytes to a request about one
MAX_TAKEN = 1 << 20  # bytes to a request; the whole gallery by name is half of it
SHORT = re.compile(r"[0-9a-f]{16}")
FORM_SECONDS = 10  # for all of it
MAX_CONNECTIONS = 400  # a thread each, under the container's limit
TRIES = 8  # wrong passwords from one address
WIDE_TRIES = 40  # and from an IPv6 /48, which one person can hold and a phone network shares
TRIES_SECONDS = 15 * 60
MAX_ADDRESSES = 10_000
SCRYPT_WAIT = 10  # seconds one sign-in waits for another's

IDLE_SECONDS = 15 * 60  # how long the decrypted catalogue outlives the last request

ASSETS = {
    "/bundle.js": ("bundle.js", "text/javascript; charset=utf-8"),
    "/bundle.css": ("bundle.css", "text/css; charset=utf-8"),
    "/cards.js": ("cards.js", "text/javascript; charset=utf-8"),
    "/sw.js": ("sw.js", "text/javascript; charset=utf-8"),
}
WHO = "X-Who"  # on a request for `/api/mark` by whatever minds whose the photographs it keeps are
PAGES = ("/", "/people", "/accounts")
HERE = "/api/here"
ACCOUNTS = ("/api/accounts", "/api/accounts/count")
ANSWERS = ("/api/photos", "/api/facets", "/api/day", "/api/pictures", "/api/mark", "/api/key")
AS = re.compile(r"/as/([0-9a-f]{16})(/.*)")  # the owner looking as an account does: see `_as`
# What is to be had there, but for pictures. The page's own code too, or a phone would run the page it keeps, which
# may be from before there was this and show the owner everything.
CODE = ("/bundle.js", "/bundle.css", "/cards.js")
SHOWN = (*CODE, "/api/photos", "/api/facets", "/api/day")
APP = "/app/latest"  # with no .apk, which Cloudflare takes for something to keep. Not `/app`: versions 3 to 5 look there
# by themselves, and Android then asks about it over whatever is on the screen
LINKS = "/api/app"
LINK = re.compile(r"/app/([A-Za-z0-9_-]{22})")
LINK_SECONDS = 15 * 60
PRIVATE = (APP, LINKS, *ACCOUNTS, grid.PEOPLE_ROUTE, FACES_ROUTE)  # for the owner alone, as is a face
PEOPLE = re.compile(r"[0-9]{1,18}(?:,[0-9]{1,18}){0,%d}" % (accounts.MAX_PEOPLE - 1))
# For anybody, as the sign-in page is: a phone fetches these without the session.
PUBLIC = {
    "/manifest.webmanifest": ("manifest.webmanifest", "application/manifest+json"),
    **{f"/icon-{name}.png": (f"icon-{name}.png", "image/png") for name in ("192", "512", "maskable")},
    # What the sign-in page has besides its form. Its photographs come from `LANDING`, and none is here.
    "/login.js": ("login.js", "text/javascript; charset=utf-8"),
}
IN_HEAD = b"""<meta name="theme-color" content="#000000">
<link rel="manifest" href="/manifest.webmanifest">
</head>"""
_ZIPPED = ("text/", "application/json")

SECURITY_HEADERS = tuple(
    (name, f"{value}; manifest-src 'self'" if name == "Content-Security-Policy" else value)
    for name, value in grid.SECURITY_HEADERS
)
HEADERS = (
    ("Strict-Transport-Security", "max-age=31536000"),
    ("X-Robots-Tag", "noindex, nofollow, noarchive"),
    # For Cloudflare: whatever its rules say, nothing here is kept at its edge.
    ("CDN-Cache-Control", "no-store"),
    ("Cross-Origin-Resource-Policy", "same-origin"),
)
# The owner's landing page, which decides what may be seen without a password and lends the sign-in page
# some of it, and where its files are. `login.html` has the first of them too.
LANDING = ("https://chrisj.uk", "https://landing-store.vercel.app")
# `same-origin` and not grid's `no-referrer`, under which a browser posts a form with
# `Origin: null`; and the form is allowed to post. The styles are in the page, known by their hash.
LOGIN_HEADERS = (
    ("Content-Type", "text/html; charset=utf-8"),
    ("Referrer-Policy", "same-origin"),
    (
        "Content-Security-Policy",
        "default-src 'none'; script-src 'self'; style-src 'sha256-%s'; form-action 'self'; "
        f"img-src 'self' data: {LANDING[1]}; connect-src 'self' {LANDING[0]}; "
        "frame-ancestors 'none'; base-uri 'none'",
    ),
)


FORGET = ("Clear-Site-Data", '"cache"')
NO_COOKIE = ("Set-Cookie", f"{COOKIE}=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0")


def _mark(*parts: bytes) -> str:
    digest = hashlib.sha256()
    for part in parts:
        digest.update(hashlib.sha256(part).digest())
    return digest.hexdigest()[:20]


class Tries:
    """Wrong passwords, by address."""

    def __init__(self, now=time.monotonic) -> None:
        self.now = now
        self._lock = threading.Lock()
        self._missed: dict[str, list[float]] = {}

    def _recent(self, address: str) -> list[float]:
        since = self.now() - TRIES_SECONDS
        return [at for at in self._missed.get(address, []) if at > since]

    def allowed(self, addresses: dict[str, int]) -> bool:
        """Each address with how many wrong passwords it may have."""
        with self._lock:
            return all(len(self._recent(address)) < most for address, most in addresses.items())

    def missed(self, addresses: dict[str, int]) -> None:
        with self._lock:
            for address in addresses:
                recent = [*self._recent(address), self.now()]
                self._missed.pop(address, None)  # to the end, so the stalest are dropped first
                self._missed[address] = recent
            while len(self._missed) > MAX_ADDRESSES:
                del self._missed[next(iter(self._missed))]

    def forget(self, addresses: dict[str, int]) -> None:
        with self._lock:
            for address in addresses:
                self._missed.pop(address, None)


# In this order, as most of them say that they are the ones after them too.
BROWSERS = (("; wv)", "App"), ("Edg", "Edge"), ("OPR/", "Opera"), ("SamsungBrowser/", "Samsung Internet"),
            ("Firefox/", "Firefox"), ("FxiOS/", "Firefox"), ("Chrome/", "Chrome"), ("CriOS/", "Chrome"), ("Safari/", "Safari"))
SYSTEMS = (("iPhone", "iPhone"), ("iPad", "iPad"), ("Android", "Android"), ("Windows", "Windows"), ("CrOS", "Chromebook"),
           ("Macintosh", "Mac"), ("Linux", "Linux"))
MODEL = re.compile(r"Android [0-9.]+; ([A-Za-z0-9][A-Za-z0-9 ()_+.-]{1,39}?)(?: Build/[^;)]*)?(?:; wv)?\)")


def device(agent: str) -> str:
    """What the owner knows it by, "Chrome on Windows" or "App on Pixel 8", from what it says of itself."""
    program, system = (next((name for mark, name in known if mark in agent), "") for known in (BROWSERS, SYSTEMS))
    if system == "Android" and (model := MODEL.search(agent)):  # Chrome says "K" for every one
        system = model[1]
    return " on ".join(filter(None, (program or "Browser", system)))


class Visitor(NamedTuple):
    """Somebody signed in."""

    key: bytes
    account: accounts.Account | None  # None is the owner

    @property
    def who(self) -> str:
        return self.account.id if self.account else ""


class Library(grid.Memos):
    """One visitor's catalogue decrypted into memory, and what was worked out from it. Another
    catalogue is another one of these, so no answer from the old one is taken for the new one's."""

    def __init__(self, conn: sqlite3.Connection, stamp: tuple, mark: str, photos: frozenset[str] | None,
                 came: dict[str, dict | None]) -> None:
        super().__init__()
        self._conn, self.stamp, self.mark = conn, stamp, mark
        self.photos = photos  # those there are pictures of, or None for all
        self.came = came  # what each of the owner's answers that home has not had comes to
        self.weights: dict[int, int] | None = None
        self.used = 0.0

    def connection(self) -> sqlite3.Connection:
        return self._conn


class HostedServer(grid.GridServer):
    """Grid's queries over a catalogue decrypted into memory, one for each account that is looking."""

    allow_reuse_address = True  # on Linux this only skips TIME_WAIT

    def __init__(self, address, data: Path, sessions: Path, origins: list[str], out: Path | None = None) -> None:
        self.data, self.sessions = data, sealed.Sessions(sessions)
        self.out = out  # where what is taken out is kept; without it nothing can be
        self.tries = Tries()
        self.scrypt = threading.Lock()  # 256 MB each, so one at a time
        self.room = threading.BoundedSemaphore(MAX_CONNECTIONS)
        # GridServer's own __init__ is for a computer with a library on it.
        self._loading = threading.Lock()
        self.libraries: dict[str, Library] = {}  # by account, "" for the owner
        self.changing = threading.Lock()  # the accounts: read, changed and written by one at a time
        self.matcher = names.Matcher(permitted=lambda: False)  # home does that
        self.links: dict[str, tuple[float, tuple[int, bytes]]] = {}  # the app, which holds nothing private, and until when

        static = grid.STATIC_DIR
        page = (static / "index.html").read_bytes()
        plain = b'<html lang="en">'
        if page.count(plain) != 1 or page.count(b"</head>") != 1:
            raise ValueError("index.html has changed; hosted.py marks its <html> and adds to its <head>")
        page = page.replace(b"</head>", IN_HEAD)
        self.page, self.account_page = (
            page.replace(plain, b'<html lang="en" data-hosted="%s">' % may) for may in (b"out" if out else b"", b"")
        )
        self.assets = {}
        for route, (name, content_type) in ASSETS.items():
            self.assets[route] = ((static / name).read_bytes(), content_type)
        self.public = {route: ((static / name).read_bytes(), kind) for route, (name, kind) in PUBLIC.items()}
        # With its styles in it, or it would stay blank for as long again while they are fetched.
        css = (static / "login.css").read_text("utf-8")
        self.login_page = (static / "login.html").read_text("utf-8").replace(
            '<link rel="stylesheet" href="/login.css">', f"<style>{css}</style>")
        digest = base64.b64encode(hashlib.sha256(css.encode()).digest()).decode()
        self.login_headers = tuple(
            (name, value % digest if name == "Content-Security-Policy" else value) for name, value in LOGIN_HEADERS)
        # A page of photographs is only as good as the client and the code that shaped it.
        self.build = _mark(
            self.page,
            *(body for body, _ in self.assets.values()),
            *(Path(module.__file__).read_bytes()
              for module in (grid, browse, names, answers, accounts, sys.modules[__name__])),
        )
        # Another, or a browser that had the owner's page would be told that it still holds.
        self.account_build = _mark(self.build.encode(), b"account")
        ThreadingHTTPServer.__init__(self, address, HostedHandler)
        self.allowed_hosts = frozenset(urlsplit(origin).netloc for origin in origins)
        self.allowed_origins = frozenset(origins)
        self.origins = tuple(origins)

    # -- connections ------------------------------------------------------

    def process_request(self, request, client_address) -> None:
        if not self.room.acquire(blocking=False):
            self.shutdown_request(request)
            return
        try:
            super().process_request(request, client_address)
        except BaseException:
            self.room.release()
            raise

    def process_request_thread(self, request, client_address) -> None:
        try:
            super().process_request_thread(request, client_address)
        finally:
            self.room.release()

    # -- the lock ---------------------------------------------------------

    def lock_document(self) -> bytes | None:
        try:
            return (self.data / KEY_FILE).read_bytes()
        except FileNotFoundError:
            return None

    def visitor(self, token: str | None) -> Visitor | None:
        """Whose session this is, with what an account may see as of now."""
        document = self.lock_document()
        if not token or document is None or (who := self.sessions.who(token)) is None:
            return None
        if not who:
            key = self.sessions.key(token, _mark(document))
            return key and Visitor(key, None)
        found = self.out and accounts.signed_in(self.out, who, lambda lock_id: self.sessions.key(token, lock_id))
        return Visitor(*found) if found else None

    def as_account(self, owner: Visitor, who: str) -> Visitor | None:
        """This account, for the owner to see what it does."""
        if owner.account or not self.out:
            return None
        return next((Visitor(owner.key, one) for one in accounts.listed(self.out, owner.key) if one.id == who), None)

    def lock_ids(self) -> dict[str, str]:
        """What a session of each of those who may sign in is held to now."""
        return {"": _mark(self.lock_document() or b""), **(accounts.lock_ids(self.out) if self.out else {})}

    def sign_in(self, password: str, agent: str = "") -> tuple[str, str]:
        """A new session's token and whose it is, or WrongPassword."""
        document = self.lock_document()
        # An account goes first: should the owner ever be given the password of one, whoever has the
        # account must not become the owner by it.
        if self.out and (found := accounts.unlock(self.out, password)):
            key, who, lock_id = found
            return self.sessions.start(key, lock_id, who, device(agent)), who
        return self.sessions.start(sealed.unlock(document, password), _mark(document), device=device(agent)), ""

    # -- the catalogue ----------------------------------------------------

    def ready(self, visitor: Visitor) -> Library:
        """The current catalogue in memory, as this visitor may see it."""
        path = self.data / CATALOG_FILE
        with self._loading:
            held = self.libraries.get(visitor.who)
            stamp = (_stamp(path), self._out_stamp(), visitor.account)
            if held is None or held.stamp != stamp:
                held = self.libraries[visitor.who] = self._open(visitor, path)
                threading.Thread(target=_warm, args=(held,), daemon=True).start()
            held.used = time.monotonic()
            return held

    def _open(self, visitor: Visitor, path: Path) -> Library:
        key, account = visitor
        of = _stamp(path)
        blob = path.read_bytes()
        marks = taken_out.read(self.out, key) if self.out else {}
        out = {sha for sha, (what, _) in marks.items() if what == taken_out.OUT}
        conn = open_catalog(zlib.decompress(sealed.unseal(key, CATALOG_FILE, blob)), out)
        said = answers.read(self.out, key) if self.out else []
        home = {one for one, in conn.execute("SELECT entry FROM brought")} if said and _has(conn, "brought") else set()
        left = [one for one in said if one["id"] not in home]
        conn.execute("PRAGMA query_only = OFF")
        came = answers.give(conn, left)
        conn.execute("PRAGMA query_only = ON")
        here = {sha for (sha,) in conn.execute("SELECT sha256 FROM file WHERE kind = ?", (browse.OUT,))}
        if gone := out - here:
            # Triaged out at home, so one brought back there is shown again here.
            with contextlib.suppress(OSError):
                taken_out.write(self.out, key, {
                    sha: (taken_out.GONE if sha in gone else what, when) for sha, (what, when) in marks.items()
                })
        if len(left) < len(said):  # the catalogue has the others in it
            with contextlib.suppress(OSError):
                answers.write(self.out, key, left)
        # Once the owner's answers are in it, or somebody they said it is not would be seen all the same.
        photos = accounts.only(conn, account) if account else None
        stamp = (of, self._out_stamp(), account)
        if account:
            said = (account.id.encode(), accounts.digest(conn))
        else:
            # When it was written and not what it says: taking one out and putting it back would
            # be the same again, and a browser could then keep an answer from in between.
            said = (blob, repr(stamp[1]).encode())
        mark = _mark(self.build_for(visitor).encode(), *said)
        return Library(conn, stamp, mark, photos, came)

    def build_for(self, visitor: Visitor) -> str:
        return self.account_build if visitor.account else self.build

    def _out_stamp(self) -> tuple:
        found = []
        for name in (taken_out.MARKS, answers.FILE) if self.out else ():
            try:
                found.append(_stamp(self.out / name))
            except FileNotFoundError:
                found.append(None)
        return tuple(found)

    def take_out(self, owner: Visitor, photos: list[str], out: bool) -> None:
        """Take these out, or put them back. The next request has the catalogue read again."""
        key, library = owner.key, self.ready(owner)
        with self._loading:
            marks = taken_out.read(self.out, key)
            here = {sha for (sha,) in library.connection().execute("SELECT sha256 FROM file")}
            for sha in here.intersection(photos):
                # Only what changes. One put back is said to be, as home may have acted on it already.
                if (marks.get(sha, ("",))[0] == taken_out.OUT) != out:
                    marks[sha] = (taken_out.OUT if out else taken_out.BACK, taken_out.now())
            taken_out.write(self.out, key, marks)

    def answer(self, owner: Visitor, payload: dict, *, photos: bool) -> dict:
        """Keep one of the owner's answers about who is who, and say what it came to, as `grid` would."""
        library = self.ready(owner)
        with self._loading:
            said = answers.entry(library.connection(), payload, photos=photos)
            answers.write(self.out, owner.key, [*answers.read(self.out, owner.key), said])
        if (came := self.ready(owner).came.get(said["id"])) is None:
            raise names.BadName("person")  # they went at the same moment
        return {field: value for field, value in came.items() if field != "body"}

    def forget(self, idle: float = IDLE_SECONDS) -> None:
        """Drop each decrypted catalogue that nobody has asked anything of for that long."""
        with self._loading:
            for who, library in list(self.libraries.items()):
                if time.monotonic() - library.used >= idle:
                    del self.libraries[who]

    def tend(self) -> None:
        while True:
            time.sleep(60)
            self.forget()

    def photographs(self, library: Library) -> list[str]:
        """All of them, newest first, what was taken out here included: it can be put back."""
        rows = library.connection().execute("SELECT rep_sha256 FROM photo ORDER BY sort_key DESC, id DESC")
        return list(dict.fromkeys(sha for (sha,) in rows))

    def weights(self, key: bytes, library: Library, photos: list[str]) -> dict[int, int]:
        """About how many bytes each size of all of them is, from some of them all through."""
        if library.weights is None:
            some = photos[:: max(1, len(photos) // WEIGHED)]
            weights = {}
            for edge in EDGES:
                sizes = []
                for sha in some:
                    with contextlib.suppress(FileNotFoundError):
                        sizes.append((self.data / sealed.picture_name(key, sha, edge)).stat().st_size)
                weights[edge] = round(sum(sizes) / len(sizes) * len(photos)) if sizes else 0
            library.weights = weights
        return library.weights

    def app(self, key: bytes) -> tuple[int, bytes] | None:
        """The Android app and its version, if one was published."""
        try:
            told = sealed.unseal(key, APP_FILE, (self.data / APP_FILE).read_bytes())
        except (FileNotFoundError, InvalidTag, ValueError):  # one sent with another key, say
            return None  # and the photographs go on without it
        return int.from_bytes(told[:4], "big"), told[4:]

    def link(self, key: bytes) -> str | None:
        """What whoever has it can fetch the app by, for a while. It is kept nowhere but in memory."""
        if (app := self.app(key)) is None:
            return None
        link, now = secrets.token_urlsafe(16), time.monotonic()
        here = [(one, held) for one, held in tuple(self.links.items()) if held[0] > now]
        self.links = dict([*here[-9:], (link, (now + LINK_SECONDS, app))])
        return link

    def linked(self, link: str) -> tuple[int, bytes] | None:
        until, app = self.links.get(link, (0, None))
        return app if time.monotonic() < until else None

    def full_sizes(self, key: bytes, photos: list[str]) -> dict[str, int]:
        """How many bytes each is at its own size, of those that are here. Looked up each time:
        `publish` goes on sending them for hours after the catalogue."""
        found = {}
        for sha in photos:
            with contextlib.suppress(FileNotFoundError):
                found[sha] = (self.data / sealed.picture_name(key, sha, fullsize.FULL)).stat().st_size
        return found

    def picture(self, key: bytes, edge: int | str, sha: str) -> bytes | None:
        name = sealed.picture_name(key, sha, edge)
        try:
            return sealed.unseal(key, name, (self.data / name).read_bytes())
        except FileNotFoundError:
            return None


def _warm(library: Library) -> None:
    library.facets()
    library.warm()


def _stamp(path: Path) -> tuple:
    found = path.stat()
    return found.st_mtime_ns, found.st_size, found.st_ino


def _has(conn: sqlite3.Connection, table: str) -> bool:
    return conn.execute("SELECT 1 FROM main.sqlite_master WHERE name = ?", (table,)).fetchone() is not None


def open_catalog(database: bytes, out: Iterable[str] = ()) -> sqlite3.Connection:
    """The catalogue `publish.catalogue` made, shared by every thread and never written.

    What was taken out becomes a kind of its own, which no view shows unless it is asked for,
    as with videos.
    """
    if sqlite3.threadsafety != 3:
        raise RuntimeError("this SQLite cannot share a connection between threads")
    # No statement is kept to be used again: two threads asking the same thing at once would be
    # given the same one, and one of them would find nothing.
    conn = sqlite3.connect(":memory:", check_same_thread=False, isolation_level=None, cached_statements=0)
    conn.deserialize(database)
    # The corrections travel in the same file; `photolib.browse` reads them from `state`.
    conn.execute("ATTACH ':memory:' AS state")
    for table in ("stack_fix", "stack_cover"):
        conn.execute(f"CREATE TABLE state.{table} (sha256 TEXT PRIMARY KEY, stack TEXT) WITHOUT ROWID")
        conn.execute(f"INSERT INTO state.{table} SELECT sha256, stack FROM main.{table}")
    # As at home, for `photolib.answers`. Nothing is in the last two but who a face is not: `publish` went
    # by the owner's answers in saying who is where.
    conn.execute("CREATE TABLE state.person (id INTEGER PRIMARY KEY, name TEXT UNIQUE COLLATE NOCASE, created_at TEXT)")
    conn.execute("CREATE TABLE state.face_said (sha256 TEXT, spot INTEGER, person INTEGER, one INTEGER, created_at TEXT,"
                 " PRIMARY KEY (sha256, spot)) WITHOUT ROWID")
    conn.execute("CREATE TABLE state.face_not (sha256 TEXT, spot INTEGER, person INTEGER, created_at TEXT,"
                 " PRIMARY KEY (sha256, spot, person)) WITHOUT ROWID")
    if _has(conn, "known"):  # not if published before it
        conn.execute("ALTER TABLE main.known RENAME TO face")
        conn.execute("INSERT INTO state.person (id, name) SELECT id, name FROM main.person")
        conn.execute("DROP TABLE main.person")  # or an answer would be written there
        conn.execute("UPDATE main.face SET spot = id WHERE spot IS NULL")  # published before the faces were
    if _has(conn, "face_no"):
        conn.execute("INSERT INTO state.face_not SELECT sha256, spot, person, created_at FROM main.face_no")
    conn.executemany("UPDATE file SET kind = ? WHERE sha256 = ?", [(browse.OUT, sha) for sha in out])
    conn.execute("PRAGMA query_only = ON")
    return conn


class HostedHandler(grid.GridHandler):
    # Longer than the 90 s cloudflared keeps an idle connection, so that it closes them and
    # never sends a request into one that has just gone.
    timeout = 120
    server_version = "photos"

    server: HostedServer
    library: Library = None  # the visitor's, once a request needs it

    def parse_request(self) -> bool:
        """Refuses a request whose end is not certain.

        The tunnel sends different people's requests down one connection. Bytes left over from
        one would be read as the next, and everybody after it would be given the answer meant
        for somebody else, a session's cookie included.
        """
        if not super().parse_request():
            return False
        lengths = self.headers.get_all("Content-Length", [])
        if (
            self.headers.defects
            or self.headers.get_payload()  # lines after what Python took for the end of them
            or "Transfer-Encoding" in self.headers
            or len(lengths) > 1
            or (self.command != "POST" and lengths not in ([], ["0"]))
        ):
            self.close_connection = True
            self._respond(400)
            return False
        return True

    # -- answering --------------------------------------------------------

    def _respond(self, status: int, body: bytes = b"", headers: tuple = ()) -> None:
        given = {name.lower(): value for name, value in headers}
        own = [(name, value) for name, value in (*SECURITY_HEADERS, *HEADERS) if name.lower() not in given]
        if "cache-control" not in given:
            own.append(("Cache-Control", "private, no-store"))
        if given.get("content-type", "").startswith(_ZIPPED):
            own.append(("Vary", "Accept-Encoding"))
            if len(body) > 1000 and "gzip" in (self.headers.get("Accept-Encoding") or ""):
                body = gzip.compress(body, 6, mtime=0)
                own.append(("Content-Encoding", "gzip"))
        if self.close_connection:
            own.append(("Connection", "close"))
        self.send_response(status)
        for name, value in (*own, *headers):
            self.send_header(name, value)
        if status != 204 and status != 304:
            self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD" and body:
            self.wfile.write(body)

    def _kept(self, mark: str, content_type: str, body) -> None:
        """An answer the browser may keep and must ask about. `body` is made only if it has another."""
        fresh = (("ETag", f'"{mark}"'), ("Cache-Control", "private, no-cache"))
        # Cloudflare weakens a tag when it compresses what the tag is on.
        if (self.headers.get("If-None-Match") or "").removeprefix("W/") == f'"{mark}"':
            self._respond(304, b"", fresh)
            return
        self._respond(200, body(), (("Content-Type", content_type), *fresh))

    def log_message(self, format: str, *args) -> None:
        """Nothing that says who looked at what."""

    # -- who is asking ----------------------------------------------------

    def _token(self) -> str | None:
        for part in (self.headers.get("Cookie") or "").split(";"):
            name, _, value = part.strip().partition("=")
            if name == COOKIE:
                return value
        return None

    def _addresses(self) -> dict[str, int]:
        """Whose wrong passwords these are, and how many they may have. An IPv6 household has
        at least a /64 to pick from."""
        given = self.headers.get("CF-Connecting-IP") or self.client_address[0]
        try:
            address = ipaddress.ip_address(given.strip())
        except ValueError:
            return {"unknown": TRIES}
        if address.version == 6:
            near, wide = (str(ipaddress.ip_network((address, bits), strict=False)) for bits in (64, 48))
            return {near: TRIES, wide: WIDE_TRIES}
        return {str(address): TRIES}

    def _origin(self) -> str:
        """The site's address that was asked for. Only after `_host_ok`."""
        return f"https://{self.headers['Host'].strip().lower()}"

    def _own_origin(self) -> bool:
        return self.headers.get("Origin") == self._origin()

    # -- routing ----------------------------------------------------------

    def do_GET(self) -> None:
        path, _, query = self.path.partition("?")
        if path == "/healthz":
            self._respond(204, b"", (("X-Commit", COMMIT),) if COMMIT else ())
            return
        if not self._host_ok():
            self._fail(403, "host")
            return
        if self.headers.get("X-Forwarded-Proto") == "http":
            self._go(f"{self._origin()}{path if LINK.fullmatch(path) else "/"}")  # before a password can be typed into it
            return
        if path in self.server.public:
            body, content_type = self.server.public[path]
            self._kept(_mark(body), content_type, lambda: body)
            return
        if asked := LINK.fullmatch(path):
            self._send_app(self.server.linked(asked[1]))
            return
        visitor, viewed = self.server.visitor(self._token()), AS.fullmatch(path)
        if path == "/login":
            self._go("/") if visitor else self._login()
            return
        if path == "/forget":
            self._respond(204, b"", () if visitor else (FORGET,))
            return
        # Everything below is for somebody who is signed in.
        if visitor is None:
            self._go("/login") if path in PAGES or (viewed and viewed[2] == "/") else self._fail(401, "session")
            return
        agent = self.headers.get("User-Agent") or ""
        self.server.sessions.used(self._token(), visitor.key, lambda: self.server.lock_ids()[visitor.who], device(agent))
        if path == HERE:
            self._respond(204, b"", (("Cache-Control", "no-store"),))
            return
        try:
            if viewed:
                self._as(visitor, viewed[1], viewed[2], query)
            else:
                self._signed_in(visitor, path, query)
        except InvalidTag:
            self._fail(500, "library")

    do_HEAD = do_GET

    def _as(self, visitor: Visitor, who: str, path: str, query: str) -> None:
        """What the owner is shown as this account. From here on it is the account that asks, so it is
        given what the account is, by the same code, and nothing of the owner's."""
        if visitor.account:
            self._fail(403, "account")
            return
        seen = self.server.as_account(visitor, who)
        if path == "/":
            if seen is None:  # removed since
                self._go("/accounts")
                return
            name = html.escape(seen.account.name).encode()
            page = self.server.account_page.replace(b' data-hosted=""', b' data-hosted="" data-as="%s"' % name, 1)
            for code in CODE:
                page = page.replace(b'"%s"' % code.encode(), b'"/as/%s%s"' % (who.encode(), code.encode()))
            self._kept(_mark(page), "text/html; charset=utf-8", lambda: page)
            return
        pictures = PICTURE.fullmatch(path) or CARDS.fullmatch(path) or MANY.fullmatch(path)
        if seen is None or not (pictures or path in SHOWN):
            self._fail(404)
            return
        self._signed_in(seen, path, query)

    def _signed_in(self, visitor: Visitor, path: str, query: str) -> None:
        self.library = None  # the last request down this connection can have been somebody else's
        if path in PAGES:
            if path != "/" and visitor.account:
                self._go("/")
                return
            page = self.server.account_page if visitor.account else self.server.page
            self._kept(self.server.build_for(visitor), "text/html; charset=utf-8", lambda: page)
            return
        if path in self.server.assets:
            body, content_type = self.server.assets[path]
            self._kept(self.server.build_for(visitor), content_type, lambda: body)
            return
        pictures = PICTURE.fullmatch(path) or CARDS.fullmatch(path) or MANY.fullmatch(path)
        face = grid.FACE_ROUTE.match(path)
        if not pictures and not face and path not in ANSWERS + PRIVATE:
            self._fail(404)
            return
        if visitor.account and (face or path in PRIVATE):
            self._fail(403, "account")
            return
        if path == APP:
            self._send_app(self.server.app(visitor.key))
            return
        if path == LINKS:
            self._link(visitor.key)
            return
        # The owner's pictures need no catalogue: any there is may be seen.
        if not pictures or visitor.account:
            try:
                self.library = self.server.ready(visitor)
            except FileNotFoundError:
                self._fail(503, "library")
                return
        if asked := PICTURE.fullmatch(path):
            self._picture(visitor, asked[1], asked[2])
            return
        if asked := CARDS.fullmatch(path):
            self._cards(visitor, CARD_EDGE, asked[1].split(","))
            return
        if asked := MANY.fullmatch(path):
            self._cards(visitor, asked[1], asked[2].split(","), kept=False)
            return
        key, library = visitor.key, self.library
        if path in ACCOUNTS:
            self._accounts(visitor, path, query)
            return
        if path == "/api/mark" and visitor.account and WHO not in self.headers:
            # From a phone's `sw.js` of before there were accounts, which would go on showing what it
            # kept for the owner. This has it drop its lists and make way for the present one.
            self._fail(404)
            return
        if face:
            self._crop(key, int(face[1]))
            return
        if path == grid.PEOPLE_ROUTE:
            self._people()
            return
        if path == FACES_ROUTE:
            self._faces(query)
            return
        if path == "/api/mark":
            told = {"mark": library.mark, "build": self.server.build_for(visitor), "who": visitor.who}
            if not visitor.account and (app := self.server.app(key)):
                told["app"] = app[0]
            self._json(200, told)
            return
        if path == "/api/key":
            self._json(200, {"who": visitor.who, "key": sealed.phone_key(key, visitor.who).hex()})
            return
        if path == "/api/pictures":  # which changes without the catalogue, so it has no tag
            photos = self.server.photographs(library)
            told = {"photos": photos, "bytes": self.server.weights(key, library, photos)}
            if full := self.server.full_sizes(key, photos):
                # Apart from `bytes`, where a page from before there were any would trip over it.
                told["full"] = {"bytes": sum(full.values()), "without": [sha for sha in photos if sha not in full]}
            if not visitor.account and (app := self.server.app(key)):
                told["app"] = {"version": app[0], "bytes": len(app[1])}
            self._json(200, told)
            return
        # The same catalogue gives the same answer to the same question.
        self.catalog = library.mark
        mark = f'"{_mark(self.catalog.encode(), self.path.encode())}"'
        if (self.headers.get("If-None-Match") or "").removeprefix("W/") == mark:
            self._respond(304, b"", (("ETag", mark), ("X-Mark", self.catalog), ("Cache-Control", "private, no-cache")))
            return
        self.mark = mark
        if path == "/api/photos":
            self._photos(query)
        elif path == "/api/day":
            self._day(query)
        else:
            self._json(200, library.facets())

    mark = None
    catalog = ""  # the catalogue `mark` is about

    def _json(self, status: int, payload: dict) -> None:
        body = grid.json.dumps(payload, separators=(",", ":")).encode("utf-8")
        headers = [("Content-Type", "application/json")]
        if status == 200 and self.mark:
            headers += [("ETag", self.mark), ("X-Mark", self.catalog), ("Cache-Control", "private, no-cache")]
        self.mark = None
        self._respond(status, body, tuple(headers))

    def _seen(self, visitor: Visitor, edge: int | str, sha: str) -> bytes | None:
        """A picture, if there is one and this visitor may see it."""
        if visitor.account and sha not in self.library.photos:
            return None
        return self.server.picture(visitor.key, edge, sha)

    def _picture(self, visitor: Visitor, edge: str, sha: str) -> None:
        body = self._seen(visitor, edge, sha)
        if body is None:
            self._fail(404)
            return
        self._respond(200, body, (
            ("Content-Type", "image/avif"),
            # `private` is what keeps it out of every cache but the reader's own.
            ("Cache-Control", "private, max-age=31536000, immutable"),
        ))

    def _link(self, key: bytes) -> None:
        """`outside` is another address of this site, as the Android app gives the phone's browser none of its own
        page's. Without one it is the same without TLS, which is sent on."""
        if (link := self.server.link(key)) is None:
            self._fail(404)
            return
        other = next((one for one in self.server.origins if one != self._origin()), self._origin().replace("https:", "http:", 1))
        self._json(200, {"path": f"/app/{link}", "outside": other})

    def _send_app(self, app: tuple[int, bytes] | None) -> None:
        if app is None:
            self._fail(404)
            return
        self._respond(200, app[1], (
            ("Content-Type", "application/vnd.android.package-archive"),
            ("Content-Disposition", f'attachment; filename="photos-{app[0]}.apk"'),
        ))

    def _crop(self, key: bytes, face: int) -> None:
        conn, row = self.library.connection(), None
        if names.whole(conn):
            row = conn.execute("SELECT crop FROM main.face WHERE id = ? AND crop IS NOT NULL", (face,)).fetchone()
        if row is None or (body := self.server.picture(key, CROP, row[0])) is None:
            self._fail(404)
            return
        # Not for good, as the numbers begin again if the library's faces are ever all looked for again.
        self._respond(200, body, (("Content-Type", "image/webp"), ("Cache-Control", "private, max-age=86400")))

    def _cards(self, visitor: Visitor, edge: int | str, shas: list[str], kept: bool = True) -> None:
        """Each picture after its length in four bytes, which is 0 for one that is not here. A
        scroll goes past hundreds of these a second, and one by one they come too late. Not `kept`
        by the browser are those that the page keeps itself."""
        pictures = [self._seen(visitor, edge, sha) for sha in shas]
        parts = [part for body in pictures for part in (len(body or b"").to_bytes(4, "big"), body or b"")]
        # The next backup may bring one that is missing.
        once = None in pictures or not kept
        self._respond(200, b"".join(parts), (
            ("Content-Type", "application/octet-stream"),
            ("Cache-Control", "private, no-store" if once else "private, max-age=31536000, immutable"),
        ))

    # -- signing in and out -----------------------------------------------

    def _go(self, where: str, headers: tuple = ()) -> None:
        self._respond(303, b"", (("Location", where), *headers))

    def _login(self, status: int = 200, said: str = "") -> None:
        if not said and self.server.lock_document() is None:
            said = "No password has been set for this site yet."
        page = self.server.login_page.replace("<!-- said -->", said)
        # A session that was ended from elsewhere leaves the browser every picture it was given. They go before
        # anything is shown, which can take the browser seconds, so where there was none the page asks for it.
        ended = (FORGET, NO_COOKIE) if self.command == "GET" and self._token() else ()
        self._respond(status, page.encode(), (*self.server.login_headers, *ended))

    def do_POST(self) -> None:
        if not self._host_ok() or not self._own_origin():
            self._refuse_body()
            self._fail(403, "origin")
            return
        if self.path == "/login":
            self._sign_in()
        elif self.path in OWNERS and self.server.out:
            self._owners(*OWNERS[self.path])
        elif self.path == "/logout":
            self._refuse_body()
            if token := self._token():
                self.server.sessions.end(token)
            self._respond(204, b"", (
                NO_COOKIE,
                FORGET if "X-Stay" in self.headers else ("Clear-Site-Data", '"cache", "storage"'),
            ))
        else:
            self._refuse_body()
            self._fail(404)

    def _owners(self, work: Callable, most: int) -> None:
        """Something only the owner may do, whatever else is ever added to what an account may see."""
        visitor = self.server.visitor(self._token())
        if visitor is None or visitor.account:
            self._refuse_body()
            self._fail(403 if visitor else 401, "account" if visitor else "session")
            return
        if (body := self._body(most, "application/json")) is None:
            return
        if self.server.visitor(self._token()) is None:  # signed out while it was still sending that
            self._fail(401, "session")
            return
        try:
            asked = grid.json.loads(body)
        except ValueError:
            asked = None
        if not isinstance(asked, dict):
            self._fail(400, "body")
            return
        try:
            work(self, visitor, asked)
        except names.BadName as exc:
            self._fail(400, exc.field)
        except InvalidTag:
            self._fail(500, "library")
        except OSError:
            self._fail(503, "out")
    def _take_out(self, owner: Visitor, asked: dict) -> None:
        """`{"photos": [id, ...], "out": true | false}`"""
        photos = names.photos_in(asked, names.SHORT)
        if not isinstance(out := asked.get("out"), bool):
            raise names.BadName("out")
        self.server.take_out(owner, photos, out)
        self._respond(204)

    def _who(self, owner: Visitor, asked: dict) -> None:
        photos, conn = names.photos_in(asked, names.SHORT), self.server.ready(owner).connection()
        self._json(200, {"people": names.among(conn, photos) if names.ready(conn) else [], "matching": False})

    def _said(self, owner: Visitor, asked: dict) -> None:
        """What `grid` does about who is who."""
        self._json(200, self.server.answer(owner, asked, photos=self.path == grid.NOT_IN_ROUTE))

    # -- the accounts -----------------------------------------------------

    def _accounts(self, visitor: Visitor, path: str, query: str) -> None:
        if visitor.account or not self.server.out:
            self._fail(403, "account")
            return
        conn = self.library.connection()
        if path == "/api/accounts":
            self._json(200, self._listed(visitor.key, conn))
            return
        given = parse_qs(query).get("person", [""])[-1]
        if not PEOPLE.fullmatch(given):
            self._fail(400, "person")
            return
        self._json(200, accounts.count(conn, map(int, given.split(","))))

    def _listed(self, key: bytes, conn: sqlite3.Connection) -> dict:
        server, token = self.server, self._token()
        devices: dict[str, list[dict]] = {}
        for one in server.sessions.listed(key, server.lock_ids()):
            told = {"id": one.id, "device": one.device, "started": one.started, "used": one.used}
            devices.setdefault(one.who, []).append({**told, "here": server.sessions.is_of(one.id, token)})
        return {
            "devices": devices.get("", []),
            "people": accounts.offered(conn),
            "accounts": [
                {**one._asdict(), "people": accounts.current(conn, one.people), "photos": accounts.count(conn, one.people)["all" if one.unsure else "sure"],
                 "devices": devices.get(one.id, [])}
                for one in accounts.listed(self.server.out, key)
            ],
            "shortest": sealed.MIN_PASSWORD,
        }

    def _account(self, owner: Visitor, asked: dict) -> None:
        """`{"action": "save", "name": ..., "people": [...], "unsure": true | false}`, with an `id` to change
        that one, and a `password` unless it keeps the one it has; or `{"action": "remove", "id": ...}`; or
        `{"action": "sign-out"}` with the `session` to end, or with the `id` of an account to end all of its, or
        with neither, to end all of the owner's but this one."""
        server, key = self.server, owner.key
        conn = server.ready(owner).connection()
        action, who, password = (asked.get(field) for field in ("action", "id", "password"))
        before = next((one for one in accounts.listed(server.out, key) if one.id == who), None)
        if action not in ("save", "remove", "sign-out"):
            raise names.BadName("action")
        if who is not None and before is None:
            raise names.BadName("id")
        if action == "sign-out":
            session = asked.get("session")
            if session is None:
                server.sessions.end_all(before.id if before else "", but=self._token())
            elif isinstance(session, str) and sealed.SESSION.fullmatch(session):
                server.sessions.end_one(session)
            else:
                raise names.BadName("session")
        elif action == "remove":
            if before is None:
                raise names.BadName("id")
            with server.changing:
                accounts.remove(server.out, who)
        else:
            known = {person for (person,) in conn.execute("SELECT id FROM state.person")}
            account = accounts.asked(asked, before, known)
            if password is not None or before is None:
                try:
                    sealed.strong_enough(password)
                except (TypeError, ValueError):
                    raise names.BadName("password") from None
            if not self._keep(owner, account, password):
                return
        self._json(200, self._listed(key, conn))

    def _keep(self, owner: Visitor, account: accounts.Account, password: str | None) -> bool:
        """Whether it was kept, having said why not."""
        server = self.server
        if password is not None and not server.scrypt.acquire(timeout=SCRYPT_WAIT):
            self._fail(503, "busy")
            return False
        try:
            if password is not None:
                with contextlib.suppress(sealed.WrongPassword):
                    sealed.unlock(server.lock_document(), password)
                    raise accounts.Taken  # it is the owner's, and would open everything
            with server.changing:
                accounts.save(server.out, owner.key, account, password)
        except accounts.Taken:
            self._fail(409, "password")
            return False
        except accounts.Full:
            self._fail(409, "full")
            return False
        finally:
            if password is not None:
                server.scrypt.release()
        return True

    def _body(self, most: int, kind: str) -> bytes | None:
        """The body, or None having answered."""
        length = self.headers.get("Content-Length") or ""
        if not re.fullmatch(r"[0-9]{1,9}", length):
            self._refuse_body()
            self._fail(411, "body")
            return None
        given = (self.headers.get("Content-Type") or "").split(";")[0].strip().lower()
        if int(length) > most or given != kind:
            self._refuse_body()
            self._fail(413 if int(length) > most else 415, "body")
            return None
        if (body := self._form(int(length))) is None:
            self._fail(408, "body")
        return body

    def _form(self, length: int) -> bytes | None:
        """The body, or None if it is not all here in time, however it trickles."""
        until = time.monotonic() + FORM_SECONDS
        body = b""
        try:
            while len(body) < length:
                self.connection.settimeout(max(until - time.monotonic(), 0.01))
                if not (more := self.rfile.read1(length - len(body))):
                    break
                body += more
        except TimeoutError:
            pass
        finally:
            self.connection.settimeout(self.timeout)
        if len(body) < length:
            self.close_connection = True
            return None
        return body

    def _sign_in(self) -> None:
        if not self.server.tries.allowed(self._addresses()):  # before waiting for what they send
            self._refuse_body()
            self._login(429, "Too many wrong passwords. Try again in 15 minutes.")
            return
        if (body := self._body(MAX_FORM, "application/x-www-form-urlencoded")) is None:
            return
        try:
            password = parse_qs(body.decode("utf-8", "replace"), max_num_fields=8).get("password", [""])[0]
        except ValueError:
            self._fail(400, "body")
            return
        server, address = self.server, self._addresses()
        if server.lock_document() is None or not password:
            self._login(400, "" if password else "Enter the password.")
            return
        if not server.scrypt.acquire(timeout=SCRYPT_WAIT):
            self._login(503, "The site is busy. Try again in a moment.")
            return
        try:
            # Again, now that the ones ahead of this one have been counted.
            if not server.tries.allowed(address):
                self._login(429, "Too many wrong passwords. Try again in 15 minutes.")
                return
            token, who = server.sign_in(password, self.headers.get("User-Agent") or "")
        except sealed.WrongPassword:
            server.tries.missed(address)
            self._login(403, "That is not the password.")
            return
        finally:
            server.scrypt.release()
        # Not for an account, or whoever has one could guess at the owner's password for ever.
        if not who:
            server.tries.forget(address)
        self._go("/", ((
            "Set-Cookie",
            f"{COOKIE}={token}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age={sealed.SESSION_SECONDS}",
        ),))


# What only the owner may send, and how large it can be.
OWNERS = {
    "/api/take-out": (HostedHandler._take_out, MAX_TAKEN),
    "/api/accounts": (HostedHandler._account, MAX_ACCOUNT),
    grid.PEOPLE_ROUTE: (HostedHandler._said, MAX_TAKEN),
    grid.NOT_IN_ROUTE: (HostedHandler._said, MAX_TAKEN),
    grid.WHO_ROUTE: (HostedHandler._who, MAX_TAKEN),
}


def _private_memory() -> None:
    """The library key is in it. No crash dump, whatever collects them on the server, and no
    other process of the same account may read it. Root still can."""
    PR_SET_DUMPABLE = 4
    if sys.platform == "linux" and ctypes.CDLL(None, use_errno=True).prctl(PR_SET_DUMPABLE, 0, 0, 0, 0):
        raise OSError(ctypes.get_errno(), "prctl")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python -m photolib.hosted")
    parser.add_argument("--data", type=Path, required=True, help="what photolib.publish sends")
    parser.add_argument("--sessions", type=Path, required=True)
    parser.add_argument(
        "--out", type=Path, default=os.environ.get("PHOTOLIB_OUT"),
        help="where to keep what is taken out; without it, or PHOTOLIB_OUT, nothing can be",
    )
    parser.add_argument(
        "--origin", required=True, action="append", help="https://name, as a browser writes it; one or more"
    )
    parser.add_argument("--bind", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8771)
    args = parser.parse_args(argv)
    if not all(re.fullmatch(r"https://[a-z0-9.-]+", origin) for origin in args.origin):
        parser.error("--origin is https:// and a name")
    _private_memory()
    server = HostedServer((args.bind, args.port), args.data, args.sessions, args.origin, args.out)
    threading.Thread(target=server.tend, daemon=True).start()
    print(f"serving {" and ".join(args.origin)} on {args.bind}:{args.port}", flush=True)
    server.serve_forever()
    return 0


if __name__ == "__main__":
    sys.exit(main())
