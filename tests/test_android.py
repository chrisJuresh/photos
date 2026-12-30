"""The Android app: how it keeps photographs and brings them in, which is plain Java and runs here.

What Android itself does with it (the jobs, the window) is not covered; `android/README.md` says how that was
tried. The site it fetches from is the real one, over a made-up library.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
from pathlib import Path

import pytest
from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from client_js import call, needs_node
from test_hosted import Site

from photolib import accounts, hosted, sealed

ROOT = Path(__file__).resolve().parent.parent
SOURCES = [ROOT / f"android/src/uk/chrisj/photos/{name}.java" for name in ("Kept", "Sealed", "Keeper", "Site", "Halt")]
A, B, C, D = (letter * 16 for letter in "abcd")
PLENTY = 1 << 40
SESSION = "__Host-photos=%s"


def jdk() -> Path | None:
    """The programs of a JDK that is new enough, which the Java on this computer's path is not."""
    homes = [Path.home() / "Android/jdk"]
    homes += [Path(os.environ[name]) for name in ("JAVA_HOME_21_X64", "JAVA_HOME_17_X64", "JAVA_HOME") if name in os.environ]
    for home in homes:
        said = (home / "release").read_text("utf-8") if (home / "release").exists() else ""
        version = re.search(r'JAVA_VERSION="(\d+)', said)
        if version and int(version[1]) >= 17 and list((home / "bin").glob("javac*")):
            return home / "bin"
    return None


JDK = jdk()
# On GitHub there is one, so there it has to be found.
pytestmark = pytest.mark.skipif(JDK is None and "CI" not in os.environ, reason="no JDK; android/tools.ps1 fetches one")


@pytest.fixture(scope="module")
def classes(tmp_path_factory):
    out = tmp_path_factory.mktemp("classes")
    made = subprocess.run(
        [JDK / "javac", "-encoding", "utf-8", "-d", out, *SOURCES, ROOT / "tests/android/Try.java"],
        input="", capture_output=True, text=True,
    )
    assert made.returncode == 0, made.stderr
    return out


class Phone:
    def __init__(self, classes: Path, root: Path) -> None:
        self.root = root
        root.mkdir(exist_ok=True)
        flag = "-Dsun.net.http.allowRestrictedHeaders=true"
        self.java = subprocess.Popen(
            [JDK / "java", flag, "-cp", classes, "uk.chrisj.photos.Try", root],
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
        )

    def ask(self, *words: object) -> str:
        self.java.stdin.write(" ".join(map(str, words)) + "\n")
        self.java.stdin.flush()
        said = self.java.stdout.readline()
        assert said.startswith("= "), said
        return said[2:].rstrip("\n")

    def owed(self, edge, *gallery) -> list[str]:
        return [one for one in self.ask("owed", edge, ",".join(gallery)).split(",") if one]

    def put(self, edge, **bodies) -> None:
        self.ask("put", edge, ",".join(bodies), ",".join(bodies.values()))

    def answer(self, path: str, alone: bool = False) -> bytes | None:
        said = self.ask("answer", path, str(alone).lower())
        return None if said == "none" else bytes.fromhex(said)

    def picture(self, edge, photo: str, alone: bool = False) -> bytes | None:
        return self.answer(f"/p/{edge}/{photo}", alone)

    def packs(self, edge) -> list[Path]:
        return [path for path in (self.root / f"sealed-{edge}").iterdir() if path.name != "index"]

    def old(self, edge, **bodies) -> None:
        """Kept by the app before it encrypted any."""
        folder = self.root / str(edge)
        folder.mkdir()
        for at, (photo, body) in enumerate(bodies.items()):
            (folder / f"p-{at}").write_bytes(body.encode())
            with open(folder / "index", "a", encoding="ascii", newline="\n") as index:
                index.write(f"p-{at} {photo}:{len(body)}\n")
        self.ask("reopen")


def opened(key: bytes, edge, photo: str, sealed_: bytes) -> bytes:
    """As `sealed.js` and `Sealed.java` both make it."""
    return AESGCM(key).decrypt(sealed_[:12], sealed_[12:], f"{edge}/{photo}".encode())


@pytest.fixture
def phone(classes, tmp_path):
    made = Phone(classes, tmp_path / "phone")
    yield made
    made.java.stdin.close()
    made.java.wait(20)


def test_what_is_kept_is_there_after_a_restart_and_asked_for_no_more(phone):
    assert phone.owed(384, A, B, C) == [A, B, C]
    phone.put(384, **{A: "first", B: "second"})
    for _ in range(2):
        assert (phone.picture(384, A), phone.picture(384, B), phone.picture(384, C)) == (b"first", b"second", None)
        assert phone.owed(384, C, A, B) == [C]
        phone.ask("reopen")


