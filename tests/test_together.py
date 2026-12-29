"""What was said of photographs shown together, kept and read back as pairs."""

from __future__ import annotations

from photolib import together, verdicts

A, B, C, RAW = (letter * 64 for letter in "abcd")


def said(same, similar, judge="sonnet", shown=(A, B, C)):
    return together.Together(shown, same, similar, judge, verdicts.rubric_id("rubric"), "2026-12-28")


def test_a_verdict_is_kept_once_and_read_back_as_it_was_given(tmp_path):
    labels = tmp_path / "labels.sqlite3"
    assert together.read(labels) == []
    given = said(((A, B),), ((A, B, C),))
    assert together.keep(labels, [given], ["rubric"]) == 1
    assert together.keep(labels, [given], ["rubric"]) == 0
    assert together.read(labels) == [given]


def test_every_two_photographs_shown_get_an_answer_and_the_owner_has_the_last_word(conn):
    sonnet = said(((A, B),), ((A, B, C),))
    assert together.pairs(conn, [sonnet]) == {
        (A, B): (True, True), (A, C): (False, True), (B, C): (False, True)}
    owner = said((), ((A, B),), "owner", (A, B))
    for order in ([sonnet, owner], [owner, sonnet]):
        assert together.pairs(conn, order)[A, B] == (False, True)


def test_what_two_agents_disagree_about_is_left_open(conn):
    sonnet, opus = said(((A, B),), ((A, B, C),)), said((), ((A, B),), "opus")
    for order in ([sonnet, opus], [opus, sonnet]):
        assert together.pairs(conn, order) == {(A, B): (None, True), (A, C): (False, None), (B, C): (False, None)}


def test_a_verdict_follows_a_photograph_to_the_file_its_tile_shows_now(conn):
    for name in (A, B, RAW):
        conn.execute("INSERT INTO file (sha256, size, ext, kind, state, feature_ver)"
                     " VALUES (?, 1, '.jpg', 'image', 'published', '{}')", (name,))
    conn.execute("INSERT INTO photo (id, rep_sha256, sort_key) VALUES (1, ?, '-')", (A,))
    conn.executemany("INSERT INTO photo_member (sha256, photo_id) VALUES (?, 1)", [(A,), (RAW,)])
    assert together.pairs(conn, [said(((RAW, B),), ((RAW, B),), shown=(RAW, B))]) == {(A, B): (True, True)}
    assert together.pairs(conn, [said((), (), shown=(RAW, A))]) == {}  # one tile now
