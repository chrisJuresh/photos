"""The owner's names for faces, and finding photographs by them."""

from __future__ import annotations

import json
import threading

import pytest
from client_js import call, needs_node
from test_faces import add, like, somebody
from test_grid import get_json, http_request, make_grid  # noqa: F401 -- a fixture

from photolib import browse, db, faces, names

PEOPLE = "ui/src/people/people.js"


@pytest.fixture
def library(conn):
    """Ann in three photographs, once beside Bob, who is in two."""
    ann, bob = somebody(), somebody()
    found = [add(conn, 1, like(ann)), add(conn, 2, like(ann), like(bob)), add(conn, 3, like(ann)), add(conn, 4, like(bob))]
    faces.regroup(conn)
    faces.match(conn)
    conn.ann = [found[0][0], found[1][0], found[2][0]]
    conn.bob = [found[1][1], found[3][0]]
    return conn


@pytest.fixture
def conn(migrated):
    class Pair(db.sqlite3.Connection):
        pass

    catalog, state = migrated
    made = db.sqlite3.connect(catalog, isolation_level=None, factory=Pair)
    made.execute("ATTACH ? AS state", (str(state),))
    made.writer = db.sqlite3.connect(state, isolation_level=None)
    yield made
    made.writer.close()
    made.close()


def answer(conn, **payload):
    person = names.apply(conn.writer, conn, payload)
    faces.match(conn)
    return person


def whose(conn) -> dict[str, list[int]]:
    return {one["name"]: sorted(face["id"] for face in names.of(conn, person=one["id"])) for one in names.everybody(conn)}


def asked(conn, *who) -> list[int]:
    sql, params = browse.page_sql(browse.parse({"person": [str(one) for one in who]}, kinds=("image",)), None)
    return sorted(row[0] for row in conn.execute(sql, [*params, 100]))


def test_a_name_for_a_group_finds_every_photograph_of_them(library):
    group = names.groups(library)[0]
    assert (group["photos"], sorted(group["faces"])) == (3, library.ann)
    ann = answer(library, action="name", name="  Ann ", grp=group["grp"])
    assert whose(library) == {"Ann": library.ann}
    assert asked(library, ann) == [1, 2, 3]
    assert [one["photos"] for one in names.groups(library)] == [2]
    bob = answer(library, action="name", name="Bob", faces=[library.bob[1]])  # one face, and the other is matched
    assert whose(library)["Bob"] == library.bob
    assert asked(library, ann, bob) == [1, 2, 3, 4]
    assert names.groups(library) == []


def test_a_wrong_face_is_taken_away_and_stays_away(library):
    ann = answer(library, action="name", name="Ann", faces=library.ann[:1])
    answer(library, action="not", person=ann, faces=library.ann[1:2])
    assert whose(library) == {"Ann": [library.ann[0], library.ann[2]]}
    # Also of one the whole group was named with, and before anything is matched again.
    answer(library, action="name", name="Ann", faces=library.ann)
    names.apply(library.writer, library, {"action": "not", "person": ann, "faces": library.ann[2:]})
    assert whose(library) == {"Ann": library.ann[:2]}


def test_what_was_wrongly_taken_for_somebody_is_kept_to_look_at_and_can_be_put_back(library):
    ann = answer(library, action="name", name="Ann", faces=library.ann[:1])
    bob = answer(library, action="name", name="Bob", faces=library.bob[:1])
    assert names.not_them(library, ann) == []
    answer(library, action="not", person=ann, faces=library.ann[1:])
    assert sorted(face["id"] for face in names.not_them(library, ann)) == library.ann[1:]
    assert names.not_them(library, bob) == []
    answer(library, action="yes", person=ann, faces=library.ann[1:2])
    assert [face["id"] for face in names.not_them(library, ann)] == library.ann[2:]
    assert whose(library)["Ann"] == library.ann[:2]
    # Not Bob, but Ann: once the two are one person, it is theirs.
    answer(library, action="not", person=bob, faces=library.ann[:1])
    answer(library, action="rename", person=bob, name="Ann")
    assert [face["id"] for face in names.not_them(library, ann)] == library.ann[2:]
    assert library.ann[0] in whose(library)["Ann"]


