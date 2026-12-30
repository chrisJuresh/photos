"""The photographs a phone keeps, by both of the ways there are: in the browser's own storage, and in the
Android app. They are one page with two stores (`inbrowser.js` and `inapp.js`), and each test here is of both,
so that neither comes to do what the other does not. The app is installed by hand and the page comes with each
release, so its first version, which may be on the phone yet, is tested with today's page too.

`keeping.mjs` is the phone. What it asks is the real site.
"""

from __future__ import annotations

import json
import re
import shutil
import sqlite3
import subprocess

import pytest
from client_js import ROOT, needs_node
from test_android import JDK, Gallery, classes  # noqa: F401  a fixture
from test_hosted import ORIGIN, OTHER

from photolib import accounts, hosted, sealed

pytestmark = needs_node
LIB = ROOT / "ui/src/lib"
THEIRS = "kavu-mote-sipa-ruba"
NO_JDK = "no JDK; android/tools.ps1 fetches one"


class Phone:
    def __init__(self, way: str, gallery: Gallery, *app: object) -> None:
        self.way, self.gallery = way, gallery
        self.folder = app[2] if app else None
        gallery.last = gallery.cookie()
        origin = f"http://127.0.0.1:{gallery.server.server_address[1]}"
        self.node = subprocess.Popen(
            [shutil.which("node"), ROOT / "tests/keeping.mjs", way, origin, gallery.last, *map(str, app)],
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8",
        )
        self.said = self.do("open")

    def do(self, op: str, **how) -> dict:
        self.node.stdin.write(json.dumps({"op": op, **how}) + "\n")
        self.node.stdin.flush()
        said = self.node.stdout.readline()
        assert said, self.node.stderr.read()
        self.said = json.loads(said)
        return self.said

    def get(self, path: str) -> str | int | None:
        return self.do("get", path=path)["got"]

    def here(self) -> dict[object, set[str]]:
        """What is on the phone: each size, and the photographs it has of it. Asked with no connection."""
        self.do("net", online=False)
        out = {}
        for edge in (*hosted.EDGES, "full"):
            has = {photo for photo in self.gallery.photos if self.get(f"/p/{edge}/{photo}") == f"{edge} of {photo}"}
            if has:
                out[edge] = has
        self.do("net", online=True)
        return out

    def written(self) -> bytes:
        """All that is on the phone, but for the page itself, for whoever takes it apart."""
        files = [path.read_bytes() for path in self.folder.rglob("*") if path.is_file()] if self.folder else []
        return b"\n".join([self.do("written")["got"].encode("latin-1"), *files])

    def close(self) -> None:
        self.node.stdin.close()
        self.node.wait(20)


@pytest.fixture
def gallery(tmp_path, monkeypatch):
    monkeypatch.setattr(sealed, "SCRYPT", {"n": 2**4, "r": 8, "p": 1})
    made = Gallery(tmp_path)
    made.many = []  # what was asked for, a request at a time
    cards = hosted.HostedHandler._cards

    def noted(handler, key, edge, shas, kept=True):
        if not kept:
            made.many.append((str(edge), *shas))
        cards(handler, key, edge, shas, kept)

    monkeypatch.setattr(hosted.HostedHandler, "_cards", noted)
    yield made
    made.server.shutdown()
    made.server.server_close()


@pytest.fixture(params=["browser", "app", "app-1"])
def phone(request, gallery, tmp_path):
    app = ()
    if request.param != "browser":
        if JDK is None:
            pytest.skip(NO_JDK)
        (tmp_path / "app").mkdir()
        app = (JDK / "java", request.getfixturevalue("classes"), tmp_path / "app")
    made = Phone(request.param, gallery, *app)
    yield made
    made.close()


def every(gallery) -> dict[object, set[str]]:
    """All there is: the first photograph has none of its own size."""
    return {**{edge: set(gallery.photos) for edge in hosted.EDGES}, "full": set(gallery.photos[1:])}


