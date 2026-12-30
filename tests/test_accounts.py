"""The accounts of the hosted site: that each sees the photographs of its people and nothing else.

The servers and the library are those of `test_hosted`, with faces in it.
"""

from __future__ import annotations

import http.client
import json
import os
import sqlite3
import time

import pytest
from client_js import ROOT, call, needs_node
from test_hosted import ORIGIN, OTHER, PASSWORD, Site

from photolib import accounts, answers, browse, db, hosted, publish, sealed, triage_api

THEIRS = "kavu-mote-sipa-ruba"
ANOTHER = "bilo-fane-duke-woma"


@pytest.fixture
def site(tmp_path, monkeypatch):
    monkeypatch.setattr(sealed, "SCRYPT", {"n": 2**4, "r": 8, "p": 1})
    made = Site(tmp_path)
    shas = [row[1] for row in made.rows]
    conn = sqlite3.connect(made.catalog, isolation_level=None)
    conn.execute("ATTACH ? AS state", (str(made.state),))
    made.ann, made.bob, made.eve = (conn.execute(
        "INSERT INTO state.person (name, created_at) VALUES (?, 'now')", (name,)).lastrowid for name in ("Ann", "Bob", "Eve"))
    conn.executemany(
        "INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, person, sure)"
        " VALUES (?, ?, .1, .1, .1, .1, 1, 20, x'0102', x'0304', ?, ?)", [
            (shas[0], 1, made.ann, .6), (shas[1], 1, made.ann, .6), (shas[1], 2, made.eve, .6),
            (shas[2], 1, made.ann, .3),  # hardly her
            (shas[3], 1, made.bob, .6), (shas[4], 1, made.eve, .6)])
    conn.close()
    made.short = [sha[: publish.SHORT] for sha in shas]
    for sha in made.short:
        for edge in ("160", "384", "full"):
            name = sealed.picture_name(made.key, sha, edge)
            (made.data / name).parent.mkdir(parents=True, exist_ok=True)
            (made.data / name).write_bytes(sealed.seal(made.key, name, f"{edge} of {sha}".encode()))
    made.publish()
    made.owner = made.cookie()
    yield made
    made.server.shutdown()
    made.server.server_close()


def change(site, cookie=None, **asked):
    return site.ask("POST", "/api/accounts", cookie=cookie or site.owner, body=json.dumps(asked).encode(),
                    Origin=ORIGIN, Content_Type="application/json")


def add(site, *people, name="For them", unsure=False, password=THEIRS, **more):
    answer = change(site, action="save", name=name, people=list(people), unsure=unsure, password=password, **more)
    assert answer.status == 200, answer.body
    return json.loads(answer.body)["accounts"][-1]


def enter(site, password=THEIRS) -> str:
    answer = site.sign_in(password)
    assert (answer.status, answer.getheader("Location")) == (303, "/")
    return answer.getheader("Set-Cookie").split(";")[0].partition("=")[2]


def told(site, cookie, path):
    answer = site.ask("GET", path, cookie=cookie, **{hosted.WHO: "1"})
    assert answer.status == 200, (path, answer.body)
    return json.loads(answer.body)


def seen(site, cookie, query="") -> set[str]:
    return {photo["s"] for photo in told(site, cookie, f"/api/photos?limit=1000{query}")["photos"]}


def test_an_account_sees_the_photographs_of_its_people_and_no_other(site):
    account = add(site, site.ann)
    assert account["photos"] == 2
    cookie = enter(site)
    mine, others = site.short[:2], site.short[2:]
    assert seen(site, cookie) == set(mine)
    stacked = told(site, cookie, "/api/photos?limit=1000&stack=on")
    assert {one["s"] for photo in stacked["photos"] for one in photo.get("m", [photo])} == set(mine)
    assert told(site, cookie, "/api/pictures")["photos"] and set(told(site, cookie, "/api/pictures")["photos"]) == set(mine)
    assert told(site, cookie, "/api/facets")["total"] == 2
    for sha in mine:
        assert site.ask("GET", f"/p/384/{sha}", cookie=cookie).body == f"384 of {sha}".encode()
        assert site.ask("GET", f"/p/full/{sha}", cookie=cookie).status == 200
    for sha in others:
        for edge in ("160", "384", "full"):
            assert site.ask("GET", f"/p/{edge}/{sha}", cookie=cookie).status == 404
        for path in (f"/cards/{mine[0]},{sha}", f"/many/384/{mine[0]},{sha}", f"/many/full/{sha}"):
            answer = site.ask("GET", path, cookie=cookie)
            assert sha.encode() not in answer.body and answer.body.endswith(b"\0\0\0\0")
            assert "no-store" in answer.getheader("Cache-Control")
    # The same requests by the owner, so that it is the account that made the difference.
    assert seen(site, site.owner) == set(site.short)
    assert site.ask("GET", f"/p/384/{others[0]}", cookie=site.owner).status == 200


