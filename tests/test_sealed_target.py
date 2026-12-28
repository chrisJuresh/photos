"""The backup as a server gets it: encrypted here, beside an older one in a locked volume."""

from __future__ import annotations

import contextlib
import io
import sys

import pytest

from photolib import backup, sealed, volume
from photolib.backup import BackupRefused
from photolib.backup_target import Item, LocalTarget, SshTarget, TargetError
from photolib.sealed_target import SealedTarget, parse_key, show_key
from test_backup import SH, FakeSsh, files, place, posix, site  # noqa: F401  (fixtures)

KEY = bytes(range(32))


@pytest.fixture
def there(place):  # noqa: F811
    target, root = place
    return SealedTarget(target, KEY), root


class Volume:
    """The older backup, and whether it is open."""

    def __init__(self, root) -> None:
        self.target, self.log = LocalTarget(root), []

    @contextlib.contextmanager
    def __call__(self, where, key):
        self.log.append(f"open {where} {key}")
        yield self.target
        self.log.append("closed")


@pytest.fixture
def adopted(site, there, tmp_path):  # noqa: F811
    """`there` before its first backup, knowing of an older one that has all but the databases."""
    target, root = there
    old = Volume(tmp_path / "old")
    site.backup(old.target, "20250101T000000Z")
    remote = old.target.list()
    sums = backup._known_sums(old.target, remote, backup._read_manifest(old.target, remote))
    held = {rel: (remote[rel], sums[rel]) for rel in remote if rel.split("/")[0] in ("vault", "thumb", "substrate", "models")}
    target.unlock = old
    target.init()
    target.adopt("host:/old", "volume-key", held)
    return target, root, old, held


# --- the encryption ----------------------------------------------------------


def seal(data: bytes, label="a", key=KEY) -> bytes:
    return b"".join(sealed.seal_stream(key, label, io.BytesIO(data)))


def opened(data: bytes, label="a", key=KEY) -> bytes:
    return sealed.Opened(key, label, io.BytesIO(data)).read()


@pytest.mark.parametrize("size", [0, 1, 7, 8, 9, 16, 17, 100])
def test_a_file_of_any_size_comes_back(monkeypatch, size):
    monkeypatch.setattr(sealed, "FILE_CHUNK", 8)
    data = bytes(range(size))
    there = seal(data)
    assert opened(there) == data
    assert sealed.opened_size(len(there)) == size
    reader = sealed.Opened(KEY, "a", io.BytesIO(there))
    assert b"".join(iter(lambda: reader.read(3), b"")) == data
    assert seal(data) != there


def test_anything_changed_is_noticed(monkeypatch):
    monkeypatch.setattr(sealed, "FILE_CHUNK", 8)
    there = seal(bytes(24))
    salt, pieces = there[:32], [there[n : n + 24] for n in range(32, len(there), 24)]
    flipped = bytearray(there)
    flipped[40] ^= 1
    for wrong in (
        bytes(flipped),
        salt + pieces[1] + pieces[0] + pieces[2],
        salt + pieces[0] + pieces[1],  # the end is missing, on a piece's edge
        there + pieces[2],
        there[:-1],
        there[:10],
        b"",
    ):
        with pytest.raises(sealed.Damaged):
            opened(wrong)
    for other in ({"label": "b"}, {"key": bytes(32)}):
        with pytest.raises(sealed.Damaged):
            opened(there, **other)
    for size in (0, 31, 32, 47, 32 + 24 + 15):
        with pytest.raises(ValueError):
            sealed.opened_size(size)


def test_the_key_can_be_written_down():
    assert parse_key(f" {show_key(KEY)}\n") == KEY
    for wrong in ("", "abc", show_key(KEY)[:-2]):
        with pytest.raises(ValueError, match="not a backup key"):
            parse_key(wrong)


# --- a backup ----------------------------------------------------------------


def test_nothing_on_the_server_can_be_read_or_matched_to_a_photograph(site, there):  # noqa: F811
    target, root = there
    assert site.backup(target).problems == []
    held = files(root)
    everything = "\n".join(held)
    for sha in (site.jpg, site.raw, site.hidden):
        assert sha not in everything
        assert not any(sha.encode() in body or bytes.fromhex(sha) in body for body in held.values())
    for body in (b"substrate", b"SQLite format", b"only in the WAL", b"P 1.JPG", b"dinov2/hub"):
        assert not any(body in text for name, text in held.items() if name != "RESTORE.md" and not name.startswith("checksums/")), body
    assert not (root / "by-day").exists()