def leave(gallery, *photos: str) -> None:
    """These are taken out of the gallery, and it is published again."""
    with sqlite3.connect(gallery.catalog) as conn:
        for photo in photos:
            ids = [row[0] for row in conn.execute("SELECT id FROM photo WHERE rep_sha256 LIKE ?", (photo + "%",))]
            assert ids
            for one in ids:
                conn.execute("DELETE FROM photo_member WHERE photo_id = ?", (one,))
                conn.execute("DELETE FROM photo WHERE id = ?", (one,))
    conn.close()
    gallery.publish()


def test_nothing_is_kept_until_it_is_asked_for(phone, gallery):
    assert (phone.said["level"], phone.said["state"]) == (0, "")
    assert phone.here() == {} and gallery.many == []


def test_what_was_chosen_is_brought_with_every_smaller_size(phone, gallery):
    said = phone.do("keep", level="768")
    assert (said["level"], said["state"]) == (768, "kept")
    assert said["done"] == said["total"] > 0
    assert phone.here() == {edge: set(gallery.photos) for edge in (160, 384, 768)}


def test_everything_is_everything(phone, gallery):
    assert phone.do("keep", level="full")["state"] == "kept"
    assert phone.here() == every(gallery)


def test_both_ask_the_server_for_the_same(phone, gallery):
    """In the gallery's order, and as many at once."""
    phone.do("keep", level="full")
    want = []
    for edge, most in ((160, 64), (384, 64), (768, 32), (1536, 12), ("full", 4)):
        photos = [photo for photo in gallery.order() if edge != "full" or photo != gallery.photos[0]]
        want += [(str(edge), *photos[at:at + most]) for at in range(0, len(photos), most)]
    assert sorted(gallery.many) == sorted(want)


def test_it_is_not_fetched_twice(phone, gallery):
    phone.do("keep", level="384")
    gallery.many.clear()
    assert phone.do("look")["state"] == "kept"
    phone.do("keep", level="768")
    assert {edge for edge, *_ in gallery.many} == {"768"}


def test_choosing_less_drops_the_larger_and_nothing_drops_all(phone, gallery):
    phone.do("keep", level="full")
    gallery.many.clear()
    assert phone.do("keep", level="384")["state"] == "kept"
    assert phone.here() == {edge: set(gallery.photos) for edge in (160, 384)}
    said = phone.do("keep", level="0")
    assert (said["level"], said["state"], said["done"], said["total"]) == (0, "", 0, 0)
    assert phone.here() == {} and gallery.many == []


def test_choosing_less_frees_the_space_at_once_whatever_the_connection(phone, gallery):
    phone.do("keep", level="768")
    phone.do("net", wifi=False)
    phone.do("keep", level="384")
    assert set(phone.here()) == {160, 384}


def test_what_has_left_the_gallery_leaves_the_phone(phone, gallery):
    phone.do("keep", level="full")
    gone = gallery.photos[3:5]
    leave(gallery, *gone)
    assert phone.do("look")["state"] == "kept"
    assert phone.here() == {edge: photos - set(gone) for edge, photos in every(gallery).items()}


def test_mobile_data_is_never_used_and_it_goes_on_with_wifi(phone, gallery):
    phone.do("net", wifi=False)
    said = phone.do("keep", level="768")
    assert said["state"] == "wifi"
    assert gallery.many == [] and phone.here() == {}
    phone.do("net", wifi=True)
    assert phone.do("look")["state"] == "kept"
    assert set(phone.here()) == {160, 384, 768}


def test_it_stops_when_the_wifi_goes_and_goes_on_from_there(phone, gallery):
    phone.do("net", many=6)
    said = phone.do("keep", level="full")
    assert said["state"] == "wifi" and 0 < said["done"] < said["total"]
    asked = len(gallery.many)
    phone.do("look")
    assert len(gallery.many) == asked < 14
    phone.do("net", many=1e9, wifi=True)
    assert phone.do("look")["state"] == "kept"
    assert phone.here() == every(gallery)
    # What had come is not fetched again, but for the four under way at once, which are let go.
    assert len(gallery.many) <= 14 + 4


def test_a_phone_that_is_full_says_so_and_goes_on_once_there_is_room(phone, gallery):
    phone.do("net", full=True)
    assert phone.do("keep", level="384")["state"] == "full"
    assert phone.here() == {}
    phone.do("net", full=False)
    assert phone.do("look")["state"] == "kept"
    assert set(phone.here()) == {160, 384}


