"""Publishing: what is sent, that it is encrypted, and that what was triaged out leaves."""

from __future__ import annotations

import dataclasses
import importlib.util
import io
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pytest
import synthetic

from photolib import browse, db, fullsize, mix, names, publish, sealed
from photolib.backup_target import LocalTarget
from photolib.config import Config, hosted_root, substrate_path
from photolib.hosted import EDGES, open_catalog


@pytest.fixture
def library(tmp_path, monkeypatch):
    from PIL import Image

    monkeypatch.setattr(publish, "WORKERS", 1)
    values = {
        f.name: "unused" if f.type == "str" else tmp_path / "absent" / f.name
        for f in dataclasses.fields(Config)
    }
    config = Config(**{
        **values,
        "catalog_db": tmp_path / "catalog.sqlite3",
        "state_db": tmp_path / "state.sqlite3",
        "substrate_root": tmp_path / "substrate",
        "full_root": tmp_path / "full",
    })
    rows = synthetic.corpus(config.catalog_db, config.state_db, count=3)
    for n, row in enumerate(rows):
        out = io.BytesIO()
        Image.new("RGB", (300, 200), (40 * n, 90, 120)).save(out, "WEBP")
        path = substrate_path(config.substrate_root, row[1])
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(out.getvalue())
    return config, [row[1] for row in rows]


def test_the_front_page_is_told_after_a_publish_and_not_after_a_dry_run(library, monkeypatch, capsys):
    config, _ = library
    monkeypatch.setattr(publish, "load", lambda: config)
    monkeypatch.setattr(publish, "run", lambda config, dry_run: [])
    told = []

    def refuse(command, *, cwd, check):
        told.append((command, cwd))
        raise OSError("no such thing")

    monkeypatch.setattr(publish.subprocess, "run", refuse)
    assert publish.main([]) == 0
    assert told == []  # it is not on this computer

    python = config.landing_root / "private/venv/Scripts/python.exe"
    python.parent.mkdir(parents=True)
    python.touch()
    assert publish.main(["--dry-run"]) == 0
    assert told == []
    assert publish.main([]) == 0  # what was published stands
    assert told == [([python, "-W", "ignore", "pipeline/sync.py"], config.landing_root)]
    assert "chrisj.uk was not brought up to date" in capsys.readouterr().out


def pictures(target: LocalTarget) -> set[str]:
    return {rel for rel in target.list() if rel.startswith("p/")}


def test_the_server_ends_with_exactly_the_gallery_and_all_of_it_sealed(library, tmp_path, capsys):
    from PIL import Image

    config, shas = library
    target = LocalTarget(tmp_path / "data")
    assert publish.run(config, target) == []
    key = publish.library_key(hosted_root(config.catalog_db))
    names = {sealed.picture_name(key, sha[:16], edge) for sha in shas for edge in EDGES}
    assert pictures(target) == names
    assert "No password yet" in capsys.readouterr().out
    for name in names:
        blob = target.read(name)
        assert b"ftypavif" not in blob
        with Image.open(io.BytesIO(sealed.unseal(key, name, blob))) as image:
            assert image.format == "AVIF"
            assert not image.getexif() and "xmp" not in image.info

    # One is triaged out: its pictures leave the server and this computer's copy.
    conn = db.connect(config.catalog_db, config.state_db)
    conn.execute("DELETE FROM photo WHERE rep_sha256 = ?", (shas[0],))
    conn.close()
    assert publish.run(config, target) == []
    left = {sealed.picture_name(key, sha[:16], edge) for sha in shas[1:] for edge in EDGES}
    assert pictures(target) == left == publish._held(hosted_root(config.catalog_db))


