"""`/api/import/*` over a real server: what it answers, what it refuses, and its one job."""

from __future__ import annotations

import dataclasses
import shutil
import subprocess
import sys
import threading
import time
from pathlib import Path

import pytest
from import_media import config_in, decode_here, detector, encoder, finder, jpeg, picture, write
from test_grid import http_request
from test_triage_api import get, post

from photolib import db, import_api, migrate
from photolib.grid import GridHandler, GridServer, Roots
from photolib.pipeline import derive, importer

needs_exiftool = pytest.mark.skipif(shutil.which("exiftool") is None, reason="needs exiftool")


class Child:
    """Stands in for the importer process."""

    def __init__(self, lines=(), code=0) -> None:
        self._gate, self._lines, self.code = threading.Event(), lines, code
        self.killed = False

    @property
    def stdout(self):
        yield from self._lines
        self._gate.wait(10)

    def finish(self):
        self._gate.set()

    def kill(self):
        self.killed, self.code = True, 1
        self._gate.set()

    def wait(self):
        return self.code


@pytest.fixture
def config(tmp_path: Path):
    made = config_in(tmp_path)
    made.vault_root.mkdir(parents=True)
    migrate.apply(made.catalog_db, made.state_db)
    return made


@pytest.fixture
def server(config, monkeypatch):
    roots = Roots(**{f.name: getattr(config, f.name, None) for f in dataclasses.fields(Roots)})
    instance = GridServer(("127.0.0.1", 0), GridHandler, roots, lambda *_: None)
    instance.children = []

    def spawn(args):
        instance.children.append(Child())
        instance.children[-1].args = args
        return instance.children[-1]

    instance.imports = import_api.ImportJob(
        permitted=lambda: True, after=instance.invalidate, spawn=spawn
    )
    threading.Thread(target=lambda: instance.serve_forever(poll_interval=0.01), daemon=True).start()
    yield instance
    for child in instance.children:
        child.finish()
    instance.shutdown()
    instance.server_close()


@pytest.fixture
def review(server, config, tmp_path, monkeypatch):
    """A batch waiting to be reviewed: a pair, and one more. Gives `{file name: sha256}`."""
    monkeypatch.setattr(derive, "run", decode_here)
    card = tmp_path / "card"
    write(card / "P1.JPG", jpeg(picture(3), "2025:06:14 09:00:00"))
    write(card / "P1.RW2", jpeg(picture(3, size=(750, 500)), "2025:06:14 09:00:00"))
    write(card / "P2.JPG", jpeg(picture(4), "2025:06:14 11:00:00"))
    conn = db.connect(config.catalog_db, config.state_db)
    importer.scan(conn, config, str(card), encoder=encoder, detector=detector, finder=finder)
    found = {Path(p).name: s for p, s in conn.execute("SELECT path, sha256 FROM import_item")}
    conn.close()
    return found


def settle(server) -> None:
    deadline = time.monotonic() + 10
    while server.imports.action and time.monotonic() < deadline:
        time.sleep(0.01)
    assert server.imports.action is None


def choices(config) -> dict:
    conn = db.connect(config.catalog_db, config.state_db)
    try:
        return dict(conn.execute("SELECT sha256, choice FROM state.import_choice"))
    finally:
        conn.close()


# --- reading ----------------------------------------------------------------------


def test_the_page_and_an_empty_status(server):
    status, _, body = http_request(server.server_address[1], "GET", "/add")
    assert status == 200 and b"bundle.js" in body
    assert get(server, "/api/import") == (
        200, {"ready": True, "running": None, "error": None, "batch": None})
    assert get(server, "/api/import/shots")[0] == 409
    assert get(server, "/api/import/nothing")[0] == 404


@needs_exiftool
def test_a_pair_is_one_shot_with_both_names(server, review):
    status, payload = get(server, "/api/import/shots")
    assert status == 200
    pair, single = payload["shots"]
    assert pair["files"] == ["P1.JPG", "P1.RW2"] and single["files"] == ["P2.JPG"]
    assert pair["keep"] and pair["sure"] and not pair["old"] and pair["twin"] is None
    batch = get(server, "/api/import")[1]["batch"]
    assert batch["phase"] == "review" and batch["counts"] == {"new": 3}