def test_the_app_is_for_the_owner(site):
    add(site, site.ann)
    cookie = enter(site)
    assert site.ask("GET", "/app/latest", cookie=site.owner).status == 404
    assert "app" not in told(site, site.owner, "/api/pictures")
    for unreadable in (b"", sealed.seal(sealed.new_key(), "app", b"\0\0\0\x02PK")):
        (site.data / "app").write_bytes(unreadable)
        assert site.ask("GET", "/app/latest", cookie=site.owner).status == 404
        assert "app" not in told(site, site.owner, "/api/pictures")
    (site.data / "app").write_bytes(sealed.seal(site.key, "app", b"\0\0\0\x03PK and so on"))
    # Where versions 3 to 5 look by themselves, and would have Android ask about it over whatever is on the screen.
    assert site.ask("GET", "/app", cookie=site.owner).status == 404
    answer = site.ask("GET", "/app/latest", cookie=site.owner)
    assert (answer.status, answer.body) == (200, b"PK and so on")
    assert answer.getheader("Content-Type") == "application/vnd.android.package-archive"
    assert answer.getheader("Content-Disposition") == 'attachment; filename="photos-3.apk"'
    assert "no-store" in answer.getheader("Cache-Control")
    assert told(site, site.owner, "/api/pictures")["app"] == {"version": 3, "bytes": 12}
    assert told(site, site.owner, "/api/mark")["app"] == 3
    assert site.ask("GET", "/app/latest").status == 401  # and not the sign-in page, which was once saved as the app
    assert site.ask("GET", "/app/latest", cookie=cookie).status == 403
    assert "app" not in told(site, cookie, "/api/pictures")
    assert "app" not in json.loads(site.ask("GET", "/api/mark", cookie=cookie, X_Who="1").body)


def test_it_is_not_told_who_else_is_in_them(site):
    add(site, site.ann)
    cookie = enter(site)
    facets = site.ask("GET", "/api/facets", cookie=cookie).body
    assert b"Ann" in facets and b"Eve" not in facets and b"Bob" not in facets
    assert seen(site, cookie, f"&person={site.eve}") == set()


def test_the_people_of_an_account_are_any_of_them(site):
    add(site, site.ann, site.bob)
    assert seen(site, enter(site)) == {*site.short[:2], site.short[3]}


def test_the_less_sure_ones_are_only_there_if_asked_for(site):
    assert told(site, site.owner, f"/api/accounts/count?person={site.ann}") == {"sure": 2, "all": 3}
    assert add(site, site.ann, unsure=True)["photos"] == 3
    assert seen(site, enter(site)) == set(site.short[:3])


def test_an_account_changes_nothing_and_does_not_see_the_accounts(site):
    account = add(site, site.ann)
    cookie = enter(site)
    page = site.ask("GET", "/", cookie=cookie)
    assert b'data-hosted=""' in page.body and b'data-hosted="out"' not in page.body
    assert site.ask("GET", "/accounts", cookie=cookie).getheader("Location") == "/"
    for path in ("/api/accounts", f"/api/accounts/count?person={site.bob}"):
        assert site.ask("GET", path, cookie=cookie).status == 403
    assert change(site, cookie, action="save", id=account["id"], name="x", people=[site.eve], unsure=True).status == 403
    assert change(site, cookie, action="remove", id=account["id"]).status == 403
    taken = site.ask("POST", "/api/take-out", cookie=cookie, body=json.dumps({"photos": site.short[:1], "out": True}).encode(),
                     Origin=ORIGIN, Content_Type="application/json")
    assert taken.status == 403
    assert site.short[0] in seen(site, site.owner)
    assert set(hosted.OWNERS) == {
        "/api/take-out", "/api/accounts", "/api/people", "/api/people/in", "/api/people/photos"}  # whatever else can be sent is the owner's too


def test_what_the_owner_takes_out_an_account_no_longer_sees(site):
    add(site, site.ann)
    cookie = enter(site)
    site.ask("POST", "/api/take-out", cookie=site.owner, body=json.dumps({"photos": site.short[:1], "out": True}).encode(),
             Origin=ORIGIN, Content_Type="application/json")
    assert seen(site, cookie) == {site.short[1]} == seen(site, cookie, "&kind=image,raw_image,video,out")
    assert site.ask("GET", f"/p/384/{site.short[0]}", cookie=cookie).status == 404


def test_other_people_are_seen_at_once_and_a_phone_can_tell(site):
    account = add(site, site.ann)
    cookie = enter(site)
    before = told(site, cookie, "/api/mark")
    change(site, action="save", id=account["id"], name="For Bob", people=[site.bob], unsure=False)
    assert seen(site, cookie) == {site.short[3]}
    after = told(site, cookie, "/api/mark")
    assert after["mark"] != before["mark"] and after["who"] == before["who"] == account["id"]
    owners = told(site, site.owner, "/api/mark")
    assert owners["who"] == "" and owners["build"] != after["build"] and owners["mark"] != after["mark"]


