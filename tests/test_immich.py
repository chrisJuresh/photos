"""Tests for the Immich upload pass.

Every test runs against a temporary catalog, a temporary vault of a few bytes per
file, and a fake Immich server on 127.0.0.1 that speaks the few endpoints the passes
use. Nothing here opens a path from config.toml or reaches the network.
"""

from __future__ import annotations

import hashlib
import json
import threading
import uuid
from email.parser import BytesParser
from email.policy import HTTP
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import pytest

from photolib.immich import (
    Immich,
    ImmichRefused,
    Report,
    api_key,
    groups,
    made,
    mirror,
    open_ledger,
    outdated,
    owed,
    run,
    sent,
    stacked,
    tiles,
)

KEY = "test-key"


def sha_of(seed: str) -> str:
    """A 64-hex string that reads as a hash without being one."""
    return (seed * 64)[:64]


class FakeImmich:
    """Assets keyed by the checksum of their bytes, as Immich deduplicates them."""

    def __init__(self) -> None:
        self.assets: dict[str, dict] = {}  # sha1 -> {"id", "filename", fields...}
        self.stacks: list[list[str]] = []  # every one asked for, in order
        self.standing: dict[str, list[str]] = {}  # id -> asset ids, primary first
        self.fail_uploads = False
        self.import_paths = ["/vault"]
        self.on_disk: set[str] = set()  # what the next scan finds
        self.library: list[str] = []  # what it has found; a path is its own asset id
        self.page_size = 1000
        self.albums: dict[str, tuple[str, list[str]]] = {}  # id -> (name, asset ids)
        self.refused: set[str] = set()  # asset ids no album will take
        fake = self

        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *args) -> None:
                pass

            def answer(self, status: int, payload: dict) -> None:
                body = json.dumps(payload).encode()
                self.send_response(status)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)

            def do_GET(self) -> None:
                if self.path == "/api/albums":
                    return self.answer(200, [{"id": i, "albumName": a[0]} for i, a in fake.albums.items()])
                if self.path == "/api/stacks":
                    found = [
                        {"id": i, "primaryAssetId": held[0], "assets": [{"id": a} for a in held]}
                        for i, held in fake.standing.items()
                    ]
                    return self.answer(200, found)
                assert self.path == "/api/libraries"
                self.answer(200, [{"id": "lib", "importPaths": fake.import_paths}])

            def do_DELETE(self) -> None:
                del fake.standing[self.path.removeprefix("/api/stacks/")]
                self.send_response(204)
                self.end_headers()

            def do_PUT(self) -> None:
                ids = json.loads(self.rfile.read(int(self.headers["Content-Length"])))["ids"]
                self.answer(200, [fake.add(self.path.split("/")[3], i) for i in ids])

            def do_POST(self) -> None:
                body = self.rfile.read(int(self.headers["Content-Length"]))
                if self.headers.get("x-api-key") != KEY:
                    return self.answer(401, {"message": "Invalid API key"})
                if self.path == "/api/assets":
                    if fake.fail_uploads:
                        return self.answer(500, {"message": "boom"})
                    return self.answer(*fake.upload(self.headers["Content-Type"], body))
                if self.path == "/api/libraries/lib/scan":
                    fake.library = sorted(fake.on_disk)
                    self.send_response(204)
                    return self.end_headers()
                if self.path == "/api/search/metadata":
                    return self.answer(200, fake.search(json.loads(body)))
                if self.path == "/api/albums":
                    album_id = str(uuid.uuid4())
                    fake.albums[album_id] = (json.loads(body)["albumName"], [])
                    return self.answer(201, {"id": album_id})
                if self.path == "/api/stacks":
                    ids = json.loads(body)["assetIds"]
                    return self.answer(201, {"id": fake.stack(ids), "primaryAssetId": ids[0]})
                return self.answer(404, {})

        self.server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        self.url = f"http://127.0.0.1:{self.server.server_port}"
        threading.Thread(target=self.server.serve_forever, daemon=True).start()

    def stack(self, ids: list[str]) -> str:
        """As Immich 3 does: a stack whose primary is taken is folded in, whole."""
        self.stacks.append(ids)
        members = list(ids)
        for stack_id, held in list(self.standing.items()):
            if held[0] in ids:
                members += [a for a in self.standing.pop(stack_id) if a not in members]
            else:
                self.standing[stack_id] = [a for a in held if a not in ids]
        name = f"stack-{len(self.stacks)}"
        self.standing[name] = members
        return name

    def add(self, album_id: str, asset_id: str) -> dict:
        held = self.albums[album_id][1]
        if asset_id in self.refused:
            return {"id": asset_id, "success": False, "error": "no_permission"}
        if asset_id in held:
            return {"id": asset_id, "success": False, "error": "duplicate"}
        held.append(asset_id)
        return {"id": asset_id, "success": True}

    def search(self, query: dict) -> dict:
        assert query["libraryId"] == "lib"
        found = [path for path in self.library if query["originalPath"] in path]
        start = (query["page"] - 1) * self.page_size
        more = len(found) > start + self.page_size
        items = [{"id": f"id:{p}", "originalPath": p} for p in found[start : start + self.page_size]]
        return {"assets": {"items": items, "nextPage": str(query["page"] + 1) if more else None}}

    def upload(self, content_type: str, body: bytes) -> tuple[int, dict]:
        message = BytesParser(policy=HTTP).parsebytes(
            f"Content-Type: {content_type}\r\n\r\n".encode() + body
        )
        fields: dict[str, str] = {}
        data = b""
        filename = None
        for part in message.iter_parts():
            name = part.get_param("name", header="content-disposition")
            if name == "assetData":
                data = part.get_payload(decode=True)
                filename = part.get_filename()
            else:
                fields[name] = part.get_content().strip()
        checksum = hashlib.sha1(data).hexdigest()
        if checksum in self.assets:
            return 200, {"id": self.assets[checksum]["id"], "status": "duplicate"}
        asset = {"id": str(uuid.uuid4()), "filename": filename, "bytes": data, **fields}
        self.assets[checksum] = asset
        return 201, {"id": asset["id"], "status": "created"}

    def by_device_id(self, sha256: str) -> dict:
        return next(a for a in self.assets.values() if a["deviceAssetId"] == sha256)


