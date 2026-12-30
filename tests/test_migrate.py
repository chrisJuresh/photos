"""The migration runner: applying, re-applying, and the two refusals."""

from __future__ import annotations

import os
import re
import shutil
import sqlite3
import subprocess
import sys
from pathlib import Path

import pytest

from conftest import file_version, table_names

from photolib import db, migrate

LATEST = 29
STATE_TABLES = {"schema_version", "triage_rule", "triage_override", "stack_fix", "stack_cover", "import_choice",
                "person", "face_said", "face_not", "face_friend", "sqlite_sequence"}


def test_applies_from_empty(pair):
    catalog, state = pair

    assert migrate.apply(catalog, state) == LATEST

    assert file_version(catalog) == LATEST
    assert file_version(state) == LATEST
    assert table_names(catalog) == {
        "schema_version",
        "origin",
        "file",
        "photo",
        "triage_dir",
        "triage_dir_segment",
        "triage_segment",
        "triage_ext",
        "triage_root",
        "triage_bucket",
        "triage_path",
        "promotion",
        "photo_member",
        "import_batch",
        "import_item",
        "import_file",
        "pair_key",
        "near_dup",
        "near_band",
        "fingerprint",
        "look",
        "people",
        "detail",
        "match_look",
        "match_pair",
        "judged",
        "chosen",
        "edit",
        "taste",
        "best",
        "style",
        "stack",
        "face",
        "face_seen",
        "pet_seen",
        "sqlite_sequence",
    }
    assert table_names(state) == STATE_TABLES


def test_creates_every_index(conn):
    indexes = {
        row[0]
        for row in conn.execute(
            "SELECT name FROM sqlite_master WHERE type='index'"
            " UNION ALL SELECT name FROM state.sqlite_master WHERE type='index'"
        )
        if not row[0].startswith("sqlite_")
    }
    assert indexes == {
        "origin_sha",
        "origin_fid",
        "file_state",
        "file_phash",
        "photo_sort",
        "triage_dir_key",
        "triage_dir_segment_i",
        "triage_bucket_dir",
        "triage_path_bucket",
        "promotion_status",
        "photo_member_photo",
        "pair_key_sha",
        "import_item_sha",
        "near_dup_group",
        "people_count",
        "face_grp",
        "face_person",
        "face_said_person",
    }


def test_is_idempotent(pair):
    catalog, state = pair
    assert migrate.apply(catalog, state) == LATEST
    assert migrate.apply(catalog, state) == LATEST

    for path in pair:
        connection = sqlite3.connect(path)
        try:
            versions = [row[0] for row in connection.execute("SELECT version FROM schema_version ORDER BY version")]
        finally:
            connection.close()
        assert versions == list(range(1, LATEST + 1)), f"{path.name} re-applied a migration"


@pytest.mark.parametrize("locked", ["main", "state"])
def test_refuses_while_another_writer_holds_the_lock(pair, locked):
    """A second migration running concurrently holds exactly this: an open write
    transaction on one of the two files. Invariant 6 -- exclusive maintenance
    does not run alongside a writer."""
    catalog, state = pair
    holder = db.connect(catalog, state)
    try:
        holder.execute("BEGIN")
        holder.execute(f"CREATE TABLE {locked}.lock_probe (x)")  # write lock on that file only

        with pytest.raises(migrate.MigrationRefused, match="another writer holds the lock"):
            migrate.apply(catalog, state)
    finally:
        holder.rollback()
        holder.close()

    # Refused means refused: neither file was touched.
    assert file_version(catalog) == 0
    assert file_version(state) == 0
    assert table_names(catalog) == set()
    assert table_names(state) == set()


def test_a_refused_migration_leaves_the_sequence_resumable(pair, tmp_path):
    """One transaction per migration: a refusal partway through the sequence
    keeps everything already applied and applies nothing of what was refused."""
    catalog, state = pair
    only_first = tmp_path / "only_first"
    only_first.mkdir()
    shutil.copy(migrate.MIGRATIONS_DIR / "001_catalog.sql", only_first)
    assert migrate.apply(catalog, state, migrations_dir=only_first) == 1

    holder = db.connect(catalog, state)
    try:
        holder.execute("BEGIN")
        holder.execute("CREATE TABLE state.lock_probe (x)")
        with pytest.raises(migrate.MigrationRefused):
            migrate.apply(catalog, state)
    finally:
        holder.rollback()
        holder.close()

    assert file_version(state) == 1
    assert table_names(state) == {"schema_version"}
    assert table_names(catalog) == {"schema_version", "origin", "file", "photo"}

    assert migrate.apply(catalog, state) == LATEST
    assert table_names(state) == STATE_TABLES


def test_refuses_a_database_ahead_of_the_files(pair, tmp_path):
    catalog, state = pair
    migrate.apply(catalog, state)

    older = tmp_path / "older_migrations"
    older.mkdir()
    shutil.copy(migrate.MIGRATIONS_DIR / "001_catalog.sql", older)

    with pytest.raises(migrate.MigrationRefused, match=f"record version {LATEST} but only 1"):
        migrate.apply(catalog, state, migrations_dir=older)