def test_a_browser_never_takes_the_owners_page_for_its_own(site):
    add(site, site.ann)
    tag = site.ask("GET", "/", cookie=site.owner).getheader("ETag")
    assert site.ask("GET", "/", cookie=site.owner, If_None_Match=tag).status == 304
    assert site.ask("GET", "/", cookie=enter(site), If_None_Match=tag).status == 200


def test_a_new_password_or_none_signs_them_out_and_nobody_else(site):
    account, _ = add(site, site.ann), add(site, site.bob, password=ANOTHER)
    cookie, bobs = enter(site), enter(site, ANOTHER)
    change(site, action="save", id=account["id"], name="x", people=[site.ann], unsure=False, password="gipo-nake-tula-vowe")
    assert site.ask("GET", "/api/photos", cookie=cookie).status == 401
    assert site.sign_in(THEIRS).status == 403
    cookie = enter(site, "gipo-nake-tula-vowe")
    change(site, action="remove", id=account["id"])
    assert site.ask("GET", "/api/photos", cookie=cookie).status == 401
    assert site.ask("GET", f"/p/384/{site.short[0]}", cookie=cookie).status == 401
    assert site.sign_in("gipo-nake-tula-vowe").status == 403
    assert seen(site, bobs) == {site.short[3]} and seen(site, site.owner)


def test_a_new_password_for_the_owner_leaves_the_accounts_as_they_are(site):
    add(site, site.ann)
    site.set_password("another long password")
    assert seen(site, enter(site)) == set(site.short[:2])
    assert site.ask("GET", "/api/photos", cookie=site.owner).status == 401


def test_every_account_has_a_password_of_its_own(site):
    account = add(site, site.ann)
    asked = {"action": "save", "name": "x", "people": [site.bob], "unsure": False}
    for password in (THEIRS, PASSWORD):
        answer = change(site, **asked, password=password)
        assert (answer.status, answer.body) == (409, b'{"error":"password"}')
    for password in ("short", "x" * 40, 5, None, "a" * 2000):
        assert change(site, **asked, password=password).status == 400
    assert len(told(site, site.owner, "/api/accounts")["accounts"]) == 1
    # Its own again is no clash.
    assert change(site, **{**asked, "id": account["id"]}, password=THEIRS).status == 200


@pytest.mark.parametrize("wrong", [
    {"people": []}, {"people": [999]}, {"people": ["1"]}, {"people": [True]}, {"people": None}, {"name": " "}, {"name": "x" * 61},
    {"unsure": 1}, {"action": "own"}, {"id": "nobody"}, {"id": ["x"]}])
def test_a_strange_account_is_refused(site, wrong):
    asked = {"action": "save", "name": "x", "people": [site.ann], "unsure": False, "password": THEIRS, **wrong}
    answer = change(site, **asked)
    assert (answer.status, json.loads(answer.body)["error"]) == (400, next(iter(wrong)))
    assert told(site, site.owner, "/api/accounts")["accounts"] == []


def test_only_the_site_itself_can_change_them(site):
    body = json.dumps({"action": "save", "name": "x", "people": [site.ann], "unsure": False, "password": THEIRS}).encode()
    for origin in ("https://evil.test", None):
        sent = {"Content_Type": "application/json", **({"Origin": origin} if origin else {})}
        assert site.ask("POST", "/api/accounts", cookie=site.owner, body=body, **sent).status == 403
    assert site.ask("POST", "/api/accounts", body=body, Origin=ORIGIN, Content_Type="application/json").status == 401


def test_the_servers_disk_says_nothing_of_them(site):
    account = add(site, site.ann, name="Somebody dear")
    enter(site)
    for path in (path for root in (site.out, site.sessions) for path in root.rglob("*") if path.is_file()):
        held = path.read_bytes()
        for secret in (THEIRS.encode(), b"Somebody", b"Ann", site.key, site.key.hex().encode()):
            assert secret not in held
    assert account["name"] == "Somebody dear"


def test_editing_the_files_makes_nobody_the_owner(site):
    add(site, site.ann)
    account = add(site, site.bob, password=ANOTHER)
    cookie = enter(site)
    path = site.sessions / sealed.Sessions._named(cookie)
    held = json.loads(path.read_bytes())
    for who in ("", account["id"], "nobody", 5, None):
        path.write_text(json.dumps({**held, "who": who}))
        assert site.ask("GET", "/api/photos", cookie=cookie).status == 401
    path.write_text(json.dumps({name: value for name, value in held.items() if name != "who"}))
    assert site.ask("GET", "/api/photos", cookie=cookie).status == 401
    # Nor does giving one account what another may see.
    path.write_text(json.dumps(held))
    book = json.loads((site.out / accounts.FILE).read_bytes())
    first, second = book["accounts"].values()
    first["about"] = second["about"]
    (site.out / accounts.FILE).write_text(json.dumps(book))
    assert site.ask("GET", "/api/photos", cookie=cookie).status == 401
    assert site.sign_in(THEIRS).status == 403