def test_opened_again_it_has_what_it_had(phone, gallery):
    phone.do("keep", level="768")
    gallery.many.clear()
    said = phone.do("open")
    assert (said["level"], said["state"]) == (768, "kept")
    assert set(phone.here()) == {160, 384, 768} and gallery.many == []


def test_each_keeps_them_in_a_place_of_its_own(phone):
    """The page may have kept some in the app before it knew of it, and nothing would drop those later."""
    phone.do("keep", level="384")
    assert phone.said["inPage"] == (["sealed-160", "sealed-384"] if phone.way == "browser" else [])


def test_one_that_is_not_to_be_had_is_left_out_and_asked_for_again(phone, gallery):
    photo = gallery.photos[2]
    (gallery.data / sealed.picture_name(gallery.key, photo, 384)).unlink()
    assert phone.do("keep", level="384")["state"] == "kept"
    assert phone.here()[384] == set(gallery.photos) - {photo}
    gallery.show(384, photo)
    gallery.many.clear()
    phone.do("look")
    assert gallery.many == [("384", photo)]
    assert phone.here()[384] == set(gallery.photos)


def test_with_no_connection_another_size_stands_in(phone, gallery):
    phone.do("keep", level="768")
    photo = gallery.photos[1]
    phone.do("net", online=False)
    assert phone.get(f"/p/1536/{photo}") == f"768 of {photo}"
    assert phone.get(f"/p/full/{photo}") is None  # the page has the next one under it
    phone.do("net", online=True)
    assert phone.get(f"/p/1536/{photo}") == f"1536 of {photo}"


def test_the_small_ones_come_many_at_once_as_from_the_server(phone, gallery):
    path = "/cards/" + ",".join(gallery.photos[:20])
    served = phone.get(path)
    phone.do("keep", level="384")
    phone.do("net", online=False)
    assert phone.get(path) == served
    assert phone.get(f"{path},{'0' * 16}") is None  # not all of them are here


def test_the_lists_are_kept_too(phone, gallery):
    listed = gallery.ask("GET", "/api/photos", cookie=gallery.cookie()).body
    phone.do("keep", level="384")
    phone.do("net", online=False)
    assert json.loads(phone.get("/api/photos")) == json.loads(listed)


def test_signing_out_locks_and_deletes_nothing(phone, gallery):
    phone.do("keep", level="768")
    kept, cookie = phone.here(), gallery.last
    phone.do("signOut")
    assert phone.here() == {}
    phone.do("net", online=False, cookie=cookie)  # left behind, and nobody there to say that it has ended
    phone.do("look")
    assert phone.here() == {}
    assert phone.do("look")["signedOut"]
    assert phone.here() == {}
    gallery.many.clear()
    phone.do("signIn", cookie=gallery.cookie())
    assert not phone.do("look")["signedOut"]
    assert phone.here() == kept and gallery.many == []


def test_nothing_on_the_phone_can_be_read_once_signed_out(phone, gallery):
    if phone.way == "app-1":
        pytest.skip("it does not encrypt them")
    phone.do("keep", level="full")
    keys = [sealed.phone_key(gallery.key, "").hex().encode(), sealed.phone_key(gallery.key, "")]
    before = phone.written()
    assert not re.search(rb"(?:\d+|full) of [0-9a-f]{16}", before)  # a picture, while signed in too
    assert b'"photos":' in before
    phone.do("signOut")
    after = phone.written()
    assert len(after) > 1000  # they are there
    assert b'"photos":' not in after and b"cursor" not in after
    assert not any(key in after for key in keys)
    assert not re.search(rb"(?:\d+|full) of [0-9a-f]{16}", after)


@pytest.mark.parametrize("path", ["/login", "/as/0123456789abcdef/"])
def test_the_password_page_locks_them_whatever_led_there(browser, gallery, path):
    browser.do("keep", level="384")
    key = sealed.phone_key(gallery.key, "").hex().encode()
    browser.do("navigate", path="/people")
    assert key in browser.written()
    gallery.ask("POST", "/logout", cookie=gallery.last, Origin=ORIGIN)
    browser.do("navigate", path=path)
    after = browser.written()
    assert key not in after and b'"photos":' not in after