def test_the_faces_go_too_sealed_and_go_with_their_photograph(library, tmp_path, capsys):
    config, shas = library
    conn = db.connect(config.catalog_db, config.state_db)
    conn.executemany("INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, grp)"
                     " VALUES (?, ?, .1, .1, .1, .1, 1, 20, x'', ?, 1)",
                     [(shas[0], 1, b"one"), (shas[1], 1, b"two"), (shas[1], 2, b"two"), ("f" * 64, 1, b"not here"),
                      (shas[2], 1, b"nobody"), (shas[2], 2, b"too vague")])
    conn.execute("INSERT INTO state.face_said VALUES (?, 1, NULL, 1, 'now')", (shas[2],))
    conn.execute("UPDATE face SET grp = NULL WHERE crop = ?", (b"too vague",))
    target = LocalTarget(tmp_path / "data")
    assert publish.run(config, target) == []
    key = publish.library_key(hosted_root(config.catalog_db))
    one, two = (sealed.picture_name(key, publish.crop_name(crop), publish.CROP) for crop in (b"one", b"two"))
    assert len(pictures(target)) == len(shas) * len(EDGES) + 2 and {one, two} <= pictures(target)
    assert sealed.unseal(key, one, target.read(one)) == b"one"
    capsys.readouterr()
    publish.run(config, target, dry_run=True)
    assert "and 0 faces" in capsys.readouterr().out
    conn.execute("UPDATE face SET crop = ? WHERE crop = ?", (b"again", b"two"))
    conn.execute("DELETE FROM photo WHERE rep_sha256 = ?", (shas[0],))
    conn.close()
    publish.run(config, target)
    assert not {one, two} & pictures(target) and len(pictures(target)) == 2 * len(EDGES) + 1


def test_a_second_run_makes_and_sends_nothing(library, tmp_path, capsys):
    config, _ = library
    target = LocalTarget(tmp_path / "data")
    publish.run(config, target)
    before = {rel: (target.root / rel).stat().st_mtime_ns for rel in pictures(target)}
    capsys.readouterr()
    publish.run(config, target)
    assert "0 pictures sent, 0 taken off" in capsys.readouterr().out
    assert before == {rel: (target.root / rel).stat().st_mtime_ns for rel in pictures(target)}


def test_each_goes_at_its_own_size_from_the_jpeg_where_there_is_one(library, tmp_path, capsys):
    from PIL import Image

    config, shas = library
    config = dataclasses.replace(config, vault_root=tmp_path / "vault")
    target = LocalTarget(tmp_path / "data")
    conn = db.connect(config.catalog_db, config.state_db)
    # A turned JPEG; a RAW with a JPEG beside it; and one no larger than its preview.
    jpeg = synthetic.sha_of("beside")
    conn.execute(
        "INSERT INTO file (sha256, size, ext, kind, state, feature_ver) VALUES (?, 1, '.jpg', 'image', 'published', '{}')",
        (jpeg,),
    )
    conn.execute("INSERT OR IGNORE INTO photo_member (photo_id, sha256) SELECT id, rep_sha256 FROM photo")
    conn.execute("INSERT INTO photo_member (photo_id, sha256) SELECT id, ? FROM photo WHERE rep_sha256 = ?", (jpeg, shas[1]))
    for sha, kind, relpath, long in (
        (shas[0], "image", "a.jpg", 2000), (shas[1], "raw_image", "b.rw2", 4000),
        (jpeg, "image", "b.jpg", 1800), (shas[2], "image", "c.jpg", 1536),
    ):
        conn.execute(
            "UPDATE file SET kind = ?, vault_relpath = ?, width = ?, height = 1000 WHERE sha256 = ?",
            (kind, relpath, long, sha),
        )
    conn.close()

    assert publish.run(config, target) == []  # the vault's disk is asleep
    assert "2 wait to be made" in capsys.readouterr().out
    assert len(pictures(target)) == 3 * len(EDGES)

    config.vault_root.mkdir()
    exif = Image.Exif()
    exif[0x0112], exif[0x010E] = 6, "a private place"
    Image.new("RGB", (2000, 1000)).save(config.vault_root / "a.jpg", exif=exif)
    Image.new("RGB", (1800, 1000)).save(config.vault_root / "b.jpg")
    assert publish.run(config, target) == []
    key = publish.library_key(hosted_root(config.catalog_db))
    for sha, size in ((shas[0], (1000, 2000)), (shas[1], (1800, 1000))):
        body = fullsize.read(target.root, key, sha)
        assert body == fullsize.read(config.full_root, key, sha)
        with Image.open(io.BytesIO(body)) as image:
            assert (image.format, image.size) == ("AVIF", size)
        assert b"private" not in body
    assert fullsize.read(target.root, key, shas[2]) is None

    # And it leaves with the photograph.
    conn = db.connect(config.catalog_db, config.state_db)
    conn.execute("DELETE FROM photo_member WHERE sha256 = ?", (shas[0],))
    conn.execute("DELETE FROM photo WHERE rep_sha256 = ?", (shas[0],))
    conn.close()
    publish.run(config, target)
    assert fullsize.read(target.root, key, shas[0]) is None is fullsize.read(config.full_root, key, shas[0])
    assert fullsize.read(target.root, key, shas[1])