def test_people_down_one_connection_each_get_their_own(site):
    """As the tunnel sends them."""
    add(site, site.ann)
    cookie = enter(site)
    conn = http.client.HTTPConnection("127.0.0.1", site.server.server_address[1], timeout=20)
    for who, many in ((site.owner, 30), (cookie, 2), (site.owner, 30), (cookie, 2)):
        conn.request("GET", "/api/photos?limit=1000", headers={"Host": "gallery.test", "Cookie": f"{hosted.COOKIE}={who}"})
        assert len(json.loads(conn.getresponse().read())["photos"]) == many
        conn.request("GET", f"/p/384/{site.short[9]}", headers={"Host": "gallery.test", "Cookie": f"{hosted.COOKIE}={who}"})
        answer = conn.getresponse()
        answer.read()
        assert answer.status == (200 if who == site.owner else 404)
    conn.close()


def test_a_library_where_nobody_was_named_shows_an_account_nothing(site, monkeypatch):
    add(site, site.ann)
    cookie = enter(site)
    monkeypatch.setattr(publish, "_TABLES", [one for one in publish._TABLES if one[0].split()[0] not in ("known", "person")])
    site.publish()
    assert seen(site, cookie) == set()
    assert site.ask("GET", f"/p/384/{site.short[0]}", cookie=cookie).status == 404


def test_what_is_published_later_is_not_seen_before_somebody_has_thought_about_it(site):
    conn = sqlite3.connect(site.catalog)
    conn.execute("ATTACH ? AS state", (str(site.state),))
    opened = hosted.open_catalog(publish.catalogue(conn))
    conn.close()
    opened.execute("PRAGMA query_only = OFF")
    opened.execute("CREATE TABLE main.diary (sha256 TEXT, words TEXT)")
    opened.execute("INSERT INTO diary VALUES (?, 'private')", (site.short[0],))
    assert accounts.only(opened, accounts.Account("a", "x", (site.ann,), False, "")) == set(site.short[:2])
    assert not opened.execute("SELECT 1 FROM sqlite_master WHERE name = 'diary'").fetchone()
    assert opened.execute("SELECT count(*) FROM origin").fetchone()[0] == 0
    assert b"Eve" not in opened.serialize()
    with pytest.raises(sqlite3.OperationalError):
        opened.execute("DELETE FROM photo")


def test_what_it_is_told_does_not_hint_at_the_others(site):
    conn = sqlite3.connect(site.catalog)
    conn.executemany("INSERT OR REPLACE INTO stack (level, sha256, stack, score) VALUES (?, ?, ?, 1)", [
        (browse.DEFAULT_LEVEL, site.rows[at][1], site.rows[9][1]) for at in (0, 1, 9)])
    conn.execute("INSERT INTO near_dup (sha256, group_id) VALUES (?, 'g')", (site.rows[0][1],))
    conn.commit()
    conn.close()
    site.publish()
    add(site, site.ann, unsure=True)
    cookie = enter(site)
    listed = told(site, cookie, "/api/photos?limit=1000&stack=on")
    # The three of hers: two that are still one stack, by another name, and one alone.
    assert sorted(photo["n"] for photo in listed["photos"]) == [1, 2]
    assert not {photo["k"] for photo in listed["photos"]} & set(site.short)
    plain = told(site, cookie, "/api/photos?limit=1000")["photos"]
    assert [photo["id"] for photo in plain] == [3, 2, 1]
    assert seen(site, cookie, "&dup=dup") == set()
    everything = json.dumps([listed, plain, told(site, cookie, "/api/facets")])
    assert not any(sha in everything for sha in site.short[3:])


def test_it_cannot_tell_that_something_else_changed(site):
    add(site, site.ann)
    cookie = enter(site)

    def take(sha, out):
        answer = site.ask("POST", "/api/take-out", cookie=site.owner, body=json.dumps({"photos": [sha], "out": out}).encode(),
                          Origin=ORIGIN, Content_Type="application/json")
        assert answer.status == 204
        return told(site, cookie, "/api/mark")["mark"]

    before = told(site, cookie, "/api/mark")["mark"]
    assert take(site.short[9], True) == before
    assert take(site.short[0], True) != before


def test_guessing_the_owners_password_is_not_started_again_by_signing_in(site):
    add(site, site.ann)
    for _ in range(hosted.TRIES - 1):
        site.sign_in("wrong wrong wrong")
    enter(site)
    assert site.sign_in("wrong wrong wrong").status == 403
    assert site.sign_in(PASSWORD).status == 429