@pytest.fixture
def immich():
    fake = FakeImmich()
    yield fake
    fake.server.shutdown()
    fake.server.server_close()


class Corpus:
    """Published tiles in a temporary catalog, and their bytes in a temporary vault."""

    def __init__(self, conn, root: Path) -> None:
        self.conn = conn
        self.vault = root / "vault"
        self.next_id = 0

    def file(self, seed: str, ext: str, name: str, *, taken_at="2024-07-04T14:51:35", write=True) -> str:
        sha256 = sha_of(seed)
        relpath = f"{sha256[:2]}\\{sha256[2:4]}\\{sha256}{ext}"
        self.conn.execute(
            "INSERT INTO file (sha256, size, ext, kind, taken_at, vault_relpath, state, feature_ver)"
            " VALUES (?, ?, ?, 'image', ?, ?, 'published', '{}')",
            (sha256, len(seed) * 3, ext, taken_at, relpath),
        )
        self.conn.execute(
            "INSERT INTO origin (path, root, ext, size, mtime_ns, sha256, seen_at)"
            " VALUES (?, 'sd', ?, ?, 1700000000000000000, ?, '2026-08-01')",
            (f"G:\\photos\\sd\\DCIM\\{name}", ext, len(seed) * 3, sha256),
        )
        if write:
            target = self.vault / relpath.replace("\\", "/")
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(seed.encode() * 3)
        return sha256

    def tile(self, *shas: str, sort_key: str = "2024-07-04T14:51:35") -> None:
        self.next_id += 1
        self.conn.execute(
            "INSERT INTO photo (id, rep_sha256, sort_key) VALUES (?, ?, ?)",
            (self.next_id, shas[0], sort_key),
        )
        for sha256 in shas:
            self.conn.execute(
                "INSERT INTO photo_member (sha256, photo_id) VALUES (?, ?)", (sha256, self.next_id)
            )
        self.conn.commit()


@pytest.fixture
def corpus(conn, tmp_path: Path) -> Corpus:
    return Corpus(conn, tmp_path)


@pytest.fixture
def ledger(tmp_path: Path):
    connection = open_ledger(tmp_path / "immich.sqlite3")
    yield connection
    connection.close()


