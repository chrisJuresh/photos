"""The hosted site: that nothing is seen without the password, and what is seen with it.

Every server here is on port 0 over a library published from a synthetic one.
"""

from __future__ import annotations

import base64
import gzip
import hashlib
import http.client
import json
import re
import socket
import threading
import time
import zlib
from pathlib import Path
from urllib.parse import urlencode

import pytest
import synthetic

from photolib import accounts, answers, db, hosted, names, publish, sealed, taken_out, triage_api
from photolib.backup_target import LocalTarget

ORIGIN = "https://gallery.test"
OTHER = "https://photo.test"
PASSWORD = "correct horse battery"
SECRET = b"the picture itself"


class Site:
    def __init__(self, tmp_path: Path) -> None:
        self.catalog, self.state = tmp_path / "catalog.sqlite3", tmp_path / "state.sqlite3"
        self.rows = synthetic.corpus(self.catalog, self.state, count=30)
        self.data, self.sessions, self.out = (tmp_path / name for name in ("data", "sessions", "out"))
        for made in (self.data, self.sessions, self.out):
            made.mkdir()
        self.key = sealed.new_key()
        self.publish()
        self.set_password(PASSWORD)
        self.sha = self.rows[0][1][: publish.SHORT]
        name = sealed.picture_name(self.key, self.sha, 384)
        (self.data / name).parent.mkdir(parents=True)
        (self.data / name).write_bytes(sealed.seal(self.key, name, SECRET))
        self.server = hosted.HostedServer(("127.0.0.1", 0), self.data, self.sessions, [ORIGIN, OTHER], self.out)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()

    def publish(self) -> None:
        conn = db.connect(self.catalog, self.state, read_only=True)
        blob = zlib.compress(publish.catalogue(conn))
        conn.close()
        LocalTarget(self.data).publish("catalog", sealed.seal(self.key, "catalog", blob))

    def set_password(self, password: str) -> None:
        LocalTarget(self.data).publish("key.json", sealed.lock(self.key, password))

    def ask(self, method: str, path: str, *, cookie: str | None = None, body: bytes | None = None, **headers):
        conn = http.client.HTTPConnection("127.0.0.1", self.server.server_address[1], timeout=20)
        sent = {"Host": "gallery.test", **{k.replace("_", "-"): v for k, v in headers.items()}}
        if cookie:
            sent["Cookie"] = f"other=1; {hosted.COOKIE}={cookie}"
        conn.request(method, path, body=body, headers=sent)
        answer = conn.getresponse()
        answer.body = answer.read()
        conn.close()
        return answer

    def sign_in(self, password: str = PASSWORD, **headers):
        sent = {"Origin": ORIGIN, "Content-Type": "application/x-www-form-urlencoded", **headers}
        return self.ask("POST", "/login", body=urlencode({"username": "photos", "password": password}).encode(), **sent)

    def cookie(self, password: str = PASSWORD) -> str:
        return re.match(rf"{hosted.COOKIE}=([^;]+);", self.sign_in(password).getheader("Set-Cookie"))[1]


@pytest.fixture
def site(tmp_path, monkeypatch):
    monkeypatch.setattr(sealed, "SCRYPT", {"n": 2**4, "r": 8, "p": 1})
    made = Site(tmp_path)
    yield made
    made.server.shutdown()
    made.server.server_close()


def everything(site) -> list[str]:
    return [
        "/bundle.js", "/bundle.css", "/api/photos", "/api/photos?stack=on", "/api/facets",
        "/api/day?day=2024-01-01", f"/p/384/{site.sha}", f"/p/full/{site.sha}", "/index.html", "/data/key.json",
        "/cards.js", f"/cards/{site.sha}", "/sw.js", f"/many/384/{site.sha}", f"/many/full/{site.sha}",
        "/api/pictures", "/api/mark", "/api/key", "/api/accounts", "/api/accounts/count?person=1",
        "/api/people", "/api/people/faces?person=1", "/f/1",
    ]


def test_without_the_password_there_is_only_the_sign_in_page(site):
    front = site.ask("GET", "/")
    assert (front.status, front.getheader("Location")) == (303, "/login")
    for path in everything(site):
        for cookie in (None, "", "A" * 43, "../../data/key.json"):
            answer = site.ask("GET", path, cookie=cookie)
            assert answer.status == 401, path
            assert answer.body == b'{"error":"session"}'
    page = site.ask("GET", "/login")
    assert page.status == 200 and b"password" in page.body
    assert not site.server.libraries  # nothing has been decrypted for any of that


def test_the_sign_in_page_gets_its_photographs_elsewhere_and_holds_none(site):
    page = site.ask("GET", "/login")
    policy = page.getheader("Content-Security-Policy")
    assert "script-src 'self';" in policy and "unsafe" not in policy and b"<script>" not in page.body
    lender, store = hosted.LANDING
    assert f"connect-src 'self' {lender};" in policy and f"img-src 'self' data: {store};" in policy
    assert f'data-from="{lender}"'.encode() in page.body
    assert site.ask("GET", "/login.js").status == 200
    # Its styles are in it, and only those may be.
    styles = re.search(rb"<style>(.*?)</style>", page.body, re.S)[1]
    digest = base64.b64encode(hashlib.sha256(styles).digest()).decode()
    assert b".photos" in styles and f"style-src 'sha256-{digest}';" in policy and b"stylesheet" not in page.body
    assert not site.server.libraries


def test_nothing_on_the_servers_disk_can_be_read(site):
    site.ask("GET", "/api/photos", cookie=site.cookie())
    held = [path for root in (site.data, site.sessions) for path in root.rglob("*") if path.is_file()]
    assert len(held) >= 4
    for path in held:
        data = path.read_bytes()
        assert SECRET not in data and b"SQLite" not in data
        assert site.key not in data and site.key.hex().encode() not in data
        assert not any(row[1][: publish.SHORT] in path.as_posix() for row in site.rows)


