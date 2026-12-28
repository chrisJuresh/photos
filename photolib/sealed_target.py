"""A backup target whose files are encrypted on this computer, before they are sent.

`SealedTarget` wraps a target of `backup_target` and offers the same operations on the same
names and sizes, so `photolib.backup` does not know the difference. What reaches the server:

    photos/<aa>/<name>   originals and previews; the name is encrypted too, since a sha256
                         tells whoever has a photograph that it is here
    data/ models/ manifests/ manifest.json    their own names, encrypted contents
    sums/                what each file hashes to, in the clear and encrypted
    checksums/           what the encrypted files hash to, so damage shows without the key
    locked               the backup from before this, see below
    RESTORE.md           the only thing there that can be read

The key is on this computer only (`backup_key`) and never goes to the server. Without it
nothing there opens, whoever is logged in and whenever.

Until 2026-12-28 the backup was encrypted by the server, in the volume of `photolib.volume`.
That volume holds the older photographs still and is never written again. `locked` lists what
is in it, with its key, so those are not sent twice. Only a restore, or a check that asks for
it, opens it.
"""

from __future__ import annotations

import base64
import contextlib
import hashlib
import io
import itertools
import json
import re
import tempfile
import zlib
from collections.abc import Callable, Iterable
from pathlib import Path

from cryptography.exceptions import InvalidTag

from photolib import sealed
from photolib.backup_target import Item, LocalTarget, SshTarget, TargetError, _Reader

LOCKED = "locked"
KEY_FILE = ".photolib-backup-key"  # in the home directory

RESTORE = """\
# photolib backup

Encrypted on the computer it came from. The key was never on this server.

1. Clone the photos repository, and install Python with its dependencies.
2. `python -m photolib.backup restore <host:this directory> --to <an empty directory>`
   It asks for the key, which is in the owner's password manager, and checks every file.
   Older photographs are in the encrypted volume beside this one, which it opens by itself.
3. Point `config.toml` at the result: `vault_root` and `reveal_root` at `vault`, `catalog_db`, `state_db`,
   `thumb_root` and `substrate_root` at what is in `photolib`, `days_root` beside `vault`.
   The restored `config.toml` holds the old values.
4. Copy the contents of `models` into `~/.cache/torch/hub`.
5. `python -m photolib.days`, then `python -m photolib.grid --open`.

`sha256sum -c checksums/*` finds damage without the key. The Immich API key (`.env`) is not here.
"""

_KINDS = {"vault": b"v", "thumb": b"t", "substrate": b"s"}
_PHOTO = re.compile(r"(vault/[0-9a-f]{2}|thumb|substrate)/[0-9a-f]{2}/([0-9a-f]{64})((?:\.[^/]*)?)")
_SUMS = re.compile(r"checksums/([\w-]+)\.sha256")


def parse_key(text: str) -> bytes:
    try:
        key = bytes.fromhex(text.strip().replace("-", ""))
    except ValueError:
        key = b""
    if len(key) != sealed.KEY_BYTES:
        raise ValueError("that is not a backup key")
    return key


def show_key(key: bytes) -> str:
    text = key.hex()
    return "-".join(text[n : n + 8] for n in range(0, len(text), 8))


def _photo_rel(kind: str, sha: str, ext: str) -> str:
    return f"vault/{sha[:2]}/{sha[2:4]}/{sha}{ext}" if kind == "vault" else f"{kind}/{sha[:2]}/{sha}{ext}"