def test_an_accounts_password_never_becomes_the_owners(site):
    add(site, site.ann)
    site.set_password(THEIRS)
    assert seen(site, enter(site)) == set(site.short[:2])


def test_a_phone_that_does_not_mind_whose_it_is_gets_no_answer(site):
    """`sw.js` of before there were accounts takes a 404 to mean that it is to go."""
    add(site, site.ann)
    cookie = enter(site)
    assert site.ask("GET", "/api/mark", cookie=cookie).status == 404
    assert site.ask("GET", "/api/mark", cookie=site.owner).status == 200


def test_there_is_only_room_for_so_many(site, monkeypatch):
    monkeypatch.setattr(accounts, "MAX_ACCOUNTS", 1)
    add(site, site.ann)
    answer = change(site, action="save", name="x", people=[site.bob], unsure=False, password=ANOTHER)
    assert (answer.status, answer.body) == (409, b'{"error":"full"}')


def test_the_client_asks_by_the_name_the_server_knows():
    assert f'WHO = "{hosted.WHO}"' in (ROOT / "ui/src/lib/kept.js").read_text("utf-8")


@needs_node
def test_a_suggested_password_is_one_the_server_takes():
    module = "ui/src/accounts/accounts.js"
    first, second = call(module, "suggest"), call(module, "suggest")
    assert first != second
    for password in (first, second):
        assert len(password) == 24
    people = [{"id": 1, "name": "Ann"}, {"id": 2, "name": "Bob"}, {"id": 3, "name": "Eve"}]
    assert [call(module, "namesOf", ids, people) for ids in ([], [2], [1, 2], [3, 2, 1], [9])] == [
        "", "Bob", "Ann and Bob", "Ann, Bob and Eve", ""]


# --- the owner looking as an account does ------------------------------------------


def test_the_owner_sees_exactly_what_an_account_does_and_stays_signed_in(site):
    account, bobs = add(site, site.ann, name='Ann "A" <b>'), add(site, site.bob, password=ANOTHER)
    cookie, root = enter(site), f"/as/{account['id']}"
    page = site.ask("GET", f"{root}/", cookie=site.owner)
    assert b'data-hosted="" data-as="Ann &quot;A&quot; &lt;b&gt;"' in page.body and b'data-hosted="out"' not in page.body
    # Its code comes from there as well, and not from the page that a phone keeps.
    for code in ("bundle.js", "bundle.css"):
        assert f'"{root}/{code}"'.encode() in page.body and f'"/{code}"'.encode() not in page.body
    mine, others = site.short[:2], site.short[2:]
    same = ["/bundle.js", "/bundle.css", "/cards.js", "/api/photos?limit=1000", "/api/photos?limit=1000&stack=on", "/api/facets", "/api/day?day=2024-01-01",
            f"/api/photos?person={site.eve}", "/api/photos?limit=1000&kind=image,raw_image,video,out",
            *(f"/p/{edge}/{sha}" for sha in site.short[:5] for edge in ("160", "384", "full")),
            f"/cards/{','.join(site.short[:5])}", f"/many/384/{','.join(site.short[:5])}"]
    for path in same:
        theirs, shown = site.ask("GET", path, cookie=cookie), site.ask("GET", root + path, cookie=site.owner)
        assert (shown.status, shown.body) == (theirs.status, theirs.body), path
        assert shown.getheader("Cache-Control") == theirs.getheader("Cache-Control")
        assert shown.getheader("Set-Cookie") is None
    assert {one["s"] for one in told(site, site.owner, f"{root}/api/photos?limit=1000")["photos"]} == set(mine)
    assert site.ask("GET", f"{root}/p/384/{others[0]}", cookie=site.owner).status == 404
    assert {one["s"] for one in told(site, site.owner, f"/as/{bobs['id']}/api/photos?limit=1000")["photos"]} == {site.short[3]}
    # One after another down one connection, and the owner is still the owner.
    assert seen(site, site.owner) == set(site.short)
    assert told(site, site.owner, "/api/mark")["who"] == ""
    assert len(told(site, site.owner, "/api/accounts")["accounts"][1]["devices"]) == 0  # nobody was signed in for it


def test_nobody_else_looks_as_anybody(site):
    account, bobs = add(site, site.ann), add(site, site.bob, password=ANOTHER)
    cookie = enter(site)
    for who in (account["id"], bobs["id"], "0" * 16):  # their own, another's and one that is not there: all the same
        for path in ("/", "/api/photos", "/api/facets", f"/p/384/{site.short[3]}", f"/p/384/{site.short[0]}",
                     f"/cards/{site.short[3]}", f"/many/384/{site.short[3]}", "/api/accounts", "/x"):
            answer = site.ask("GET", f"/as/{who}{path}", cookie=cookie)
            assert (answer.status, answer.body) == (403, b'{"error":"account"}'), path
            answer = site.ask("GET", f"/as/{who}{path}")
            assert answer.status == (303 if path == "/" else 401)
            assert answer.getheader("Location") == ("/login" if path == "/" else None)
        for path in (f"/as/{who}", f"/as/{who}/../{bobs['id']}/", f"//as/{who}/", f"/as/{who}%2F", f"/AS/{who}/"):
            assert site.ask("GET", path, cookie=cookie).status in (403, 404), path
    assert seen(site, cookie) == set(site.short[:2])


