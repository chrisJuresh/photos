"""What was triaged out, and that no picture of a photograph marked on that page gets out."""

from __future__ import annotations

import hashlib
import importlib.util
import json
import sqlite3
import subprocess
import sys

import pytest
import synthetic
from client_js import ROOT, call, needs_node
from test_grid import get_json, http_request, make_grid  # noqa: F401 -- a fixture

from photolib import config, grid, hidden, pack, restore_state, sealed

HOOK = ROOT / ".claude" / "hooks" / "hidden-photos.py"
OUT = "ui/src/out/out.js"

_spec = importlib.util.spec_from_file_location("hidden_photos", HOOK)
hook = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(hook)


def post(port: int, payload: dict, origin: str | None = None):
    status, _, body = http_request(port, "POST", "/api/out", body=json.dumps(payload).encode(), headers=(
        ("Origin", origin or f"http://127.0.0.1:{port}"), ("Content-Type", "application/json")))
    return status, json.loads(body)


def add_file(conn, name: str, path: str, *, kind="image", ext=".jpg", state="published", blur=b"123456", w=10, h=10):
    sha256 = synthetic.sha_of(name)
    conn.execute(
        "INSERT INTO file (sha256, size, ext, kind, width, height, taken_at, thumbhash, state, feature_ver) "
        "VALUES (?, 1, ?, ?, ?, ?, '2020-01-01T00:00:00', ?, ?, '')", (sha256, ext, kind, w, h, blur, state))
    conn.execute("INSERT INTO origin (path, root, ext, size, sha256, seen_at) VALUES (?, 'r', ?, 1, ?, '')",
                 (path, ext, sha256))
    return sha256


@pytest.fixture
def library(make_grid):  # noqa: F811
    """A pair and a video taken out by hand, and three files a rule took."""
    grid = make_grid(count=4, thumbnails=2, substrates=2)
    with sqlite3.connect(grid.roots.catalog_db) as conn:
        grid.jpeg = add_file(conn, "jpeg", r"G:\photos\a\P1.JPG")
        grid.raw = add_file(conn, "raw", r"G:\photos\a\P1.RW2", kind="raw_image", ext=".rw2")
        grid.video = add_file(conn, "video", r"G:\photos\a\P1.MP4", kind="video", ext=".mp4")
        grid.near = add_file(conn, "near", r"G:\photos\a\P1.2.jpg")
        grid.small = add_file(conn, "small", r"G:\photos\c\s.jpg", state="excluded", w=64, h=64)
        grid.big = add_file(conn, "big", r"G:\photos\c\b.jpg", state="excluded", w=100, h=2000)
        add_file(conn, "blank", r"G:\photos\c\n.jpg", state="excluded", blur=None)
    with sqlite3.connect(grid.roots.state_db) as conn:
        conn.executemany("INSERT INTO triage_override VALUES (?, 'exclude', '')",
                         [(one,) for one in (grid.jpeg, grid.raw, grid.video)])
    return grid


def listed(grid, which: str) -> dict:
    return get_json(grid.port, f"/api/out?list={which}")


def test_each_list_holds_what_was_taken_out_that_way(library):
    picked = listed(library, "picked")
    assert {photo["s"] for photo in picked["photos"]} == {library.jpeg, library.raw, library.video}
    assert {photo["name"] for photo in picked["photos"]} == {"P1.JPG", "P1.RW2", "P1.MP4"}
    assert picked["counts"] == {"picked": 3, "rules": 2, "marked": 0, "no_preview": 1}
    ruled = listed(library, "rules")["photos"]
    assert [photo["s"] for photo in ruled] == [library.big, library.small]
    assert all(photo["hidden"] for photo in ruled) and not any(photo["hidden"] for photo in picked["photos"])
    assert listed(library, "marked")["photos"] == []


@pytest.mark.parametrize("which", ["picked", "rules"])
def test_paging_gives_everything_once(library, which):
    from photolib import db

    conn = db.connect(library.roots.catalog_db, library.roots.state_db, read_only=True)
    whole = [photo["s"] for photo in hidden.page(conn, which)["photos"]]
    found, cursor = [], {}
    while cursor is not None:
        part = hidden.page(conn, which, *(str(value) for value in cursor.values()), limit=1)
        found += [photo["s"] for photo in part["photos"]]
        cursor = part["next"]
    conn.close()
    assert found == whole and len(whole) == len(set(whole)) > 1