def test_what_the_owner_looks_at_as_an_account_is_never_answered_from_the_phone(browser, gallery):
    browser.do("keep", level="384")
    before = browser.here()
    root = "/as/0123456789abcdef"  # no such account, so whatever is not a 404 came from here
    browser.do("navigate", path=f"{root}/")
    sha = sorted(before[384])[0]
    assert browser.get(f"/p/384/{sha}") == f"384 of {sha}"
    for path in (f"/p/384/{sha}", f"/cards/{sha}", "/api/facets", "/api/photos?limit=200"):
        assert browser.get(root + path) == 404, path
    assert browser.here() == before


def test_a_session_that_ended_elsewhere_locks_them_too(phone, gallery):
    if phone.way == "app-1":
        pytest.skip("it does not encrypt them")
    phone.do("keep", level="384")
    kept = phone.here()
    gallery.ask("POST", "/logout", cookie=gallery.last, Origin=ORIGIN)
    assert phone.do("look")["signedOut"]
    after = phone.written()
    assert sealed.phone_key(gallery.key, "").hex().encode() not in after and b'"photos":' not in after
    gallery.many.clear()
    phone.do("signIn", cookie=gallery.cookie())
    phone.do("look")
    assert phone.here() == kept and gallery.many == []


@pytest.mark.parametrize("wifi", [True, False])
def test_what_was_kept_before_is_encrypted_and_not_fetched_again(phone, gallery, wifi):
    if phone.way == "app-1":
        pytest.skip("it does not encrypt them")
    phone.do("keep", level="160")
    phone.do("net", wifi=False)
    phone.do("keep", level="384")
    phone.do("old", edge=384, pictures={photo: f"384 of {photo}" for photo in gallery.photos})
    gallery.many.clear()
    phone.do("net", wifi=wifi)
    phone.do("open")
    assert phone.here() == {edge: set(gallery.photos) for edge in (160, 384)} and gallery.many == []
    assert b"384 of " not in phone.written()
    assert phone.said["inPage"] == (["sealed-160", "sealed-384"] if phone.way == "browser" else [])


def test_what_was_not_yet_encrypted_goes_when_somebody_signs_out(phone, gallery):
    if phone.way == "app-1":
        pytest.skip("it does not encrypt them")
    phone.do("keep", level="160")
    phone.do("old", edge=384, pictures={photo: f"384 of {photo}" for photo in gallery.photos})
    phone.do("signOut")
    assert b"384 of " not in phone.written()


def test_it_goes_when_the_app_was_closed_before_it_could(phone, gallery):
    if phone.way == "app-1":
        pytest.skip("it does not encrypt them")
    phone.do("keep", level="160")
    phone.do("old", edge=384, pictures={photo: f"384 of {photo}" for photo in gallery.photos})
    phone.do("net", stuck=True)
    phone.do("signOut")
    assert b"384 of " in phone.written()
    phone.do("net", stuck=False)
    assert phone.do("look")["signedOut"]
    phone.do("login")
    assert b"384 of " not in phone.written()


def test_a_sign_out_that_did_not_get_through_costs_nothing(phone, gallery):
    if phone.way == "app-1":
        pytest.skip("it does not encrypt them")
    phone.do("keep", level="160")
    phone.do("net", wifi=False)
    phone.do("keep", level="384")
    phone.do("old", edge=384, pictures={photo: f"384 of {photo}" for photo in gallery.photos})
    phone.do("net", lost=["/logout"])
    phone.do("signOut")
    phone.do("net", lost=[])
    gallery.many.clear()
    phone.do("look")
    assert phone.here() == {edge: set(gallery.photos) for edge in (160, 384)} and gallery.many == []
    # And a session that ends later drops nothing for it.
    phone.do("old", edge=768, pictures={gallery.photos[0]: f"768 of {gallery.photos[0]}"})
    gallery.ask("POST", "/logout", cookie=gallery.last, Origin=ORIGIN)
    phone.do("look")
    phone.do("login")
    assert b"768 of " in phone.written()


@pytest.fixture
def browser(gallery):
    made = Phone("browser", gallery)
    yield made
    made.close()


