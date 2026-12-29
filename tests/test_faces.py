"""Finding, grouping and matching faces. No model is loaded: a face is a made-up vector."""

from __future__ import annotations

import numpy as np
import pytest
from PIL import Image

from photolib import faces, people
from photolib.config import substrate_path

pytest.importorskip("scipy")
rng = np.random.default_rng(5)


def somebody() -> np.ndarray:
    return rng.normal(size=(2, faces.SIZE))


def like(who: np.ndarray, noise: float = 0.6) -> np.ndarray:
    """Another picture of them: both networks' vectors, each of length 1."""
    parts = who + rng.normal(size=who.shape) * noise
    return (parts / np.linalg.norm(parts, axis=1, keepdims=True)).ravel().astype(np.float32)


def add(conn, photo: int, *vectors, clear=20.0, day="2025-01-01") -> list[int]:
    """A photograph with these faces from left to right. Returns their ids."""
    sha = f"{photo:064x}"
    if not conn.execute("SELECT 1 FROM file WHERE sha256 = ?", (sha,)).fetchone():
        conn.execute("INSERT INTO file (sha256, size, ext, kind, state, feature_ver) "
                     "VALUES (?, 1, '.jpg', 'image', 'published', 't')", (sha,))
        conn.execute("INSERT INTO photo (id, rep_sha256, sort_key) VALUES (?, ?, ?)", (photo, sha, f"{day}T10:00:00"))
    out = []
    for at, vector in enumerate(vectors):
        box = (0.1 + 0.2 * at, 0.4, 0.1, 0.1)
        out.append(conn.execute(
            "INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, x'00')",
            (sha, faces.spot(box), *box, clear, vector.astype("<f2").tobytes())).lastrowid)
    return out


def say(conn, face: int, person: int | None, table="face_said") -> None:
    sha, spot = conn.execute("SELECT sha256, spot FROM face WHERE id = ?", (face,)).fetchone()
    if table == "face_said":
        conn.execute("INSERT INTO state.face_said VALUES (?, ?, ?, 1, 'now')", (sha, spot, person))
    elif table == "face_not":
        conn.execute("INSERT INTO state.face_not VALUES (?, ?, ?, 'now')", (sha, spot, person))
    else:
        conn.execute("INSERT INTO state.face_friend VALUES (?, ?, ?)", (sha, spot, person))


def named(conn, name: str) -> int:
    return conn.execute("INSERT INTO state.person (name, created_at) VALUES (?, 'now')", (name,)).lastrowid


def taken_for(conn) -> dict[int, int]:
    return dict(conn.execute("SELECT id, person FROM face WHERE person IS NOT NULL"))