def test_the_stack_rewrite_keeps_fingerprints_and_every_decision(pair, tmp_path):
    """015 from the version the live catalog was at: what it drops is derived, and
    nothing the owner decided or that took hours to embed goes with it."""
    catalog, state = pair
    before = tmp_path / "before"
    before.mkdir()
    for _, path in migrate.discover()[:13]:
        shutil.copy(path, before)
    assert migrate.apply(catalog, state, migrations_dir=before) == 13

    conn = db.connect(catalog, state)
    try:
        conn.execute("INSERT INTO file (sha256, size, ext, kind, state, feature_ver)"
                     " VALUES ('a', 1, '.jpg', 'image', 'published', '{}')")
        conn.execute("INSERT INTO fingerprint (model, version, sha256, vector) VALUES ('m', '1', 'a', x'00')")
        conn.execute("INSERT INTO stack_member (method, version, strictness, linkage, ceiling, sha256, stack)"
                     " VALUES ('sift', '1', 10, 'neighbour', 3600, 'a', 'a')")
        conn.execute("INSERT INTO state.triage_override VALUES ('a', 'exclude', 'now')")
    finally:
        conn.close()

    assert migrate.apply(catalog, state) == LATEST

    conn = db.connect(catalog, state)
    try:
        assert conn.execute("SELECT sha256 FROM fingerprint").fetchall() == [("a",)]
        assert conn.execute("SELECT sha256, decision FROM state.triage_override").fetchall() == [("a", "exclude")]
        assert conn.execute("SELECT count(*) FROM stack").fetchone() == (0,)
    finally:
        conn.close()


def test_what_was_said_of_a_raw_goes_to_the_jpeg_put_before_it(pair, tmp_path):
    catalog, state = pair
    before = tmp_path / "before"
    before.mkdir()
    for _, path in migrate.discover()[:27]:
        shutil.copy(path, before)
    assert migrate.apply(catalog, state, migrations_dir=before) == 27

    conn = db.connect(catalog, state)
    try:
        for sha, kind, size in (("raw", "raw_image", 9), ("jpeg", "image", 2), ("alone", "raw_image", 9)):
            conn.execute("INSERT INTO file (sha256, size, ext, kind, width, height, state, feature_ver)"
                         " VALUES (?, ?, '.x', ?, 40, 30, 'published', '{}')", (sha, size, kind))
        conn.executemany("INSERT INTO photo (id, rep_sha256, sort_key) VALUES (?, ?, '')", [(1, "raw"), (2, "alone")])
        conn.executemany("INSERT INTO photo_member (sha256, photo_id) VALUES (?, ?)",
                         [("raw", 1), ("jpeg", 1), ("alone", 2)])
        for sha in ("raw", "alone"):
            conn.execute("INSERT INTO people (sha256, version, found, who) VALUES (?, 1, x'', 'set:A')", (sha,))
            conn.execute("INSERT INTO state.face_friend VALUES (?, 5, 1)", (sha,))
            conn.execute("INSERT INTO state.face_said VALUES (?, 5, NULL, 1, 'now')", (sha,))
            conn.execute("INSERT INTO state.stack_cover VALUES (?, 'now')", (sha,))
            conn.execute("INSERT INTO state.stack_fix VALUES (?, 'raw', 'now')", (sha,))
    finally:
        conn.close()

    assert migrate.apply(catalog, state) == LATEST

    conn = db.connect(catalog, state)
    try:
        assert {sha for (sha,) in conn.execute("SELECT rep_sha256 FROM photo")} == {"jpeg", "alone"}
        for table in ("people", "state.face_friend", "state.face_said", "state.stack_cover", "state.stack_fix"):
            assert {sha for (sha,) in conn.execute(f"SELECT sha256 FROM {table}")} == {"jpeg", "alone"}
        assert conn.execute("SELECT DISTINCT stack FROM state.stack_fix").fetchall() == [("jpeg",)]
    finally:
        conn.close()


def test_refuses_gapped_numbering(tmp_path: Path):
    gapped = tmp_path / "gapped"
    gapped.mkdir()
    (gapped / "001_catalog.sql").write_text("")
    (gapped / "003_later.sql").write_text("")

    with pytest.raises(migrate.MigrationRefused, match="no gaps"):
        migrate.discover(gapped)


@pytest.mark.parametrize("option", ["--help", "--dry-run"])
def test_an_option_never_migrates(tmp_path: Path, option):
    names = ("catalog", "state")
    config = (Path(__file__).parent.parent / "config.toml").read_text("utf-8")
    for name in names:
        config = re.sub(rf"(?m)^{name}_db .*$", f"{name}_db = '{(tmp_path / name).as_posix()}'", config)
    (tmp_path / "config.toml").write_text(config, "utf-8")
    subprocess.run(
        [sys.executable, "-m", "photolib.migrate", option], capture_output=True, stdin=subprocess.DEVNULL,
        env={**os.environ, "PHOTOLIB_CONFIG": str(tmp_path / "config.toml")},
    )
    assert not any((tmp_path / name).exists() for name in names)