def test_there_is_nothing_of_the_owners_where_they_look_as_an_account(site):
    account = add(site, site.ann)
    root = f"/as/{account['id']}"
    for path in ("/people", "/accounts", "/app/latest", "/api/app", "/api/accounts", f"/api/accounts/count?person={site.bob}", "/api/people",
                 f"/api/people/faces?person={site.ann}", "/f/1", "/api/key", "/api/mark", "/api/pictures", "/api/here",
                 "/login", "/sw.js", f"{root}/", f"{root}/api/photos"):
        assert site.ask("GET", root + path, cookie=site.owner).status == 404, path
    for path in (*hosted.OWNERS, "/login", "/logout"):  # so that nothing pressed there is done by the owner
        answer = site.ask("POST", root + path, cookie=site.owner, body=json.dumps({"photos": site.short[:1], "out": True}).encode(),
                          Origin=ORIGIN, Content_Type="application/json")
        assert answer.status == 404, path
    assert seen(site, site.owner) == set(site.short)


def test_the_app_is_had_by_a_link_for_a_while(site, monkeypatch):
    assert site.ask("GET", "/api/app", cookie=site.owner).status == 404  # there is none
    (site.data / "app").write_bytes(sealed.seal(site.key, "app", b"\0\0\0\x03PK and so on"))
    add(site, site.ann)
    assert site.ask("GET", "/api/app").status == 401
    assert site.ask("GET", "/api/app", cookie=enter(site)).status == 403
    given = told(site, site.owner, "/api/app")
    assert given["outside"] == OTHER and given["path"] != told(site, site.owner, "/api/app")["path"]
    answer = site.ask("GET", given["path"])
    assert (answer.status, answer.body) == (200, b"PK and so on")
    assert answer.getheader("Content-Disposition") == 'attachment; filename="photos-3.apk"'
    assert "no-store" in answer.getheader("Cache-Control")
    plain = site.ask("GET", given["path"], X_Forwarded_Proto="http")
    assert (plain.status, plain.getheader("Location")) == (303, ORIGIN + given["path"])
    assert site.ask("GET", given["path"][:-1] + ("A" if given["path"][-1] != "A" else "B")).status == 404
    for _ in range(20):
        told(site, site.owner, "/api/app")
    assert len(site.server.links) == 10 and site.ask("GET", given["path"]).status == 404
    last = told(site, site.owner, "/api/app")["path"]
    now = time.monotonic()
    monkeypatch.setattr(hosted.time, "monotonic", lambda: now + hosted.LINK_SECONDS + 1)
    assert site.ask("GET", last).status == 404


def test_an_account_that_was_changed_or_removed_is_seen_as_it_is_now(site):
    account = add(site, site.ann)
    root = f"/as/{account['id']}"
    tag = site.ask("GET", f"{root}/", cookie=site.owner).getheader("ETag")
    assert site.ask("GET", f"{root}/", cookie=site.owner, If_None_Match=tag).status == 304
    change(site, action="save", id=account["id"], name="Bob", people=[site.bob], unsure=False)
    assert b'data-as="Bob"' in site.ask("GET", f"{root}/", cookie=site.owner, If_None_Match=tag).body
    assert {one["s"] for one in told(site, site.owner, f"{root}/api/photos?limit=1000")["photos"]} == {site.short[3]}
    change(site, action="remove", id=account["id"])
    assert site.ask("GET", f"{root}/", cookie=site.owner).getheader("Location") == "/accounts"
    for path in ("/api/photos", f"/p/384/{site.short[3]}"):
        assert site.ask("GET", root + path, cookie=site.owner).status == 404


@needs_node
def test_the_page_asks_where_it_is_looked_at():
    module = "ui/src/lib/viewing.js"
    assert call(module, "rootOf", "/as/0123456789abcdef/") == "/as/0123456789abcdef"
    for path in ("/", "/accounts", "/as/", "/as/0123456789abcdef", "/as/0123456789ABCDEF/", "/x/as/0123456789abcdef/"):
        assert call(module, "rootOf", path) == ""


# --- who is who, which the owner says on the site too ----------------------------


def say(site, path="/api/people", cookie=None, **asked):
    return site.ask("POST", path, cookie=cookie or site.owner, body=json.dumps(asked).encode(),
                    Origin=ORIGIN, Content_Type="application/json")