def test_the_password_opens_it(site):
    answer = site.sign_in()
    assert (answer.status, answer.getheader("Location")) == (303, "/")
    given = answer.getheader("Set-Cookie")
    for part in ("Secure", "HttpOnly", "SameSite=Lax", "Path=/"):
        assert part in given
    assert "Domain" not in given
    cookie = site.cookie()
    page = site.ask("GET", "/", cookie=cookie)
    assert page.status == 200 and b"data-hosted" in page.body
    assert site.ask("GET", f"/p/384/{site.sha}", cookie=cookie).body == SECRET
    assert site.ask("GET", f"/p/full/{site.sha}", cookie=cookie).status == 404  # made after the others
    name = sealed.picture_name(site.key, site.sha, "full")
    (site.data / name).parent.mkdir(parents=True, exist_ok=True)
    (site.data / name).write_bytes(sealed.seal(site.key, name, SECRET * 2))
    assert site.ask("GET", f"/p/full/{site.sha}", cookie=cookie).body == SECRET * 2
    assert site.ask("GET", "/login", cookie=cookie).getheader("Location") == "/"
    listed = json.loads(site.ask("GET", "/api/photos?limit=1000", cookie=cookie).body)
    assert listed["total"] == len(site.rows)
    assert {photo["s"] for photo in listed["photos"]} == {row[1][:16] for row in site.rows}
    assert json.loads(site.ask("GET", "/api/facets", cookie=cookie).body)["total"] == len(site.rows)


def test_stacks_and_their_corrections_come_along(site):
    first, second, third = (row[1] for row in site.rows[:3])
    conn = db.connect(site.catalog, site.state)
    conn.execute("DELETE FROM stack")
    conn.executemany(
        "INSERT INTO stack VALUES ('row', ?, ?, ?)",
        [(first, first, 1.0), (second, first, 2.0), (third, first, 3.0)],
    )
    conn.execute("INSERT INTO state.stack_fix VALUES (?, ?, 'now')", (third, f"{third}-alone"))
    conn.execute("INSERT INTO state.stack_cover VALUES (?, 'now')", (first,))
    conn.close()
    site.publish()
    body = site.ask("GET", "/api/photos?stack=on&limit=1000", cookie=site.cookie()).body
    [stack] = [photo for photo in json.loads(body)["photos"] if photo["n"] > 1]
    assert stack["s"] == first[:16]
    assert {frame["s"] for frame in stack["m"]} == {first[:16], second[:16]}
    assert third[:16] + "-alone" in {photo["k"] for photo in json.loads(body)["photos"]}


def test_many_cards_come_in_one_answer(site):
    shas = [row[1][: publish.SHORT] for row in site.rows[:3]]
    for sha, picture in zip(shas, (b"one", b"three" * 60)):
        name = sealed.picture_name(site.key, sha, 160)
        (site.data / name).parent.mkdir(parents=True, exist_ok=True)
        (site.data / name).write_bytes(sealed.seal(site.key, name, picture))
    cookie = site.cookie()

    whole = site.ask("GET", f"/cards/{shas[1]},{shas[0]}", cookie=cookie)
    assert whole.status == 200
    assert whole.body == (300).to_bytes(4, "big") + b"three" * 60 + (3).to_bytes(4, "big") + b"one"
    assert "immutable" in whole.getheader("Cache-Control") and "private" in whole.getheader("Cache-Control")

    # One that is not there is empty, and the answer is not kept, for it may come yet.
    part = site.ask("GET", f"/cards/{shas[2]},{shas[0]}", cookie=cookie)
    assert part.body == bytes(4) + (3).to_bytes(4, "big") + b"one"
    assert part.getheader("Cache-Control") == "private, no-store"

    most = ",".join([shas[0]] * hosted.MAX_CARDS)
    assert site.ask("GET", f"/cards/{most}", cookie=cookie).status == 200
    for path in (f"/cards/{most},{shas[0]}", "/cards/", f"/cards/{shas[0]},", f"/cards/{shas[0]},../../key.json"):
        assert site.ask("GET", path, cookie=cookie).status == 404, path


def test_a_phone_is_given_what_it_keeps(site):
    cookie = site.cookie()
    told = json.loads(site.ask("GET", "/api/pictures", cookie=cookie).body)
    assert sorted(told["photos"]) == sorted(row[1][: publish.SHORT] for row in site.rows)
    assert set(told["bytes"]) == {str(edge) for edge in hosted.EDGES}
    assert told["bytes"]["384"] >= len(SECRET) * len(site.rows) and told["bytes"]["768"] == 0

    whole = site.ask("GET", f"/many/384/{site.sha}", cookie=cookie)
    assert whole.body == len(SECRET).to_bytes(4, "big") + SECRET
    assert whole.getheader("Cache-Control") == "private, no-store"  # the page keeps it, and not twice
    # Those at their own size come after the rest, and not every photograph gets one.
    assert "full" not in told
    name = sealed.picture_name(site.key, site.sha, "full")
    (site.data / name).parent.mkdir(parents=True, exist_ok=True)
    (site.data / name).write_bytes(sealed.seal(site.key, name, SECRET * 2))
    answer = site.ask("GET", "/api/pictures", cookie=cookie)
    assert answer.getheader("ETag") is None  # nothing in the catalogue says that more have come
    later = json.loads(answer.body)
    assert later["bytes"] == told["bytes"]  # all that a page from before there were any reads
    assert later["full"]["bytes"] == (site.data / name).stat().st_size
    assert sorted(later["full"]["without"]) == sorted(set(told["photos"]) - {site.sha})
    whole = site.ask("GET", f"/many/full/{site.sha}", cookie=cookie)
    assert whole.body == (2 * len(SECRET)).to_bytes(4, "big") + SECRET * 2

    for path in (f"/many/385/{site.sha}", "/many/384/", f"/many/384/{site.sha},../../key.json"):
        assert site.ask("GET", path, cookie=cookie).status == 404, path


