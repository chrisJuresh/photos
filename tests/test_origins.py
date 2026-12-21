"""origins.jsonl carries every distinct file and is append-only."""

from __future__ import annotations

import json
import sqlite3
from pathlib import Path

import pytest

from photolib.pipeline import origins

EXCLUDED = "a" * 64  # a hash triage would drop; it must still be exported
KEPT = "b" * 64
NON_ASCII = "G:\\photos\\cámara\\naïve\u00a0shot.jpg"


def _seed(conn: sqlite3.Connection) -> None:
    conn.executemany(
        "INSERT INTO file (sha256, size, ext, taken_at, taken_src, state, feature_ver) "
        "VALUES (?, ?, ?, ?, ?, ?, ?)",
        [
            (EXCLUDED, 11, ".png", None, None, "pending", "{}"),
            (KEPT, 22, ".jpg", "2019-08-11T14:02:07", "exif:DateTimeOriginal", "read", "{}"),
        ],
    )
    conn.executemany(
        "INSERT INTO origin (path, root, ext, size, sha256, seen_at) VALUES (?, ?, ?, ?, ?, ?)",
        [
            ("G:\\photos\\r\\b.png", "r", ".png", 11, EXCLUDED, "2026-08-06"),
            ("G:\\photos\\r\\a.png", "r", ".png", 11, EXCLUDED, "2026-08-06"),
            ("G:\\photos\\r\\one.jpg", "r", ".jpg", 22, KEPT, "2026-08-06"),
            (NON_ASCII, "cámara", ".jpg", 22, KEPT, "2026-08-06"),
        ],
    )


def _lines(path: Path) -> list[dict]:
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines()]


@pytest.fixture
def seeded(conn):
    _seed(conn)
    return conn


def test_exports_every_distinct_file_including_the_excluded(seeded, tmp_path):
    """The whole point: a wrongly excluded file is not in the kept set."""
    path = tmp_path / "origins.jsonl"
    assert origins.export(seeded, path) == 2
    assert {record["sha256"] for record in _lines(path)} == {EXCLUDED, KEPT}


def test_a_line_is_self_contained_and_holds_every_path(seeded, tmp_path):
    path = tmp_path / "origins.jsonl"
    origins.export(seeded, path)

    by_hash = {record["sha256"]: record for record in _lines(path)}
    assert by_hash[KEPT] == {
        "sha256": KEPT,
        "ext": ".jpg",
        "size": 22,
        "taken_at": "2019-08-11T14:02:07",
        "taken_src": "exif:DateTimeOriginal",
        "paths": sorted(["G:\\photos\\r\\one.jpg", NON_ASCII]),
    }
    assert by_hash[EXCLUDED]["taken_at"] is None
    assert by_hash[EXCLUDED]["paths"] == ["G:\\photos\\r\\a.png", "G:\\photos\\r\\b.png"]


def test_first_export_is_sorted_by_sha256(seeded, tmp_path):
    path = tmp_path / "origins.jsonl"
    origins.export(seeded, path)

    hashes = [record["sha256"] for record in _lines(path)]
    assert hashes == sorted(hashes)


def test_non_ascii_paths_survive_as_characters_not_escapes(seeded, tmp_path):
    path = tmp_path / "origins.jsonl"
    origins.export(seeded, path)
    assert "cámara" in path.read_text(encoding="utf-8")


def test_re_export_of_an_unchanged_catalog_appends_nothing(seeded, tmp_path):
    path = tmp_path / "origins.jsonl"
    origins.export(seeded, path)
    before = path.read_bytes()

    assert origins.export(seeded, path) == 0
    assert path.read_bytes() == before


def test_a_new_path_appends_a_line_and_rewrites_nothing(seeded, tmp_path):
    path = tmp_path / "origins.jsonl"
    origins.export(seeded, path)
    before = path.read_bytes()
    seeded.execute(
        "INSERT INTO origin (path, root, ext, size, sha256, seen_at) VALUES (?, ?, ?, ?, ?, ?)",
        ("G:\\photos\\later\\two.jpg", "later", ".jpg", 22, KEPT, "2026-09-01"),
    )

    assert origins.export(seeded, path) == 1
    assert path.read_bytes().startswith(before)
    assert _lines(path)[-1]["paths"] == sorted(
        ["G:\\photos\\r\\one.jpg", NON_ASCII, "G:\\photos\\later\\two.jpg"]
    )


def test_paths_already_on_an_earlier_line_are_not_repeated(seeded, tmp_path):
    """Lines for one hash are a union, so a later export compares against all of them."""
    path = tmp_path / "origins.jsonl"
    origins.export(seeded, path)
    first, second = path.read_text(encoding="utf-8").splitlines()
    record = json.loads(second)
    halves = [dict(record, paths=[p]) for p in record["paths"]]
    path.write_text("\n".join([first, *map(json.dumps, halves)]) + "\n", encoding="utf-8")

    assert origins.export(seeded, path) == 0


def test_an_interrupted_first_export_leaves_no_file_to_append_to(seeded, tmp_path, monkeypatch):
    path = tmp_path / "origins.jsonl"
    unserialisable = {"sha256": KEPT, "paths": ["x"], "size": object()}
    monkeypatch.setattr(origins, "records", lambda conn: iter([unserialisable]))

    with pytest.raises(TypeError):
        origins.export(seeded, path)

    assert not path.exists()
    assert (tmp_path / "origins.jsonl.partial").exists()


def test_a_corrupt_line_is_an_error_not_a_silent_skip(seeded, tmp_path):
    path = tmp_path / "origins.jsonl"
    path.write_text('{"sha256": "x", "paths": []}\n{not json\n', encoding="utf-8")

    with pytest.raises(ValueError, match="origins.jsonl:2"):
        origins.export(seeded, path)


def test_an_origin_row_with_no_file_row_is_refused(conn, tmp_path):
    conn.execute(
        "INSERT INTO origin (path, root, ext, size, sha256, seen_at) VALUES (?, ?, ?, ?, ?, ?)",
        ("G:\\photos\\orphan.jpg", "r", ".jpg", 1, KEPT, "2026-08-06"),
    )
    with pytest.raises(RuntimeError, match="no file row"):
        origins.export(conn, tmp_path / "origins.jsonl")
