"""Scanning a card and adding what was kept. Drawn media, and stand-ins for the models."""

from __future__ import annotations

import json
import shutil
import sqlite3
from datetime import datetime, timedelta
from pathlib import Path

import pytest
from import_media import as_exif, config_in, decode_here, detector, encoder, finder, jpeg, picture, reader, write

from photolib import db, migrate, pack, stacks
from photolib.config import import_root, pack_root, substrate_path, thumb_path
from photolib.pipeline import derive, group, importer
from photolib.pipeline.store import object_path, sha256_of

pytestmark = pytest.mark.skipif(shutil.which("exiftool") is None, reason="exiftool is not on PATH")

MODELS = {"encoder": encoder, "detector": detector, "finder": finder}
MORNING = datetime(2025, 6, 14, 9, 0, 0)


def at(seconds: int) -> str:
    return as_exif(MORNING + timedelta(seconds=seconds))


class Library:
    def __init__(self, root: Path) -> None:
        self.config = config_in(root)
        self.card = root / "card"
        self.faces: list[Path] = []
        self.config.vault_root.mkdir(parents=True)
        migrate.apply(self.config.catalog_db, self.config.state_db)
        self.conn = db.connect(self.config.catalog_db, self.config.state_db)

    def scan(self, source: Path | None = None) -> None:
        importer.scan(self.conn, self.config, str(source or self.card), **MODELS)

    def add(self) -> dict:
        return importer.add(
            self.conn, self.config, taster=lambda: None, seer=lambda: None, matcher=lambda: None,
            judge_loader=lambda: None, chooser=lambda: None, reader=reader, facer=lambda conn, root: self.faces.append(root),
            **MODELS)

    def bring_in(self, source: Path) -> dict:
        self.scan(source)
        return self.add()

    def choose(self, choice: str, *shas: str) -> None:
        self.conn.executemany(
            "INSERT OR REPLACE INTO state.import_choice VALUES (?, ?, 'now')",
            [(sha256, choice) for sha256 in shas],
        )

    def statuses(self) -> dict[str, str]:
        return {Path(path).name: status for path, status in self.conn.execute(
            "SELECT path, status FROM import_item")}

    def one(self, sql: str, *params):
        return self.conn.execute(sql, params).fetchone()

    def published(self) -> set[str]:
        return {r[0] for r in self.conn.execute("SELECT sha256 FROM file WHERE state = 'published'")}

    def tiles(self) -> set[frozenset[str]]:
        found: dict[int, set[str]] = {}
        for sha256, photo in self.conn.execute("SELECT sha256, photo_id FROM photo_member"):
            found.setdefault(photo, set()).add(sha256)
        return {frozenset(members) for members in found.values()}


@pytest.fixture
def library(tmp_path: Path, monkeypatch) -> Library:
    monkeypatch.setattr(derive, "run", decode_here)
    made = Library(tmp_path)
    yield made
    made.conn.close()


@pytest.fixture
def card(library: Library) -> dict[str, str]:
    """A card with one of everything, in front of a library that knows two of them."""
    before = library.card.parent / "before"
    old = write(before / "OLD.JPG", jpeg(picture(1), at(-86400)))
    refused = write(before / "NO.JPG", jpeg(picture(2), at(-86300)))
    library.scan(before)
    library.choose("discard", sha256_of(refused))
    library.add()

    dcim = library.card / "DCIM" / "100_PANA"
    for name, payload in {
        "P1.JPG": jpeg(picture(3), at(0)),
        "P2.JPG": jpeg(picture(3, shift=6), at(2)),
        "P3.JPG": jpeg(picture(3, shift=12, blur=6), at(3)),
        "P4.JPG": jpeg(picture(4), at(4000)),
        "P5.JPG": jpeg(picture(1, shift=4), at(-86398)),
        "OLD.JPG": old.read_bytes(),
        "NO.JPG": refused.read_bytes(),
        "BROKEN.JPG": b"\xff\xd8 this is not a photograph",
        "EMPTY.JPG": b"",
        "PHONE.HEIC": b"heic",
        "NOTES.TXT": b"hello",
        "._P1.JPG": b"mac",
    }.items():
        write(dcim / name, payload)
    write(library.card / "copy" / "P4 again.JPG", (dcim / "P4.JPG").read_bytes())
    return {path.name: sha256_of(path) for path in library.card.rglob("*") if path.is_file()}