def test_a_second_run_sends_nothing_and_a_new_photograph_goes_alone(site, there):  # noqa: F811
    target, _ = there
    site.backup(target)
    again = SealedTarget(target.inner, KEY)
    assert site.backup(again, "20260102T000000Z", init=False).sent == 0
    site.library.tile(site.library.file("new", ["new.jpg"]))
    assert site.backup(again, "20260103T000000Z", groups=["photos"], init=False).sent == 1


def test_an_empty_place_needs_init_even_with_an_older_backup(site, adopted):  # noqa: F811
    target, *_ = adopted
    with pytest.raises(BackupRefused, match="--init"):
        site.backup(target, init=False)


def test_restore_round_trip_over_ssh(site, tmp_path):  # noqa: F811
    if not SH.is_file():
        pytest.skip("needs Git's sh to stand in for the server")
    root = tmp_path / "server disk" / "sealed"
    root.parent.mkdir()
    ssh = FakeSsh()
    inner = SshTarget("server", posix(root), popen=ssh, ssh="ssh.exe")
    assert site.backup(SealedTarget(inner, KEY)).problems == []
    assert not any(KEY.hex() in " ".join(argv) or site.jpg in " ".join(argv) for argv in ssh.calls)
    assert backup.verify(site.config, SealedTarget(inner, KEY), sample=None) == []
    to = tmp_path / "restored"
    assert backup.restore(SealedTarget(inner, KEY), to) == []
    assert (to / site.vault_rel(site.raw)).read_bytes() == b"raw"
    assert (to / f"photolib/thumb/{site.jpg[:2]}/{site.jpg}.webp").read_bytes() == b"thumb"
    assert (to / "config.toml").read_text() == "a = 1\n"
    assert (to / "photolib/labels.sqlite3").exists()


def test_a_dropped_connection_is_ridden_out(site, tmp_path):  # noqa: F811
    if not SH.is_file():
        pytest.skip("needs Git's sh to stand in for the server")
    root = tmp_path / "disk" / "sealed"
    root.parent.mkdir()
    ssh = FakeSsh()
    target = SealedTarget(SshTarget("server", posix(root), popen=ssh, ssh="ssh.exe"), KEY)
    ssh.cut = 700
    assert site.backup(target, groups=["photos", "thumbs"]).problems == []
    assert backup.verify(site.config, target, sample=None) == []


def test_a_file_that_arrived_before_the_connection_dropped_still_verifies(there, tmp_path):
    target, _ = there
    target.init()
    source = tmp_path / "a"
    source.write_bytes(b"model")
    item = Item("models/a", source, 5)
    target.put([item], "checksums/x-00001.sha256")
    target.put([item], "checksums/x-00001.sha256")  # not told of the first, it is sent again
    again = SealedTarget(target.inner, KEY)
    assert again.list()["models/a"] == 5
    assert set(again.hashes(["models/a"])) == {"models/a"}


def test_damage_is_found_and_repaired(site, there, tmp_path):  # noqa: F811
    target, root = there
    site.backup(target)
    victim = root / target._name(site.vault_rel(site.jpg))
    body = bytearray(victim.read_bytes())
    body[-1] ^= 1
    victim.chmod(0o600)
    victim.write_bytes(body)
    assert backup.restore(SealedTarget(target.inner, KEY), tmp_path / "out") == [
        f"damaged in the backup, not restored: {site.vault_rel(site.jpg)}"
    ]
    assert backup.verify(site.config, target, sample=None, repair=True) == [f"damaged: {site.vault_rel(site.jpg)}"]
    assert site.backup(target, "20260102T000000Z").sent == 1
    assert backup.verify(site.config, target, sample=None) == []


def test_a_file_cut_short_there_is_sent_again(site, there):  # noqa: F811
    target, root = there
    site.backup(target)
    victim = root / target._name(site.vault_rel(site.jpg))
    victim.chmod(0o600)
    victim.write_bytes(b"cut")
    assert site.backup(target, "20260102T000000Z").sent == 1
    assert backup.verify(site.config, target, sample=None) == []