def test_nobody_is_offered_again_and_does_not_count_as_known(library):
    grp = names.groups(library)[1]["grp"]
    library.execute("UPDATE face SET friend = 1")
    assert asked(library, browse.FRIENDS) == [1, 2, 3, 4]
    names.apply(library.writer, library, {"action": "nobody", "grp": grp})
    assert [one["photos"] for one in names.groups(library)] == [3]
    assert asked(library, browse.FRIENDS) == [1, 2, 3]


def test_what_was_said_of_one_face_outlives_an_answer_for_its_group(library):
    ann = answer(library, action="name", name="Ann", faces=library.ann[:1])
    library.writer.execute("UPDATE face_said SET one = 1")
    library.execute("UPDATE face SET person = NULL")
    grp = names.groups(library)[0]["grp"]
    answer(library, action="name", name="Anna", grp=grp)
    assert library.ann[0] in whose(library)["Ann"]
    assert ann in {one["id"] for one in names.everybody(library)}


def test_a_name_already_used_joins_the_two(library):
    ann = answer(library, action="name", name="Ann", faces=library.ann[:1])
    bob = answer(library, action="name", name="Bob", faces=library.bob[:1])
    assert answer(library, action="rename", person=ann, name="Annie") == ann
    assert answer(library, action="rename", person=bob, name="annie") == ann
    assert list(whose(library)) == ["Annie"]
    answer(library, action="forget", person=ann)
    assert whose(library) == {} and len(names.groups(library)) == 2


@pytest.mark.parametrize("payload, field", [
    ({"action": "delete"}, "action"),
    ({"action": "name", "name": " ", "faces": [1]}, "name"),
    ({"action": "name", "name": "x" * 61, "faces": [1]}, "name"),
    ({"action": "name", "name": "Ann", "faces": []}, "faces"),
    ({"action": "name", "name": "Ann", "faces": [10**6]}, "faces"),
    ({"action": "name", "name": "Ann", "faces": [True]}, "faces"),
    ({"action": "nobody", "grp": 10**6}, "grp"),
    ({"action": "yes", "person": 99, "faces": [1]}, "person"),
    ({"action": "forget"}, "person"),
])
def test_an_answer_that_makes_no_sense_changes_nothing(library, payload, field):
    with pytest.raises(names.BadName) as refused:
        names.apply(library.writer, library, payload)
    assert refused.value.field == field
    assert library.execute("SELECT count(*) FROM state.person").fetchone() == (0,)


def test_the_least_certain_come_first(library):
    ann = answer(library, action="name", name="Ann", faces=library.ann[:1])
    library.execute("UPDATE face SET sure = 0.31 WHERE id = ?", (library.ann[2],))
    library.execute("UPDATE face SET sure = 0.7 WHERE id = ?", (library.ann[1],))
    listed = names.of(library, person=ann)
    assert [(face["id"], face["level"]) for face in listed] == [
        (library.ann[2], "unsure"), (library.ann[1], "certain"), (library.ann[0], "said")]
    assert [names.level(sure) for sure in (faces.BY_CLOTHES, faces.LIKELY, 0.4)] == ["clothes", "unsure", "likely"]
    assert names.everybody(library)[0]["unsure"] == 1


def test_matching_runs_once_more_for_an_answer_that_came_meanwhile():
    first, go, runs = threading.Event(), threading.Event(), []

    def run(root, args, emit):
        runs.append(args)
        first.set()
        go.wait(10)
        return 0

    done = threading.Event()
    matcher = names.Matcher(permitted=lambda: True, after=lambda: len(runs) == 2 and done.set(), run=run)
    matcher.soon()
    assert first.wait(10) and matcher.busy
    matcher.soon()
    matcher.soon()
    go.set()
    assert done.wait(10)
    assert runs == [("-m", "photolib.faces", "match")] * 2
    names.Matcher(permitted=lambda: False, run=run).soon()
    assert len(runs) == 2


def post(grid, payload):
    body = json.dumps(payload).encode()
    headers = (("Origin", f"http://127.0.0.1:{grid.port}"), ("Content-Type", "application/json"))
    status, _, answered = http_request(grid.port, "POST", "/api/people", headers=headers, body=body)
    return status, json.loads(answered)


