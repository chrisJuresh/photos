"""Bringing what was taken out on the website into triage. The server's half is in test_hosted."""

from __future__ import annotations

import dataclasses
from contextlib import closing

import pytest
import synthetic

from photolib import answers, config as config_module, db, names, publish, sealed, taken_out, triage_api
from photolib.backup_target import TargetError
from photolib.config import Config, hosted_root
from photolib.pipeline import backup_state


@pytest.fixture
def library(tmp_path):
    """Three photographs, the first of them a RAW and its JPEG."""
    catalog, state = tmp_path / "catalog.sqlite3", tmp_path / "state.sqlite3"
    rows = synthetic.corpus(catalog, state, count=3)
    conn = db.connect(catalog, state)
    raw = synthetic.sha_of("raw")
    conn.execute(
        "INSERT INTO file (sha256, size, ext, kind, state, feature_ver) VALUES (?, 1, '.rw2', 'raw_image', 'published', '{}')",
        (raw,),
    )
    conn.executemany("INSERT INTO photo_member VALUES (?, ?)", [*((row[1], row[0]) for row in rows), (raw, rows[0][0])])
    writer = triage_api.writer(state)
    yield conn, writer, [row[1] for row in rows], raw
    writer.close()
    conn.close()


def decided(writer) -> dict[str, str]:
    return dict(writer.execute("SELECT sha256, decision FROM triage_override"))


def out(sha: str, when: str = "then", what: str = taken_out.OUT) -> dict:
    return {sha[:16]: (what, when)}


def back(sha: str) -> dict:
    return out(sha, "after", taken_out.BACK)


def leave_the_grid(conn, sha: str) -> None:
    [(photo,)] = conn.execute("SELECT photo_id FROM photo_member WHERE sha256 = ?", (sha,)).fetchall()
    conn.execute("DELETE FROM photo_member WHERE photo_id = ?", (photo,))
    conn.execute("DELETE FROM photo WHERE id = ?", (photo,))


def test_it_is_triaged_out_once_and_its_raw_with_it(library):
    conn, writer, shas, raw = library
    marks = {**out(shas[0]), **out("0" * 64)}  # and one that is not in the grid
    assert taken_out.bring(writer, conn, marks) == (1, 0)
    assert decided(writer) == {shas[0]: "exclude", raw: "exclude"}

    # The owner brings it back here. The site still says it is out, and is not listened to again.
    writer.execute("DELETE FROM triage_override")
    assert taken_out.bring(writer, conn, marks) == (0, 0)
    assert decided(writer) == {}
    # Until it is taken out there another time.
    assert taken_out.bring(writer, conn, out(shas[0], "later")) == (1, 0)


def test_one_put_back_there_is_brought_back_whether_or_not_it_has_left_the_grid(library):
    conn, writer, shas, raw = library
    taken_out.bring(writer, conn, {**out(shas[0]), **out(shas[1]), **out(shas[2])})
    leave_the_grid(conn, shas[0])
    marks = {**back(shas[0]), **back(shas[1]), **out(shas[2])}
    assert taken_out.bring(writer, conn, marks) == (0, 2)
    assert decided(writer) == {shas[0]: "include", raw: "include", shas[1]: "include", shas[2]: "exclude"}

    # Once: triaging it out here afterwards is not undone.
    writer.execute("UPDATE triage_override SET decision = 'exclude'")
    assert taken_out.bring(writer, conn, marks) == (0, 0)
    assert set(decided(writer).values()) == {"exclude"}


def test_a_file_that_is_lost_or_says_it_has_gone_brings_nothing_back(library):
    conn, writer, shas, _ = library
    taken_out.bring(writer, conn, out(shas[1]))
    for marks in ({}, out(shas[1], what=taken_out.GONE)):
        assert taken_out.bring(writer, conn, marks) == (0, 0)
        assert decided(writer) == {shas[1]: "exclude"}


def test_one_whose_raw_stands_for_it_now_is_still_triaged_out(library):
    conn, writer, shas, raw = library
    conn.execute("UPDATE photo SET rep_sha256 = ? WHERE rep_sha256 = ?", (raw, shas[0]))
    assert taken_out.bring(writer, conn, out(shas[0], what=taken_out.GONE)) == (1, 0)
    assert decided(writer) == {shas[0]: "exclude", raw: "exclude"}


def test_one_already_triaged_out_here_can_be_brought_back_here(library):
    conn, writer, shas, _ = library
    [(photo,)] = conn.execute("SELECT photo_id FROM photo_member WHERE sha256 = ?", (shas[1],)).fetchall()
    conn.execute("DELETE FROM photo_member WHERE sha256 = ?", (shas[1],))
    assert taken_out.bring(writer, conn, out(shas[1])) == (0, 0)
    conn.execute("INSERT INTO photo_member VALUES (?, ?)", (shas[1], photo))
    assert taken_out.bring(writer, conn, out(shas[1], what=taken_out.GONE)) == (0, 0)
    assert decided(writer) == {}