def test_a_phone_can_tell_when_what_it_keeps_is_out_of_date(site):
    cookie = site.cookie()
    mark = lambda: json.loads(site.ask("GET", "/api/mark", cookie=cookie).body)
    first = mark()
    for path in ("/api/photos", "/api/facets"):
        answer = site.ask("GET", path, cookie=cookie)
        assert answer.getheader("X-Mark") == first["mark"], path
        again = site.ask("GET", path, cookie=cookie, If_None_Match=answer.getheader("ETag"))
        assert (again.status, again.getheader("X-Mark")) == (304, first["mark"]), path
    # `sw.js` keeps a release only if all of it is of one build, which is what each part is tagged.
    for path in ("/", "/bundle.js", "/bundle.css", "/cards.js"):
        assert site.ask("GET", path, cookie=cookie).getheader("ETag") == f'"{first["build"]}"', path
    site.publish()
    assert mark()["mark"] != first["mark"] and mark()["build"] == first["build"]


def test_a_phone_can_install_it_and_learns_nothing_by_that(site):
    page = site.ask("GET", "/", cookie=site.cookie())
    assert page.body.count(b'<link rel="manifest" href="/manifest.webmanifest">') == 1
    assert "manifest-src 'self'" in page.getheader("Content-Security-Policy")
    manifest = site.ask("GET", "/manifest.webmanifest")  # a browser asks without the cookie
    assert manifest.getheader("Content-Type") == "application/manifest+json"
    for icon in json.loads(manifest.body)["icons"]:
        answer = site.ask("GET", icon["src"])
        assert (answer.status, answer.getheader("Content-Type")) == (200, "image/png")
        assert answer.body.startswith(b"\x89PNG")
    assert site.ask("GET", "/icon-900.png").status == 401


def test_nothing_may_be_kept_by_a_cache_in_between(site):
    cookie = site.cookie()
    for path in ("/", "/login", *everything(site)):
        for who in (None, cookie):
            answer = site.ask("GET", path, cookie=who)
            assert answer.getheader("Cache-Control").startswith("private"), path
            assert answer.getheader("CDN-Cache-Control") == "no-store", path
            assert "noindex" in answer.getheader("X-Robots-Tag")


def test_an_answer_the_browser_has_is_not_sent_again(site):
    cookie = site.cookie()
    for path in ("/", "/bundle.js", "/api/photos?stack=on", "/api/facets"):
        first = site.ask("GET", path, cookie=cookie, Accept_Encoding="gzip")
        if first.getheader("Content-Encoding") == "gzip":
            gzip.decompress(first.body)
        for tag in (first.getheader("ETag"), "W/" + first.getheader("ETag")):
            again = site.ask("GET", path, cookie=cookie, If_None_Match=tag)
            assert (again.status, again.body) == (304, b""), path
        # Holding the answer is no way past the password.
        assert site.ask("GET", path, If_None_Match=first.getheader("ETag")).status in (303, 401)
    site.publish()
    tag = site.ask("GET", "/api/facets", cookie=cookie).getheader("ETag")
    assert tag != first.getheader("ETag")


def test_wrong_passwords_are_refused_and_then_not_even_tried(site, monkeypatch):
    for _ in range(hosted.TRIES):
        answer = site.sign_in("wrong wrong wrong", CF_Connecting_IP="203.0.113.9")
        assert answer.status == 403 and answer.getheader("Set-Cookie") is None
    tried = []
    monkeypatch.setattr(site.server, "sign_in", tried.append)
    assert site.sign_in(CF_Connecting_IP="203.0.113.9").status == 429
    assert not tried
    monkeypatch.undo()


def test_an_address_out_of_tries_is_not_waited_for(site):
    for _ in range(hosted.TRIES):
        site.sign_in("wrong wrong wrong")
    head = (b"POST /login HTTP/1.1\r\nHost: gallery.test\r\nOrigin: https://gallery.test\r\n"
            b"Content-Type: application/x-www-form-urlencoded\r\nContent-Length: 500\r\n\r\npass")
    started = time.monotonic()
    assert raw(site, head).startswith(b"HTTP/1.1 429")
    assert time.monotonic() - started < hosted.FORM_SECONDS / 2


def test_a_session_that_ended_leaves_no_picture_in_the_browser(site):
    # One that ran out took its cookie along. The page asks, and shows itself meanwhile.
    assert site.ask("GET", "/login").getheader("Clear-Site-Data") is None
    answer = site.ask("GET", "/forget")
    assert (answer.status, answer.getheader("Clear-Site-Data")) == (204, '"cache"')
    # One that was ended from elsewhere still has it. There the page waits, once.
    cookie = site.cookie()
    assert site.ask("GET", "/forget", cookie=cookie).getheader("Clear-Site-Data") is None
    site.server.sessions.end(cookie)
    answer = site.ask("GET", "/login", cookie=cookie)
    assert answer.status == 200 and answer.getheader("Clear-Site-Data") == '"cache"'
    assert answer.getheader("Set-Cookie").startswith(f"{hosted.COOKIE}=;") and "Max-Age=0" in answer.getheader("Set-Cookie")


def test_one_address_does_not_lock_out_another(site):
    for _ in range(hosted.TRIES):
        site.server.tries.missed({"2001:db8:0:1::/64": hosted.TRIES})
    assert site.sign_in(CF_Connecting_IP="2001:db8:0:1::5").status == 429
    assert site.sign_in(CF_Connecting_IP="2001:db8:0:2::5").status == 303


