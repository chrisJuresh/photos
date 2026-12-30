"""Pets beside the people. No model is loaded: an animal is a made-up vector."""

from __future__ import annotations

import json

import numpy as np
import pytest
from PIL import Image
from test_faces import add as add_face, like as like_face, named, say, somebody, taken_for

from photolib import browse, faces, names, pets
from photolib.config import substrate_path

pytest.importorskip("scipy")
rng = np.random.default_rng(9)
SIZE = 64


def creature() -> np.ndarray:
    return rng.normal(size=SIZE)


def like(which: np.ndarray, noise: float = 0.3) -> np.ndarray:
    vector = which + rng.normal(size=SIZE) * noise
    return (vector / np.linalg.norm(vector)).astype(np.float32)


def add(conn, photo: int, *vectors, animal="bird", score=0.9, when="2025-01-01T10:00:00") -> list[int]:
    add_face(conn, photo)
    sha = f"{photo:064x}"
    conn.execute("UPDATE photo SET sort_key = ? WHERE id = ?", (when, photo))
    conn.execute("UPDATE file SET taken_src = 'exif:DateTimeOriginal' WHERE sha256 = ?", (sha,))
    out = []
    for at, vector in enumerate(vectors):
        box = (0.05 + 0.2 * at, 0.7, 0.1, 0.1)
        out.append(conn.execute(
            "INSERT INTO face (sha256, spot, x, y, w, h, score, clear, vector, crop, animal) "
            "VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, x'00', ?)",
            (sha, faces.spot(box), *box, score, vector.astype("<f2").tobytes(), animal)).lastrowid)
    return out