def test_another_key_is_refused_before_anything_is_sent(site, there):  # noqa: F811
    target, root = there
    site.backup(target)
    before = files(root)
    with pytest.raises(TargetError, match="another key"):
        site.backup(SealedTarget(target.inner, bytes(32)))
    assert files(root) == before


# --- the older backup --------------------------------------------------------


def test_what_the_locked_volume_has_is_not_sent_and_it_stays_shut(site, adopted):  # noqa: F811
    target, root, old, held = adopted
    before = files(old.target.root)
    site.library.tile(site.library.file("new", ["new.jpg"]))
    assert site.backup(target).problems == []
    assert not (root / target._name(site.vault_rel(site.jpg))).exists()
    assert len(list((root / "photos").rglob("*"))) == 2  # the new one, in its folder
    assert not (root / "models").exists()
    assert (old.log, files(old.target.root)) == ([], before)
    assert not any(b"volume-key" in body for body in files(root).values())


def test_verify_opens_the_volume_only_when_asked(site, adopted, capsys):  # noqa: F811
    target, _, old, held = adopted
    site.backup(target)
    with target:
        assert backup.verify(site.config, target, sample=None) == []
        assert old.log == []
        assert f"{len(held)} older files" in capsys.readouterr().out
        (old.target.root / f"thumb/{site.jpg[:2]}/{site.jpg}.webp").write_bytes(b"thumX")
        rel = f"thumb/{site.jpg[:2]}/{site.jpg}.webp"
        assert backup.verify(site.config, target, sample=None, locked=True, repair=True) == [f"damaged: {rel}"]
    assert old.log == ["open host:/old volume-key", "closed"]
    # The volume is left as it is. The good copy goes to the new place and is the one used.
    again = SealedTarget(target.inner, KEY, unlock=old)
    assert site.backup(again, "20260102T000000Z", init=False).sent == 1
    assert rel in again.own and rel not in SealedTarget(target.inner, KEY).list().keys() - again.own.keys()


def test_restore_brings_back_both(site, adopted, tmp_path):  # noqa: F811
    target, _, old, _ = adopted
    new = site.library.file("new", ["new.jpg"])
    site.library.tile(new)
    site.backup(target)
    to = tmp_path / "restored"
    with SealedTarget(target.inner, KEY, unlock=old) as fresh:  # as on another computer, with the key alone
        assert backup.restore(fresh, to) == []
    assert old.log == ["open host:/old volume-key", "closed"]
    for sha, body in ((site.jpg, b"jpg"), (site.raw, b"raw"), (new, b"new")):
        assert (to / site.vault_rel(sha)).read_bytes() == body
    assert (to / "photolib/catalog.sqlite3").exists()


# --- the command -------------------------------------------------------------


def test_what_goes_to_a_server_is_always_encrypted(monkeypatch, tmp_path):
    monkeypatch.setattr(backup, "_backup_key", lambda ask=False: KEY)
    assert isinstance(backup._open("host:/mnt/disk/x"), SealedTarget)
    assert isinstance(backup._open(str(tmp_path)), LocalTarget)


@pytest.mark.skipif(sys.platform != "win32", reason="DPAPI")
def test_a_key_is_made_once_and_kept_encrypted(monkeypatch, tmp_path, capsys):
    monkeypatch.setattr(backup.Path, "home", lambda: tmp_path)
    assert backup.main(["key"]) == 2
    assert backup.main(["key", "--new"]) == 0
    capsys.readouterr()
    assert backup.main(["key"]) == 0
    text = capsys.readouterr().out.strip()
    assert len(parse_key(text)) == 32
    assert text.encode() not in (tmp_path / backup.KEY_FILE).read_bytes()
    assert backup.main(["key", "--new"]) == 2


def test_the_volume_is_opened_with_the_key_the_backup_holds(monkeypatch):
    seen = []

    class Fake:
        def __init__(self, target, read_key):
            seen.extend((str(target), read_key()))

        def is_open(self):
            return True

    monkeypatch.setattr(volume, "Volume", Fake)
    with volume.inside("host:/mnt/bay6/photolib-backup/photolib", "k") as target:
        assert str(target) == "host:/mnt/bay6/photolib-backup/photolib"
    assert seen == [f"host:{volume.MOUNTED}", b"k"]