def test_the_people_page_is_the_owners_alone(site):
    add(site, site.ann)
    cookie = enter(site)
    faces = told(site, site.owner, f"/api/people/faces?person={site.ann}")["faces"]
    assert faces and told(site, site.owner, "/api/people")["people"]
    assert site.ask("GET", "/people", cookie=cookie).getheader("Location") == "/"
    for path in ("/api/people", f"/api/people/faces?person={site.ann}", *(f"/f/{number}" for number in range(1, 7))):
        answer = site.ask("GET", path, cookie=cookie)
        assert (answer.status, json.loads(answer.body)) == (403, {"error": "account"}), path
    mark = told(site, cookie, "/api/mark")["mark"]
    for path, asked in (
        ("/api/people", {"action": "rename", "person": site.eve, "name": "Ann"}),
        ("/api/people/in", {"photos": site.short[:2]}),
        ("/api/people/photos", {"action": "not", "person": site.ann, "photos": site.short[:1]}),
    ):
        assert say(site, path, cookie, **asked).status == 403
    assert told(site, cookie, "/api/mark")["mark"] == mark and not (site.out / "names").exists()


def test_one_the_owner_says_is_not_them_is_gone_from_the_account_at_once(site):
    add(site, site.ann)
    cookie = enter(site)
    assert say(site, "/api/people/photos", action="not", person=site.ann, photos=site.short[:1]).status == 200
    assert seen(site, cookie) == {site.short[1]}
    assert site.ask("GET", f"/p/384/{site.short[0]}", cookie=cookie).status == 404


def test_an_account_follows_two_people_who_turn_out_to_be_one(site):
    add(site, site.bob)
    cookie = enter(site)
    assert say(site, action="rename", person=site.bob, name="Eve").status == 200
    assert seen(site, cookie) == {site.short[1], site.short[3], site.short[4]}  # who is Eve now
    listed = told(site, site.owner, "/api/accounts")["accounts"][0]
    assert (listed["people"], listed["photos"]) == ([site.eve], 3)


def test_somebody_first_named_on_the_site_is_the_same_once_home_knows_them(site):
    conn = sqlite3.connect(site.catalog, isolation_level=None)
    sha, = conn.execute("SELECT sha256 FROM file WHERE sha256 LIKE ?", (f"{site.short[5]}%",)).fetchone()
    conn.execute("INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, friend, grp)"
                 " VALUES (?, 1, .1, .1, .1, .1, 1, 20, x'0102', x'0304', 1, 7)", (sha,))
    site.publish()
    there = json.loads(say(site, action="name", grp=7, name="Dan").body)["person"]
    assert there >= answers.THERE
    add(site, there)
    cookie = enter(site)
    assert seen(site, cookie) == {site.short[5]}

    writer = triage_api.writer(site.state)
    reader = db.connect(site.catalog, site.state, read_only=True)
    assert answers.bring(writer, reader, answers.read(site.out, site.key)) == 1
    for conn_ in (writer, reader, conn):
        conn_.close()
    site.publish()
    assert seen(site, cookie) == {site.short[5]}
    dan, = told(site, site.owner, "/api/accounts")["accounts"][0]["people"]
    assert dan < answers.THERE


# --- signing somebody out from elsewhere ---------------------------------------

PIXEL = "Mozilla/5.0 (Linux; Android 16; Pixel 8 Build/BP1A; wv) AppleWebKit/537.36 Version/4.0 Chrome/143.0 Mobile Safari/537.36"
LAPTOP = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36"


def enter_on(site, agent, password=THEIRS) -> str:
    answer = site.ask("POST", "/login", body=f"password={password.replace(' ', '+')}".encode(), Origin=ORIGIN,
                      Content_Type="application/x-www-form-urlencoded", User_Agent=agent)
    assert answer.status == 303
    return answer.getheader("Set-Cookie").split(";")[0].partition("=")[2]


def status(site, cookie, path="/api/here"):
    return site.ask("GET", path, cookie=cookie).status


def test_one_device_is_signed_out_and_no_other(site):
    add(site, site.ann)
    phone, laptop = enter_on(site, PIXEL), enter_on(site, LAPTOP)
    account = told(site, site.owner, "/api/accounts")["accounts"][0]
    assert {one["device"] for one in account["devices"]} == {"App on Pixel 8", "Chrome on Windows"}
    assert not any(one["here"] for one in account["devices"])
    lost = next(one for one in account["devices"] if "Pixel" in one["device"])
    assert status(site, phone) == status(site, laptop) == 204
    answer = change(site, action="sign-out", session=lost["id"])
    assert [one["device"] for one in json.loads(answer.body)["accounts"][0]["devices"]] == ["Chrome on Windows"]
    for path in ("/api/here", "/api/mark", "/api/key", "/api/photos", f"/p/160/{site.short[0]}"):
        assert status(site, phone, path) == 401
    assert status(site, laptop) == status(site, site.owner) == 204