def upload(corpus: Corpus, ledger, immich: FakeImmich, key: str = KEY) -> Report:
    return run(
        tiles(corpus.conn), ledger, Immich(immich.url, key), immich.url, corpus.vault, say=lambda _: None
    )


def raw_and_jpeg(corpus: Corpus) -> tuple[str, str]:
    """A JPEG representative and its RAW, as one tile."""
    jpeg = corpus.file("a", ".jpg", "P1080096.JPG")
    raw = corpus.file("b", ".rw2", "P1080096.RW2")
    corpus.tile(jpeg, raw)
    return jpeg, raw


def test_uploads_every_member_and_stacks_the_pair_rep_first(corpus, ledger, immich) -> None:
    jpeg, raw = raw_and_jpeg(corpus)
    alone = corpus.file("c", ".jpg", "P1080097.JPG")
    corpus.tile(alone, sort_key="2024-07-04T14:52:00")

    report = upload(corpus, ledger, immich)

    assert (report.created, report.duplicate, report.stacks) == (3, 0, 1)
    assert set(sent(ledger, immich.url)) == {jpeg, raw, alone}
    assert immich.stacks == [[immich.by_device_id(jpeg)["id"], immich.by_device_id(raw)["id"]]]
    assert stacked(ledger, immich.url) == {jpeg}


def test_sends_the_original_name_the_bytes_and_the_capture_time(corpus, ledger, immich) -> None:
    jpeg, _ = raw_and_jpeg(corpus)

    upload(corpus, ledger, immich)

    asset = immich.by_device_id(jpeg)
    assert asset["filename"] == "P1080096.JPG"
    assert asset["bytes"] == b"aaa"
    assert asset["fileCreatedAt"] == "2024-07-04T14:51:35"
    assert asset["fileModifiedAt"] == "2023-11-14T22:13:20.000Z"
    assert asset["deviceId"] == "photolib"


def test_a_capture_time_the_catalog_lacks_falls_back_to_the_file_time(corpus, ledger, immich) -> None:
    sha256 = corpus.file("a", ".jpg", "a.jpg", taken_at=None)
    corpus.tile(sha256)

    upload(corpus, ledger, immich)

    assert immich.by_device_id(sha256)["fileCreatedAt"] == "2023-11-14T22:13:20.000Z"


def test_a_rerun_of_a_finished_pass_sends_nothing(corpus, ledger, immich) -> None:
    raw_and_jpeg(corpus)
    upload(corpus, ledger, immich)

    report = upload(corpus, ledger, immich)

    assert (report.owed_files, report.owed_stacks, report.created, report.stacks) == (0, 0, 0, 0)
    assert len(immich.stacks) == 1


def test_a_file_the_server_already_holds_is_recorded_and_still_stacked(corpus, ledger, immich) -> None:
    jpeg, raw = raw_and_jpeg(corpus)
    # The phone app got there first, under a name of its own.
    immich.assets[hashlib.sha1(b"aaa").hexdigest()] = {"id": "from-the-phone", "deviceAssetId": "IMG_0001"}

    report = upload(corpus, ledger, immich)

    assert (report.created, report.duplicate) == (1, 1)
    assert sent(ledger, immich.url)[jpeg] == "from-the-phone"
    assert immich.stacks == [["from-the-phone", immich.by_device_id(raw)["id"]]]


def test_a_bad_key_stops_the_pass_before_anything_is_recorded(corpus, ledger, immich) -> None:
    raw_and_jpeg(corpus)

    with pytest.raises(ImmichRefused):
        upload(corpus, ledger, immich, key="wrong")

    assert sent(ledger, immich.url) == {}
    assert immich.assets == {}


def test_a_failed_upload_is_named_and_a_rerun_retries_it(corpus, ledger, immich) -> None:
    jpeg, raw = raw_and_jpeg(corpus)
    immich.fail_uploads = True

    report = upload(corpus, ledger, immich)

    assert [line.split(":")[0] for line in report.failed] == [jpeg, raw]
    assert (report.created, report.stacks) == (0, 0)

    immich.fail_uploads = False
    report = upload(corpus, ledger, immich)

    assert (report.created, report.stacks, report.failed) == (2, 1, [])