def test_the_website_names_and_then_filters(make_grid):  # noqa: F811
    grid = make_grid(count=4)
    empty = get_json(grid.port, "/api/people")
    assert (empty["ready"], empty["people"], empty["groups"]) == (False, [], [])
    assert http_request(grid.port, "GET", "/api/photos?person=1")[0] == 400

    conn = db.connect(grid.roots.catalog_db, grid.roots.state_db)
    ann, shas = somebody(), [row[1] for row in grid.rows[:2]]
    for sha in shas:
        conn.execute("INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop) "
                     "VALUES (?, 5, 0, 0, .1, .1, 1, 20, ?, x'0102')", (sha, like(ann).astype("<f2").tobytes()))
    faces.regroup(conn)
    conn.close()

    group, = get_json(grid.port, "/api/people")["groups"]
    status, answered = post(grid, {"action": "name", "name": "Ann", "grp": group["grp"]})
    assert status == 200
    photos = get_json(grid.port, f"/api/photos?person={answered['person']}")["photos"]
    assert {photo["s"] for photo in photos} == set(shas)
    who = next(d for d in get_json(grid.port, "/api/facets")["dimensions"] if d["name"] == "person")
    assert [(option["label"], option["count"]) for option in who["options"]] == [("Anyone you know", 2), ("Ann", 2)]
    about = get_json(grid.port, f"/api/people/faces?person={answered['person']}")
    listed = about["faces"]
    assert about["wrong"] == []
    status, headers, picture = http_request(grid.port, "GET", f"/f/{listed[0]['id']}")
    assert (status, headers["Content-Type"], picture) == (200, "image/webp", b"\x01\x02")

    assert post(grid, {"action": "not", "person": answered["person"], "faces": [listed[0]["id"]]})[0] == 200
    about = get_json(grid.port, f"/api/people/faces?person={answered['person']}")
    # Where it is in its photograph goes with it, to be ringed there.
    assert about["wrong"] == [{"id": listed[0]["id"], "s": listed[0]["s"], "box": listed[0]["box"]}]
    assert len(listed[0]["box"]) == 4
    assert [face["id"] for face in about["faces"]] == [listed[1]["id"]]

    assert http_request(grid.port, "GET", "/f/999")[0] == 404
    assert http_request(grid.port, "GET", "/api/people/faces?person=x")[0] == 400
    assert post(grid, {"action": "name", "name": "", "grp": 1}) == (400, {"error": "name"})
    assert http_request(grid.port, "POST", "/api/people", body=b"{}")[0] == 403


@needs_node
def test_the_page_names_a_group_or_what_is_left_of_it():
    kept = [{"grp": 7, "friend": True}, {"grp": 9, "friend": True, "animal": "bird"}, {"grp": 8, "friend": False}]
    assert call(PEOPLE, "split", kept) == {"likely": kept[:1], "pets": kept[1:2], "others": kept[2:]}
    levels = call(PEOPLE, "review", [{"id": 1, "level": "clothes"}, {"id": 2, "level": "said"}, {"id": 3, "level": "unsure"}])
    assert [(part["level"], [face["id"] for face in part["faces"]]) for part in levels] == [
        ("unsure", [3]), ("clothes", [1]), ("said", [2])]
    assert call(PEOPLE, "tidy", "  Ann   Lee ") == "Ann Lee"