@needs_exiftool
def test_pictures_are_served_for_the_batch_and_for_nothing_else(server, review, config, tmp_path):
    port = server.server_address[1]
    for tier in "tp":
        status, headers, body = http_request(port, "GET", f"/api/import/{tier}/{review['P2.JPG']}.webp")
        assert status == 200 and body[8:12] == b"WEBP"
    stranger = "ab" * 32
    write(config.thumb_root / "ab" / f"{stranger}.webp", b"private")
    write(config.catalog_db.parent / "import" / "t" / "ab" / f"{stranger}.webp", b"private")
    for path in (f"t/{stranger}.webp", "t/../../catalog.sqlite3", "t/%2e%2e/x.webp",
                 f"x/{review['P2.JPG']}.webp", f"t/{review['P2.JPG']}"):
        assert http_request(port, "GET", f"/api/import/{path}")[0] in (400, 403, 404), path


# --- deciding ---------------------------------------------------------------------------


@needs_exiftool
def test_a_decision_covers_the_pair_and_outlives_the_server(server, review, config):
    shot = get(server, "/api/import/shots")[1]["shots"][0]["s"]
    assert post(server, "/api/import/choose", {"discard": [shot]})[0] == 200
    assert choices(config) == {review["P1.JPG"]: "discard", review["P1.RW2"]: "discard"}
    assert [s["keep"] for s in get(server, "/api/import/shots")[1]["shots"]] == [False, True]
    assert post(server, "/api/import/choose", {"keep": [shot]})[0] == 200
    assert set(choices(config).values()) == {"keep"}


@needs_exiftool
@pytest.mark.parametrize("payload, status", [
    ({"discard": "x"}, 400), ({"discard": ["../x"]}, 400), ({"discard": [7]}, 400),
    ({"discard": ["0" * 64]}, 404),
])
def test_a_decision_about_anything_else_is_refused_whole(server, review, config, payload, status):
    payload = {"keep": [review["P2.JPG"]], **payload}
    assert post(server, "/api/import/choose", payload)[0] == status
    assert choices(config) == {}


@needs_exiftool
def test_nothing_is_decided_while_a_job_runs(server, review, config):
    assert post(server, "/api/import/add", {})[0] == 200
    assert post(server, "/api/import/choose", {"discard": [review["P2.JPG"]]})[0] == 409
    assert choices(config) == {}


def test_writes_are_same_origin_json_of_a_bounded_size(server):
    port = server.server_address[1]
    assert post(server, "/api/import/add", {}, origin="http://evil.example")[0] == 403
    same = ("Origin", f"http://127.0.0.1:{port}")
    assert http_request(port, "POST", "/api/import/add", body=b"{}",
                        headers=(same, ("Content-Type", "text/plain")))[0] == 415
    big = b'{"keep": ["' + b"a" * import_api.MAX_BODY + b'"]}'
    assert http_request(port, "POST", "/api/import/choose", body=big,
                        headers=(same, ("Content-Type", "application/json")))[0] == 413
    assert server.children == []


# --- the job --------------------------------------------------------------------------------


def test_one_job_at_a_time(server, tmp_path):
    card = tmp_path / "card"
    card.mkdir()
    assert post(server, "/api/import/scan", {"source": f'"{card}"'})[0] == 200
    child = server.children[0]
    assert child.args == ["scan", "--source", str(card.resolve())]
    assert get(server, "/api/import")[1]["running"] == "scan"
    status, refused = post(server, "/api/import/scan", {"source": str(card)})
    assert (status, refused["error"]) == (409, "Something is already running.")
    assert post(server, "/api/triage/rebuild", {})[0] == 409