def test_a_block_of_addresses_runs_out_of_tries_together(site):
    for n in range(hosted.WIDE_TRIES):
        assert site.sign_in("not the password", CF_Connecting_IP=f"2001:db8:0:{n:x}::5").status == 403
    assert site.sign_in(CF_Connecting_IP="2001:db8:0:ffff::5").status == 429
    assert site.sign_in(CF_Connecting_IP="2001:db8:1::5").status == 303


def test_a_form_on_another_site_cannot_sign_in_or_out(site):
    cookie = site.cookie()
    for origin in ("https://evil.test", "null", ""):
        assert site.sign_in(Origin=origin).status == 403
        assert site.ask("POST", "/logout", cookie=cookie, Origin=origin).status == 403
    assert site.ask("GET", "/", cookie=cookie).status == 200


def test_signing_out_ends_the_session_and_empties_the_browser(site):
    cookie, other = site.cookie(), site.cookie()
    answer = site.ask("POST", "/logout", cookie=cookie, Origin=ORIGIN)
    assert answer.status == 204 and "cache" in answer.getheader("Clear-Site-Data")
    assert "storage" in answer.getheader("Clear-Site-Data")
    assert site.ask("GET", f"/p/384/{site.sha}", cookie=cookie).status == 401
    assert site.ask("GET", f"/p/384/{site.sha}", cookie=other).status == 200
    # A phone holds on to the pictures it was asked to keep, and to nothing else.
    answer = site.ask("POST", "/logout", cookie=other, Origin=ORIGIN, X_Stay="1")
    assert answer.status == 204 and answer.getheader("Clear-Site-Data") == '"cache"'
    assert site.ask("GET", f"/p/384/{site.sha}", cookie=other).status == 401


def test_a_new_password_signs_everybody_out(site):
    cookie = site.cookie()
    site.set_password("another long password")
    assert site.ask("GET", "/api/facets", cookie=cookie).status == 401
    assert site.sign_in().status == 403
    assert site.sign_in("another long password").status == 303


def test_it_answers_to_its_own_name_and_only_reads(site):
    cookie = site.cookie()
    assert site.ask("GET", "/", cookie=cookie, Host="evil.test").status == 403
    for path in ("/api/stack", "/api/reveal", "/api/triage/rules/add", "/api/import/scan", "/api/photos"):
        assert site.ask("POST", path, cookie=cookie, Origin=ORIGIN, body=b"{}").status == 404
    for path in ("/api/triage/counts", "/api/import", "/add", "/tune", "/t/" + "a" * 64 + ".webp"):
        assert site.ask("GET", path, cookie=cookie).status == 404
    for path in (f"/p/385/{site.sha}", f"/p/384/{site.sha}0", "/p/384/../../key.json", "/p/384/" + "0" * 16):
        assert site.ask("GET", path, cookie=cookie).status == 404
    assert site.ask("PUT", "/", cookie=cookie).status == 405


def test_the_decrypted_catalogue_is_dropped_when_nobody_is_there(site):
    cookie = site.cookie()
    site.ask("GET", "/api/facets", cookie=cookie)
    site.server.forget()
    assert site.server.libraries
    site.server.forget(idle=0)
    assert not site.server.libraries
    assert site.ask("GET", "/api/facets", cookie=cookie).status == 200


def test_before_a_password_is_set_nobody_gets_in(site):
    (site.data / "key.json").unlink()
    assert b"No password has been set" in site.ask("GET", "/login").body
    assert site.sign_in().status == 400


def test_a_long_or_strange_form_is_refused(site):
    form = {"Origin": ORIGIN, "Content-Type": "application/x-www-form-urlencoded"}
    # Refused by their headers. Their bodies are not sent, since closing on one that was
    # never read can lose the answer.
    head = f"POST /login HTTP/1.1\r\nHost: gallery.test\r\nOrigin: {ORIGIN}\r\n"
    long = f"{head}Content-Type: application/x-www-form-urlencoded\r\nContent-Length: 9009\r\n\r\n"
    assert raw(site, long.encode()).startswith(b"HTTP/1.1 413")
    strange = f"{head}Content-Type: application/json\r\nContent-Length: 2\r\n\r\n"
    assert raw(site, strange.encode()).startswith(b"HTTP/1.1 415")
    assert site.sign_in("").status == 400
    many = b"&".join(b"a=1" for _ in range(20))
    assert site.ask("POST", "/login", body=many, **form).status == 400


def raw(site, data: bytes, wait: float = 5) -> bytes:
    """Everything the server says to these bytes on one connection, until it closes it."""
    with socket.create_connection(site.server.server_address, timeout=wait) as conn:
        conn.sendall(data)
        said = b""
        while more := conn.recv(65536):
            said += more
        return said


@pytest.mark.parametrize("how", [
    b"GET /login HTTP/1.1\r\nHost: gallery.test\r\nContent-Length: %d\r\n\r\n",
    b"HEAD /healthz HTTP/1.1\r\nHost: gallery.test\r\nContent-Length: %d\r\n\r\n",
    b"GET /login HTTP/1.1\r\nHost: gallery.test\r\nContent-Length: 0\r\nContent-Length: %d\r\n\r\n",
    b"GET /login HTTP/1.1\r\nHost: gallery.test\r\nTransfer-Encoding: chunked\r\nX: %d\r\n\r\n",
    b"GET /login HTTP/1.1\r\nHost: gallery.test\r\nnonsense\r\nContent-Length: %d\r\n\r\n",
    b"GET /login HTTP/1.1\r\nHost: gallery.test\r\nX: a\r\r\nContent-Length: %d\r\n\r\n",
    b"POST /logout HTTP/1.1\r\nHost: gallery.test\r\nOrigin: https://gallery.test\r\nContent-Length: %d\r\n\r\n",
])
def test_a_request_cannot_hide_another_inside_it(site, how):
    # The tunnel shares a connection between people: an answer too many is somebody else's.
    hidden = b"GET /login HTTP/1.1\r\nHost: gallery.test\r\n\r\n"
    said = raw(site, how % len(hidden) + hidden)
    assert said.count(b"HTTP/1.1 ") == 1
    assert b"connection: close" in said.lower()