def test_nothing_stays_of_a_photograph_that_has_left_the_gallery_and_the_rest_is_not_fetched_again(phone):
    phone.owed(384, A, B, C)
    phone.put(384, **{A: "first", B: "gone", C: "third"})
    assert phone.owed(384, A, C) == []
    assert phone.picture(384, B) is None
    assert [path.stat().st_size for path in phone.packs(384)] == [len(b"firstthird") + 2 * 28]
    phone.ask("reopen")
    assert (phone.picture(384, A), phone.picture(384, C)) == (b"first", b"third")


def test_a_phone_that_went_off_in_the_middle_loses_only_that(phone):
    phone.owed(384, A, B, C)
    phone.put(384, **{A: "first"})
    phone.put(384, **{B: "second"})
    folder = phone.root / "sealed-384"
    (folder / "half.part").write_bytes(b"sec")  # a pack half written
    (folder / "unsaid").write_bytes(b"whole, but not in the index")
    index = (folder / "index").read_bytes()
    (folder / "index").write_bytes(index[:-9])  # and the line of the last one, torn
    phone.ask("reopen")
    assert phone.picture(384, A) == b"first"
    assert phone.owed(384, A, B, C) == [B, C]
    assert [opened(bytes(32), 384, A, path.read_bytes()) for path in phone.packs(384)] == [b"first"]
    phone.put(384, **{B: "second"})  # on a line of its own
    phone.ask("reopen")
    assert phone.owed(384, A, B, C) == [C]


def test_a_pack_cut_short_counts_for_nothing(phone):
    phone.owed(384, A)
    phone.put(384, **{A: "first"})
    path = phone.packs(384)[0]
    path.write_bytes(path.read_bytes()[:-2])
    phone.ask("reopen")
    assert phone.picture(384, A) is None
    assert phone.owed(384, A) == [A]


def test_choosing_less_removes_the_larger_sizes_and_nothing_removes_all(phone):
    for edge in (160, 384, "full"):
        phone.owed(edge, A)
        phone.put(edge, **{A: "here"})
    phone.ask("drop", 384)
    assert sorted(path.name for path in phone.root.iterdir()) == ["sealed-160", "sealed-384"]
    phone.ask("drop", 0)
    assert list(phone.root.iterdir()) == []
    assert phone.picture(160, A) is None


def test_with_no_server_another_size_stands_in_the_next_larger_first(phone):
    for edge in (160, 384, 1536):
        phone.owed(edge, A)
        phone.put(edge, **{A: f"at{edge}"})
    assert phone.picture(768, A) is None
    assert phone.picture(768, A, alone=True) == b"at1536"
    phone.ask("drop", 384)
    assert phone.picture(768, A, alone=True) == b"at384"
    assert phone.picture("full", A, alone=True) is None  # the page has the next one under it
    assert phone.picture(768, B, alone=True) is None


def test_the_cards_are_answered_as_the_server_does_and_only_when_all_are_here(phone):
    phone.owed(160, A, B)
    phone.put(160, **{A: "one", B: "three"})
    assert phone.answer(f"/cards/{A},{B}") == b"\0\0\0\3one\0\0\0\5three"
    assert phone.answer(f"/cards/{A},{C}") is None


def test_nothing_else_is_answered_from_the_phone(phone):
    phone.owed(160, A)
    phone.put(160, **{A: "one"})
    for path in (f"/p/160/{A}/", f"/p/160/../{A}", "/p/160/index", f"/p/99999999999/{A}", "/", "/api/photos", f"/many/160/{A}"):
        assert phone.answer(path) is None


def test_a_picture_is_encrypted_and_opens_only_as_the_one_it_is(phone):
    phone.owed(384, A)
    phone.put(384, **{A: "first"})
    [path] = phone.packs(384)
    assert b"first" not in path.read_bytes()
    assert opened(bytes(32), 384, A, path.read_bytes()) == b"first"
    for edge, photo in ((384, B), (768, A)):
        with pytest.raises(InvalidTag):
            opened(bytes(32), edge, photo, path.read_bytes())


def test_without_the_key_nothing_is_shown_and_nothing_is_dropped(phone):
    phone.owed(384, A)
    phone.put(384, **{A: "first"})
    phone.ask("key", "")
    assert phone.picture(384, A) is None and phone.picture(768, A, alone=True) is None
    phone.ask("reopen")
    assert phone.picture(384, A) is None
    phone.ask("key", "00" * 32)
    assert phone.picture(384, A) == b"first" and phone.owed(384, A) == []