def test_a_mark_covers_the_raw_and_the_jpeg_and_nothing_else(library):
    status, done = post(library.port, {"photos": [library.jpeg], "hidden": True})
    assert (status, done["marked"]) == (200, 2)
    assert set(done["photos"]) == {library.jpeg, library.raw}
    assert {photo["s"] for photo in listed(library, "marked")["photos"]} == {library.jpeg, library.raw}
    assert {p["s"]: p["hidden"] for p in listed(library, "picked")["photos"]}[library.video] is False
    assert post(library.port, {"photos": [library.raw], "hidden": False})[1]["marked"] == 0


def test_no_address_sends_a_picture_of_a_marked_photograph(library):
    roots, sha256, other = library.roots, library.rows[0][1], library.rows[1][1]
    for path in (config.substrate_path(roots.substrate_root, sha256), config.mid_path(roots.thumb_root, sha256)):
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(b"picture")
    packed = config.pack_root(roots.thumb_root)
    packed.mkdir()
    for size in (pack.SMALL, pack.LARGE):
        pack.append(packed, [(bytes.fromhex(sha256), bytes(size.slot))], size)
    key, held = sealed.new_key(), config.hosted_root(roots.catalog_db) / "key"
    full = sealed.picture_name(key, sha256[:16], "full")
    for path, data in ((held, key), (roots.full_root / full, sealed.seal(key, full, b"picture"))):
        path.parent.mkdir(parents=True)
        path.write_bytes(data)
    with sqlite3.connect(roots.catalog_db) as conn:
        face = conn.execute(
            "INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop) "
            "VALUES (?, 0, 0, 0, 1, 1, 1, 1, x'', x'31')", (sha256,)).lastrowid
    addresses = [f"/{tier}/{sha256}.webp" for tier in "tmdo"] + [f"/o/{sha256}.webp?large", f"/f/{face}", f"/x/{sha256}.avif"]
    textures = [f"/g?s={sha256}", f"/g?l={sha256}"]

    def answers(headers=()):
        return [http_request(library.port, "GET", path, headers=headers) for path in addresses]

    assert [answer[0] for answer in answers()] == [200] * 7
    assert all(http_request(library.port, "GET", path)[2][0] == 1 for path in textures)
    assert dict(answers()[3][1])["Cache-Control"] == "no-store"

    post(library.port, {"photos": [sha256], "hidden": True})
    refused = [*answers(), *answers((("If-None-Match", f'"{sha256}"'),))]
    assert {(status, body) for status, _, body in refused} == {(403, b'{"error":"hidden"}')}
    assert all(http_request(library.port, "GET", path)[2] == b"\0" for path in textures)
    assert http_request(library.port, "GET", f"/t/{other}.webp")[0] == 200

    post(library.port, {"photos": [sha256], "hidden": False})
    assert [answer[0] for answer in answers()] == [200] * 7


def test_a_pair_is_known_whatever_its_letters_and_a_shared_raw_waits_for_both(library):
    with sqlite3.connect(library.roots.catalog_db) as conn:
        one = add_file(conn, "one", r"G:\photos\d\P2.JPG")
        two = add_file(conn, "two", r"G:\photos\e\P2.JPG")
        raw = add_file(conn, "shared", r"G:\photos\d\p2.rw2", kind="raw_image", ext=".rw2")
        conn.execute("INSERT INTO origin (path, root, ext, size, sha256, seen_at) "
                     "VALUES ('G:\\photos\\e\\P2.RW2', 'r', '.rw2', 1, ?, '')", (raw,))
    conn.close()
    assert set(post(library.port, {"photos": [one, two], "hidden": True})[1]["photos"]) == {one, two, raw}
    assert post(library.port, {"photos": [one], "hidden": False})[1]["photos"] == [one]
    assert set(post(library.port, {"photos": [two], "hidden": False})[1]["photos"]) == {two, raw}


def test_a_server_on_a_copy_goes_by_marks_made_later_in_the_real_state(migrated, tmp_path):
    copy, real = tmp_path / "copy.sqlite3", tmp_path / "real.sqlite3"
    for path in (copy, real):
        sqlite3.connect(path).close()
    with sqlite3.connect(real) as writer:
        writer.execute("CREATE TABLE x (y)")
    marks = hidden.Marks(migrated[0], copy, real, tmp_path / "absent.sqlite3")
    assert marks.now() == frozenset()
    with writer:
        writer.execute(hidden.SCHEMA)
        writer.execute(f"INSERT INTO {hidden.TABLE} VALUES ('a', '')")
    assert marks.now() == {"a"}
    with writer:
        writer.execute(f"DELETE FROM {hidden.TABLE}")
    assert marks.now() == frozenset()
    marks.close()
    writer.close()