def test_a_form_that_trickles_is_given_up_on(site, monkeypatch):
    monkeypatch.setattr(hosted, "FORM_SECONDS", 0.3)
    head = (
        b"POST /login HTTP/1.1\r\nHost: gallery.test\r\nOrigin: https://gallery.test\r\n"
        b"Content-Type: application/x-www-form-urlencoded\r\nContent-Length: 500\r\n\r\npassword="
    )
    started = time.monotonic()
    assert raw(site, head).startswith(b"HTTP/1.1 408")
    assert time.monotonic() - started < 4


def test_it_says_which_release_it_is(site, monkeypatch):
    assert site.ask("GET", "/healthz").getheader("X-Commit") is None
    monkeypatch.setattr(hosted, "COMMIT", "abc123")
    assert site.ask("GET", "/healthz").getheader("X-Commit") == "abc123"


def test_there_is_only_room_for_so_many_connections(site):
    site.server.room = threading.BoundedSemaphore(1)
    with socket.create_connection(site.server.server_address, timeout=5) as held:
        held.sendall(b"GET /healthz HTTP/1.1\r\nHost: x\r\n\r\n")
        assert held.recv(100).startswith(b"HTTP/1.1 204")
        with pytest.raises((OSError, http.client.HTTPException)):
            site.ask("GET", "/healthz")
    for _ in range(50):  # the thread that held it has to notice
        try:
            assert site.ask("GET", "/healthz").status == 204
            break
        except (OSError, http.client.HTTPException):
            time.sleep(0.05)
    else:
        pytest.fail("the room was never given back")


def test_plain_http_is_sent_to_https_before_a_password_is_typed(site):
    answer = site.ask("GET", "/login", X_Forwarded_Proto="http")
    assert (answer.status, answer.getheader("Location")) == (303, f"{ORIGIN}/")
    assert site.ask("GET", "/login", X_Forwarded_Proto="https").status == 200


def test_it_has_two_addresses_and_neither_posts_to_the_other(site):
    assert site.sign_in(Host="photo.test", Origin=OTHER).status == 303
    assert site.sign_in(Host="photo.test", Origin=ORIGIN).status == 403
    assert site.sign_in(Origin=OTHER).status == 403
    answer = site.ask("GET", "/login", Host="photo.test", X_Forwarded_Proto="http")
    assert answer.getheader("Location") == f"{OTHER}/"


# --- taking photographs out ---------------------------------------------------


def take_out(site, cookie: str | None, photos, out=True, **headers):
    sent = {"Origin": ORIGIN, "Content-Type": "application/json", **headers}
    return site.ask("POST", "/api/take-out", cookie=cookie, body=json.dumps({"photos": photos, "out": out}).encode(), **sent)


def listed(site, cookie: str, query: str = "") -> set[str]:
    return {one["s"] for one in json.loads(site.ask("GET", f"/api/photos?limit=1000{query}", cookie=cookie).body)["photos"]}


def test_what_is_taken_out_leaves_every_view_but_its_own_and_can_be_put_back(site):
    cookie = site.cookie()
    everyone = listed(site, cookie)
    first, second = sorted(everyone)[:2]
    before = site.ask("GET", "/api/photos?stack=on", cookie=cookie).getheader("ETag")
    assert b"Taken out" not in site.ask("GET", "/api/facets", cookie=cookie).body

    assert take_out(site, cookie, [first, second]).status == 204
    assert listed(site, cookie) == listed(site, cookie, "&stack=on") == everyone - {first, second}
    assert listed(site, cookie, "&kind=image,video") == everyone - {first, second}
    assert listed(site, cookie, "&kind=out") == {first, second}
    kinds = json.loads(site.ask("GET", "/api/facets", cookie=cookie).body)["dimensions"][0]
    assert {"value": "out", "label": "Taken out", "count": 2} in kinds["options"]
    # A page the browser kept is not taken for the new one.
    assert site.ask("GET", "/api/photos?stack=on", cookie=cookie, If_None_Match=before).status == 200

    # It is for everybody signed in, and it lasts.
    site.server.forget(idle=0)
    assert listed(site, site.cookie()) == everyone - {first, second}
    assert take_out(site, cookie, [first, second], out=False).status == 204
    assert listed(site, cookie) == everyone and not listed(site, cookie, "&kind=out")
    # Home may have acted on it, so it is told. Of one that was never out there is nothing to tell.
    take_out(site, cookie, [sorted(everyone)[2]], out=False)
    assert {one: what for one, (what, _) in taken_out.read(site.out, site.key).items()} == {
        first: taken_out.BACK, second: taken_out.BACK}


def test_what_is_taken_out_is_kept_encrypted(site):
    cookie = site.cookie()
    take_out(site, cookie, [site.sha])
    [held] = site.out.iterdir()
    assert site.sha.encode() not in held.read_bytes()
    assert list(taken_out.opened(site.key, held.read_bytes())) == [site.sha]


