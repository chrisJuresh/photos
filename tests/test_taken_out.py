"""Bringing what was taken out on the website into triage. The server's half is in test_hosted."""

from __future__ import annotations

import dataclasses

import pytest
import synthetic

from photolib import config as config_module, db, publish, sealed, taken_out, triage_api
from photolib.backup_target import TargetError
from photolib.config import Config, hosted_root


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


def test_it_is_triaged_out_once_and_its_raw_with_it(library):
    conn, writer, shas, raw = library
    marks = {shas[0][:16]: "then", "0" * 16: "then"}  # and one that is not in the grid
    assert taken_out.bring(writer, conn, marks) == (1, 0)
    assert decided(writer) == {shas[0]: "exclude", raw: "exclude"}

    # The owner brings it back here. The site still says it is out, and is not listened to again.
    writer.execute("DELETE FROM triage_override")
    assert taken_out.bring(writer, conn, marks) == (0, 0)
    assert decided(writer) == {}
    # Until it is taken out there another time.
    assert taken_out.bring(writer, conn, {shas[0][:16]: "later"}) == (1, 0)


def test_one_put_back_there_before_it_has_gone_is_kept(library):
    conn, writer, shas, raw = library
    taken_out.bring(writer, conn, {shas[0][:16]: "then", shas[1][:16]: "then"})
    assert taken_out.bring(writer, conn, {shas[1][:16]: "then"}) == (0, 1)
    assert decided(writer) == {shas[0]: "include", raw: "include", shas[1]: "exclude"}


def test_one_the_site_forgot_because_it_has_gone_stays_out(library):
    conn, writer, shas, _ = library
    taken_out.bring(writer, conn, {shas[1][:16]: "then"})
    conn.execute("DELETE FROM photo_member WHERE sha256 = ?", (shas[1],))
    conn.execute("DELETE FROM photo WHERE rep_sha256 = ?", (shas[1],))
    assert taken_out.bring(writer, conn, {}) == (0, 0)
    assert decided(writer) == {shas[1]: "exclude"}


def test_a_decision_made_here_since_is_not_put_back(library):
    conn, writer, shas, _ = library
    taken_out.bring(writer, conn, {shas[1][:16]: "then"})
    writer.execute("UPDATE triage_override SET created_at = '2030-01-01T00:00:00+00:00'")
    assert taken_out.bring(writer, conn, {}) == (0, 0)
    assert decided(writer) == {shas[1]: "exclude"}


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
    out = tmp_path / "out"
    out.mkdir()
    taken_out.write(out, key, {shas[1][:16]: taken_out.now()})
    monkeypatch.setattr(taken_out, "fetch", lambda _, key: taken_out.opened(key, (out / taken_out.MARKS).read_bytes()))
    assert taken_out.main() == 0
    assert decided(writer) == {shas[1]: "exclude"}
    assert taken_out.read(out, sealed.new_key()) == {}
