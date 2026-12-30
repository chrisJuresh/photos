"""The encryption the hosted copy rests on, for both ends of it.

Everything on the server is AES-256-GCM under one random library key. That key is on the
owner's computer, and on the server only as `key.json`: wrapped by a key scrypt makes from
the password. Whoever reads the server's disk, root included, holds nothing that opens it.

A sign-in unwraps the library key, wraps it again under a random token and gives the browser
the token. The server keeps the wrapped copy and the token's digest, never the token, so
between requests it cannot open anything either.
"""

from __future__ import annotations

import contextlib
import hashlib
import hmac
import json
import os
import re
import secrets
import threading
import time
from collections.abc import Callable
from pathlib import Path
from typing import NamedTuple

from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers.aead import AESGCM, AESSIV
from cryptography.hazmat.primitives.hashes import SHA256
from cryptography.hazmat.primitives.kdf.hkdf import HKDFExpand

KEY_BYTES = 32
NONCE_BYTES = 12
SALT_BYTES = 16

# 256 MB and most of a second for each guess. `key.json` can be copied off the server and
# guessed at elsewhere, so this and the password's length are all that stand in the way.
SCRYPT = {"n": 2**18, "r": 8, "p": 1}
SCRYPT_MEMORY = 300 * 1024 * 1024
MIN_PASSWORD = 14
MIN_DIFFERENT = 8  # characters in it, or it is one word over and over
MAX_PASSWORD = 1024

SESSION_SECONDS = 30 * 24 * 3600
USED_SECONDS = 5 * 60  # between notes that a session is in use
MAX_SESSIONS = 100
SESSION = re.compile(r"[0-9a-f]{64}")  # the file of one
TOKEN = re.compile(r"[A-Za-z0-9_-]{43}")


class WrongPassword(ValueError):
    """The password does not open the key."""


def new_key() -> bytes:
    return secrets.token_bytes(KEY_BYTES)


def _derive(key: bytes, purpose: str) -> bytes:
    return HKDFExpand(SHA256(), KEY_BYTES, purpose.encode()).derive(key)


def seal(key: bytes, label: str, data: bytes) -> bytes:
    """`data` encrypted, and bound to `label`: it will not open under another name."""
    nonce = os.urandom(NONCE_BYTES)
    return nonce + AESGCM(_derive(key, "contents")).encrypt(nonce, data, label.encode())


def unseal(key: bytes, label: str, sealed: bytes) -> bytes:
    """Raises `cryptography.exceptions.InvalidTag` for anything `seal` did not make."""
    return AESGCM(_derive(key, "contents")).decrypt(
        sealed[:NONCE_BYTES], sealed[NONCE_BYTES:], label.encode()
    )


def phone_key(key: bytes, who: str) -> bytes:
    """What a phone encrypts the photographs it keeps with: its own for each account, and always the same,
    so that signing in again opens what is there. It says nothing of `key`."""
    return _derive(key, f"phone {who}")


def picture_name(key: bytes, sha: str, edge: int | str) -> str:
    """What a picture is called on the server. Without the key it cannot be matched to a photograph."""
    name = hmac.new(_derive(key, "names"), f"{edge}/{sha}".encode(), hashlib.sha256).hexdigest()
    return f"p/{name[:2]}/{name[2:40]}"


# --- files of any size, and names that can be read back -----------------------

FILE_CHUNK = 1 << 20
FILE_SALT = 32
TAG_BYTES = 16


class Damaged(ValueError):
    """Not what was sealed: changed, cut short, under another name or with another key."""


def _file_cipher(key: bytes, salt: bytes) -> AESGCM:
    return AESGCM(_derive(key, f"file {salt.hex()}"))  # a key for each file, so nonces can count


def _file_nonce(at: int, last: bool) -> bytes:
    return at.to_bytes(NONCE_BYTES - 1, "big") + bytes([last])


def _exactly(stream, count: int) -> bytes:
    parts = []
    while count and (data := stream.read(count)):
        parts.append(data)
        count -= len(data)
    return b"".join(parts)


def seal_stream(key: bytes, label: str, stream):
    """`stream` encrypted and bound to `label`, in pieces. A piece moved or missing is noticed."""
    salt = os.urandom(FILE_SALT)
    cipher = _file_cipher(key, salt)
    yield salt
    at, piece = 0, _exactly(stream, FILE_CHUNK)
    while True:
        after = _exactly(stream, FILE_CHUNK)
        yield cipher.encrypt(_file_nonce(at, not after), piece, label.encode())
        if not after:
            return
        at, piece = at + 1, after