def test_with_another_key_it_is_all_fetched_again(phone):
    phone.owed(384, A, B)
    phone.put(384, **{A: "first"})
    phone.put(384, **{B: "second"})
    phone.ask("key", "11" * 32)
    assert phone.picture(384, A) is None
    assert phone.owed(384, A, B) == [A, B]
    assert phone.packs(384) == []


def test_one_damaged_picture_costs_nothing_else(phone):
    phone.owed(384, A, B)
    phone.put(384, **{A: "first"})
    phone.put(384, **{B: "second"})
    path = next(path for path in phone.packs(384) if path.stat().st_size == 5 + 28)
    path.write_bytes(bytes(5 + 28))
    assert phone.picture(384, A) is None and phone.picture(384, B) == b"second"
    assert phone.owed(384, A, B) == []


def test_what_was_kept_before_is_encrypted_where_it_is(phone):
    phone.old(384, **{A: "first", B: "second"})
    phone.old("full", **{A: "whole"})
    assert phone.picture(384, A) == b"first"  # until then it is shown as it is
    # Stopped after one that was encrypted and not yet removed.
    phone.owed(384, A)
    phone.put(384, **{A: "first"})
    assert phone.ask("seal") == "16 16"
    assert sorted(path.name for path in phone.root.iterdir()) == ["sealed-384", "sealed-full"]
    assert not any(b"first" in path.read_bytes() for path in phone.packs(384))
    for _ in range(2):
        assert (phone.picture(384, A), phone.picture(384, B), phone.picture("full", A)) == (b"first", b"second", b"whole")
        assert phone.owed(384, A, B) == [] and phone.owed("full", A) == []
        phone.ask("reopen")


def test_what_cannot_be_locked_is_dropped(phone):
    phone.old(384, **{A: "first"})
    phone.owed(384, B)
    phone.put(384, **{B: "second"})
    phone.ask("plain")
    assert [path.name for path in phone.root.iterdir()] == ["sealed-384"]
    assert phone.picture(384, A) is None and phone.picture(384, B) == b"second"


@needs_node
def test_it_asks_for_as_many_at_once_as_the_page_does(phone):
    for edge in hosted.EDGES:
        assert int(phone.ask("once", edge)) == call("ui/src/lib/kept.js", "atOnce", edge)
    assert int(phone.ask("once", "full")) == call("ui/src/lib/kept.js", "atOnce", 1 << 20)


# --- bringing them in, from the real site --------------------------------------


class Gallery(Site):
    """Every photograph at each size but one, which has none of its own size."""

    def __init__(self, tmp_path: Path) -> None:
        super().__init__(tmp_path)
        self.photos = [row[1][:16] for row in self.rows]
        for photo in self.photos:
            for edge in hosted.EDGES:
                self.show(edge, photo)
            if photo != self.photos[0]:
                self.show("full", photo)

    def order(self) -> list[str]:
        """The photographs as the site lists them."""
        return json.loads(self.ask("GET", "/api/pictures", cookie=self.cookie()).body)["photos"]

    def show(self, edge, photo: str) -> None:
        name = sealed.picture_name(self.key, photo, edge)
        path = self.data / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(sealed.seal(self.key, name, f"{edge} of {photo}".encode()))


@pytest.fixture
def gallery(tmp_path, monkeypatch):
    monkeypatch.setattr(sealed, "SCRYPT", {"n": 2**4, "r": 8, "p": 1})
    made = Gallery(tmp_path)
    yield made
    made.server.shutdown()
    made.server.server_close()


def bring(phone, gallery, level="full", most=PLENTY, spare=0, requests=PLENTY >> 20, cookie=None) -> str:
    origin = f"http://127.0.0.1:{gallery.server.server_address[1]}"
    session = SESSION % gallery.cookie() if cookie is None else cookie
    return phone.ask("run", level, most, spare, requests, origin, session)


def all_here(phone, gallery, edges=(*hosted.EDGES, "full")) -> bool:
    return all(
        phone.picture(edge, photo) == f"{edge} of {photo}".encode()
        for edge in edges for photo in gallery.photos if (edge, photo) != ("full", gallery.photos[0])
    )


def test_it_brings_every_size_up_to_the_one_chosen(phone, gallery):
    end, done, total = bring(phone, gallery, level=768).split()
    assert end == "KEPT" and done == total != "0"
    assert all_here(phone, gallery, (160, 384, 768))
    assert sorted(path.name for path in phone.root.iterdir()) == ["sealed-160", "sealed-384", "sealed-768"]
    assert bring(phone, gallery).startswith("KEPT")
    assert all_here(phone, gallery)
    assert phone.picture("full", gallery.photos[0]) is None