def test_a_file_missing_from_the_vault_is_named_and_its_pair_waits(corpus, ledger, immich) -> None:
    jpeg = corpus.file("a", ".jpg", "a.jpg")
    raw = corpus.file("b", ".rw2", "a.rw2", write=False)
    corpus.tile(jpeg, raw)

    report = upload(corpus, ledger, immich)

    assert report.missing == [raw]
    assert (report.created, report.stacks) == (1, 0)
    assert immich.stacks == []


def test_only_published_tile_members_are_owed(corpus, ledger) -> None:
    kept = corpus.file("a", ".jpg", "a.jpg")
    corpus.tile(kept)
    corpus.file("b", ".jpg", "b.jpg")  # in the vault, in no tile: triage excluded it
    corpus.conn.commit()

    report = Report()
    owed(tiles(corpus.conn), sent(ledger, "x"), stacked(ledger, "x"), report)

    assert (report.tiles, report.files, report.owed_files, report.owed_bytes) == (1, 1, 1, 3)


def test_the_ledger_is_per_server(corpus, ledger, immich) -> None:
    raw_and_jpeg(corpus)
    upload(corpus, ledger, immich)

    report = Report()
    owed(tiles(corpus.conn), sent(ledger, "https://elsewhere"), stacked(ledger, "https://elsewhere"), report)

    assert (report.owed_files, report.owed_stacks) == (2, 1)


def test_the_key_comes_from_the_environment_first(tmp_path: Path) -> None:
    dotenv = tmp_path / ".env"
    dotenv.write_text("OTHER=1\nIMMICH='from-file'\n", encoding="utf-8")

    assert api_key({"IMMICH": "from-env"}, dotenv) == "from-env"
    assert api_key({}, dotenv) == "from-file"


def test_no_key_anywhere_is_refused_without_echoing_anything(tmp_path: Path) -> None:
    with pytest.raises(ImmichRefused, match="no API key"):
        api_key({}, tmp_path / ".env")


def test_a_url_that_is_not_http_is_refused() -> None:
    with pytest.raises(ImmichRefused):
        Immich("photos.chrisj.uk", KEY)


# --- the library pass --------------------------------------------------------

JPEG_AT, RAW_AT = "2024/2024-07-04/P1080096.JPG", "2024/2024-07-04/P1080096.RW2"


def pair_up(corpus: Corpus, ledger, immich: FakeImmich, paths: dict[str, str], sleep=lambda _: None):
    ticks = iter(range(0, 10_000, 100))  # so that a scan gets two looks, not three minutes
    client = Immich(immich.url, KEY)
    wanted = groups(corpus.conn, tiles(corpus.conn))
    return mirror(wanted, paths, ledger, client, immich.url, sleep=sleep, clock=lambda: next(ticks))


def test_a_new_pair_in_the_library_is_stacked_once_rep_first(corpus, ledger, immich) -> None:
    jpeg, raw = raw_and_jpeg(corpus)
    paths = {jpeg: JPEG_AT, raw: RAW_AT}
    immich.on_disk = {f"/vault/{JPEG_AT}", f"/vault/{RAW_AT}", "/vault/2024/2024-07-04/other.JPG"}
    immich.page_size = 1  # so the folder takes several pages

    report = pair_up(corpus, ledger, immich, paths)
    again = pair_up(corpus, ledger, immich, paths)

    assert (report.stacks, report.waiting, report.failed) == (1, 0, [])
    assert again.stacks == 0
    assert immich.stacks == [[f"id:/vault/{JPEG_AT}", f"id:/vault/{RAW_AT}"]]
    assert sent(ledger, immich.url)[raw] == f"id:/vault/{RAW_AT}"
    assert immich.assets == {}  # nothing was uploaded


def test_a_scan_that_is_still_running_is_waited_for(corpus, ledger, immich) -> None:
    jpeg, raw = raw_and_jpeg(corpus)
    immich.on_disk = {f"/vault/{JPEG_AT}"}

    def found_meanwhile(_: float) -> None:
        immich.library.append(f"/vault/{RAW_AT}")

    report = pair_up(corpus, ledger, immich, {jpeg: JPEG_AT, raw: RAW_AT}, found_meanwhile)

    assert (report.stacks, report.waiting) == (1, 0)