class SealedTarget:
    """`unlock(where, key)` is a context manager giving the target inside the old volume."""

    def __init__(self, inner: LocalTarget | SshTarget, key: bytes, unlock: Callable | None = None) -> None:
        self.inner, self.key, self.unlock = inner, key, unlock
        self.own: dict[str, int] = {}  # what is here, and `held` what is only in the old volume
        self.held: dict[str, tuple[int, str]] = {}
        self._where, self._volume_key = "", ""
        self._sums: dict[str, dict[str, str]] | None = None  # rel -> {encrypted sum: its own sum}
        self._old = None
        self._open = contextlib.ExitStack()
        self._puts = itertools.count()

    def __str__(self) -> str:
        return str(self.inner)

    def __enter__(self) -> SealedTarget:
        return self

    def __exit__(self, *exc) -> None:
        self.close()

    def close(self) -> None:
        """Lock the old volume again, if this opened it."""
        self._old = None
        self._open.close()

    # --- names ---

    def _name(self, rel: str) -> str:
        """What `rel` is called on the server."""
        if sums := _SUMS.fullmatch(rel):
            return f"sums/{sums[1]}"
        kind = rel.partition("/")[0]
        if kind not in _KINDS:
            return rel
        photo = _PHOTO.fullmatch(rel)
        if not photo or _photo_rel(kind, photo[2], photo[3]) != rel:
            raise ValueError(f"not a photograph's file: {rel!r}")
        hidden = sealed.seal_name(self.key, _KINDS[kind] + bytes.fromhex(photo[2]) + photo[3].encode())
        text = base64.b32encode(hidden).decode().rstrip("=").lower()
        return f"photos/{text[:2]}/{text[2:]}"

    def _rel(self, name: str) -> str | None:
        """The other way. None for what a backup has no name for."""
        top, _, rest = name.partition("/")
        if top == "sums":
            return f"checksums/{rest}.sha256"
        if top in ("data", "models", "manifests", "manifest.json", "RESTORE.md"):
            return name
        if top != "photos":
            return None
        text = rest.replace("/", "").upper()
        try:
            plain = sealed.unseal_name(self.key, base64.b32decode(text + "=" * (-len(text) % 8)))
        except (ValueError, InvalidTag):
            raise TargetError(f"{self} was encrypted with another key") from None
        kind = next(kind for kind, letter in _KINDS.items() if letter == plain[:1])
        return _photo_rel(kind, plain[1:33].hex(), plain[33:].decode())

    # --- what `backup` asks of a target ---

    def init(self) -> None:
        self.inner.init()

    def free(self) -> int:
        return self.inner.free()

    def clean(self) -> None:
        self.inner.clean()

    def list(self) -> dict[str, int]:
        """What is backed up, here or in the old volume, with the sizes it has when decrypted."""
        raw = self.inner.list()
        self.own, self.held, self._sums = {}, {}, None
        for name, size in raw.items():
            if rel := self._rel(name):
                try:
                    self.own[rel] = size if rel == "RESTORE.md" else sealed.opened_size(size)
                except ValueError:
                    self.own[rel] = -1  # cut short: no file has this size, so it is sent again
        if LOCKED in raw:
            old = json.loads(zlib.decompress(self._opened(LOCKED, io.BytesIO(self.inner.read(LOCKED))).read()))
            self._where, self._volume_key = old["where"], old["key"]
            self.held = {rel: tuple(is_) for rel, is_ in old["files"].items() if rel not in self.own}
        return {rel: size for rel, (size, _) in self.held.items()} | self.own

    def adopt(self, where: str, volume_key: str, files: dict[str, tuple[int, str]]) -> None:
        """Remember what the old volume holds: name -> size and sha256."""
        old = {"where": where, "key": volume_key, "files": files}
        self._publish(LOCKED, zlib.compress(json.dumps(old).encode()))

    def put(self, items: list[Item], checksums: str, on_bytes=lambda n: None) -> None:
        # Another try is encrypted afresh and has other sums, so it has a name of its own.
        stem = f"{_SUMS.fullmatch(checksums)[1]}-{next(self._puts):05}"
        sums: dict[str, tuple[str, str]] = {}
        with tempfile.TemporaryDirectory(prefix="photolib-sealed-") as scratch:
            ready = []
            for n, item in enumerate(items):
                path = Path(scratch, str(n))
                reader = _Reader(item, lambda count: None)
                digest = hashlib.sha256()
                with reader.handle, path.open("wb") as out:
                    for data in sealed.seal_stream(self.key, item.rel, reader):
                        digest.update(data)
                        out.write(data)
                    sums[item.rel] = (reader.finish(), digest.hexdigest())
                ready.append(Item(self._name(item.rel), path, path.stat().st_size, digest.hexdigest()))
            record = f"checksums/{stem}.sha256"
            text = "".join(f"{own} {ours} {rel}\n" for rel, (own, ours) in sums.items()).encode()
            path = Path(scratch, "sums")
            path.write_bytes(b"".join(sealed.seal_stream(self.key, record, io.BytesIO(text))))
            # The sums first: a file without them could not be verified later.
            self.inner.put([Item(self._name(record), path, path.stat().st_size)], f"checksums/{stem}-sums.sha256")
            self.inner.put(ready, record, on_bytes)
        self.own |= {item.rel: item.size for item in items} | {record: len(text)}
        for rel, (own, ours) in sums.items():
            self.held.pop(rel, None)
            if self._sums is not None:
                self._sums.setdefault(rel, {})[ours] = own

    def _publish(self, name: str, data: bytes) -> None:
        self.inner.publish(name, b"".join(sealed.seal_stream(self.key, name, io.BytesIO(data))))

    def publish(self, rel: str, data: bytes) -> None:
        if rel == "RESTORE.md":
            self.inner.publish(rel, RESTORE.encode())
        else:
            self._publish(rel, data)

    def _opened(self, rel: str, stream) -> sealed.Opened:
        return sealed.Opened(self.key, rel, stream)

    def read(self, rel: str) -> bytes:
        try:
            return self._opened(rel, io.BytesIO(self.inner.read(self._name(rel)))).read()
        except sealed.Damaged as exc:
            raise TargetError(f"{rel} on {self} is damaged, or was encrypted with another key") from exc

    def _records(self, rels: list[str], found: Callable[[str, bytes], None]) -> None:
        names = {self._name(rel): rel for rel in rels}
        self.inner.fetch(list(names), lambda name, stream: found(names[name], self._opened(names[name], stream).read()))

    def hashes(self, rels: Iterable[str]) -> dict[str, str]:
        """The sha256 each file has when decrypted. The server hashes what it holds, so nothing
        is fetched: what still has the sum it was sent with still decrypts to the same thing."""
        rels = list(rels)
        if self._sums is None:
            sums: dict[str, dict[str, str]] = {}

            def found(record: str, text: bytes) -> None:
                for line in text.decode().splitlines():
                    sums.setdefault(line[130:], {})[line[65:129]] = line[:64]

            self._records([rel for rel in self.own if rel.startswith("checksums/")], found)
            self._sums = sums
        names = {self._name(rel): rel for rel in rels if rel not in self.held}
        out = {}
        for name, ours in self.inner.hashes(names).items():
            if own := self._sums.get(names[name], {}).get(ours):
                out[names[name]] = own
        if away := [rel for rel in rels if rel in self.held]:
            out |= self._volume().hashes(away)
        return out

    def fetch(self, rels: list[str], sink: Callable) -> None:
        records = [rel for rel in rels if rel.startswith("checksums/")]
        if records:

            def found(record: str, text: bytes) -> None:
                plain = "".join(f"{line[:64]}  {line[130:]}\n" for line in text.decode().splitlines())
                sink(record, io.BytesIO(plain.encode()))

            self._records(records, found)
        names = {self._name(rel): rel for rel in rels if rel not in self.held and rel not in records}
        if names:
            self.inner.fetch(list(names), lambda name, stream: sink(names[name], self._opened(names[name], stream)))
        if away := [rel for rel in rels if rel in self.held]:
            self._volume().fetch(away, sink)

    def _volume(self):
        if self._old is None:
            if self.unlock is None:
                raise TargetError("the older photographs are in the encrypted volume, which cannot be opened from here")
            self._old = self._open.enter_context(self.unlock(self._where, self._volume_key))
        return self._old

    def set_aside(self, rels: Iterable[str], stamp: str) -> None:
        """In the old volume nothing is moved: it is forgotten instead, and so is sent here."""
        rels = list(rels)
        if here := [self._name(rel) for rel in rels if rel in self.own]:
            self.inner.set_aside(here, stamp)
        if away := [rel for rel in rels if rel in self.held]:
            for rel in away:
                del self.held[rel]
            self.adopt(self._where, self._volume_key, self.held)
        for rel in rels:
            self.own.pop(rel, None)

    def prune(self, rels: Iterable[str]) -> None:
        self.inner.prune(rels)

    def by_day(self, pairs, stamp: str) -> list[str]:
        """None is made: a folder of days with encrypted names is no use. `data/days` remembers it."""
        return []