def test_only_somebody_signed_in_on_the_site_itself_takes_anything_out(site):
    cookie = site.cookie()
    assert take_out(site, None, [site.sha]).status == 401
    assert take_out(site, "A" * 43, [site.sha]).status == 401
    for origin in ("https://evil.test", OTHER, "null"):
        assert take_out(site, cookie, [site.sha], Origin=origin).status == 403
    assert take_out(site, cookie, [site.sha], Content_Type="text/plain").status == 415
    for photos in ("all", [site.sha + "0"], ["../../key.json00"], [1], None):
        assert take_out(site, cookie, photos).status == 400, photos
    assert take_out(site, cookie, [site.sha], out="yes").status == 400
    assert not list(site.out.iterdir())


def test_it_is_not_held_against_one_the_library_let_go_of_and_has_back(site):
    cookie = site.cookie()
    other = site.rows[1][1][: publish.SHORT]
    take_out(site, cookie, [site.sha, other])
    conn = db.connect(site.catalog, site.state)
    [(photo,)] = conn.execute("SELECT id FROM photo WHERE rep_sha256 = ?", (site.rows[0][1],)).fetchall()
    conn.execute("DELETE FROM photo WHERE id = ?", (photo,))
    site.publish()
    assert listed(site, cookie, "&kind=out") == {other}
    held = taken_out.read(site.out, site.key)
    assert [held[one][0] for one in (site.sha, other)] == [taken_out.GONE, taken_out.OUT]
    # So one brought back at home is shown again.
    conn.execute("INSERT INTO photo VALUES (?, ?, ?)", (photo, site.rows[0][1], site.rows[0][3]))
    conn.close()
    site.publish()
    assert site.sha in listed(site, cookie)


def test_one_that_is_not_here_is_not_written_down(site):
    cookie = site.cookie()
    assert take_out(site, cookie, ["0" * 16, site.sha]).status == 204
    assert taken_out.read(site.out, site.key).keys() == {site.sha}


def test_without_a_place_to_keep_it_nothing_can_be_taken_out(site):
    cookie = site.cookie()
    assert b'data-hosted="out"' in site.ask("GET", "/", cookie=cookie).body
    without = hosted.HostedServer(("127.0.0.1", 0), site.data, site.sessions, [ORIGIN])
    assert b'data-hosted=""' in without.page
    without.server_close()
    site.server.out = None
    assert take_out(site, cookie, [site.sha]).status == 404
    assert listed(site, cookie)


# --- who is who -----------------------------------------------------------------


@pytest.fixture
def known(site):
    """Ann in the first three photographs and Bob in the third, a friend nobody has named in the
    next two, and a stranger."""
    conn = site.conn = db.connect(site.catalog, site.state)
    site.ann, site.bob = (conn.execute("INSERT INTO state.person (name, created_at) VALUES (?, 'now')", (name,)).lastrowid
                          for name in ("Ann", "Bob"))
    site.full = [row[1] for row in site.rows]
    site.shas = [sha[: publish.SHORT] for sha in site.full]
    for spot, (at, person, grp, friend) in enumerate((
            (0, site.ann, 1, 0), (1, site.ann, 1, 0), (2, site.ann, 1, 0), (2, site.bob, 2, 0),
            (3, None, 5, 1), (4, None, 5, 1), (5, None, 7, 0))):
        conn.execute("INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, person, sure, grp, friend)"
                     " VALUES (?, ?, 0, 0, .1, .1, 1, 20, x'', ?, ?, .3, ?, ?)",
                     (site.full[at], spot, b"face %d" % spot, person, grp, friend))
    site.publish()
    publish.crops(conn, site.key, site.data, make=True)
    yield site
    conn.close()


def post(site, cookie: str | None, route: str, payload, **headers):
    sent = {"Origin": ORIGIN, "Content-Type": "application/json", **headers}
    return site.ask("POST", f"/api/people{route}", cookie=cookie, body=json.dumps(payload).encode(), **sent)


def said(site, cookie, payload, route="") -> dict:
    answer = post(site, cookie, route, payload)
    assert answer.status == 200, answer.body
    return json.loads(answer.body)


def page(site, cookie) -> dict:
    return json.loads(site.ask("GET", "/api/people", cookie=cookie).body)


def faces(site, cookie, **of) -> dict:
    return json.loads(site.ask("GET", f"/api/people/faces?{urlencode(of)}", cookie=cookie).body)


def named(site, cookie) -> dict[str, int]:
    return {one["name"]: one["photos"] for one in page(site, cookie)["people"]}


def home(site) -> None:
    """What Apply to grid and then a backup do."""
    writer = triage_api.writer(site.state)
    answers.bring(writer, site.conn, answers.read(site.out, site.key))
    writer.close()
    site.publish()


def test_the_people_page_is_the_one_at_home(known):
    cookie = known.cookie()
    assert known.ask("GET", "/people", cookie=cookie).body == known.ask("GET", "/", cookie=cookie).body
    told = page(known, cookie)
    assert told["ready"] and not told["matching"] and not told["failed"]
    assert told["people"] == names.everybody(known.conn) and told["groups"] == names.groups(known.conn)
    assert [group["friend"] for group in told["groups"]] == [True, False]
    of = faces(known, cookie, person=known.ann)
    assert [one["s"] for one in of["faces"]] == known.shas[:3] and of["wrong"] == []
    assert len(faces(known, cookie, grp=5)["faces"]) == 2
    assert of["faces"][0]["box"] == [0, 0, .1, .1]
    assert known.ask("GET", "/api/people/faces?person=x", cookie=cookie).status == 400
    # A picture of each, which on the disk says nothing.
    first = of["faces"][0]["id"]
    got = known.ask("GET", f"/f/{first}", cookie=cookie)
    assert (got.status, got.body, got.getheader("Content-Type")) == (200, b"face 0", "image/webp")
    assert known.ask("GET", "/f/999", cookie=cookie).status == 404
    assert not any(b"face 0" in path.read_bytes() for path in known.data.rglob("*") if path.is_file())
    assert known.ask("GET", "/people").getheader("Location") == "/login"
    for path in ("/api/people", f"/api/people/faces?person={known.ann}", f"/f/{first}"):
        assert known.ask("GET", path).status == 401