def test_a_pair_immich_has_half_of_waits_for_the_next_run(corpus, ledger, immich) -> None:
    jpeg, raw = raw_and_jpeg(corpus)
    immich.on_disk = {f"/vault/{JPEG_AT}"}

    report = pair_up(corpus, ledger, immich, {jpeg: JPEG_AT, raw: RAW_AT})

    assert (report.stacks, report.waiting) == (0, 1)
    assert (immich.stacks, stacked(ledger, immich.url)) == ([], set())


def test_a_server_without_the_library_is_refused(corpus, ledger, immich) -> None:
    immich.import_paths = ["/photos/other"]

    with pytest.raises(ImmichRefused, match="/vault"):
        pair_up(corpus, ledger, immich, {})


def test_every_tile_goes_in_the_album_once_without_its_raw(corpus, ledger, immich, monkeypatch) -> None:
    monkeypatch.setattr("photolib.immich.ALBUM_BATCH", 1)  # so it takes several requests
    jpeg, raw = raw_and_jpeg(corpus)
    alone = corpus.file("c", ".jpg", "alone.JPG")
    corpus.tile(alone)
    paths = {jpeg: JPEG_AT, raw: RAW_AT, alone: "2024/2024-07-04/alone.JPG"}
    immich.on_disk = {f"/vault/{p}" for p in paths.values()} | {"/vault/2024/2024-07-04/other.JPG"}

    report = pair_up(corpus, ledger, immich, paths)

    [(name, held)] = immich.albums.values()
    assert (name, report.added, report.failed) == ("Photo vault", 2, [])
    assert sorted(held) == [f"id:/vault/{JPEG_AT}", "id:/vault/2024/2024-07-04/alone.JPG"]

    held.clear()  # taken out there by hand
    assert pair_up(corpus, ledger, immich, paths).added == 0
    assert [album[1] for album in immich.albums.values()] == [[]]


def test_many_folders_are_found_by_listing_the_whole_library(corpus, ledger, immich, monkeypatch) -> None:
    monkeypatch.setattr("photolib.immich.MANY_FOLDERS", 1)
    first, second = corpus.file("c", ".jpg", "c.JPG"), corpus.file("d", ".jpg", "d.JPG")
    corpus.tile(first)
    corpus.tile(second)
    paths = {first: "2024/2024-07-04/c.JPG", second: "2025/2025-01-01/d.JPG"}
    immich.on_disk = {f"/vault/{p}" for p in paths.values()}
    asked = []
    search = immich.search
    immich.search = lambda query: asked.append(query["originalPath"]) or search(query)

    assert pair_up(corpus, ledger, immich, paths).added == 2
    assert asked == ["/vault/"]


def test_a_deleted_album_is_made_and_filled_again(corpus, ledger, immich) -> None:
    jpeg, raw = raw_and_jpeg(corpus)
    paths = {jpeg: JPEG_AT, raw: RAW_AT}
    immich.on_disk = {f"/vault/{p}" for p in paths.values()}
    pair_up(corpus, ledger, immich, paths)
    immich.albums.clear()

    report = pair_up(corpus, ledger, immich, paths)

    assert (report.added, report.stacks) == (1, 0)
    assert [album[1] for album in immich.albums.values()] == [[f"id:/vault/{JPEG_AT}"]]


def test_a_photograph_the_album_refuses_is_named_and_tried_again(corpus, ledger, immich) -> None:
    alone = corpus.file("c", ".jpg", "alone.JPG")
    corpus.tile(alone)
    immich.on_disk = {f"/vault/{JPEG_AT}"}
    immich.refused = {f"id:/vault/{JPEG_AT}"}

    report = pair_up(corpus, ledger, immich, {alone: JPEG_AT})
    immich.refused = set()
    again = pair_up(corpus, ledger, immich, {alone: JPEG_AT})

    assert (report.added, report.failed) == (0, [f"album {alone}: no_permission"])
    assert (again.added, again.failed) == (1, [])


# --- the grid's stacks -------------------------------------------------------