@pytest.mark.parametrize("sort", ["newest", "oldest"])
@pytest.mark.parametrize("stack", [True, False])
def test_somebodys_photographs_come_in_parts_the_surest_first(make_grid, sort, stack):  # noqa: F811
    grid = make_grid(count=12)
    conn = db.connect(grid.roots.catalog_db, grid.roots.state_db)
    ann, bob = (conn.execute("INSERT INTO state.person (name, created_at) VALUES (?, 'now')", (name,)).lastrowid
                for name in ("Ann", "Bob"))
    shas = [row[1] for row in grid.rows]

    def face(sha, spot, person, sure):
        conn.execute("INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, person, sure)"
                     " VALUES (?, ?, 0, 0, .1, .1, 1, 20, x'', x'', ?, ?)", (sha, spot, person, sure))

    # Two photographs of each level in turn, so that no order by date is the order of the parts.
    levels = [names.SURE, names.LIKELY, 0, names.UNSURE]
    for at, sha in enumerate(shas[:8]):
        face(sha, 1, ann, levels[at % 4])
    face(shas[3], 2, ann, names.LIKELY)  # there twice: it goes by the surer
    face(shas[8], 1, bob, names.UNSURE)
    # The last two of a stack: the unsure one goes where the certain one does.
    face(shas[9], 1, ann, names.UNSURE)
    face(shas[10], 1, ann, .9)
    conn.executemany("INSERT INTO stack (level, sha256, stack, score) VALUES ('row', ?, 's', ?)",
                     [(shas[9], 1), (shas[10], 0)])
    conn.close()

    def walk(who, limit):
        query = f"/api/photos?{who}&sort={sort}{'&stack=on&level=row' if stack else ''}&limit={limit}"
        got, cursor = [], ""
        while True:
            body = get_json(grid.port, query + cursor)
            if not cursor:
                parts = body.get("parts")
            got += body["photos"]
            if not body["next"]:
                return got, parts
            cursor = "".join(f"&{key}={value}" for key, value in body["next"].items())

    whole, parts = walk(f"person={ann}", 100)
    tiers = [photo.get("t", 0) for photo in whole]
    assert tiers == sorted(tiers)
    expected = {0: {shas[0], shas[4], shas[9 if stack else 10]}, 1: {shas[1], shas[5], shas[3]},
                2: {shas[2], shas[6]}, 3: {shas[7]} if stack else {shas[7], shas[9]}}
    assert {t: {one["s"] for one in whole if one.get("t", 0) == t} for t in range(4)} == expected
    assert [(part["t"], part["tiles"]) for part in parts] == [(t, len(expected[t])) for t in range(4)]
    assert sum(part["photos"] for part in parts) == 10
    for tier in range(4):
        dates = [one["d"] for one in whole if one.get("t", 0) == tier]
        assert dates == sorted(dates, reverse=sort == "newest")
    for limit in (1, 2, 3):
        assert walk(f"person={ann}", limit) == (whole, parts)

    # Nothing but doubtful ones still says what they are; a view of anybody has no parts.
    assert [part["t"] for part in walk(f"person={bob}", 100)[1]] == [3]
    assert walk("person=friends", 100)[1] is None and walk("kind=image", 100)[1] is None
    assert http_request(grid.port, "GET", f"/api/photos?person={ann}&before=2020&before_id=1")[0] == 400
    assert http_request(grid.port, "GET", f"/api/photos?person={ann}&before=2020&before_id=1&before_tier=9")[0] == 400


@pytest.fixture
def twice(conn):
    """Ann alone, and Ann beside somebody who looks much like her. The two are not one person."""
    ann = somebody()
    found = [add(conn, 1, like(ann)), add(conn, 2, like(ann), like(ann))]
    faces.regroup(conn)
    faces.match(conn)
    conn.faces = found
    return conn


def shas(conn, *photos) -> list[str]:
    return [conn.execute("SELECT rep_sha256 FROM photo WHERE id = ?", (one,)).fetchone()[0] for one in photos]


def test_who_is_in_some_photographs(library):
    ann = answer(library, action="name", name="Ann", faces=library.ann)
    bob = answer(library, action="name", name="Bob", faces=library.bob)
    found = names.among(library, shas(library, 1, 2, 3))
    assert [(one["id"], one["name"], one["photos"]) for one in found] == [(ann, "Ann", 3), (bob, "Bob", 1)]
    assert found[0]["face"] in library.ann and found[1]["face"] == library.bob[0]
    assert [one["id"] for one in names.among(library, shas(library, 4))] == [bob]


def test_somebody_who_is_not_in_a_photograph_is_not_found_in_another_face_of_it(twice):
    ann = answer(twice, action="name", name="Ann", faces=twice.faces[0])
    assert asked(twice, ann) == [1, 2]
    # Saying it of the one face leaves the other to be taken for her.
    face, = [one["id"] for one in names.of(twice, person=ann) if one["id"] in twice.faces[1]]
    answer(twice, action="not", person=ann, faces=[face])
    assert asked(twice, ann) == [1, 2]
    said = names.not_in(twice.writer, twice, {"person": ann, "photos": shas(twice, 2)})
    assert said["photos"] == 1 and asked(twice, ann) == [1]
    faces.match(twice)
    assert asked(twice, ann) == [1]
    # Unless one of the two is named after all.
    answer(twice, action="yes", person=ann, faces=[face])
    assert asked(twice, ann) == [1, 2] and names.absent(twice) == set()


def test_it_holds_where_they_were_not_found_yet(library):
    names.apply(library.writer, library, {"action": "name", "name": "Ann", "faces": library.ann[:1]})  # and nothing matched
    ann = names.everybody(library)[0]["id"]
    said = names.not_in(library.writer, library, {"person": ann, "photos": shas(library, 2)})
    assert said["photos"] == 0
    faces.match(library)
    assert asked(library, ann) == [1, 3]
    # Said again with another, undoing that leaves the first.
    both = names.not_in(library.writer, library, {"person": ann, "photos": shas(library, 2, 3)})
    names.put_back(library.writer, library, both["undo"])
    faces.match(library)
    assert asked(library, ann) == [1, 3]
    names.put_back(library.writer, library, said["undo"])
    faces.match(library)
    assert asked(library, ann) == [1, 2, 3]