def test_a_page_is_told_which_of_its_photographs_are_hidden(library):
    sha256 = library.rows[1][1]
    page = "/api/photos?kind=image&kind=raw_image"
    assert "hidden" not in get_json(library.port, page)
    post(library.port, {"photos": [sha256], "hidden": True})
    assert get_json(library.port, page)["hidden"] == [sha256]
    assert get_json(library.port, page + "&stack=on")["hidden"] == [sha256]
    # Its address on such a page is one no browser has kept, or keeps.
    post(library.port, {"photos": [sha256], "hidden": False})
    kept = {path: http_request(library.port, "GET", f"/t/{sha256}.webp{path}")[1]["Cache-Control"] for path in ("", "?hidden")}
    assert "immutable" in kept[""] and kept["?hidden"] == "no-store"


def test_everything_a_rule_took_out_is_hidden_without_a_mark(library):
    from photolib import db

    roots = library.roots
    synthetic.write_thumbnails(roots.thumb_root, [library.big, library.video])
    assert http_request(library.port, "GET", f"/o/{library.big}.webp")[0] == 403
    assert http_request(library.port, "GET", f"/t/{library.big}.webp")[0] == 403
    assert http_request(library.port, "GET", f"/o/{library.video}.webp")[0] == 200
    post(library.port, {"photos": [library.big], "hidden": False})
    assert http_request(library.port, "GET", f"/o/{library.big}.webp")[0] == 403
    post(library.port, {"photos": [library.video], "hidden": True})
    conn = db.connect(roots.catalog_db, roots.state_db, read_only=True)
    assert hidden.allowed(conn, [library.big, library.video, library.jpeg]) == [library.jpeg]
    conn.close()


def test_taking_it_out_by_hand_as_well_does_not_show_it(library):
    from photolib import db

    roots = library.roots
    with sqlite3.connect(roots.state_db) as state:
        state.execute("INSERT INTO triage_override VALUES (?, 'exclude', '')", (library.big,))
    state.close()
    with sqlite3.connect(roots.catalog_db) as catalog:
        catalog.execute(
            "INSERT INTO promotion (sha256, intent, object_relpath, size, decided_by, status, started_at, updated_at) "
            "VALUES (?, 'unlink', '', 1, 'rule 1 seq 0 camera = 1', 'done', '', '')", (library.big,))
    catalog.close()
    conn = db.connect(roots.catalog_db, roots.state_db, read_only=True)
    assert hidden.allowed(conn, [library.big]) == []
    assert "taken out by rule 1" in hidden.why(conn, library.big)
    assert http_request(library.port, "GET", f"/o/{library.big}.webp")[0] == 403
    assert library.big in [photo["s"] for photo in listed(library, "rules")["photos"]]
    assert library.big not in [photo["s"] for photo in listed(library, "picked")["photos"]]
    conn.close()


@pytest.mark.parametrize("payload, field", [
    ({"photos": [], "hidden": True}, "photos"),
    ({"photos": ["../x"], "hidden": True}, "photos"),
    ({"photos": "a" * 64, "hidden": True}, "photos"),
    ({"photos": ["a" * 64]}, "hidden"),
    ({"photos": ["a" * 64], "hidden": 1}, "hidden"),
])
def test_a_bad_mark_is_refused(library, payload, field):
    assert post(library.port, payload) == (400, {"error": field})


def test_another_site_cannot_take_a_mark_off(library):
    post(library.port, {"photos": [library.jpeg], "hidden": True})
    assert post(library.port, {"photos": [library.jpeg], "hidden": False}, "http://evil.example")[0] == 403
    assert listed(library, "marked")["counts"]["marked"] == 2


@pytest.mark.parametrize("query", ["", "list=x", "list=picked&after=1", f"list=rules&after=x&after_sha={'a' * 64}"])
def test_a_bad_list_is_refused(library, query):
    assert http_request(library.port, "GET", f"/api/out?{query}")[0] == 400


def test_marks_outlive_rolling_triage_back(migrated, tmp_path):
    _, state = migrated
    snapshot = tmp_path / "state-1.sqlite3"
    conn = sqlite3.connect(state)
    conn.execute("VACUUM INTO ?", (str(snapshot),))
    with conn:
        conn.execute(hidden.SCHEMA)
        conn.execute(f"INSERT INTO {hidden.TABLE} VALUES ('a', '')")
    conn.close()
    restore_state.restore(snapshot, state, port=1)
    conn = sqlite3.connect(state)
    assert hidden.marked(conn, "main") == {"a"}
    conn.close()