def test_an_animal_is_looked_for_once_and_kept_beside_the_faces(conn, tmp_path):
    for photo in (1, 2):
        add_face(conn, photo)
        path = substrate_path(tmp_path, f"{photo:064x}")
        path.parent.mkdir(parents=True, exist_ok=True)
        Image.new("RGB", (90, 60), (photo * 60,) * 3).save(path, lossless=True)
    face, = add_face(conn, 1, like_face(somebody()))
    looked = []

    def finder():
        def find(rgb):
            looked.append(int(rgb[0, 0, 0]) // 60)
            square = np.zeros((8, 8, 3), np.uint8)
            leaf = pets.Found((0.1, 0.1, 0.2, 0.2), 0.9, square + 1, b"leaf")
            return [pets.Found((0.5, 0.5, 0.2, 0.2), 0.9, square, b"crop"), leaf] if looked[-1] == 1 else []
        return find

    models = {
        "finder": finder,
        # What it is, from the middle of the square: a cat is 0, a leaf 1, and the whole of a photograph its own grey.
        "describer": lambda: lambda squares: np.stack([
            np.full(len(squares), 100.0), *[squares[:, 4, 4, 0].astype(float)] * (SIZE - 1)], axis=1),
        "teller": lambda: lambda vectors: np.array([
            [0, 0.5, 0, 0, 0.5] if one[1] == 0 else [0.8, 0, 0, 0, 0.2] if one[1] / one[0] == pytest.approx(1.2) else [0, 0, 0, 0, 1]
            for one in vectors]),
    }
    assert pets.fill(conn, tmp_path, **models) == 2
    assert pets.fill(conn, tmp_path, **models) == 0
    assert looked == [1, 2]
    # The second photograph had nothing the detector knew, and is a bird as a whole.
    assert conn.execute("SELECT animal, sha256, w FROM face ORDER BY id").fetchall() == [
        (None, f"{1:064x}", 0.1), ("cat", f"{1:064x}", 0.2), ("bird", f"{2:064x}", 1.0)]
    # Looking for the faces again leaves the animals, which have their own list of what was looked at.
    conn.execute("DELETE FROM face_seen")
    faces.fill(conn, tmp_path, finder=lambda: lambda rgb: [], describer=lambda: None)
    assert conn.execute("SELECT animal FROM face").fetchall() == [("cat",), ("bird",)]
    face, = add_face(conn, 1, like_face(somebody()))
    faces.regroup(conn)
    faces.match(conn)  # which must not read an animal's vector as a face's
    assert conn.execute("SELECT count(*) FROM face WHERE id = ?", (face,)).fetchone() == (1,)


def test_a_named_pet_is_found_again_and_never_as_another_kind(conn):
    kiwi = creature()
    birds = [add(conn, photo, like(kiwi), when=f"2025-01-0{photo}T10:00:00")[0] for photo in (1, 2, 3)]
    other, = add(conn, 4, like(creature()), when="2025-01-04T10:00:00")
    cat, = add(conn, 5, like(kiwi), animal="cat", when="2025-01-05T10:00:00")
    assert pets.regroup(conn) == 3
    person = named(conn, "Kiwi")
    say(conn, birds[0], person)
    assert pets.match(conn) == 2
    assert taken_for(conn) == {birds[1]: person, birds[2]: person}
    assert {names.level(sure) for sure, in conn.execute("SELECT sure FROM face WHERE person IS NOT NULL")} <= {"likely", "certain"}
    assert other and cat


def test_a_pet_is_shown_by_a_picture_of_all_of_it(conn):
    kiwi = creature()
    cut, whole, far = (add(conn, photo, like(kiwi), score=score)[0] for photo, score in ((1, 1), (2, 0.95), (3, 1)))
    for face, box in ((cut, (0, 0.2, 0.5, 0.6)), (whole, (0.2, 0.2, 0.5, 0.6)), (far, (0.4, 0.4, 0.1, 0.1))):
        conn.execute("UPDATE face SET x = ?, y = ?, w = ?, h = ? WHERE id = ?", (*box, face))
    pets.regroup(conn)
    group, = names.groups(conn)
    assert group["faces"] == [whole, cut, far]
    person = named(conn, "Kiwi")
    for face in (cut, whole, far):
        say(conn, face, person)
    assert [one["face"] for one in names.everybody(conn)] == [whole]


def test_a_blur_within_the_hour_is_the_pet_that_was_there(conn):
    kiwi = creature()
    known, = add(conn, 1, like(kiwi), when="2025-01-01T10:00:00")
    blur, = add(conn, 2, like(creature()), score=0.4, when="2025-01-01T10:20:00")
    beside = add(conn, 3, like(kiwi), like(creature()), score=0.4, when="2025-01-01T10:30:00")
    later, = add(conn, 4, like(creature()), score=0.4, when="2025-01-01T15:00:00")
    pets.regroup(conn)
    person = named(conn, "Kiwi")
    say(conn, known, person)
    pets.match(conn)
    assert taken_for(conn) == {blur: person, beside[0]: person}
    assert conn.execute("SELECT sure FROM face WHERE id = ?", (blur,)).fetchone()[0] == faces.BY_CLOTHES
    say(conn, blur, person, "face_not")
    pets.match(conn)
    assert taken_for(conn) == {beside[0]: person}
    assert later
    # Said of the whole photograph, the other bird in it is not taken for Kiwi either.
    conn.execute(names.ABSENT.replace("photo_not", "state.photo_not"))
    conn.execute("INSERT INTO state.photo_not VALUES (?, ?, 'now')", (f"{3:064x}", person))
    pets.match(conn)
    assert taken_for(conn) == {}


def test_the_who_filter_has_any_pet_and_does_not_take_one_for_a_friend(conn):
    kiwi = creature()
    birds = [add(conn, photo, like(kiwi), when=f"2025-01-0{photo}T10:00:00")[0] for photo in (1, 2)]
    add_face(conn, 3, like_face(somebody()))
    pets.regroup(conn)
    pets.match(conn)

    def asked(who):
        sql, params = browse.page_sql(browse.parse({"person": [who]}, kinds=("image",)), None)
        return sorted(row[0] for row in conn.execute(sql, [*params, 100]))

    assert (asked(browse.PETS), asked(browse.FRIENDS)) == ([1, 2], [])
    assert [(one["animal"], one["friend"], one["photos"]) for one in names.groups(conn)] == [("bird", True, 2)]
    say(conn, birds[0], None)
    assert asked(browse.PETS) == [2]


def test_the_picture_half_of_the_model_is_kept_at_half_the_size(tmp_path):
    torch = pytest.importorskip("torch")
    small = pets.network(width=8, heads=2, layers=1, inner=16, side=32)
    header, body = {}, b""
    wanted = {f"vision_model.{name}": tensor for name, tensor in small.state_dict().items()}
    for name, tensor in (*wanted.items(), ("text_model.anything", torch.ones(4))):
        raw = tensor.numpy().astype("<f4").tobytes()
        header[name] = {"dtype": "F32", "shape": list(tensor.shape), "data_offsets": [len(body), len(body) + len(raw)]}
        body += raw
    head = json.dumps(header).encode()
    (tmp_path / "whole").write_bytes(len(head).to_bytes(8, "little") + head + body)
    pets.halve(tmp_path / "whole", tmp_path / "half")
    kept = faces.tensors(tmp_path / "half")
    small.load_state_dict({name: tensor.float() for name, tensor in kept.items()}, strict=True)
    assert small(torch.zeros(2, 3, 32, 32)).shape == (2, 8)
    assert (tmp_path / "half").stat().st_size < (tmp_path / "whole").stat().st_size