@pytest.mark.parametrize("spare", [400, 1200, 2500, 3200, 4000, 8000])
def test_a_phone_that_is_nearly_full_loses_none_of_them(browser, gallery, spare):
    browser.do("keep", level="160")
    browser.do("net", wifi=False)
    browser.do("keep", level="384")
    browser.do("old", edge=384, pictures={photo: f"384 of {photo}" for photo in gallery.photos})
    gallery.many.clear()
    browser.do("net", room=browser.do("held")["got"] + spare)
    for _ in range(3):
        browser.do("open")
        assert browser.here() == {edge: set(gallery.photos) for edge in (160, 384)}
    if spare >= 4000:  # the index needs twice its own room for a moment, and is most of it with pictures so small
        assert browser.said["inPage"] == ["sealed-160", "sealed-384"]
    assert browser.here() == {edge: set(gallery.photos) for edge in (160, 384)} and gallery.many == []


@pytest.mark.parametrize("spare", [400, 1200, 2500, 3200, 4000, 8000])
def test_a_phone_that_is_slow_and_nearly_full_gives_up_in_the_end(browser, gallery, spare):
    browser.do("keep", level="160")
    browser.do("net", wifi=False)
    browser.do("keep", level="384")
    browser.do("old", edge=384, pictures={photo: f"384 of {photo}" for photo in gallery.photos})
    browser.do("net", room=browser.do("held")["got"] + spare, slow=4000)
    assert browser.do("open")["state"] != "sealing"
    assert browser.here() == {edge: set(gallery.photos) for edge in (160, 384)}


def test_a_full_phone_signs_out(browser, gallery):
    browser.do("keep", level="160")
    browser.do("old", edge=384, pictures={photo: f"384 of {photo}" for photo in gallery.photos})
    browser.do("net", unsaid=True)
    browser.do("signOut")
    assert gallery.ask("GET", "/api/mark", cookie=gallery.last).status == 401


def test_a_phone_with_no_room_at_all_loses_nothing_and_fills_no_further(browser, gallery):
    browser.do("keep", level="160")
    browser.do("net", wifi=False)
    browser.do("keep", level="384")
    browser.do("old", edge=384, pictures={photo: f"384 of {photo}" for photo in gallery.photos})
    before = browser.do("held")["got"]
    browser.do("net", room=before)
    for _ in range(3):
        browser.do("open")
        assert browser.said["state"] == "full"
    assert browser.do("held")["got"] <= before
    assert browser.here() == {edge: set(gallery.photos) for edge in (160, 384)}
    browser.do("net", room=1e9)
    assert browser.do("look")["inPage"] == ["sealed-160", "sealed-384"]


def test_an_index_that_cannot_be_read_just_now_costs_nothing(browser, gallery):
    browser.do("keep", level="384")
    browser.do("old", edge=768, pictures={photo: f"768 of {photo}" for photo in gallery.photos})
    gallery.many.clear()
    browser.do("net", unread=True)
    assert browser.do("open")["state"] == "offline"
    browser.do("net", unread=False)
    browser.do("open")
    assert set(browser.here()) == {160, 384} and gallery.many == []


def test_packs_that_a_power_cut_emptied_do_not_stop_it(browser, gallery):
    browser.do("keep", level="384")
    browser.do("empty", edge=384)
    assert browser.do("open")["state"] == "kept"
    assert browser.here() == {edge: set(gallery.photos) for edge in (160, 384)}


def test_signing_out_with_no_connection_does_nothing(phone, gallery):
    phone.do("keep", level="384")
    kept = phone.here()
    phone.do("net", online=False)
    phone.do("signOut")
    phone.do("net", online=False)
    assert phone.here() == kept


def them(gallery) -> str:
    """The session of an account that sees the first three photographs."""
    with sqlite3.connect(gallery.catalog) as conn:
        conn.execute("ATTACH ? AS state", (str(gallery.state),))
        ann = conn.execute("INSERT INTO state.person (name, created_at) VALUES ('Ann', 'now')").lastrowid
        conn.executemany(
            "INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, person, sure)"
            " VALUES (?, 1, .1, .1, .1, .1, 1, 20, x'0102', x'0304', ?, .6)",
            [(row[1], ann) for row in gallery.rows[:3]])
    conn.close()
    gallery.publish()
    accounts.save(gallery.out, gallery.key, accounts.Account("ab" * 8, "Them", (ann,), False, "2026-12-30"), THEIRS)
    return gallery.cookie(THEIRS)