def opened_size(size: int) -> int:
    """The size of what `size` bytes of `seal_stream` hold."""
    pieces = -(-(size - FILE_SALT) // (FILE_CHUNK + TAG_BYTES))
    held = size - FILE_SALT - TAG_BYTES * pieces
    if pieces < 1 or held < 0 or max(1, -(-held // FILE_CHUNK)) != pieces:
        raise ValueError(f"nothing sealed is {size} bytes")
    return held


class Opened:
    """Reads what `seal_stream` made. Raises Damaged, at the latest at its end."""

    def __init__(self, key: bytes, label: str, stream) -> None:
        self.key, self.label, self.stream = key, label.encode(), stream
        self.cipher: AESGCM | None = None
        self.at, self.waiting, self.ready, self.ended = 0, b"", b"", False

    def _next(self) -> None:
        if self.cipher is None:
            self.cipher = _file_cipher(self.key, _exactly(self.stream, FILE_SALT))
            self.waiting = _exactly(self.stream, FILE_CHUNK + TAG_BYTES)
        after = _exactly(self.stream, FILE_CHUNK + TAG_BYTES)
        try:
            self.ready += self.cipher.decrypt(_file_nonce(self.at, not after), self.waiting, self.label)
        except (InvalidTag, ValueError):
            raise Damaged(f"{self.label.decode()} does not open") from None
        self.at, self.waiting, self.ended = self.at + 1, after, not after

    def read(self, count: int = -1) -> bytes:
        parts, have = [], 0
        while count < 0 or have < count:
            if not self.ready:
                if self.ended:
                    break
                self._next()
                continue
            piece = self.ready if count < 0 else self.ready[: count - have]
            self.ready = self.ready[len(piece) :]
            parts.append(piece)
            have += len(piece)
        return b"".join(parts)


def seal_name(key: bytes, name: bytes) -> bytes:
    """Always the same for one name, so a file can be looked for by it."""
    return AESSIV(_derive(key, "file names")).encrypt(name, None)


def unseal_name(key: bytes, hidden: bytes) -> bytes:
    return AESSIV(_derive(key, "file names")).decrypt(hidden, None)


# --- the password ------------------------------------------------------------


def strong_enough(password: str) -> None:
    """Raises ValueError for one that is soon guessed by whoever has a copy of the server's disk."""
    if not MIN_PASSWORD <= len(password) <= MAX_PASSWORD:
        raise ValueError(f"a password has {MIN_PASSWORD} characters or more")
    if len(set(password)) < MIN_DIFFERENT:
        raise ValueError(f"a password has {MIN_DIFFERENT} different characters or more")


def password_key(password: str, salt: bytes, cost: dict) -> bytes:
    return hashlib.scrypt(
        password.encode("utf-8"), salt=salt, maxmem=SCRYPT_MEMORY, dklen=KEY_BYTES, **cost
    )


def lock(key: bytes, password: str) -> bytes:
    """`key.json`: the library key, as only the password opens it."""
    strong_enough(password)
    salt = os.urandom(SALT_BYTES)
    wrapped = seal(password_key(password, salt, SCRYPT), "library key", key)
    return json.dumps({"salt": salt.hex(), "cost": SCRYPT, "key": wrapped.hex()}).encode()


def unlock(document: bytes, password: str) -> bytes:
    """The library key, or WrongPassword."""
    held = json.loads(document)
    # The file is data: one that asks for another cost was not written by `lock`.
    if held["cost"] != SCRYPT:
        raise ValueError("key.json was made by another version")
    if len(password) > MAX_PASSWORD:
        raise WrongPassword
    wrapping = password_key(password, bytes.fromhex(held["salt"]), SCRYPT)
    try:
        return unseal(wrapping, "library key", bytes.fromhex(held["key"]))
    except InvalidTag:
        raise WrongPassword from None


# --- sessions ----------------------------------------------------------------


class Session(NamedTuple):
    """What the owner is told of one."""

    id: str
    who: str
    device: str
    started: int
    used: int


class Sessions:
    """Who is signed in: one small file per session, named by its token's digest.

    `lock_id` is a digest of what the password opened, `key.json` for the owner, so a new password
    ends every session. `who` is the account of `photolib.accounts` that signed in, "" for the owner.
    The file says it, and one edited to say another opens nothing: the `lock_id` is another too.

    `about` in it is for the owner to know one from another, sealed as the photographs are: which device it
    is, and the `lock_id`, by which one that a new password ended is not listed. When the file was last
    touched is when the session was last used.
    """

    def __init__(self, root: Path, *, now=time.time) -> None:
        self.root, self.now = root, now
        self.changing = threading.RLock()  # or one that is noted as used could come back after it was ended

    @staticmethod
    def _named(token: str) -> str:
        return hashlib.sha256(token.encode()).hexdigest()

    @staticmethod
    def _label(lock_id: str, expires: int) -> str:
        return f"session {lock_id} {expires}"

    def start(self, key: bytes, lock_id: str, who: str = "", device: str = "") -> str:
        """Remember one more session and return its token, which is not kept."""
        token = secrets.token_urlsafe(32)
        name = self._named(token)
        expires = int(self.now()) + SESSION_SECONDS
        # The expiry is part of what is sealed, so editing the file does not extend it.
        wrapped = seal(_derive(token.encode(), "session"), self._label(lock_id, expires), key)
        about = self._about(key, name, lock_id, device)
        with self.changing:
            self.tidy()
            self._write(name, {"expires": expires, "key": wrapped.hex(), "about": about, **({"who": who} if who else {})})
        return token

    @staticmethod
    def _about(key: bytes, name: str, lock_id: str, device: str) -> str:
        return seal(key, f"about session {name}", json.dumps({"lock": lock_id, "device": device}).encode()).hex()

    def _write(self, name: str, held: dict) -> None:
        path = self.root / name
        part = path.with_suffix(".part")
        part.unlink(missing_ok=True)  # one that was cut short
        with open(os.open(part, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "wb") as handle:
            handle.write(json.dumps(held).encode())
        os.utime(part, (self.now(), self.now()))
        part.replace(path)

    def used(self, token: str, key: bytes, lock_id: Callable[[], str], device: str) -> None:
        """Note that this session, a live one, is in use, to within `USED_SECONDS`. One from before there was an
        `about` gets it now."""
        name = self._named(token)
        path = self.root / name
        try:
            if self.now() - path.stat().st_mtime < USED_SECONDS:
                return
            with self.changing:
                held = json.loads(path.read_bytes())
                if "about" in held:
                    os.utime(path, (self.now(), self.now()))
                else:
                    self._write(name, {**held, "about": self._about(key, name, lock_id(), device)})
        except (OSError, ValueError, KeyError):
            pass  # it was ended meanwhile, or the disk is full: it is only not noted

    def listed(self, key: bytes, lock_ids: dict[str, str]) -> list[Session]:
        """Whoever is signed in, the last used first. `lock_ids` are those that hold now, by `who`."""
        found = []
        for path in self.root.iterdir():
            if not SESSION.fullmatch(path.name):
                continue
            try:
                held = json.loads(path.read_bytes())
                who, expires, used = held.get("who", ""), int(held["expires"]), path.stat().st_mtime
                if expires <= self.now() or who not in lock_ids:
                    continue
                # Not used since before there was an `about`, so that it may have ended with a password. Or it has
                # one that does not open, which is no reason to hide it.
                about = {"lock": lock_ids[who], "device": ""}
                with contextlib.suppress(ValueError, KeyError, TypeError, InvalidTag):
                    about = json.loads(unseal(key, f"about session {path.name}", bytes.fromhex(held["about"])))
                if about["lock"] != lock_ids[who]:
                    continue
                device = about["device"]
                found.append(Session(path.name, who, device, expires - SESSION_SECONDS, int(used)))
            except (OSError, ValueError, OverflowError, KeyError, TypeError, AttributeError):
                continue
        return sorted(found, key=lambda one: one.used, reverse=True)

    def who(self, token: str) -> str | None:
        """Whose session the file says it is, which only `key` proves. None if there is none."""
        return self._whose(self.root / self._named(token)) if TOKEN.fullmatch(token) else None

    @staticmethod
    def _whose(path: Path) -> str | None:
        try:
            who = json.loads(path.read_bytes()).get("who", "")
        except (OSError, ValueError, AttributeError):
            return None
        return who if isinstance(who, str) else None

    def key(self, token: str, lock_id: str) -> bytes | None:
        """The library key, if this token is a live session's."""
        if not TOKEN.fullmatch(token):
            return None
        try:
            held = json.loads((self.root / self._named(token)).read_bytes())
            expires = int(held["expires"])
            if expires <= self.now():
                return None
            return unseal(
                _derive(token.encode(), "session"),
                self._label(lock_id, expires),
                bytes.fromhex(held["key"]),
            )
        except (OSError, ValueError, OverflowError, KeyError, TypeError, InvalidTag):
            return None

    def is_of(self, name: str, token: str) -> bool:
        return name == self._named(token)

    def end(self, token: str) -> None:
        if TOKEN.fullmatch(token):
            self.end_one(self._named(token))

    def end_one(self, name: str) -> None:
        """The session that `listed` calls that."""
        if SESSION.fullmatch(name):
            with self.changing:
                (self.root / name).unlink(missing_ok=True)

    def end_all(self, who: str, but: str | None = None) -> None:
        """Every session of theirs, `but` that of this token."""
        kept = but and self._named(but)
        with self.changing:
            for path in self.root.iterdir():
                if path.name != kept and self._whose(path) == who:
                    path.unlink(missing_ok=True)

    def tidy(self) -> None:
        """Drop what has expired, and of one person's the oldest beyond `MAX_SESSIONS`: nobody signs
        somebody else out by signing in."""
        found = []
        for path in self.root.iterdir():
            try:
                held = json.loads(path.read_bytes())
                found.append((int(held["expires"]), str(held.get("who", "")), path))
            except (OSError, ValueError, OverflowError, KeyError, TypeError, AttributeError):
                path.unlink(missing_ok=True)
        found.sort(key=lambda one: one[0], reverse=True)
        seen: dict[str, int] = {}
        for expires, who, path in found:
            seen[who] = seen.get(who, 0) + 1
            if seen[who] >= MAX_SESSIONS or expires <= self.now():
                path.unlink(missing_ok=True)