def test_it_goes_on_from_where_the_wifi_went(phone, gallery):
    assert bring(phone, gallery, requests=5).startswith("WIFI")
    here = {path: path.stat().st_mtime_ns for path in phone.root.rglob("*") if path.name != "index" and path.is_file()}
    assert here
    phone.ask("reopen")
    assert bring(phone, gallery).startswith("KEPT")
    assert all_here(phone, gallery)
    assert {path: path.stat().st_mtime_ns for path in here} == here  # none of it fetched twice


def test_it_stops_when_the_session_is_over_and_keeps_what_is_here(phone, gallery):
    bring(phone, gallery, level=160)
    assert bring(phone, gallery, cookie=SESSION % ("A" * 43)).startswith("SIGNED_OUT")
    assert bring(phone, gallery, cookie="").startswith("SIGNED_OUT")
    assert all_here(phone, gallery, (160,))


def test_a_full_phone_is_not_filled_to_the_last_byte(phone, gallery):
    assert bring(phone, gallery, spare=1 << 60).startswith("FULL")
    assert not any(path.name != "index" and path.is_file() for path in phone.root.rglob("*"))


def test_with_more_to_do_than_was_allowed_it_does_none(phone, gallery):
    end, done, total = bring(phone, gallery, most=10).split()
    assert (end, done) == ("MORE", "0") and int(total) > 10
    assert all(not list(path.glob("*-*")) for path in phone.root.iterdir())


def test_a_server_that_fails_is_asked_again_and_then_left(phone, gallery, monkeypatch):
    asked = []

    def fails(handler, key, edge, shas, kept=True):
        asked.append(shas)
        handler._fail(503, "busy") if len(asked) < 3 else cards(handler, key, edge, shas, kept)

    cards = hosted.HostedHandler._cards
    monkeypatch.setattr(hosted.HostedHandler, "_cards", fails)
    assert bring(phone, gallery, level=160).startswith("KEPT")
    assert all_here(phone, gallery, (160,))
    monkeypatch.setattr(hosted.HostedHandler, "_cards", lambda handler, *_, **__: handler._fail(503, "busy"))
    assert bring(phone, gallery, level=384).startswith("OFFLINE")


def test_one_that_is_not_to_be_had_does_not_keep_a_failing_server_being_asked(phone, gallery, monkeypatch):
    (gallery.data / sealed.picture_name(gallery.key, gallery.photos[0], 160)).unlink()
    cards, failed = hosted.HostedHandler._cards, []

    def fails(handler, key, edge, shas, kept=True):
        if edge == 160:
            return cards(handler, key, edge, shas, kept)
        failed.append(edge)
        if len(failed) > 100:  # or this would never end
            return cards(handler, key, edge, shas, kept)
        return handler._fail(500, "damaged")

    monkeypatch.setattr(hosted.HostedHandler, "_cards", fails)
    assert bring(phone, gallery, level=384).startswith("OFFLINE")


def test_an_answer_cut_short_is_not_taken_for_photographs_that_are_missing(phone, gallery, monkeypatch):
    def short(handler, key, edge, shas, kept=True):
        handler._respond(200, b"\0\0\0\2on\0\0\0\5th")

    monkeypatch.setattr(hosted.HostedHandler, "_cards", short)
    assert bring(phone, gallery, level=160).startswith("OFFLINE")
    assert not phone.packs(160)


def test_it_says_that_nothing_is_left_once_everything_was_dropped(phone, gallery):
    assert phone.ask("empty") == "true"
    bring(phone, gallery, level=384)
    assert phone.ask("empty") == "false"
    phone.ask("drop", 0)
    assert phone.ask("empty") == "true"
    phone.ask("reopen")
    assert phone.picture(160, gallery.photos[1]) is None


def test_the_server_tells_it_whose_the_session_is(phone, gallery):
    """`App` opens what is kept by that answer, which an account gets only if it says it minds."""
    them = accounts.Account("ab" * 8, "Them", [1], False, "2026-12-30")
    accounts.save(gallery.out, gallery.key, them, "kavu-mote-sipa-ruba")
    entered = gallery.sign_in("kavu-mote-sipa-ruba").getheader("Set-Cookie").split(";")[0]
    origin = f"http://127.0.0.1:{gallery.server.server_address[1]}"
    assert json.loads(phone.ask("get", origin, SESSION % gallery.cookie(), "/api/mark"))["who"] == ""
    assert json.loads(phone.ask("get", origin, entered, "/api/mark"))["who"] == them.id