def test_an_account_is_signed_out_everywhere_and_can_come_back(site):
    account, other = add(site, site.ann), add(site, site.bob, name="Another", password=ANOTHER)
    theirs, another = [enter(site), enter(site)], enter(site, ANOTHER)
    listed = json.loads(change(site, action="sign-out", id=account["id"]).body)
    assert [one["devices"] for one in listed["accounts"] if one["id"] == account["id"]] == [[]]
    assert [status(site, cookie) for cookie in theirs] == [401, 401]
    assert status(site, another) == status(site, site.owner) == 204 and other["devices"] == []
    assert status(site, enter(site)) == 204


def test_the_owner_signs_out_their_other_devices_but_not_this_one(site):
    add(site, site.ann)
    phone, theirs = enter_on(site, PIXEL, PASSWORD), enter(site)
    mine = told(site, site.owner, "/api/accounts")["devices"]
    assert len(mine) == 2 and [one["here"] for one in mine if one["device"] == "App on Pixel 8"] == [False]
    listed = json.loads(change(site, action="sign-out").body)
    assert [one["here"] for one in listed["devices"]] == [True]
    assert (status(site, phone), status(site, site.owner), status(site, theirs)) == (401, 204, 204)


def test_nobody_but_the_owner_sees_or_ends_a_session(site):
    account = add(site, site.ann)
    cookie = enter(site)
    mine = told(site, site.owner, "/api/accounts")["devices"][0]["id"]
    for asked in ({}, {"session": mine}, {"id": account["id"]}):
        assert change(site, cookie, action="sign-out", **asked).status == 403
        assert change(site, "A" * 43, action="sign-out", **asked).status == 401
    assert status(site, cookie, "/api/accounts") == 403
    assert status(site, None) == 401
    for bad in ("", "../key", "A" * 64, 5, [mine], mine + "0", mine + "\n"):
        assert change(site, action="sign-out", session=bad).status == 400
    assert change(site, action="sign-out", id="nobody").status == 400
    assert status(site, site.owner) == status(site, cookie) == 204


def test_what_a_signed_out_device_was_still_sending_is_not_done(site):
    phone = site.cookie()
    body = json.dumps({"action": "save", "name": "Mine", "people": [site.ann], "unsure": False, "password": THEIRS}).encode()
    conn = http.client.HTTPConnection("127.0.0.1", site.server.server_address[1], timeout=20)
    conn.putrequest("POST", "/api/accounts", skip_host=True)
    for name, value in {"Host": "gallery.test", "Origin": ORIGIN, "Content-Type": "application/json",
                        "Content-Length": str(len(body)), "Cookie": f"{hosted.COOKIE}={phone}"}.items():
        conn.putheader(name, value)
    conn.endheaders(body[:20])
    time.sleep(.5)
    assert change(site, action="sign-out").status == 200
    conn.send(body[20:])
    assert conn.getresponse().status == 401
    conn.close()
    assert told(site, site.owner, "/api/accounts")["accounts"] == []


def test_a_session_that_a_new_password_ended_is_not_listed(site):
    account = add(site, site.ann)
    enter(site)
    answer = change(site, action="save", id=account["id"], name="For them", people=[site.ann], unsure=False, password=ANOTHER)
    assert json.loads(answer.body)["accounts"][0]["devices"] == []


def test_a_session_from_before_devices_were_noted_gets_its_own_when_it_is_used(site):
    add(site, site.ann)
    cookie = enter(site)
    path = site.sessions / sealed.Sessions._named(cookie)
    held = json.loads(path.read_bytes())
    path.write_text(json.dumps({name: value for name, value in held.items() if name != "about"}))
    os.utime(path, (1, 1))
    devices = lambda: told(site, site.owner, "/api/accounts")["accounts"][0]["devices"]  # noqa: E731
    assert [one["device"] for one in devices()] == [""]
    assert site.ask("GET", "/api/here", cookie=cookie, User_Agent=PIXEL).status == 204
    assert [one["device"] for one in devices()] == ["App on Pixel 8"] and devices()[0]["used"] > 1
    assert change(site, action="sign-out", session=devices()[0]["id"]).status == 200
    assert status(site, cookie) == 401 and not path.exists()


def test_nothing_about_a_device_can_be_read_on_the_server(site):
    add(site, site.ann)
    enter_on(site, PIXEL)
    for path in site.sessions.iterdir():
        assert b"Pixel" not in path.read_bytes() and b"App" not in path.read_bytes()


@needs_node
@pytest.mark.parametrize("gone, said", [
    (-5, "just now"), (300, "just now"), (600, "10 minutes ago"), (7300, "2 hours ago"), (90_000, "yesterday"), (300_000, "3 days ago")])
def test_when_a_device_was_last_used(gone, said):
    assert call("ui/src/accounts/accounts.js", "ago", 1_000_000 - gone, 1_000_000) == said