def snapshot(root: Path) -> dict:
    return {str(p): (p.stat().st_mtime_ns, p.read_bytes()) for p in root.rglob("*") if p.is_file()}


# --- the scan --------------------------------------------------------------------


def test_every_file_is_sorted_into_what_it_is(library, card):
    before = snapshot(library.card)
    library.scan()

    assert library.statuses() == {
        "P1.JPG": "new", "P2.JPG": "new", "P3.JPG": "new", "P4.JPG": "new", "P5.JPG": "new",
        "P4 again.JPG": "repeat", "OLD.JPG": "library", "NO.JPG": "turned_down",
        "BROKEN.JPG": "unreadable", "EMPTY.JPG": "unreadable", "PHONE.HEIC": "unreadable",
    }
    assert library.one("SELECT phase FROM import_batch ORDER BY id DESC")[0] == "review"
    assert snapshot(library.card) == before


def test_a_scan_leaves_the_library_as_it_was(library, card):
    tables = ("file", "origin", "photo", "photo_member", "stack")
    before = [library.conn.execute(f"SELECT * FROM {t}").fetchall() for t in tables]
    library.scan()
    assert [library.conn.execute(f"SELECT * FROM {t}").fetchall() for t in tables] == before


def test_a_burst_is_one_group_and_its_sharpest_frame_is_the_best(library, card):
    library.scan()
    groups = dict(library.conn.execute("SELECT sha256, stack FROM import_file"))
    burst = [card["P1.JPG"], card["P2.JPG"], card["P3.JPG"]]
    assert len({groups[sha256] for sha256 in burst}) == 1
    assert groups[card["P4.JPG"]] != groups[card["P1.JPG"]]
    scores = dict(library.conn.execute("SELECT sha256, score FROM import_file"))
    assert min(burst, key=scores.get) == card["P3.JPG"]


def test_a_shot_like_one_in_the_library_points_at_it(library, card):
    library.scan()
    twins = dict(library.conn.execute("SELECT sha256, twin FROM import_file"))
    assert twins[card["P5.JPG"]] == card["OLD.JPG"]
    assert twins[card["P4.JPG"]] is None


def test_rubbish_is_hinted_at_and_still_kept(library):
    write(library.card / "Screenshot 2025.png", jpeg(picture(8), camera=None))
    write(library.card / "black.jpg", jpeg(picture(9, dark=True), at(0)))
    write(library.card / "soft.jpg", jpeg(picture(10, blur=9), at(900)))
    write(library.card / "good.jpg", jpeg(picture(11), at(1900)))
    library.scan()
    hints = {Path(path).name: hint for path, hint in library.conn.execute(
        "SELECT i.path, f.hint FROM import_file f JOIN import_item i ON i.sha256 = f.sha256")}
    assert hints == {
        "Screenshot 2025.png": "screenshot", "black.jpg": "dark", "soft.jpg": "blurry",
        "good.jpg": None,
    }
    assert library.add()["photos"] == 4


def test_an_unfinished_scan_carries_on_where_it_was(library, card, monkeypatch):
    real, calls = importer.sha256_of, []

    def dies(path, seen):
        if len(calls) == 4:
            raise KeyboardInterrupt
        calls.append(path)
        return real(path, seen)

    monkeypatch.setattr(importer, "sha256_of", dies)
    with pytest.raises(KeyboardInterrupt):
        library.scan()
    hashed = library.one("SELECT count(*) FROM import_item WHERE sha256 IS NOT NULL")[0]

    again = []
    monkeypatch.setattr(importer, "sha256_of", lambda path, seen: again.append(path) or real(path, seen))
    importer.scan(library.conn, library.config, **MODELS)
    assert hashed == 4 and len(again) == len(library.statuses()) - 4
    assert library.one("SELECT phase FROM import_batch ORDER BY id DESC")[0] == "review"