def test_a_site_published_before_it_was_told_where_a_face_is_still_lists_them(known):
    conn = hosted.open_catalog(publish.catalogue(known.conn))
    conn.execute("PRAGMA query_only = OFF")
    for column in "xywh":
        conn.execute(f"ALTER TABLE main.face DROP COLUMN {column}")
    [ann, *_] = names.of(conn, person=known.ann)
    assert set(ann) == {"id", "s", "level"}
    assert all(set(face) == {"id", "s"} for face in names.of(conn, grp=5))
    assert names.not_them(conn, known.ann) == []


def test_every_answer_shows_at_once_and_is_kept_encrypted(known):
    cookie = known.cookie()
    before = known.ask("GET", "/api/photos", cookie=cookie).getheader("ETag")
    cat = said(known, cookie, {"action": "name", "name": " Cat  Smith", "grp": 5})["person"]
    assert named(known, cookie) == {"Ann": 3, "Bob": 1, "Cat Smith": 2}
    assert listed(known, cookie, f"&person={cat}") == set(known.shas[3:5])
    assert known.ask("GET", "/api/photos", cookie=cookie, If_None_Match=before).status == 200
    held = (known.out / answers.FILE).read_bytes()
    assert not any(secret in held for secret in (b"Cat", known.shas[3].encode()))

    # One face is not them, and is somebody known, by a name in other letters.
    [one, two] = [face["id"] for face in faces(known, cookie, person=cat)["faces"]]
    said(known, cookie, {"action": "not", "person": cat, "faces": [one]})
    assert [face["id"] for face in faces(known, cookie, person=cat)["wrong"]] == [one]
    assert said(known, cookie, {"action": "name", "name": "ann", "faces": [one]}) == {"person": known.ann}
    said(known, cookie, {"action": "yes", "person": cat, "faces": [two]})
    said(known, cookie, {"action": "nobody", "grp": 7})
    assert page(known, cookie)["groups"] == []
    assert named(known, cookie) == {"Ann": 4, "Bob": 1, "Cat Smith": 1}
    # Two are one, with all that was matched to either.
    assert said(known, cookie, {"action": "rename", "person": known.ann, "name": "Bob"}) == {"person": known.bob}
    assert named(known, cookie) == {"Bob": 4, "Cat Smith": 1}
    said(known, cookie, {"action": "rename", "person": cat, "name": "Kat"})
    said(known, cookie, {"action": "forget", "person": known.bob})
    known.server.forget(idle=0)
    assert named(known, known.cookie()) == {"Kat": 1}


def test_what_was_answered_there_comes_home_and_the_server_forgets_it(known):
    cookie = known.cookie()
    cat = said(known, cookie, {"action": "name", "name": "Cat", "grp": 5})["person"]
    said(known, cookie, {"action": "rename", "person": cat, "name": "Kat"})
    said(known, cookie, {"action": "not", "person": known.ann, "photos": known.shas[:2]}, "/photos")
    there = page(known, cookie)
    home(known)
    here = page(known, cookie)
    assert named(known, cookie) == {"Ann": 1, "Bob": 1, "Kat": 2}
    assert [{**one, "id": 0} for one in there["people"]] == [{**one, "id": 0} for one in here["people"]]
    assert names.everybody(known.conn) == here["people"]
    assert max(one["id"] for one in here["people"]) < answers.THERE <= cat
    assert answers.read(known.out, known.key) == []

    # One given after home asked is still there after the next catalogue.
    writer = triage_api.writer(known.state)
    said(known, cookie, {"action": "forget", "person": known.bob})
    entries = answers.read(known.out, known.key)
    said(known, cookie, {"action": "nobody", "grp": 7})
    answers.bring(writer, known.conn, entries)
    writer.close()
    known.publish()
    assert named(known, cookie) == {"Ann": 1, "Kat": 2} and not any(g["grp"] == 7 for g in page(known, cookie)["groups"])
    assert [one["action"] for one in answers.read(known.out, known.key)] == ["nobody"]


def test_who_somebody_is_by_now_is_known_on_both_sides(known):
    """Home renames, joins and numbers people between one catalogue and the next."""
    cookie, conn = known.cookie(), known.conn
    writer = triage_api.writer(known.state)
    cat = said(known, cookie, {"action": "name", "name": "Cat", "grp": 5})["person"]
    answers.bring(writer, conn, answers.read(known.out, known.key))
    names.apply(writer, conn, {"action": "rename", "person": known.bob, "name": "Robert"})
    # The site has heard of none of it.
    said(known, cookie, {"action": "rename", "person": cat, "name": "Kat"})
    said(known, cookie, {"action": "name", "name": "bob", "grp": 7})
    known.publish()
    assert named(known, cookie) == {"Ann": 3, "Kat": 2, "Robert": 2}
    # A page still open has the number from before.
    said(known, cookie, {"action": "not", "person": cat, "photos": known.shas[3:4]}, "/photos")
    names.apply(writer, conn, {"action": "rename", "person": known.bob, "name": "Ann"})
    known.publish()  # nobody is matched here, so only what was said of Robert is Ann's
    said(known, cookie, {"action": "yes", "person": known.bob, "faces": [7]})
    writer.close()
    there = named(known, cookie)
    home(known)
    assert named(known, cookie) == there == {"Ann": 4, "Kat": 1}
    assert answers.read(known.out, known.key) == []