def test_the_lists_come_back_after_somebody_else(phone, gallery):
    theirs = them(gallery)
    phone.do("look")
    phone.do("keep", level="384")
    listed = json.loads(phone.get("/api/photos"))
    phone.do("signOut")
    phone.do("net", wifi=False)  # so that theirs do not come
    phone.do("signIn", cookie=theirs)
    phone.do("look")
    phone.do("signOut")
    phone.do("net", wifi=True)
    phone.do("signIn", cookie=gallery.cookie())
    phone.do("look")
    if phone.way == "app-1":
        phone.do("keep", level="384")  # it was told to keep nothing
    phone.do("net", online=False)
    assert json.loads(phone.get("/api/photos")) == listed


def test_somebody_else_who_signs_in_gets_none_of_it(phone, gallery):
    phone.do("keep", level="768")
    phone.do("signOut")
    phone.do("signIn", cookie=them(gallery))
    assert not phone.do("look")["signedOut"]
    theirs = set(gallery.photos[:3])
    # The first version of the app cannot tell them apart, so the page has it drop everything.
    assert phone.here() == ({} if phone.way == "app-1" else {edge: theirs for edge in (160, 384, 768)})
    phone.do("signOut")
    phone.do("signIn", cookie=gallery.cookie())
    phone.do("look")
    if phone.way != "app-1":
        assert phone.here() == {edge: set(gallery.photos) for edge in (160, 384, 768)}


def test_both_offer_the_same(phone, gallery):
    offers = phone.do("offers")["offers"]
    assert [edge for edge, _ in offers] == [384, 768, 1536, "full"]
    for edge, size in offers:
        assert phone.do("keep", level=str(edge))["total"] == pytest.approx(size, rel=0.01)


def test_a_newer_app_is_offered_to_whoever_has_none_or_an_older_one(phone, gallery):
    assert phone.do("offers")["app"] == 0
    has = {"browser": 0, "app-1": 1, "app": 3}[phone.way]
    for version in (1, 2, 3, 4):
        (gallery.data / "app").write_bytes(sealed.seal(gallery.key, "app", version.to_bytes(4, "big") + b"PK"))
        phone.do("open")
        assert phone.do("offers")["app"] == (version if version > has else 0)
    assert phone.do("keep", level="384")["state"] == "kept"  # which an app of any version still can


def test_a_newer_app_is_noticed_by_a_page_that_was_open_already(phone, gallery):
    assert phone.do("offers")["app"] == 0
    (gallery.data / "app").write_bytes(sealed.seal(gallery.key, "app", b"\0\0\0\x03PK"))
    is_it = phone.way == "app"
    said = phone.do("offers")
    assert (said["app"], said["latest"]) == ((0, 3) if is_it else (3, 0))
    (gallery.data / "app").write_bytes(sealed.seal(gallery.key, "app", b"\0\0\0\x04PK"))
    said = phone.do("offers")
    assert (said["app"], said["latest"]) == (4, 0)


def test_the_app_is_updated_when_asked(phone, gallery):
    (gallery.data / "app").write_bytes(sealed.seal(gallery.key, "app", b"\0\0\0\x04PK"))
    phone.do("open")
    assert phone.do("offers")["byItself"] is (phone.way == "app")
    said = phone.do("update")
    if phone.way == "app":
        assert (said["got"], said["updating"]) == (None, "failed")  # as the one here always does
        return
    # A browser downloads it, and the first app has the phone's do it, for which it is not to look like its own site.
    where, path = re.fullmatch("(https://[^/]+|)(/app/.+)", said["got"]).groups()
    assert where == ("" if phone.way == "browser" else OTHER) and said["updating"] == ""
    assert gallery.ask("GET", path).body == b"PK"  # by whatever it is that is not signed in
    (gallery.data / "app").unlink()
    said = phone.do("update")
    assert (said["got"], said["updating"]) == (None, "failed")