def test_a_photograph_without_a_preview_is_a_problem_and_not_the_end(library, tmp_path):
    config, shas = library
    substrate_path(config.substrate_root, shas[1]).unlink()
    target = LocalTarget(tmp_path / "data")
    [problem] = publish.run(config, target)
    assert shas[1] in problem
    assert len(pictures(target)) == 2 * len(EDGES)


def test_an_empty_gallery_does_not_empty_the_site(library, tmp_path):
    config, _ = library
    target = LocalTarget(tmp_path / "data")
    publish.run(config, target)
    conn = db.connect(config.catalog_db, config.state_db)
    conn.execute("DELETE FROM photo")
    conn.close()
    with pytest.raises(publish.PublishRefused):
        publish.run(config, target)
    assert pictures(target)


def test_a_dry_run_makes_nothing(library, tmp_path):
    config, _ = library
    with pytest.raises(publish.PublishRefused):
        publish.run(config, LocalTarget(tmp_path / "data"), dry_run=True)
    assert not (tmp_path / "data").exists() and not hosted_root(config.catalog_db).exists()


def test_the_catalogue_says_no_more_than_the_site_shows(library):
    config, shas = library
    conn = db.connect(config.catalog_db, config.state_db)
    conn.execute(
        "UPDATE file SET gps_lat = 51.50135, gps_lon = -0.14189, quality = ? WHERE sha256 = ?",
        ('{"sharpness": 0.5, "resolution_class": "large", "software": "SecretEditor"}', shas[0]),
    )
    conn.execute(
        "INSERT INTO origin (path, root, ext, size, sha256, seen_at) VALUES (?, 'card', '.jpg', 1, ?, 'now')",
        (r"G:\photos\card\private name.jpg", shas[0]),
    )
    # Triaged out: a file, and no photograph.
    hidden = synthetic.sha_of("hidden")
    conn.execute(
        "INSERT INTO file (sha256, size, ext, kind, state, feature_ver) VALUES (?, 1, '.jpg', 'image', 'read', '{}')",
        (hidden,),
    )
    database = publish.catalogue(conn)
    conn.close()
    for private in (b"private name", b"SecretEditor", shas[0].encode(), hidden[:16].encode()):
        assert private not in database
    site = open_catalog(database)
    row = site.execute("SELECT gps_lat, gps_lon, quality FROM file WHERE sha256 = ?", (shas[0][:16],)).fetchone()
    assert row[:2] == (0, 0) and '"large"' in row[2]
    assert site.execute("SELECT count(*) FROM file WHERE gps_lat IS NOT NULL").fetchone() == (1,)