def test_taking_it_out_again_after_it_has_gone_does_not_outlast_bringing_it_back_here(library):
    conn, writer, shas, _ = library
    taken_out.bring(writer, conn, out(shas[1]))
    [(photo,)] = conn.execute("SELECT photo_id FROM photo_member WHERE sha256 = ?", (shas[1],)).fetchall()
    conn.execute("DELETE FROM photo_member WHERE sha256 = ?", (shas[1],))
    # Put back there and taken out again, which is all the next one here sees.
    again = out(shas[1], "again")
    assert taken_out.bring(writer, conn, again) == (0, 0)
    writer.execute("UPDATE triage_override SET decision = 'include'")
    conn.execute("INSERT INTO photo_member VALUES (?, ?)", (shas[1], photo))
    assert taken_out.bring(writer, conn, again) == (0, 0)
    assert decided(writer) == {shas[1]: "include"}


def test_one_taken_out_twice_can_still_be_put_back(library):
    conn, writer, shas, _ = library
    taken_out.bring(writer, conn, out(shas[1]))
    leave_the_grid(conn, shas[1])
    taken_out.bring(writer, conn, out(shas[1], "again"))
    assert taken_out.bring(writer, conn, back(shas[1])) == (0, 1)
    assert decided(writer) == {shas[1]: "include"}


def test_a_decision_made_here_since_is_not_put_back(library):
    conn, writer, shas, _ = library
    taken_out.bring(writer, conn, out(shas[1]))
    writer.execute("UPDATE triage_override SET created_at = '2030-01-01T00:00:00+00:00'")
    assert taken_out.bring(writer, conn, back(shas[1])) == (0, 0)
    assert decided(writer) == {shas[1]: "exclude"}


def test_the_triage_before_it_is_kept_and_going_back_to_it_lasts(library, tmp_path):
    conn, writer, shas, _ = library
    writer.execute("INSERT INTO triage_override (sha256, decision, created_at) VALUES (?, 'include', 'x')", (shas[1],))
    state, kept = tmp_path / "state.sqlite3", []

    def before():
        kept.append(backup_state.snapshot(state, tmp_path / "kept", require_distinct_volume=False))

    taken_out.bring(writer, conn, out(shas[1]), before)
    taken_out.bring(writer, conn, out(shas[1]), before)
    [snapshot] = kept  # none when there is nothing to do
    assert decided(writer) == {shas[1]: "exclude"}
    writer.execute("PRAGMA wal_checkpoint(TRUNCATE)")

    # What `restore_state` does with the snapshot before it takes the place of the other.
    taken_out.carry(state, snapshot)
    with closing(triage_api.writer(snapshot)) as restored:
        assert decided(restored) == {shas[1]: "include"}
        assert taken_out.bring(restored, conn, out(shas[1])) == (0, 0)
        assert decided(restored) == {shas[1]: "include"}


def test_a_server_that_does_not_answer_does_not_stop_the_rebuild(library, tmp_path, monkeypatch, capsys):
    _, writer, shas, _ = library
    values = {f.name: "unused:/x/data" if f.type == "str" else tmp_path / "absent" for f in dataclasses.fields(Config)}
    config = Config(**{**values, "catalog_db": tmp_path / "catalog.sqlite3", "state_db": tmp_path / "state.sqlite3"})
    monkeypatch.setattr(config_module, "load", lambda: config)
    monkeypatch.setattr(taken_out, "fetch", lambda *_: pytest.fail("there is no website"))
    assert taken_out.main() == 0

    key = publish.library_key(hosted_root(config.catalog_db), make=True)

    def silent(*_):
        raise TargetError("a3server: timed out")

    monkeypatch.setattr(taken_out, "fetch", silent)
    assert taken_out.main() == 0
    assert "could not be asked" in capsys.readouterr().out and decided(writer) == {}

    # What the server's half writes is what this half reads.
    root = tmp_path / "out"
    root.mkdir()
    monkeypatch.setattr(backup_state, "_volume", str)  # one disk here
    taken_out.write(root, key, out(shas[1], taken_out.now()))
    monkeypatch.setattr(taken_out, "fetch", lambda _, name: (root / name).read_bytes() if (root / name).exists() else b"")
    assert taken_out.main() == 0
    assert decided(writer) == {shas[1]: "exclude"}
    assert len(list(config.backup_root.iterdir())) == 1
    backup_state.snapshot(config.state_db, config.backup_root)  # as Apply to grid does next, under another name
    assert taken_out.read(root, sealed.new_key()) == {}

    # And who was said there not to be in one, with it.
    person = writer.execute("INSERT INTO person (name, created_at) VALUES ('Ann', 'now')").lastrowid
    answers.write(root, key, [{"id": "0" * 12, "at": names.clock(), "action": "not", "person": person,
                               "photos": [shas[2][:16]]}])
    for one in config.backup_root.iterdir():
        one.unlink()  # they go by the second, and all of this is in one
    assert taken_out.main() == 0
    assert writer.execute("SELECT sha256, person FROM photo_not").fetchall() == [(shas[2], person)]
    assert len(list(config.backup_root.iterdir())) == 1  # as it was before that
    assert taken_out.main() == 0 and len(list(config.backup_root.iterdir())) == 1
    assert answers.read(root, sealed.new_key()) == []