class Shoot:
    """Four photographs in the library, each a JPEG with its RAW, and the grid's stacks of them."""

    def __init__(self, corpus: Corpus, ledger, immich: FakeImmich) -> None:
        self.corpus, self.ledger, self.immich = corpus, ledger, immich
        self.paths: dict[str, str] = {}
        self.sha: dict[str, str] = {}
        for name, raw in zip("abcd", "1234", strict=True):
            self.sha[name] = corpus.file(name, ".jpg", f"{name}.JPG")
            corpus.tile(self.sha[name], corpus.file(raw, ".rw2", f"{name}.RW2"))
            self.paths[self.sha[name]] = f"2024/2024-07-04/{name}.JPG"
            self.paths[sha_of(raw)] = f"2024/2024-07-04/{name}.RW2"
        immich.on_disk = {f"/vault/{path}" for path in self.paths.values()}

    def stacked(self, *stacks: str, level: str = "balanced") -> None:
        """Each a run of names, the best-scoring first. A name left out is alone."""
        self.corpus.conn.execute("DELETE FROM stack WHERE level = ?", (level,))
        for names in stacks:
            for score, name in enumerate(reversed(names)):
                self.corpus.conn.execute(
                    "INSERT INTO stack (level, sha256, stack, score) VALUES (?, ?, ?, ?)",
                    (level, self.sha[name], self.sha[min(names)], score),
                )
        self.corpus.conn.commit()

    def mirror(self):
        return pair_up(self.corpus, self.ledger, self.immich, self.paths)

    def asset(self, name: str) -> str:
        return f"id:/vault/2024/2024-07-04/{name}"

    def shown(self) -> list[str]:
        """The stacks there as "cover: every file", JPEGs in lower case and RAWs in upper."""

        def short(asset: str) -> str:
            name, _, ext = asset.rpartition("/")[2].partition(".")
            return name.upper() if ext == "RW2" else name

        return sorted(
            f"{short(held[0])}: {''.join(sorted(map(short, held), key=lambda n: (n.lower(), n.isupper())))}"
            for held in self.immich.standing.values()
        )


@pytest.fixture
def shoot(corpus, ledger, immich) -> Shoot:
    return Shoot(corpus, ledger, immich)


def test_the_grids_stacks_are_mirrored_with_their_covers_and_raws(shoot) -> None:
    shoot.stacked("ba", "cd", level="tight")
    shoot.stacked("bac")

    report = shoot.mirror()
    again = shoot.mirror()

    assert shoot.shown() == ["b: aAbBcC", "d: dD"]
    assert (report.stacks, report.apart, report.waiting, report.failed) == (2, 0, 0, [])
    assert (again.stacks, len(shoot.immich.stacks)) == (0, 2)


def test_the_owners_corrections_and_cover_win(shoot) -> None:
    shoot.stacked("ba", "cd")
    state = shoot.corpus.conn
    state.execute("INSERT INTO state.stack_fix VALUES (?, ?, '')", (shoot.sha["c"], shoot.sha["a"]))
    state.execute("INSERT INTO state.stack_cover VALUES (?, '')", (shoot.sha["a"],))

    shoot.mirror()

    assert shoot.shown() == ["a: aAbBcC", "d: dD"]


def test_pairs_stacked_before_this_are_folded_in_without_being_taken_apart(shoot) -> None:
    shoot.mirror()
    shoot.ledger.execute("DELETE FROM stack_photo")  # as the ledger was before it said
    assert shoot.shown() == ["a: aA", "b: bB", "c: cC", "d: dD"]
    assert shoot.mirror().stacks == 0

    shoot.stacked("ba")
    report = shoot.mirror()

    assert shoot.shown() == ["b: aAbB", "c: cC", "d: dD"]
    assert (report.stacks, report.apart) == (1, 0)
    assert shoot.ledger.execute("SELECT count(*) FROM stack").fetchone() == (3,)


@pytest.mark.parametrize(
    ("before", "after", "shown"),
    [
        (["abcd"], ["ab", "cd"], ["a: aAbB", "c: cCdD"]),
        (["ab", "cd"], ["ac", "bd"], ["a: aAcC", "b: bBdD"]),
        (["abc"], ["ab"], ["a: aAbB", "c: cC", "d: dD"]),
        (["abc"], ["bac"], ["b: aAbBcC", "d: dD"]),
        (["ab"], [], ["a: aA", "b: bB", "c: cC", "d: dD"]),
        (["ab", "cd"], ["abcd"], ["a: aAbBcCdD"]),
    ],
)
def test_a_regrouping_is_followed(shoot, before, after, shown) -> None:
    shoot.stacked(*before)
    shoot.mirror()
    shoot.stacked(*after)

    report = shoot.mirror()
    sent = len(shoot.immich.stacks)
    shoot.mirror()

    assert (shoot.shown(), report.failed) == (shown, [])
    assert len(shoot.immich.stacks) == sent