def test_a_card_pulled_out_stops_the_scan_and_says_so(library, card, monkeypatch):
    def pulled(path, seen):
        library.card.rename(library.card.with_name("gone"))
        raise OSError(5, "device not ready")

    monkeypatch.setattr(importer, "sha256_of", pulled)
    with pytest.raises(importer.Stopped, match="not there any more"):
        library.scan()
    assert not [s for s in library.statuses().values() if s]


# --- adding ----------------------------------------------------------------------


def test_what_is_kept_arrives_and_what_is_not_is_remembered(library, card):
    before = snapshot(library.card)
    library.scan()
    library.choose("discard", card["P3.JPG"])
    summary = library.add()

    config = library.config
    for name in ("P1.JPG", "P2.JPG", "P4.JPG", "P5.JPG"):
        sha256 = card[name]
        stored = object_path(config.vault_root, sha256, ".jpg")
        assert sha256_of(stored) == sha256
        assert substrate_path(config.substrate_root, sha256).is_file()
        assert thumb_path(config.thumb_root, sha256).is_file()
        assert library.one("SELECT state, vault_relpath, camera FROM file WHERE sha256 = ?", sha256) == (
            "published", str(stored.relative_to(config.vault_root)), "Panasonic DC-S5")
        assert frozenset({sha256}) in library.tiles()
    assert library.one("SELECT state FROM file WHERE sha256 = ?", card["P3.JPG"]) == ("excluded",)
    assert not object_path(config.vault_root, card["P3.JPG"], ".jpg").exists()
    stack = dict(library.conn.execute("SELECT sha256, stack FROM stack WHERE level = 'row'"))
    assert stack[card["P1.JPG"]] == stack[card["P2.JPG"]]

    assert (summary["photos"], summary["discarded"], summary["library"]) == (4, 1, 1)
    assert summary["turned_down"] == 1 and summary["repeats"] == 1
    assert sorted(Path(p["name"]).name for p in summary["problems"]) == [
        "BROKEN.JPG", "EMPTY.JPG", "PHONE.HEIC"]
    assert not summary["complete"]
    assert snapshot(library.card) == before
    assert not (import_root(config.catalog_db) / "p").exists()

    lines = (config.vault_root / "origins.jsonl").read_text("utf-8").splitlines()
    assert card["P1.JPG"] in {json.loads(line)["sha256"] for line in lines}


def test_the_same_card_again_has_nothing_new_and_is_accounted_for(library, card):
    for name in ("BROKEN.JPG", "EMPTY.JPG", "PHONE.HEIC"):
        (library.card / "DCIM" / "100_PANA" / name).unlink()
    library.scan()
    library.choose("discard", card["P3.JPG"])
    assert library.add()["complete"]

    library.scan()
    found = library.statuses()
    assert found["P1.JPG"] == "library" and found["P3.JPG"] == "turned_down"
    tiles = library.tiles()
    assert library.add()["complete"]
    assert library.tiles() == tiles


def test_adding_twice_changes_nothing(library, card):
    library.scan()
    library.add()
    tables = ("file", "origin", "photo_member", "stack", "state.triage_override")
    before = [library.conn.execute(f"SELECT * FROM {t}").fetchall() for t in tables]
    assert library.add() is None
    assert [library.conn.execute(f"SELECT * FROM {t}").fetchall() for t in tables] == before


def test_the_stacks_are_made_even_where_looking_at_the_faces_fails(library, card, capsys):
    class Broken(list):
        def append(self, _):
            library.looked = True
            raise Exception("no such operator")  # as onnxruntime does

    library.faces = Broken()
    library.scan()
    library.add()
    assert library.looked and "no such operator" in capsys.readouterr().out
    assert library.conn.execute("SELECT count(*) FROM stack").fetchone()[0]


def test_a_file_turned_down_before_can_be_taken_back(library, card):
    library.scan()
    assert not importer.staged(library.config, "t", card["NO.JPG"]).exists()  # it has its old one
    library.choose("keep", card["NO.JPG"])
    library.add()
    assert substrate_path(library.config.substrate_root, card["NO.JPG"]).is_file()
    assert card["NO.JPG"] in library.published()
    assert frozenset({card["NO.JPG"]}) in library.tiles()
    group.rebuild(library.conn)
    assert frozenset({card["NO.JPG"]}) in library.tiles()


