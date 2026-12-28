"""Publishing: what is sent, that it is encrypted, and that what was triaged out leaves."""

from __future__ import annotations

import dataclasses
import io
from pathlib import Path

import pytest
import synthetic

from photolib import browse, db, mix, publish, sealed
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
    })
    rows = synthetic.corpus(config.catalog_db, config.state_db, count=3)
    for n, row in enumerate(rows):
        out = io.BytesIO()
        Image.new("RGB", (300, 200), (40 * n, 90, 120)).save(out, "WEBP")
        path = substrate_path(config.substrate_root, row[1])
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(out.getvalue())
    return config, [row[1] for row in rows]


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


def test_a_second_run_makes_and_sends_nothing(library, tmp_path, capsys):
    config, _ = library
    target = LocalTarget(tmp_path / "data")
    publish.run(config, target)
    before = {rel: (target.root / rel).stat().st_mtime_ns for rel in pictures(target)}
    capsys.readouterr()
    publish.run(config, target)
    assert "0 pictures sent, 0 taken off" in capsys.readouterr().out
    assert before == {rel: (target.root / rel).stat().st_mtime_ns for rel in pictures(target)}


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
