"""Bringing home what was answered on the website about who is who. The rest of it is in test_hosted."""

from __future__ import annotations

from types import SimpleNamespace

import pytest
import synthetic

from photolib import answers, db, names, triage_api

THEN, LATER = "2026-12-30T10:00:00+00:00", "2026-12-30T11:00:00+00:00"


@pytest.fixture
def home(tmp_path):
    """Ann matched in the first photograph, confirmed in the second, and nobody named in the others."""
    catalog, state = tmp_path / "catalog.sqlite3", tmp_path / "state.sqlite3"
    rows = synthetic.corpus(catalog, state, count=4)
    conn, writer = db.connect(catalog, state), triage_api.writer(state)
    conn.executemany("INSERT INTO photo_member VALUES (?, ?)", [(row[1], row[0]) for row in rows])
    shas = [row[1] for row in rows]
    ann = writer.execute("INSERT INTO person (name, created_at) VALUES ('Ann', 'now')").lastrowid
    for sha, person in zip(shas, (ann, None, None, None)):
        conn.execute("INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, person, sure, grp)"
                     " VALUES (?, 1, 0, 0, .1, .1, 1, 20, x'', x'', ?, .5, 3)", (sha, person))
    writer.execute("INSERT INTO face_said VALUES (?, 1, ?, 1, '2020')", (shas[1], ann))
    made = SimpleNamespace(conn=conn, state=writer, shas=shas, ann=ann, count=0, befores=0)

    def said(action, *photos, at=THEN, **more):
        made.count += 1
        return {"id": f"{made.count:012x}", "at": at, "action": action, "whole": False,
                "faces": [[shas[one][:16], 1] for one in photos], **more}

    def bring(*entries):
        def before():
            made.befores += 1

        return answers.bring(writer, conn, list(entries), before)

    def of(name):
        return [at for at, sha in enumerate(shas) if conn.execute(
            f"SELECT 1 FROM ({names.WHOSE}) AS w JOIN state.person AS n ON n.id = w.person WHERE n.name = ? AND w.sha256 = ?",
            (name, sha)).fetchone()]

    made.said, made.bring, made.of = said, bring, of
    yield made
    writer.close()
    conn.close()


def test_each_answer_is_given_once(home):
    entries = [home.said("name", 2, 3, name="Cat", whole=True), home.said("not", 0, person=home.ann)]
    assert home.bring(*entries) == 2 and home.befores == 1
    assert (home.of("Cat"), home.of("Ann")) == ([2, 3], [1])
    # The owner says otherwise here, and the server still has them.
    names.apply(home.state, home.conn, {"action": "yes", "person": home.ann, "faces": [1, 3]})
    assert home.bring(*entries) == 0 and home.befores == 1
    assert (home.of("Cat"), home.of("Ann")) == ([3], [0, 1, 2])


def test_somebody_new_there_is_the_same_one_in_later_answers(home):
    first = home.said("name", 2, name="Cat")
    there = answers.THERE + int(first["id"], 16)
    home.bring(first)  # and the others only the next time
    home.bring(home.said("yes", 3, person=there), home.said("rename", person=there, name="Kat"))
    assert home.of("Kat") == [2, 3]
    assert home.state.execute("SELECT max(id) FROM person").fetchone()[0] < answers.THERE
    # One given a name that is here by now is them, and so is what was said of them after.
    second = home.said("name", 2, name="ANN")
    home.bring(second, home.said("yes", 3, person=answers.THERE + int(second["id"], 16)))
    assert home.of("Ann") == [0, 1, 2, 3]


def test_what_was_said_here_later_stands(home):
    names.apply(home.state, home.conn, {"action": "name", "name": "Bob", "faces": [3]}, now=LATER)
    names.apply(home.state, home.conn, {"action": "yes", "person": home.ann, "faces": [1]}, now=LATER)
    names.apply(home.state, home.conn, {"action": "not", "person": home.ann, "faces": [4]}, now=LATER)
    home.bring(
        home.said("name", 2, name="Cat"), home.said("yes", 3, person=home.ann), home.said("not", 0, person=home.ann),
        {**home.said("not", person=home.ann), "photos": [home.shas[0][:16], home.shas[1][:16]]})
    assert (home.of("Bob"), home.of("Cat"), home.of("Ann")) == ([2], [], [0])
    # And one given there after that does not.
    home.bring(home.said("name", 2, name="Cat", at="2026-12-31T00:00:00+00:00"))
    assert (home.of("Bob"), home.of("Cat")) == ([], [2])


def test_a_name_given_or_joined_here_since_stands(home):
    names.apply(home.state, home.conn, {"action": "rename", "person": home.ann, "name": "Anna"}, now=LATER)
    names.apply(home.state, home.conn, {"action": "yes", "person": home.ann, "faces": [1]}, now=LATER)
    home.bring(home.said("rename", person=home.ann, name="Annie"), home.said("forget", person=home.ann))
    assert home.of("Anna") == [0, 1]
    # Joined to another, she is them, also by the number she had there.
    first = home.said("name", 2, name="Cat")
    home.bring(first)
    cat = home.state.execute("SELECT id FROM person WHERE name = 'Cat'").fetchone()[0]
    names.apply(home.state, home.conn, {"action": "rename", "person": cat, "name": "Anna"})
    home.bring(home.said("yes", 3, person=answers.THERE + int(first["id"], 16)))
    assert home.of("Anna") == [0, 1, 2, 3]
    assert dict(answers.joined(home.conn))[answers.THERE + int(first["id"], 16)] == home.ann


@pytest.mark.parametrize("together", [True, False])
def test_undoing_one_there_leaves_everything_here_as_it_was(home, together):
    home.state.execute(names.ABSENT)

    def everything():
        return [home.state.execute(f"SELECT {what} FROM {table} ORDER BY 1, 2").fetchall() for what, table in (
            ("sha256, spot, person, one", "face_said"), ("sha256, spot, person", "face_not"), ("sha256, person", "photo_not"))]

    before = everything()
    taken = {**home.said("not", person=home.ann), "photos": [sha[:16] for sha in home.shas]}
    undo = {**home.said("undo"), "of": taken["id"]}
    if together:
        home.bring(taken, undo)
    else:
        home.bring(taken)
        assert home.of("Ann") == [] and names.absent(home.conn) == {(sha, home.ann) for sha in home.shas}
        home.bring(undo)
    assert everything() == before and home.of("Ann") == [0, 1]


def test_one_about_somebody_who_has_gone_does_nothing_and_the_rest_are_given(home):
    lost = answers.THERE + 99
    assert home.bring(home.said("yes", 2, person=99), home.said("yes", 2, person=lost), {**home.said("undo"), "of": "f" * 12},
                      {**home.said("not", person=99), "photos": [home.shas[0][:16]]},
                      home.said("name", 2, name="Cat"), home.said("forget", person=home.ann)) == 6
    assert home.of("Cat") == [2] and home.of("Ann") == []


def test_a_photograph_that_goes_by_another_of_its_files_by_now(home):
    [(photo,)] = home.conn.execute("SELECT id FROM photo WHERE rep_sha256 = ?", (home.shas[0],)).fetchall()
    home.conn.execute("UPDATE photo_member SET photo_id = ? WHERE sha256 = ?", (photo, home.shas[3]))
    home.bring({**home.said("not", person=home.ann), "photos": [home.shas[3][:16], "d" * 16]})
    assert home.of("Ann") == [1] and names.absent(home.conn) == {(home.shas[0], home.ann)}