@pytest.mark.parametrize("where", [
    (derive, "save"), (importer, "copy_verified"), (group, "extend"),
    (importer.origins, "append"), (stacks, "run"), (importer, "check"), (importer, "clean"),
], ids=lambda where: where[1])
@pytest.mark.parametrize("after", [False, True], ids=["before", "after"])
def test_adding_survives_being_killed_anywhere(library, card, monkeypatch, where, after):
    library.scan()
    library.choose("discard", card["P3.JPG"])
    module, name = where
    real = getattr(module, name)

    def dies(*args, **kwargs):
        if after:
            real(*args, **kwargs)
        raise KeyboardInterrupt

    monkeypatch.setattr(module, name, dies)
    with pytest.raises(KeyboardInterrupt):
        library.add()
    monkeypatch.setattr(module, name, real)
    library.conn.close()
    library.conn = db.connect(library.config.catalog_db, library.config.state_db)
    library.add()

    wanted = {card[n] for n in ("OLD.JPG", "P1.JPG", "P2.JPG", "P4.JPG", "P5.JPG")}
    assert library.published() == wanted
    assert library.tiles() == {frozenset({sha256}) for sha256 in wanted}
    assert {r[0] for r in library.conn.execute("SELECT sha256 FROM stack")} == wanted
    assert library.one("SELECT decision FROM state.triage_override WHERE sha256 = ?",
                       card["P3.JPG"]) == ("exclude",)
    assert library.one("SELECT phase FROM import_batch ORDER BY id DESC") == ("done",)
    assert not list(library.config.vault_root.rglob("*.part"))


def test_a_file_that_changed_since_the_scan_is_reported_and_left_out(library, card):
    library.scan()
    changed = library.card / "DCIM" / "100_PANA" / "P1.JPG"
    changed.write_bytes(changed.read_bytes() + b"more")
    (library.card / "DCIM" / "100_PANA" / "P2.JPG").unlink()
    write(library.card / "LATE.JPG", jpeg(picture(20), at(9000)))
    summary = library.add()

    why = {Path(p["name"]).name: p["why"] for p in summary["problems"]}
    assert why["P1.JPG"] == "changed after it was scanned"
    assert why["P2.JPG"].startswith("could not be copied")
    assert why["LATE.JPG"] == "arrived after the scan"
    assert not library.published() & {card["P1.JPG"], card["P2.JPG"]}


def test_bytes_that_no_longer_match_are_never_placed(library, card):
    """Same size and mtime, other bytes: a failing card."""
    import os

    library.scan()
    path = library.card / "DCIM" / "100_PANA" / "P1.JPG"
    stat = path.stat()
    path.write_bytes(path.read_bytes()[:-1] + b"\0")
    os.utime(path, ns=(stat.st_atime_ns, stat.st_mtime_ns))
    summary = library.add()
    assert ("P1.JPG", "does not read the same twice") in [
        (Path(p["name"]).name, p["why"]) for p in summary["problems"]]
    assert not list(library.config.vault_root.rglob(f"{card['P1.JPG']}*"))


def test_the_last_word_looks_in_the_vault(library, card):
    for name in ("BROKEN.JPG", "EMPTY.JPG", "PHONE.HEIC"):
        (library.card / "DCIM" / "100_PANA" / name).unlink()
    object_path(library.config.vault_root, card["OLD.JPG"], ".jpg").unlink()
    library.scan()
    summary = library.add()
    assert not summary["complete"]
    assert summary["problems"][0]["why"] == "is missing or damaged in the vault"


# --- pairs, and cards that reuse their names ----------------------------------------


def test_a_raw_and_its_jpeg_are_one_shot_and_one_tile(library):
    write(library.card / "P1.JPG", jpeg(picture(3), at(0)))
    write(library.card / "P1.RW2", jpeg(picture(3, size=(750, 500)), at(0)))
    library.scan()
    assert library.one("SELECT count(DISTINCT shot), count(*) FROM import_file") == (1, 2)
    summary = library.add()
    assert summary["photos"] == 1
    assert [len(tile) for tile in library.tiles()] == [2]


