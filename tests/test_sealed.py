"""The hosted copy's encryption: what opens it, and that nothing else does."""

import json

import pytest
from cryptography.exceptions import InvalidTag

from photolib import sealed

PASSWORD = "correct horse battery"


@pytest.fixture(autouse=True)
def cheap(monkeypatch):
    monkeypatch.setattr(sealed, "SCRYPT", {"n": 2**4, "r": 8, "p": 1})


@pytest.fixture
def sessions(tmp_path):
    clock = [1_000_000.0]
    made = sealed.Sessions(tmp_path, now=lambda: clock[0])
    made.clock = clock
    return made


def test_what_is_sealed_opens_with_its_key_and_label_only():
    key = sealed.new_key()
    made = sealed.seal(key, "p/ab/cd", b"a photograph")
    assert b"photograph" not in made
    assert sealed.unseal(key, "p/ab/cd", made) == b"a photograph"
    for wrong in (
        lambda: sealed.unseal(sealed.new_key(), "p/ab/cd", made),
        lambda: sealed.unseal(key, "p/ab/ce", made),
        lambda: sealed.unseal(key, "p/ab/cd", made[:-1] + bytes([made[-1] ^ 1])),
    ):
        with pytest.raises(InvalidTag):
            wrong()


def test_names_differ_by_photograph_size_and_key_and_show_no_hash():
    key = sealed.new_key()
    names = {
        sealed.picture_name(key, "ab" * 8, 384),
        sealed.picture_name(key, "ab" * 8, 768),
        sealed.picture_name(key, "cd" * 8, 384),
        sealed.picture_name(sealed.new_key(), "ab" * 8, 384),
    }
    assert len(names) == 4
    assert not any("abab" in name for name in names)
    assert sealed.picture_name(key, "ab" * 8, 384) in names


def test_only_the_password_opens_the_key():
    key = sealed.new_key()
    document = sealed.lock(key, PASSWORD)
    assert key.hex() not in document.decode()
    assert sealed.unlock(document, PASSWORD) == key
    for wrong in ("", "correct horse batterx", PASSWORD + " ", "x" * 5000):
        with pytest.raises(sealed.WrongPassword):
            sealed.unlock(document, wrong)


def test_a_short_password_is_refused():
    with pytest.raises(ValueError, match="14"):
        sealed.lock(sealed.new_key(), "short")


def test_one_word_over_and_over_is_refused():
    with pytest.raises(ValueError):
        sealed.lock(sealed.new_key(), "passwordpassword")


def test_a_cheaper_lock_is_refused():
    held = json.loads(sealed.lock(sealed.new_key(), PASSWORD))
    held["cost"]["n"] = 2
    with pytest.raises(ValueError, match="another version"):
        sealed.unlock(json.dumps(held).encode(), PASSWORD)


def test_a_session_file_does_not_hold_the_key_or_the_token(sessions, tmp_path):
    key = sealed.new_key()
    token = sessions.start(key, "lock")
    assert sessions.key(token, "lock") == key
    [path] = tmp_path.iterdir()
    text = path.name + path.read_text()
    assert token not in text and key.hex() not in text


def test_sessions_end(sessions):
    key = sealed.new_key()
    token = sessions.start(key, "lock")
    assert sessions.key(token, "another password's lock") is None
    assert sessions.key("A" * 43, "lock") is None
    for bad in ("", "../../etc/passwd", token + "x"):
        assert sessions.key(bad, "lock") is None
    sessions.clock[0] += sealed.SESSION_SECONDS
    assert sessions.key(token, "lock") is None
    other = sessions.start(key, "lock")
    sessions.end(other)
    assert sessions.key(other, "lock") is None


def test_editing_a_session_file_does_not_make_it_last(sessions, tmp_path):
    token = sessions.start(sealed.new_key(), "lock")
    [path] = tmp_path.iterdir()
    held = json.loads(path.read_bytes())
    held["expires"] += 10**9
    path.write_text(json.dumps(held))
    assert sessions.key(token, "lock") is None


def test_old_sessions_are_tidied_away(sessions, tmp_path, monkeypatch):
    monkeypatch.setattr(sealed, "MAX_SESSIONS", 3)
    for _ in range(5):
        sessions.clock[0] += 1
        token = sessions.start(sealed.new_key(), "lock")
    assert len(list(tmp_path.iterdir())) == 3
    assert sessions.key(token, "lock")
    (tmp_path / "junk").write_text("not a session")
    sessions.tidy()
    assert not (tmp_path / "junk").exists()


def test_a_session_is_noted_as_used_now_and_then_and_never_after_it_ended(sessions, tmp_path):
    key = sealed.new_key()
    token = sessions.start(key, "lock", device="A phone")
    [one] = sessions.listed(key, {"": "lock"})
    assert (one.device, one.started, one.used) == ("A phone", int(sessions.clock[0]), int(sessions.clock[0]))
    begun = sessions.clock[0]
    sessions.clock[0] += sealed.USED_SECONDS - 1
    sessions.used(token, key, lambda: "lock", "")
    assert sessions.listed(key, {"": "lock"})[0].used == int(begun)
    sessions.clock[0] += 1
    sessions.used(token, key, lambda: "lock", "")
    [one] = sessions.listed(key, {"": "lock"})
    assert (one.device, one.used) == ("A phone", int(sessions.clock[0])) and sessions.key(token, "lock") == key
    sessions.end_one(one.id)
    sessions.clock[0] += sealed.USED_SECONDS
    sessions.used(token, key, lambda: "lock", "A phone")
    assert sessions.listed(key, {"": "lock"}) == [] and sessions.key(token, "lock") is None


def test_a_session_file_that_was_tampered_with_is_listed_and_stops_nothing(sessions, tmp_path):
    key = sealed.new_key()
    token = sessions.start(key, "lock", device="A phone")
    [path] = [one for one in sessions.root.iterdir()]
    held = json.loads(path.read_bytes())
    for about in ("00", "junk", 5, None, sealed.seal(key, "another", b"{}").hex()):
        path.write_text(json.dumps({**held, "about": about}))
        assert [one.device for one in sessions.listed(key, {"": "lock"})] == [""] and sessions.key(token, "lock") == key
    path.write_text(json.dumps({**held, "expires": float("inf")}))
    assert sessions.listed(key, {"": "lock"}) == [] and sessions.key(token, "lock") is None
    assert sessions.key(sessions.start(key, "lock"), "lock") == key


def test_only_sessions_that_still_hold_are_listed(sessions):
    key = sealed.new_key()
    sessions.start(key, "lock"), sessions.start(key, "theirs", "them")
    assert {one.who for one in sessions.listed(key, {"": "lock", "them": "theirs"})} == {"", "them"}
    assert [one.who for one in sessions.listed(key, {"": "another", "them": "theirs"})] == ["them"]
    sessions.clock[0] += sealed.SESSION_SECONDS
    assert sessions.listed(key, {"": "lock", "them": "theirs"}) == []