def test_a_blurred_copy_keeps_the_shape_and_nothing_else(tmp_path):
    from PIL import Image

    source, target = tmp_path / "a.png", tmp_path / "b.png"
    image = Image.new("RGB", (400, 200), "white")
    image.paste("black", (190, 90, 194, 94))
    image.save(source)
    hidden.blur(source, target)
    with Image.open(target) as made:
        assert made.size == (400, 200)
        assert made.convert("L").getextrema()[0] > 200


# --- the hook ------------------------------------------------------------------------


@pytest.fixture
def guarded(migrated, tmp_path, monkeypatch):
    """A library whose one marked photograph has these bytes, and one a rule took out."""
    content = b"a photograph"
    sha256 = hashlib.sha256(content).hexdigest()
    catalog, state = migrated
    with sqlite3.connect(catalog) as conn:
        conn.execute("INSERT INTO file (sha256, size, ext, state, feature_ver) VALUES (?, 1, '.jpg', 'excluded', '')",
                     (hashlib.sha256(b"from a cache").hexdigest(),))
    conn.close()
    (tmp_path / "ruled.jpg").write_bytes(b"from a cache")
    with sqlite3.connect(state) as conn:
        conn.execute(hidden.SCHEMA)
        conn.execute(f"INSERT INTO {hidden.TABLE} VALUES (?, '')", (sha256,))
    conn.close()
    settings = tmp_path / "config.toml"
    settings.write_text(f"state_db = '{state}'\ncatalog_db = '{catalog}'\n", encoding="utf-8")
    monkeypatch.setenv("PHOTOLIB_CONFIG", str(settings))
    (tmp_path / "copy.JPG").write_bytes(content)
    (tmp_path / "other.jpg").write_bytes(b"another")
    (tmp_path / f"{sha256}.webp").write_bytes(b"its thumbnail")
    (tmp_path / "notes.txt").write_bytes(content)
    return tmp_path, sha256, state


def ask(folder, tool_input: dict) -> str:
    result = subprocess.run([sys.executable, "-S", str(HOOK)], capture_output=True, check=True,
                            encoding="utf-8", input=json.dumps(
                                {"cwd": str(folder), "tool_name": "Read", "tool_input": tool_input}, ensure_ascii=False))
    if not result.stdout:
        return "allow"
    return json.loads(result.stdout)["hookSpecificOutput"]["permissionDecision"]


def test_claude_cannot_open_a_marked_photograph_by_any_name(guarded):
    folder, sha256, _ = guarded
    assert ask(folder, {"file_path": str(folder / "copy.JPG")}) == "deny"
    assert ask(folder, {"file_path": "copy.JPG"}) == "deny"
    assert ask(folder, {"file_path": str(folder / f"{sha256}.webp")}) == "deny"
    assert ask(folder, {"url": (folder / "copy.JPG").as_uri()}) == "deny"
    assert ask(folder, {"url": f"http://127.0.0.1:8770/d/{sha256}.webp"}) == "deny"


def test_claude_cannot_open_what_a_rule_took_out(guarded):
    folder, _, _ = guarded
    assert ask(folder, {"file_path": str(folder / "ruled.jpg")}) == "deny"
    sha256 = hashlib.sha256(b"from a cache").hexdigest()
    assert ask(folder, {"file_path": f"E:/photolib/thumb/{sha256[:2]}/{sha256}.webp"}) == "deny"


def test_nor_by_a_path_written_another_way(guarded, monkeypatch):
    folder, _, _ = guarded
    monkeypatch.setenv("USERPROFILE", str(folder))
    monkeypatch.setenv("HOME", str(folder))
    for name in ("café.jpg", "写真.jpg"):
        (folder / name).write_bytes((folder / "copy.JPG").read_bytes())
        assert ask(folder, {"file_path": str(folder / name)}) == "deny"
        assert ask(folder, {"url": (folder / name).as_uri()}) == "deny"
    assert ask(folder, {"file_path": "~/copy.JPG"}) == "deny"
    if folder.drive:
        assert ask(folder, {"url": f"file://{(folder / 'copy.JPG').as_posix()}"}) == "deny"
        unix = f"/{folder.drive[0].lower()}{folder.as_posix()[2:]}"
        assert ask(folder, {"file_path": f"{unix}/copy.JPG"}) == "deny"
    batch = [{"name": "computer", "input": {"action": "screenshot"}},
             {"name": "navigate", "input": {"url": (folder / "copy.JPG").as_uri()}}]
    assert ask(folder, {"actions": batch}) == "deny"
    assert ask(folder, {"actions": batch[:1]}) == "allow"


def test_everything_else_opens(guarded):
    folder, _, _ = guarded
    for name in ("other.jpg", "notes.txt", "missing.jpg"):
        assert ask(folder, {"file_path": str(folder / name)}) == "allow"
    assert ask(folder, {"url": "https://example.com/copy.JPG"}) == "allow"


