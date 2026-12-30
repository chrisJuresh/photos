"""The hosted site: that nothing is seen without the password, and what is seen with it.

Every server here is on port 0 over a library published from a synthetic one.
"""

from __future__ import annotations

import gzip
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

from photolib import db, hosted, publish, sealed, taken_out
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

    def cookie(self) -> str:
        return re.match(rf"{hosted.COOKIE}=([^;]+);", self.sign_in().getheader("Set-Cookie"))[1]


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
        "/api/pictures", "/api/mark", "/api/accounts", "/api/accounts/count?person=1",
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


def test_a_session_that_ran_out_leaves_no_picture_in_the_browser(site):
    assert site.ask("GET", "/login").getheader("Clear-Site-Data") == '"cache"'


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