def test_a_raw_joins_the_jpeg_an_earlier_import_brought(library):
    write(library.card / "P1.JPG", jpeg(picture(3), at(0)))
    library.bring_in(library.card)
    write(library.card / "P1.RW2", jpeg(picture(3, size=(750, 500)), at(0)))
    library.bring_in(library.card)
    assert [len(tile) for tile in library.tiles()] == [2]
    group.rebuild(library.conn)
    assert [len(tile) for tile in library.tiles()] == [2]


def test_a_formatted_card_reuses_its_names_without_mixing_photographs(library):
    path = library.card / "DCIM" / "P1.JPG"
    write(path, jpeg(picture(3)))
    library.bring_in(library.card)
    path.unlink()
    write(path.with_suffix(".RW2"), jpeg(picture(4)))
    write(path, jpeg(picture(5), at(0)))
    path.with_suffix(".RW2").rename(path.with_name("P2.RW2"))
    library.bring_in(library.card)
    assert len(library.tiles()) == 3
    assert library.one("SELECT count(*), count(DISTINCT path) FROM origin") == (3, 3)


# --- standing aside -------------------------------------------------------------------


def test_a_busy_catalog_is_said_in_words(library, card, capsys, monkeypatch):
    real = db.connect
    monkeypatch.setattr(db, "connect", lambda *a, **k: real(*a, **{**k, "busy_timeout_ms": 50}))
    holder = sqlite3.connect(library.config.catalog_db, isolation_level=None)
    holder.execute("BEGIN IMMEDIATE")
    try:
        code = importer.main(["scan", "--source", str(library.card)], library.config, **MODELS)
    finally:
        holder.close()
    assert code == importer.STOPPED
    assert "Something else is writing to the photo catalog" in capsys.readouterr().out


def test_only_one_import_runs_at_a_time(library, card, capsys):
    with importer.only_one(import_root(library.config.catalog_db)):
        assert importer.main(["scan", "--source", str(library.card)], library.config, **MODELS) == 2
    assert "already running" in capsys.readouterr().out


def test_a_dropped_import_is_forgotten(library, card):
    library.scan()
    library.choose("discard", card["P1.JPG"])
    importer.drop(library.conn, library.config)
    assert library.one("SELECT count(*) FROM import_file") == (0,)
    assert library.one("SELECT count(*) FROM state.import_choice") == (0,)
    library.scan()
    assert library.statuses()["P1.JPG"] == "new"


def test_the_real_decoders_run_in_their_own_processes(tmp_path):
    library = Library(tmp_path)
    write(library.card / "P1.JPG", jpeg(picture(3), at(0)))
    write(library.card / "BROKEN.JPG", b"not a photograph")
    importer.scan(library.conn, library.config, str(library.card), workers=1, **MODELS)
    assert library.statuses() == {"P1.JPG": "new", "BROKEN.JPG": "unreadable"}
    library.conn.close()


def test_what_was_added_is_in_its_day_folder_under_its_own_name(library, card):
    library.bring_in(library.card)
    day = library.config.days_root / "2025" / "2025-06-14"
    assert {"P1.JPG", "P2.JPG", "P4.JPG"} <= {path.name for path in day.iterdir()}
    assert (day / "P1.JPG").samefile(object_path(library.config.vault_root, card["P1.JPG"], ".jpg"))


def test_an_import_stands_when_the_day_folders_cannot_be_made(library, card, monkeypatch):
    def refuse(*_):
        raise importer.days.DaysRefused("not on the same volume")

    monkeypatch.setattr(importer.days, "run", refuse)
    summary = library.bring_in(library.card)
    assert summary["photos"] and card["P1.JPG"] in library.published()


def test_what_was_added_is_packed_for_the_grid(library, card):
    library.bring_in(library.card)
    reader = pack.Reader(pack_root(library.config.thumb_root))
    assert None not in reader.read([card["P1.JPG"], card["P4.JPG"]])


@pytest.mark.parametrize("why", [pack.PackRefused("full"), OSError("gone")])
def test_an_import_stands_when_the_textures_cannot_be_packed(library, card, monkeypatch, why):
    def refuse(*_):
        raise why

    monkeypatch.setattr(importer.pack, "run", refuse)
    summary = library.bring_in(library.card)
    assert summary["photos"] and card["P1.JPG"] in library.published()