def test_each_photograph_is_looked_at_once_and_nobody_is_an_answer(conn, tmp_path):
    for photo in range(1, 5):
        add(conn, photo)
    for photo in range(1, 4):  # the fourth has no preview
        path = substrate_path(tmp_path, f"{photo:064x}")
        path.parent.mkdir(parents=True, exist_ok=True)
        Image.new("RGB", (90, 60), (photo * 60,) * 3).save(path, lossless=True)
    seen = []

    def finder():
        def find(rgb):
            seen.append(photo := int(rgb[0, 0, 0]) // 60)  # several threads do this at once
            square = np.zeros((112, 112, 3), np.uint8)
            return [faces.Found((0.1 * at, 0.2, 0.1, 0.1), 0.9, square, b"crop") for at in range(photo - 1)]
        return find

    def describer():
        return lambda squares: (np.ones((len(squares), 2 * faces.SIZE)), np.full(len(squares), 20.0))

    faces.fill(conn, tmp_path, finder=finder, describer=describer)
    count = "SELECT count(*) FROM face WHERE sha256 = ?"
    assert [conn.execute(count, (f"{photo:064x}",)).fetchone()[0] for photo in range(1, 5)] == [0, 1, 2, 0]
    faces.fill(conn, tmp_path, finder=finder, describer=describer)
    assert sorted(seen) == [1, 2, 3]


def test_a_face_found_at_two_sizes_is_there_once():
    row = lambda score, x: [score, x, 10, x + 50, 60, *[0] * 10]  # noqa: E731
    kept = faces.distinct(np.array([row(0.6, 12), row(0.9, 10), row(0.8, 200)], np.float32))
    assert kept[:, 0].tolist() == pytest.approx([0.9, 0.8])
    assert faces.distinct(np.empty((0, 15), np.float32)).shape == (0, 15)


def test_the_detectors_numbers_become_boxes_in_pixels():
    outputs = []
    for width in (1, 4, 10):
        outputs += [np.zeros((1, (64 // stride) ** 2 * 2, width), np.float32) for stride in (8, 16, 32)]
    outputs[1][0, 2 * (1 * 4 + 2)] = 0.9  # stride 16, second row, third column
    outputs[4][0, 2 * (1 * 4 + 2)] = [1, 0.5, 1, 1.5]
    assert faces.boxes_of(outputs, 64, 64)[:, :5].tolist() == [pytest.approx([0.9, 16, 8, 48, 40])]


def test_one_person_is_one_group_and_a_vague_face_only_joins(conn):
    ann, bob = somebody(), somebody()
    first = [add(conn, photo, like(ann), like(bob)) for photo in range(1, 5)]
    vague = add(conn, 9, like(ann), like(somebody()), clear=5.0)
    assert faces.regroup(conn) == 2
    grp = dict(conn.execute("SELECT id, grp FROM face"))
    assert {grp[a] for a, _ in first} == {first[0][0]} and {grp[b] for _, b in first} == {first[0][1]}
    assert grp[vague[0]] == first[0][0] and grp[vague[1]] is None


def test_two_copies_of_one_picture_are_one_person():
    copy = like(somebody()) * 1.0001
    assert faces.group(np.stack([copy, copy, like(somebody())]), np.ones(3, bool)).tolist() in ([0, 0, 1], [1, 1, 0])


def test_everybody_like_a_named_face_is_taken_for_them(conn):
    ann, bob = somebody(), somebody()
    known, = add(conn, 1, like(ann))
    same, other = add(conn, 2, like(ann, 1.0), like(bob))
    person = named(conn, "Ann")
    say(conn, known, person)
    assert faces.match(conn) == 1
    assert taken_for(conn) == {same: person}
    assert other not in taken_for(conn)
    conn.execute("DELETE FROM state.face_said")
    faces.match(conn)
    assert taken_for(conn) == {}


def test_somebody_always_beside_them_is_not_taken_for_them(conn):
    ann = somebody()
    sister = ann * 0.75 + somebody() * 0.66
    both = [add(conn, photo, like(ann, 0.4), like(sister, 0.4)) for photo in range(1, 6)]
    alone, = add(conn, 7, like(sister, 0.4))
    faces.regroup(conn)
    conn.execute("UPDATE face SET grp = ? WHERE id IN (?, ?, ?, ?, ?, ?)", (both[0][1], *(b for _, b in both), alone))
    conn.execute("UPDATE face SET grp = ? WHERE id IN (?, ?, ?, ?, ?)", (both[0][0], *(a for a, _ in both)))
    person = named(conn, "Ann")
    for face, _ in both:
        say(conn, face, person)
    faces.match(conn)
    assert taken_for(conn) == {}
    conn.execute("UPDATE face SET grp = NULL WHERE id = ?", (alone,))  # and like her, where nothing says otherwise
    faces.match(conn)
    assert taken_for(conn) == {alone: person}


def test_what_is_hardly_a_face_does_not_found_a_group(conn):
    hat = somebody()
    for photo in (1, 2, 3):
        add(conn, photo, like(hat))
    conn.execute("UPDATE face SET score = 0.5")
    assert faces.regroup(conn) == 0
    add(conn, 4, like(hat))
    assert faces.regroup(conn) == 0  # nor is one plain face enough for all of those


def test_a_photograph_has_one_of_each_person(conn):
    ann = somebody()
    known, = add(conn, 1, like(ann))
    close, far = add(conn, 2, like(ann, 0.1), like(ann, 1.0))
    say(conn, known, named(conn, "Ann"))
    faces.match(conn)
    assert list(taken_for(conn)) == [close]


def test_what_the_owner_said_a_face_is_not_is_never_said_again(conn):
    ann = somebody()
    known, = add(conn, 1, like(ann))
    wrong, right = add(conn, 2, like(ann, 0.1), like(ann, 0.6))
    person = named(conn, "Ann")
    say(conn, known, person)
    say(conn, wrong, person, "face_not")
    faces.match(conn)
    assert taken_for(conn) == {right: person}


def test_who_seems_known_is_what_was_said_and_otherwise_who_comes_back(conn):
    friend, stranger, regular, once, often = (somebody() for _ in range(5))
    people = {}
    for name, who, days in (("friend", friend, 1), ("stranger", stranger, 2), ("regular", regular, 2), ("once", once, 1)):
        people[name] = [add(conn, len(people) * 10 + day + 1, like(who), day=f"2025-01-0{day + 1}")[0] for day in range(days)]
    people["often"] = [add(conn, photo, like(often))[0] for photo in range(60, 60 + faces.OFTEN)]
    say(conn, people["friend"][0], 1, "face_friend")
    say(conn, people["stranger"][0], 0, "face_friend")
    faces.regroup(conn)
    faces.match(conn)
    known = {row[0] for row in conn.execute("SELECT id FROM face WHERE friend = 1")}
    assert known == {*people["friend"], *people["regular"], *people["often"]}


def dressed(conn, photo: int, *bodies, minute=0) -> None:
    """Who the photograph is of, from left to right, each in the clothes and build of a number.
    A body goes round the face `add` puts in the same place."""
    sha = f"{photo:064x}"
    found = np.zeros(len(bodies), people.FOUND)
    for at, which in enumerate(bodies):
        found[at]["x"], found[at]["y"], found[at]["w"], found[at]["h"] = 0.06 + 0.2 * at, 0.38, 0.18, 0.5
        found[at]["score"] = 0.95
        found[at]["body"][which] = found[at]["clothes"][which] = 1
    conn.execute("INSERT INTO people (sha256, version, found) VALUES (?, 1, ?)", (sha, found.tobytes()))
    conn.execute("INSERT INTO face_seen VALUES (?, 1)", (sha,))
    conn.execute("UPDATE photo SET sort_key = ? WHERE id = ?", (f"2025-01-01T10:{minute:02}:00", photo))
    conn.execute("UPDATE file SET taken_src = 'exif:DateTimeOriginal' WHERE sha256 = ?", (sha,))


def previews(root, *photos) -> None:
    for photo in photos:
        path = substrate_path(root, f"{photo:064x}")
        path.parent.mkdir(parents=True, exist_ok=True)
        Image.new("RGB", (90, 60), (90, 120, 30)).save(path, lossless=True)


def backs(conn) -> dict[int, int]:
    return dict(conn.execute("SELECT p.id, f.id FROM face AS f JOIN photo AS p ON p.rep_sha256 = f.sha256 "
                             "WHERE length(f.vector) = 0"))


def test_somebody_with_their_back_turned_is_known_by_their_clothes(conn, tmp_path):
    ann, stranger = somebody(), somebody()
    known, _ = add(conn, 1, like(ann), like(stranger))
    dressed(conn, 1, 0, 1)
    for photo, who, minute in ((2, 0, 5), (3, 1, 6), (4, 2, 7)):  # Ann, the stranger, and somebody new
        add(conn, photo)
        dressed(conn, photo, who, minute=minute)
    add(conn, 5, like(stranger))
    previews(tmp_path, 1, 2, 3, 4, 5)
    faces.fill_backs(conn, tmp_path)
    assert set(backs(conn)) == {2, 3, 4}
    faces.fill_backs(conn, tmp_path)
    assert set(backs(conn)) == {2, 3, 4}
    faces.regroup(conn)
    ann_is = named(conn, "Ann")
    say(conn, known, ann_is)
    faces.match(conn)
    assert taken_for(conn) == {backs(conn)[2]: ann_is}
    assert conn.execute("SELECT max(sure) FROM face").fetchone()[0] < faces.LIKELY
    say(conn, backs(conn)[2], ann_is, "face_not")
    faces.match(conn)
    assert taken_for(conn) == {}


def test_clothes_say_nothing_on_another_day_or_beside_the_person_themself(conn, tmp_path):
    ann = somebody()
    known, = add(conn, 1, like(ann))
    dressed(conn, 1, 0)
    add(conn, 2)
    dressed(conn, 2, 0)
    conn.execute("UPDATE photo SET sort_key = '2025-01-02T10:00:00' WHERE id = 2")
    beside, = add(conn, 3, like(ann))
    dressed(conn, 3, 0, 0, minute=1)
    previews(tmp_path, 1, 2, 3)
    faces.fill_backs(conn, tmp_path)
    person = named(conn, "Ann")
    say(conn, known, person)
    faces.match(conn)
    assert taken_for(conn) == {beside: person}


def test_who_the_owner_knows(conn):
    from photolib import stacks

    ann, twice, once, blurred, statue, pal = (somebody() for _ in range(6))
    [a] = add(conn, 1, like(ann))
    [p] = add(conn, 8, like(pal))
    add(conn, 9, like(pal))
    say(conn, p, 1, "face_friend")
    add(conn, 2, like(twice), day="2025-01-01")
    add(conn, 3, like(twice), day="2025-02-01")
    add(conn, 4, like(once))
    add(conn, 5, like(blurred), clear=1.0)
    [s1] = add(conn, 6, like(statue), day="2025-01-01")
    [s2] = add(conn, 7, like(statue), day="2025-02-01")
    person = named(conn, "Ann")
    say(conn, a, person)
    for one in (s1, s2):
        say(conn, one, None)
    for photo in range(1, 10):
        body = np.zeros(1, people.FOUND)
        body["x"], body["y"], body["w"], body["h"], body["score"], body["face"] = 0.05, 0.35, 0.3, 0.6, 1, 0.1
        conn.execute("INSERT INTO people (sha256, version, found) VALUES (?, 1, ?)", (f"{photo:064x}", body.tobytes()))
        conn.execute("INSERT INTO face_seen (sha256, version) VALUES (?, 1)", (f"{photo:064x}",))
    faces.regroup(conn)
    faces.match(conn)
    found = {int(sha, 16): rows.tolist() for sha, rows in faces.known(conn).items()}
    assert found[1] == [[stacks.FRIEND, person]]
    assert [found[i][0][0] for i in (8, 9)] == [stacks.FRIEND] * 2 and found[8] == found[9]
    assert [found[i][0][0] for i in (2, 3)] == [stacks.UNSURE] * 2  # seen on two days, which is only a guess
    assert [found[i][0][0] for i in (4, 5, 6, 7)] == [
        stacks.STRANGER, stacks.UNSURE, stacks.STRANGER, stacks.STRANGER]