def test_an_app_that_can_is_let_update_itself(phone, gallery):
    assert phone.do("offers")["updates"] is None  # an account, which the server has no app for
    (gallery.data / "app").write_bytes(sealed.seal(gallery.key, "app", b"\0\0\0\x03PK"))
    phone.do("open")
    can = phone.way == "app"
    assert phone.do("offers")["updates"] is (False if can else None)
    assert phone.do("allow")["updates"] is (True if can else None)


def test_the_owner_is_asked_once_to_let_the_app_update_itself(phone, gallery):
    can = phone.way == "app"
    assert phone.said["asks"] is can
    phone.do("open")
    assert phone.said["asks"] is can  # it was closed with no answer
    assert phone.do("away")["asks"] is False
    phone.do("open")
    assert phone.said["asks"] is can  # nor is a press beside it one
    assert phone.do("notNow")["asks"] is False
    assert phone.do("open")["asks"] is False and phone.do("look")["asks"] is False


def test_an_account_is_not_asked(phone, gallery):
    phone.do("signOut")
    phone.do("signIn", cookie=them(gallery))
    assert phone.do("open")["asks"] is False and not phone.said["signedOut"]


def test_an_app_that_is_let_update_itself_does_not_ask(phone, gallery):
    phone.do("allow")
    assert phone.said["asks"] is False and phone.do("open")["asks"] is False


# --- one client ----------------------------------------------------------------


def test_only_the_app_s_own_modules_know_of_the_app():
    """All else is the same page wherever it is shown."""
    knows = {
        path.name for path in (ROOT / "ui/src").rglob("*") if path.suffix in (".js", ".svelte")
        if re.search(r"photosApp\b|from \"[./\w]*/native\.js\"", path.read_text("utf-8"))
    }
    assert knows == {"native.js", "inapp.js", "back.js", "keeper.js"}


def test_the_app_offers_what_the_page_asks_of_it():
    page = (LIB / "native.js").read_text("utf-8")
    shell = (ROOT / "android/src/uk/chrisj/photos/Shell.java").read_text("utf-8")
    offered = set(re.findall(r"@JavascriptInterface\s+public \w+ (\w+)\(", shell))
    typed = re.search(r"@type \{\{(.*?)\}", page, re.S)[1]
    assert set(re.findall(r"(\w+)\??: \(", typed)) == offered
    # What the first version has: none of it is taken away. It has nothing else, so the page may not count on more.
    first = {"told", "level", "keep", "sync", "lock", "over"}
    assert set(re.findall(r"(\w+): \(", typed)) == first
    for path in (LIB / "native.js", LIB / "inapp.js"):
        assert set(re.findall(r"\bnative\.(\w+)\(", path.read_text("utf-8"))) <= first


def test_an_app_of_version_1_can_read_what_the_server_says(gallery):
    """It is installed by hand, so it may be much older than the server. More may be added to this, and none
    of it changed: a test that has to be, is one of an app that stops working."""
    cookie = gallery.cookie()
    assert hosted.COOKIE == "__Host-photos"
    told = json.loads(gallery.ask("GET", "/api/pictures", cookie=cookie).body)
    assert sorted(told["photos"]) == sorted(gallery.photos)
    assert set(told["bytes"]) >= {"160", "384"} and all(isinstance(one, int) for one in told["bytes"].values())
    assert all(edge.isdigit() for edge in told["bytes"])
    assert isinstance(told["full"]["bytes"], int) and told["full"]["without"] == [gallery.photos[0]]
    a, b = gallery.photos[1:3]
    many = gallery.ask("GET", f"/many/384/{a},{'0' * 16},{b}", cookie=cookie)
    one = lambda photo: b"\0\0\0\x17384 of " + photo.encode()  # noqa: E731
    assert many.status == 200 and many.body == one(a) + b"\0\0\0\0" + one(b)
    for edge, most in ((160, 64), (384, 64), (768, 32), (1536, 12), ("full", 4)):  # as many as it asks for at once
        many = gallery.ask("GET", f"/many/{edge}/" + ",".join(f"{one:016x}" for one in range(most)), cookie=cookie)
        assert many.status == 200 and many.body == b"\0\0\0\0" * most
    for path in ("/api/pictures", "/api/mark", f"/many/full/{a}"):
        assert gallery.ask("GET", path, cookie=cookie).status == 200
        assert gallery.ask("GET", path).status == 401