def test_pictures_stay_shut_when_the_marks_cannot_be_read(guarded, monkeypatch):
    folder, _, state = guarded
    state.write_bytes(b"not a database, and long enough to be taken for one" * 20)
    assert ask(folder, {"file_path": str(folder / "other.jpg")}) == "deny"
    assert ask(folder, {"file_path": str(folder / "notes.txt")}) == "allow"
    state.unlink()  # no library here at all
    assert ask(folder, {"file_path": str(folder / "copy.JPG")}) == "allow"


def test_the_hook_reads_the_table_the_website_writes():
    assert f"FROM {hidden.TABLE}" in HOOK.read_text(encoding="utf-8")
    settings = json.loads((ROOT / ".claude" / "settings.json").read_text(encoding="utf-8"))
    assert "hidden-photos.py" in json.dumps(settings["hooks"]["PreToolUse"])


# --- the page ------------------------------------------------------------------------


@needs_node
def test_a_press_takes_one_and_shift_takes_the_run():
    photos = [{"s": name, "hidden": False} for name in "abcd"]
    assert call(OUT, "pressed", photos, 2) == ["c"]
    assert call(OUT, "pressed", photos, 1, 3) == ["b", "c", "d"]
    assert call(OUT, "pressed", photos, 2, 0) == ["a", "b", "c"]
    after = call(OUT, "marked", photos, ["b", "z"], True)
    assert [photo["hidden"] for photo in after] == [False, True, False, False]


def test_only_the_owners_switch_shows_a_hidden_photograph(library):
    drawn = [("Sec-Fetch-Dest", "image")]
    synthetic.write_thumbnails(library.roots.thumb_root, [library.big, library.video])
    post(library.port, {"photos": [library.video], "hidden": True})
    for sha256 in (library.big, library.video):
        for query in ("", "?large", "?now", "?show=0", "?shown"):
            assert http_request(library.port, "GET", f"/o/{sha256}.webp{query}")[0] == 403
            assert http_request(library.port, "GET", f"/o/{sha256}.webp{query}", headers=drawn)[0] == 403
        for query in ("?show", "?large&show"):
            assert http_request(library.port, "GET", f"/o/{sha256}.webp{query}")[0] == 403  # not by a page
            status, headers, _ = http_request(library.port, "GET", f"/o/{sha256}.webp{query}", headers=drawn)
            assert (status, headers["Cache-Control"]) == (200, "no-store")
        assert all(http_request(library.port, "GET", f"/{tier}/{sha256}.webp?show", headers=drawn)[0] == 403 for tier in "tmd")
    assert listed(library, "marked")["counts"]["marked"] == 1  # and seeing it takes no mark off


def test_why_says_what_is_recorded(library):
    from photolib import db

    with sqlite3.connect(library.roots.catalog_db) as conn:
        conn.execute(
            "INSERT INTO promotion (sha256, intent, object_relpath, size, decided_by, status, started_at, updated_at) "
            "VALUES (?, 'unlink', '', 1, 'rule 1 seq 0 camera = 1', 'done', '', '')", (library.big,))
    conn.close()
    conn = db.connect(library.roots.catalog_db, library.roots.state_db, read_only=True)
    assert "b.jpg: taken out by rule 1 seq 0 camera = 1" in hidden.why(conn, library.big)
    assert "P1.MP4: taken out by hand" in hidden.why(conn, library.video[:12])
    assert "not triaged out" in hidden.why(conn, library.near)
    assert hidden.why(conn, "f" * 64) == "no such file"
    assert "not an ID" in hidden.why(conn, "%")
    conn.close()


@needs_node
def test_selecting_adds_a_run_and_takes_it_out_again():
    assert call(OUT, "chosen", ["a"], ["a", "b"]) == ["a", "b"]
    assert call(OUT, "chosen", ["a", "b", "c"], ["a", "b"]) == ["c"]


@needs_node
def test_the_page_asks_for_a_hidden_picture_only_when_told_to():
    assert call(OUT, "picture", {"s": "a", "hidden": True}) == "/o/a.webp"
    assert call(OUT, "picture", {"s": "a", "hidden": True}, {"large": True, "show": True}) == "/o/a.webp?large&show"
    assert call(OUT, "picture", {"s": "a", "hidden": False}, {"show": True}) == "/o/a.webp"


def test_the_hosted_site_has_no_marks_and_refuses_nothing():
    class Hosted(grid.GridServer):
        def __init__(self):
            pass

    assert Hosted().refused(["a" * 64]) == set() and not Hosted().refuses("a" * 64)