def test_an_answer_that_makes_no_sense_does_not_stop_the_site(known):
    cookie = known.cookie()
    said(known, cookie, {"action": "nobody", "grp": 7})
    [one] = answers.read(known.out, known.key)
    assert said(known, cookie, {"action": "undo", "of": one["id"]}, "/photos") == {}
    assert named(known, cookie) == {"Ann": 3, "Bob": 1}


def test_somebody_is_taken_off_photographs_and_can_be_put_back(known):
    cookie, shas = known.cookie(), known.shas
    who = said(known, cookie, {"photos": shas[1:4]}, "/in")
    assert [(one["name"], one["photos"]) for one in who["people"]] == [("Ann", 2), ("Bob", 1)]
    assert known.ask("GET", f"/f/{who['people'][0]['face']}", cookie=cookie).status == 200

    first = said(known, cookie, {"action": "not", "person": known.ann, "photos": shas[:1]}, "/photos")
    both = said(known, cookie, {"action": "not", "person": known.ann, "photos": shas[:4]}, "/photos")
    assert (first["photos"], both["photos"]) == (1, 2)
    assert listed(known, cookie, f"&person={known.ann}") == set() and listed(known, cookie, f"&person={known.bob}") == {shas[2]}
    assert len(listed(known, cookie)) == 30
    # Undoing one leaves the one before it.
    assert said(known, cookie, both["undo"], "/photos") == {}
    assert listed(known, cookie, f"&person={known.ann}") == set(shas[1:3])
    # Once home has had it, home undoes it.
    home(known)
    said(known, cookie, first["undo"], "/photos")
    home(known)
    assert listed(known, cookie, f"&person={known.ann}") == set(shas[:3])


def test_only_somebody_signed_in_asks_or_says_who_is_who(known):
    cookie = known.cookie()
    good = {"": {"action": "name", "name": "Cat", "grp": 5}, "/in": {"photos": known.shas[:1]},
            "/photos": {"action": "not", "person": known.ann, "photos": known.shas[:1]}}
    for route, payload in good.items():
        assert post(known, None, route, payload).status == 401
        assert post(known, cookie, route, payload, Origin="https://evil.test").status == 403
        assert post(known, cookie, route, [1]).status == 400
    for photos in ("all", ["x"], [1], None, known.full[:1]):
        for route in ("/in", "/photos"):
            assert post(known, cookie, route, {**good["/photos"], "photos": photos}).status == 400
    for route, wrong in (
        ("/photos", {"person": 99}), ("/photos", {"person": "1"}), ("/photos", {"action": "name"}),
        ("/photos", {"action": "undo"}), ("/photos", {"action": "undo", "of": [1]}),
        ("", {"action": "burn"}), ("", {"name": " "}), ("", {"grp": 99}), ("", {"action": "nobody", "grp": None}),
        ("", {"action": "yes", "person": known.ann}), ("", {"action": "yes", "person": known.ann, "faces": [99]}),
        ("", {"action": "forget", "person": 99}), ("", {"action": "rename", "person": known.ann, "name": 3}),
    ):
        assert post(known, cookie, route, {**good[route], **wrong}).status == 400, wrong
    assert not list(known.out.iterdir())
    known.server.out = None
    assert all(post(known, cookie, route, payload).status == 404 for route, payload in good.items())


def test_a_site_published_before_the_faces_were_sent_can_still_take_somebody_off(known, monkeypatch):
    old = "known (id INTEGER PRIMARY KEY, sha256 TEXT, spot INTEGER, person INTEGER, sure REAL, friend INTEGER, animal TEXT)"
    monkeypatch.setattr(publish, "_TABLES", [
        (old, "SELECT id, substr(sha256, 1, 16), NULL, person, sure, friend, animal FROM main.face WHERE person > 0")
        if table.startswith("known ") else (table, select)
        for table, select in publish._TABLES if not table.startswith("face_no ")])
    known.publish()
    cookie = known.cookie()
    assert page(known, cookie)["ready"] is False
    assert faces(known, cookie, person=known.ann) == {"faces": [], "wrong": []}
    assert known.ask("GET", "/f/1", cookie=cookie).status == 404
    assert post(known, cookie, "", {"action": "forget", "person": known.ann}).status == 400
    assert said(known, cookie, {"photos": known.shas[:1]}, "/in")["people"][0]["face"] is None
    done = said(known, cookie, {"action": "not", "person": known.ann, "photos": known.shas[:1]}, "/photos")
    assert done["photos"] == 1 and listed(known, cookie, f"&person={known.ann}") == set(known.shas[1:3])


def test_a_site_published_before_anybody_was_found_has_nobody(site):
    cookie = site.cookie()
    assert page(site, cookie)["ready"] is False
    assert said(site, cookie, {"photos": [site.sha]}, "/in")["people"] == []
    assert post(site, cookie, "/photos", {"action": "not", "person": 1, "photos": [site.sha]}).status == 400


def test_a_phone_s_key_is_its_own_for_each_account_and_always_the_same(site):
    them = accounts.Account("ab" * 8, "Them", [1], False, "2026-12-30")
    accounts.save(site.out, site.key, them, "kavu-mote-sipa-ruba")
    told = lambda cookie: json.loads(site.ask("GET", "/api/key", cookie=cookie).body)  # noqa: E731
    owners, theirs = told(site.cookie()), told(site.cookie("kavu-mote-sipa-ruba"))
    assert (owners["who"], theirs["who"]) == ("", them.id)
    assert owners == told(site.cookie()) and len({owners["key"], theirs["key"], site.key.hex()}) == 3
    assert len(bytes.fromhex(owners["key"])) == 32
    answer = site.ask("GET", "/api/key", cookie=site.cookie())
    assert answer.getheader("Cache-Control") == "private, no-store"
    assert site.ask("GET", "/api/key").status == 401