@pytest.mark.parametrize("again", [False, True])  # whether anything was matched in between
def test_undoing_it_leaves_each_answer_as_it_was(library, again):
    ann = answer(library, action="name", name="Ann", faces=library.ann[:1])
    library.writer.execute("INSERT INTO face_said SELECT sha256, 5, 99, 0, 'then' FROM face_said")  # nobody's
    before = library.execute("SELECT sha256, spot, person, one FROM state.face_said ORDER BY 1, 2").fetchall()
    levels = names.of(library, person=ann)
    assert {face["level"] for face in levels} > {"said"}
    said = names.not_in(library.writer, library, {"person": ann, "photos": shas(library, 1, 2, 3, 4)})
    assert said["photos"] == 3 and asked(library, ann) == []
    if again:
        faces.match(library)
        assert asked(library, ann) == []
    names.put_back(library.writer, library, said["undo"])
    faces.match(library)
    assert names.of(library, person=ann) == levels
    assert library.execute("SELECT sha256, spot, person, one FROM state.face_said ORDER BY 1, 2").fetchall() == before
    assert library.execute("SELECT count(*) FROM state.face_not").fetchone() == (0,) and names.absent(library) == set()


def test_who_is_not_in_a_photograph_goes_with_the_name(library):
    ann = answer(library, action="name", name="Ann", faces=library.ann)
    bob = answer(library, action="name", name="Bob", faces=library.bob)
    names.not_in(library.writer, library, {"person": bob, "photos": shas(library, 4)})
    # Ann was there all along, and Bob turns out to be her.
    answer(library, action="rename", person=bob, name="Ann")
    assert names.absent(library) == set()
    names.not_in(library.writer, library, {"person": ann, "photos": shas(library, 4)})
    answer(library, action="forget", person=ann)
    assert names.absent(library) == set()


def test_the_grid_asks_who_is_in_a_selection_and_answers_for_it(make_grid):  # noqa: F811
    grid = make_grid(count=3)
    chosen = [row[1] for row in grid.rows]

    def ask(route="photos", **payload):
        body = json.dumps(payload).encode()
        headers = (("Origin", f"http://127.0.0.1:{grid.port}"), ("Content-Type", "application/json"))
        status, _, answered = http_request(grid.port, "POST", f"/api/people/{route}", headers=headers, body=body)
        return status, json.loads(answered)

    assert ask("in", photos=chosen) == (200, {"people": [], "matching": False})  # nobody was looked for
    assert ask(action="not", person=1, photos=chosen)[0] == 409

    conn = db.connect(grid.roots.catalog_db, grid.roots.state_db)
    ann = conn.execute("INSERT INTO state.person (name, created_at) VALUES ('Ann', 'now')").lastrowid
    for sha in chosen[:2]:
        conn.execute("INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, person, sure)"
                     " VALUES (?, 1, 0, 0, .1, .1, 1, 20, x'', x'', ?, .4)", (sha, ann))
    conn.close()

    who, = ask("in", photos=chosen)[1]["people"]
    assert (who["id"], who["name"], who["photos"]) == (ann, "Ann", 2)
    status, said = ask(action="not", person=ann, photos=chosen[1:])
    assert (status, said["photos"]) == (200, 1)
    assert [one["s"] for one in get_json(grid.port, f"/api/photos?person={ann}")["photos"]] == chosen[:1]
    assert ask(**said["undo"]) == (200, {})
    assert len(get_json(grid.port, f"/api/photos?person={ann}")["photos"]) == 2

    assert ask(action="not", person=99, photos=chosen) == (400, {"error": "person"})
    for photos in (None, [], ["x"], [1], [chosen[0] + "\n"]):
        assert ask("in", photos=photos) == (400, {"error": "photos"})
    assert ask(action="undo", person=ann) == (400, {"error": "faces"})
    assert ask(action="else", photos=chosen) == (400, {"error": "action"})
    for route in ("in", "photos"):
        assert http_request(grid.port, "POST", f"/api/people/{route}", body=b"{}")[0] == 403