def test_the_password_goes_as_a_lock_and_never_as_itself(library, tmp_path, monkeypatch):
    monkeypatch.setattr(sealed, "SCRYPT", {"n": 2**4, "r": 8, "p": 1})
    config, _ = library
    target = LocalTarget(tmp_path / "data")
    with pytest.raises(publish.PublishRefused):
        publish.set_password(config, "a long password", target)
    publish.run(config, target)
    publish.set_password(config, "a long password", target)
    document = target.read("key.json")
    assert b"a long password" not in document
    assert sealed.unlock(document, "a long password") == publish.library_key(hosted_root(config.catalog_db))


def test_the_password_is_wiped_off_the_screen_and_a_short_one_changes_nothing(monkeypatch, capsys):
    given = []
    monkeypatch.setattr(publish, "set_password", lambda config, password: given.append(password))
    monkeypatch.setattr("builtins.input", lambda prompt: "a long password")
    publish._ask_password(None)
    said = capsys.readouterr().out
    assert given == ["a long password"]
    assert "a long password" not in said and "\x1b[1A\x1b[J" in said
    monkeypatch.setattr("builtins.input", lambda prompt: "short")
    with pytest.raises(publish.PublishRefused):
        publish._ask_password(None)
    assert len(given) == 1


def test_the_server_is_sent_how_to_run_the_site_as_linux_reads_it():
    files = dict(publish.site_files())
    assert set(files) == {"compose.yml", "update.sh"}
    assert not any(b"\r" in path.read_bytes() for path in files.values())


