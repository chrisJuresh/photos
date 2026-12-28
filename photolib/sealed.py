"""The encryption the hosted copy rests on, for both ends of it.

Everything on the server is AES-256-GCM under one random library key. That key is on the
owner's computer, and on the server only as `key.json`: wrapped by a key scrypt makes from
the password. Whoever reads the server's disk, root included, holds nothing that opens it.

A sign-in unwraps the library key, wraps it again under a random token and gives the browser
the token. The server keeps the wrapped copy and the token's digest, never the token, so
between requests it cannot open anything either.
"""

from __future__ import annotations

import hashlib
import hmac
import json
import os
import re
import secrets
import time
from pathlib import Path

from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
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
MAX_PASSWORD = 1024

SESSION_SECONDS = 30 * 24 * 3600
MAX_SESSIONS = 100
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


def picture_name(key: bytes, sha: str, edge: int) -> str:
    """What a picture is called on the server. Without the key it cannot be matched to a photograph."""
    name = hmac.new(_derive(key, "names"), f"{edge}/{sha}".encode(), hashlib.sha256).hexdigest()
    return f"p/{name[:2]}/{name[2:40]}"


# --- the password ------------------------------------------------------------


def _password_key(password: str, salt: bytes, cost: dict) -> bytes:
    return hashlib.scrypt(
        password.encode("utf-8"), salt=salt, maxmem=SCRYPT_MEMORY, dklen=KEY_BYTES, **cost
    )


def lock(key: bytes, password: str) -> bytes:
    """`key.json`: the library key, as only the password opens it."""
    if not MIN_PASSWORD <= len(password) <= MAX_PASSWORD:
        raise ValueError(f"a password has {MIN_PASSWORD} characters or more")
    salt = os.urandom(SALT_BYTES)
    wrapped = seal(_password_key(password, salt, SCRYPT), "library key", key)
    return json.dumps({"salt": salt.hex(), "cost": SCRYPT, "key": wrapped.hex()}).encode()


def unlock(document: bytes, password: str) -> bytes:
    """The library key, or WrongPassword."""
    held = json.loads(document)
    # The file is data: one that asks for another cost was not written by `lock`.
    if held["cost"] != SCRYPT:
        raise ValueError("key.json was made by another version")
    if len(password) > MAX_PASSWORD:
        raise WrongPassword
    wrapping = _password_key(password, bytes.fromhex(held["salt"]), SCRYPT)
    try:
        return unseal(wrapping, "library key", bytes.fromhex(held["key"]))
    except InvalidTag:
        raise WrongPassword from None


# --- sessions ----------------------------------------------------------------


class Sessions:
    """Who is signed in: one small file per session, named by its token's digest.

    `lock_id` is a digest of `key.json`, so a new password ends every session.
    """

    def __init__(self, root: Path, *, now=time.time) -> None:
        self.root, self.now = root, now

    @staticmethod
    def _named(token: str) -> str:
        return hashlib.sha256(token.encode()).hexdigest()

    @staticmethod
    def _label(lock_id: str, expires: int) -> str:
        return f"session {lock_id} {expires}"

    def start(self, key: bytes, lock_id: str) -> str:
        """Remember one more session and return its token, which is not kept."""
        self.tidy()
        token = secrets.token_urlsafe(32)
        expires = int(self.now()) + SESSION_SECONDS
        # The expiry is part of what is sealed, so editing the file does not extend it.
        wrapped = seal(_derive(token.encode(), "session"), self._label(lock_id, expires), key)
        path = self.root / self._named(token)
        part = path.with_suffix(".part")
        with open(os.open(part, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "wb") as handle:
            handle.write(json.dumps({"expires": expires, "key": wrapped.hex()}).encode())
        part.replace(path)
        return token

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
        except (OSError, ValueError, KeyError, TypeError, InvalidTag):
            return None

    def end(self, token: str) -> None:
        if TOKEN.fullmatch(token):
            (self.root / self._named(token)).unlink(missing_ok=True)

    def tidy(self) -> None:
        """Drop what has expired, and the oldest beyond `MAX_SESSIONS`."""
        found = []
        for path in self.root.iterdir():
            try:
                found.append((int(json.loads(path.read_bytes())["expires"]), path))
            except (OSError, ValueError, KeyError, TypeError):
                path.unlink(missing_ok=True)
        found.sort(key=lambda one: one[0], reverse=True)
        for at, (expires, path) in enumerate(found):
            if at >= MAX_SESSIONS - 1 or expires <= self.now():
                path.unlink(missing_ok=True)