@pytest.mark.parametrize("code, said", [
    (0, None),
    (import_api.STOPPED, "The card is not there any more."),
    (1, "The import stopped unexpectedly. Everything done so far is kept."),
])
def test_how_a_job_ended_is_said_in_words(code, said):
    called = []
    child = Child(["grouped in 0s\n", "The card is not there any more.\n"], code)
    child.finish()
    job = import_api.ImportJob(
        permitted=lambda: True, after=lambda: called.append(1), spawn=lambda args: child
    )
    job.start("scan")
    while job.action:
        time.sleep(0.01)
    assert (job.error, bool(called)) == (said, code == 0)


def test_stopping_kills_the_job_and_says_so(server):
    post(server, "/api/import/scan", {})
    assert post(server, "/api/import/stop", {})[0] == 200
    settle(server)
    assert server.children[0].killed
    assert get(server, "/api/import")[1]["error"] == "Stopped. Everything done so far is kept."


def test_a_server_on_other_databases_starts_nothing():
    job = import_api.ImportJob(permitted=lambda: False, spawn=pytest.fail)
    with pytest.raises(import_api.Refused):
        job.start("scan")


def test_a_second_import_waits_for_the_first(server, config, tmp_path):
    conn = db.connect(config.catalog_db, config.state_db)
    conn.execute("INSERT INTO import_batch (source, created_at, phase) VALUES ('E:', 'x', 'review')")
    conn.close()
    status, refused = post(server, "/api/import/scan", {"source": str(tmp_path)})
    assert status == 409 and "Finish the import in hand first" in refused["error"]


def test_a_source_is_a_folder_outside_the_library(config, tmp_path):
    roots = Roots(**{f.name: getattr(config, f.name, None) for f in dataclasses.fields(Roots)})
    card = tmp_path / "card"
    card.mkdir()
    assert import_api.check_source(f' "{card}" ', roots) == str(card.resolve())
    (tmp_path / "file.jpg").write_bytes(b"x")
    for wrong in (None, 7, "", "  ", "card", str(tmp_path / "gone"), str(tmp_path / "file.jpg"),
                  "x" * 2000, "C:\\a\0b", str(config.vault_root), str(config.vault_root.parent),
                  str(config.catalog_db.parent)):
        with pytest.raises(import_api.Refused):
            import_api.check_source(wrong, roots)


def test_the_folder_window(monkeypatch):
    def answers(text, code=0):
        return lambda *_, **__: subprocess.CompletedProcess([], code, stdout=text)

    assert import_api.pick(answers("E:/DCIM\n")) == "E:\\DCIM"
    assert import_api.pick(answers("\n")) is None
    with pytest.raises(import_api.Refused):
        import_api.pick(answers("", 1))

    def twice(*_, **__):
        with pytest.raises(import_api.Refused, match="already open"):
            import_api.pick()
        return subprocess.CompletedProcess([], 0, stdout="")

    import_api.pick(twice)


@needs_exiftool
def test_the_real_importer_runs_under_the_server_and_ends_with_it(config, tmp_path, monkeypatch):
    """The whole command line, decoder processes included, on a card with nothing to compare."""
    path = tmp_path / "config.toml"
    path.write_text("".join(
        f"{f.name} = '{getattr(config, f.name)}'\n" for f in dataclasses.fields(config)), "utf-8")
    monkeypatch.setenv("PHOTOLIB_CONFIG", str(path))
    write(tmp_path / "card" / "BROKEN.JPG", b"not a photograph")
    child = import_api._spawn(["scan", "--source", str(tmp_path / "card")])
    try:
        assert child.wait(timeout=60) == 0
    finally:
        child.kill()
    conn = db.connect(config.catalog_db, config.state_db)
    assert conn.execute("SELECT status FROM import_item").fetchall() == [("unreadable",)]
    conn.close()

    server = subprocess.Popen(
        [sys.executable, "-c", "input()"], stdin=subprocess.PIPE,
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    holder = threading.Thread(target=importer._stop_with, args=(server.pid,), daemon=True)
    ended = threading.Event()
    monkeypatch.setattr(importer.os, "_exit", lambda code: ended.set())
    holder.start()
    assert not ended.wait(0.3)
    server.communicate(b"\n")
    assert ended.wait(10)