def android_build():
    spec = importlib.util.spec_from_file_location("android_build", publish.ANDROID / "build.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_what_goes_into_the_app_is_a_version_of_its_own():
    """Phones only take a later one. `android/README.md` says what to do about this."""
    build = android_build()
    assert json.loads(build.MADE.read_text("utf-8")) == {"version": build.VERSION, "parts": build.parts()}


def test_a_version_that_was_signed_is_never_made_of_anything_else(tmp_path, monkeypatch):
    build = android_build()
    monkeypatch.setattr(build, "MADE", tmp_path / "made.json")
    build.MADE.write_text(json.dumps({"version": build.VERSION, "parts": "something else"}), "utf-8")
    (tmp_path / f"photos-{build.VERSION}.apk").write_bytes(b"PK")
    with pytest.raises(SystemExit):
        build.record(tmp_path)
    monkeypatch.setattr(build, "VERSION", build.VERSION + 1)
    build.record(tmp_path)
    (tmp_path / f"photos-{build.VERSION}.apk").write_bytes(b"PK")  # by a branch that had the same number
    (tmp_path / f"photos-{build.VERSION}.parts").write_text("something else", "utf-8")
    with pytest.raises(SystemExit):
        build.record(tmp_path)
    (tmp_path / f"photos-{build.VERSION}.parts").write_text(build.parts(), "utf-8")
    build.record(tmp_path)
    assert json.loads(build.MADE.read_text("utf-8")) == {"version": build.VERSION, "parts": build.parts()}


def test_the_app_goes_sealed_and_never_in_place_of_a_later_one(library, tmp_path, monkeypatch, capsys):
    config, _ = library
    monkeypatch.setattr(publish, "ANDROID", tmp_path / "source")
    publish.ANDROID.mkdir()
    of = lambda version: (publish.ANDROID / "made.json").write_text(json.dumps({"version": version, "parts": f"of {version}"}), "utf-8")  # noqa: E731
    target = LocalTarget(tmp_path / "data")
    key = publish.library_key(hosted_root(config.catalog_db), make=True)
    folder = tmp_path / "android"
    folder.mkdir()
    (folder / "photos.p12").write_bytes(b"the signing key")
    (folder / "photos.apk").write_bytes(b"which version is this")
    of(10)
    with pytest.raises(publish.PublishRefused):  # there is no `build.py` there to make it
        publish.send_app(config, target)
    for version in (2, 9, 10):
        (folder / f"photos-{version}.apk").write_bytes(b"PK version %d" % version)
        (folder / f"photos-{version}.parts").write_text("of another branch", "utf-8")
    with pytest.raises(publish.PublishRefused):
        publish.send_app(config, target)
    for version in (2, 9, 10):
        (folder / f"photos-{version}.parts").write_text(f"of {version}", "utf-8")
    of(9)
    assert publish.send_app(config, target) == 9
    of(10)
    assert publish.send_app(config, target) == 10
    of(2)
    assert publish.send_app(config, target) == 10
    assert set(target.list()) == {"app"}
    assert sealed.unseal(key, "app", target.read("app")) == b"\0\0\0\x0aPK version 10"
    assert b"PK" not in target.read("app")
    publish.run(config, target)
    assert sealed.unseal(key, "app", target.read("app"))[:4] == b"\0\0\0\x0a"  # nor does a backup
    capsys.readouterr()
    of(11)
    publish.run(config, target)
    assert "Version 11 of the app is not made yet" in capsys.readouterr().out
    (folder / "photos-11.apk").write_bytes(b"PK version 11")
    (folder / "photos-11.parts").write_text("of 11", "utf-8")
    target.publish("app", b"what was cut short, or sealed with another key")
    publish.run(config, target)
    assert sealed.unseal(key, "app", target.read("app")) == b"\0\0\0\x0bPK version 11"


def test_only_its_own_pictures_can_be_deleted(tmp_path):
    target = LocalTarget(tmp_path)
    for rel in ("vault/ab/cd", "p/ab/../../x", "data/state-1.sqlite3", "p/ab/short", "key.json"):
        with pytest.raises(ValueError):
            target.prune([rel])


def test_the_site_has_the_sliders_and_one_published_before_them_does_without(library, monkeypatch):
    config, shas = library
    conn = db.connect(config.catalog_db, config.state_db)
    conn.executemany(
        f"INSERT INTO style (sha256, version, {', '.join(mix.COLUMNS)}) VALUES (?, 1{', ?' * len(mix.COLUMNS)})",
        [(sha, *[float(n)] * len(mix.COLUMNS)) for n, sha in enumerate(shas)],
    )
    database = publish.catalogue(conn)
    monkeypatch.setattr(publish, "_TABLES", [t for t in publish._TABLES if not t[0].startswith("style ")])
    before = publish.catalogue(conn)
    conn.close()
    site = open_catalog(database)
    assert browse.facets(site)["mix"]["groups"] == mix.offered()
    kinds = ("image", "raw_image", "video")
    sql, params = browse.page_sql(browse.parse({"sort": ["best"], "mix": ["insta:0,moody:-50"]}, kinds=kinds), None)
    # None of the three has a `best` score, so none has a mix, and they are still all there.
    assert len(site.execute(sql, [*params, 10]).fetchall()) == 3
    assert browse.facets(open_catalog(before))["mix"] is None


def test_the_site_filters_by_who_is_named_as_home_does_and_is_sent_nobody_it_should_not(library, monkeypatch):
    config, shas = library
    conn = db.connect(config.catalog_db, config.state_db)
    ann, bob, cat, gone = (conn.execute(
        "INSERT INTO state.person (name, created_at) VALUES (?, 'now')", (name,)).lastrowid
        for name in ("Ann", "Bob", "Cat", "Nowhere"))

    def face(sha, spot, person=None, friend=0, animal=None):
        conn.execute(
            "INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, person, sure, friend, animal)"
            " VALUES (?, ?, .1, .1, .1, .1, 1, 20, x'0102', x'0304', ?, .5, ?, ?)", (sha, spot, person, friend, animal))

    face(shas[0], 1, ann)
    face(shas[0], 2, bob)  # who the owner says it is not
    face(shas[0], 3, animal="cat")  # who the owner says it is
    face(shas[1], 1, bob)
    face(shas[1], 2, friend=1)  # who the owner says is nobody
    face(shas[2], 1, friend=1)
    face(shas[2], 2)  # a stranger
    face("f" * 64, 1, gone)  # not in the gallery
    conn.execute("INSERT INTO state.face_not VALUES (?, 2, ?, 'now')", (shas[0], bob))
    conn.execute("INSERT INTO state.face_said VALUES (?, 3, ?, 1, 'now')", (shas[0], cat))
    conn.execute("INSERT INTO state.face_said VALUES (?, 2, NULL, 1, 'now')", (shas[1],))

    database = publish.catalogue(conn)
    site = open_catalog(database)

    def who(at):
        return next(d["options"] for d in browse.facets(at)["dimensions"] if d["name"] == "person")

    def found(at, *people):
        view = browse.parse({"person": [str(one) for one in people]}, kinds=("image", "raw_image", "video"))
        sql, params = browse.page_sql(view, None)
        return {row[1][:publish.SHORT] for row in at.execute(sql, [*params, 10])}

    assert who(site) == who(conn)
    assert {one["label"]: one["count"] for one in who(site)} == {
        "Anyone you know": 3, "Any pet": 1, "Ann": 1, "Bob": 1, "Cat": 1}
    for asked in ([ann], [bob], [cat], [ann, bob], [browse.FRIENDS], [browse.PETS]):
        assert found(site, *asked) == found(conn, *asked)
    assert found(site, bob) == {shas[1][:publish.SHORT]}
    # Only which level a match is, and nothing where the owner said who it is.
    levels = "SELECT person, sure FROM main.face WHERE person IS NOT NULL ORDER BY person"
    assert [tuple(row) for row in site.execute(levels)] == [(ann, names.SURE), (bob, names.SURE), (cat, None)]

    columns = [row[1] for row in site.execute("PRAGMA main.table_info(face)")]
    # Not what a face is recognised by.
    assert columns == [
        "id", "sha256", "spot", "person", "sure", "friend", "animal", "grp", "clear", "shows", "crop",
        "x", "y", "w", "h"]
    assert site.execute("SELECT count(*) FROM main.face").fetchone()[0] == 5  # no nobody or `gone`
    assert b"Nowhere" not in database

    # A site published before there were names offers none, and still opens.
    monkeypatch.setattr(publish, "_TABLES", [t for t in publish._TABLES if t[0].split()[0] not in ("known", "person")])
    before = open_catalog(publish.catalogue(conn))
    conn.close()
    assert who(before) == []


def test_everybody_who_asks_at_once_is_told_who_there_is(library):
    config, shas = library
    conn = db.connect(config.catalog_db, config.state_db)
    conn.execute("INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, friend)"
                 " VALUES (?, 1, .1, .1, .1, .1, 1, 20, x'', x'', 1)", (shas[0],))
    site = open_catalog(publish.catalogue(conn))
    conn.close()
    with ThreadPoolExecutor(8) as pool:
        assert all(pool.map(lambda _: names.ready(site), range(20_000)))


def _crash(name: str) -> None:
    import os

    os._exit(3)


def test_a_file_that_stops_the_encoder_does_not_stop_the_run(monkeypatch):
    monkeypatch.setattr(publish, "WORKERS", 1)
    [problem] = publish.make(_crash, {"a": ("a",), "b": ("b",)})
    assert "stopped the encoder" in problem


def test_nothing_is_made_at_its_own_size_without_the_room_for_it(library, tmp_path, monkeypatch):
    config = dataclasses.replace(library[0], vault_root=tmp_path)
    target = LocalTarget(tmp_path)
    assert publish._cannot_make_full(config, target, 1) is None
    monkeypatch.setattr(LocalTarget, "free", lambda self: 11 << 30)
    assert publish._cannot_make_full(config, target, 1) is None
    assert "they need" in publish._cannot_make_full(config, target, 2000)