def test_photographs_without_raws_that_part_are_only_unstacked(corpus, ledger, immich) -> None:
    one, two = corpus.file("a", ".jpg", "a.JPG"), corpus.file("b", ".jpg", "b.JPG")
    corpus.tile(one)
    corpus.tile(two)
    paths = {one: "2024/2024-07-04/a.JPG", two: "2024/2024-07-04/b.JPG"}
    immich.on_disk = {f"/vault/{path}" for path in paths.values()}
    corpus.conn.execute("INSERT INTO state.stack_fix VALUES (?, ?, '')", (one, two))
    pair_up(corpus, ledger, immich, paths)
    assert len(immich.standing) == 1

    corpus.conn.execute("DELETE FROM state.stack_fix")
    report = pair_up(corpus, ledger, immich, paths)

    assert (immich.standing, report.apart, report.stacks) == ({}, 1, 0)


def test_a_stack_made_there_by_hand_keeps_its_photographs(shoot) -> None:
    by_hand = [shoot.asset("c.JPG"), shoot.asset("c.RW2"), "from-the-phone"]
    shoot.immich.standing["mine"] = by_hand
    shoot.stacked("cab")

    report = shoot.mirror()
    shoot.mirror()

    assert shoot.immich.standing["mine"] == by_hand
    del shoot.immich.standing["mine"]
    assert shoot.shown() == ["a: aAbB", "d: dD"]
    assert (report.kept, report.stacks) == (1, 2)
    assert len(shoot.immich.stacks) == 2


def test_a_stack_taken_apart_there_stays_apart_until_it_changes_here(shoot) -> None:
    shoot.stacked("ab")
    shoot.mirror()
    shoot.immich.standing.clear()

    assert shoot.mirror().stacks == 0
    shoot.stacked("abc")
    shoot.mirror()

    assert shoot.shown() == ["a: aAbBcC"]


def test_a_stack_made_but_never_recorded_is_recognised(shoot) -> None:
    shoot.stacked("ab")
    shoot.mirror()
    shoot.ledger.execute("DELETE FROM stack")
    shoot.ledger.execute("DELETE FROM stack_photo")

    report = shoot.mirror()

    assert (report.stacks, report.kept) == (0, 0)
    wanted = groups(shoot.corpus.conn, tiles(shoot.corpus.conn))
    everything = [tile for group in wanted for tile in group]
    assert outdated(wanted, made(shoot.ledger, shoot.immich.url, everything)) == ([], [])


def test_a_photograph_deleted_there_does_not_hold_up_its_stack(shoot) -> None:
    shoot.mirror()
    gone = f"/vault/{shoot.paths[shoot.sha['b']]}"
    shoot.immich.on_disk.remove(gone)
    shoot.stacked("abc")

    report = shoot.mirror()

    assert (report.stacks, report.waiting) == (1, 0)
    assert "a: aABcC" in shoot.shown()


def test_a_photograph_not_found_yet_joins_on_a_later_run(shoot) -> None:
    late = f"/vault/{shoot.paths[shoot.sha['b']]}"
    shoot.immich.on_disk.remove(late)
    shoot.stacked("abc")

    report = shoot.mirror()
    shoot.immich.on_disk.add(late)
    again = shoot.mirror()

    assert (report.waiting, again.waiting) == (1, 0)
    assert shoot.shown() == ["a: aAbBcC", "d: dD"]


def test_a_photograph_the_long_listing_misses_is_asked_for_by_folder(shoot, monkeypatch) -> None:
    shoot.mirror()
    monkeypatch.setattr("photolib.immich.MANY_FOLDERS", 0)
    search, missed = shoot.immich.search, f"/vault/{shoot.paths[shoot.sha['b']]}"

    def forgetful(query: dict) -> dict:
        answer = search(query)
        if query["originalPath"] == "/vault/":
            items = answer["assets"]["items"]
            answer["assets"]["items"] = [item for item in items if item["originalPath"] != missed]
        return answer

    shoot.immich.search = forgetful
    shoot.stacked("abc")
    shoot.mirror()

    assert shoot.shown() == ["a: aAbBcC", "d: dD"]
