"""The encrypted volume's commands, run in a local `sh` against stand-ins for the root tools."""

from __future__ import annotations

import dataclasses
import os
import subprocess
import sys

import pytest

from photolib import backup, volume
from photolib.backup_target import SshTarget, TargetError
from test_backup import GIT_BIN, SH, posix, site  # noqa: F401  (site is a fixture)

KEY = b"not-a-real-key"

STAND_INS = {
    "sudo": 'shift; exec "$@"',
    "mountpoint": '[ -e "$STATE/mounted" ]',
    "cryptsetup": 'case $1 in open) cat > "$STATE/key";; esac',
    "mount": ': > "$STATE/mounted"',
    "umount": 'rm "$STATE/mounted"',
}


class Server:
    def __init__(self, root) -> None:
        self.bin, self.state = root / "bin", root / "state"
        self.bin.mkdir()
        self.state.mkdir()
        self.argv: list[str] = []
        for name, body in STAND_INS.items():
            text = f'#!/bin/sh\n[ {name} = sudo ] || echo "{name} $*" >> "$STATE/log"\n{body}\n'
            (self.bin / name).write_text(text, "utf-8", newline="\n")

    def __call__(self, argv, **kwargs):
        self.argv += argv
        path = f"{self.bin};{GIT_BIN};{os.environ['PATH']}"
        env = {**os.environ, "PATH": path, "STATE": posix(self.state)}
        return subprocess.Popen([str(SH), "-c", argv[-1]], env=env, **kwargs)

    def log(self) -> list[str]:
        """What was done, without the questions."""
        lines = (self.state / "log").read_text("utf-8").splitlines()
        return [line for line in lines if not line.startswith("mountpoint")]


@pytest.fixture
def server(tmp_path):
    return Server(tmp_path)


@pytest.fixture
def encrypted(server):
    target = SshTarget("server", "/mnt/disk/backup", popen=server, ssh="ssh.exe")
    return volume.Volume(target, read_key=lambda: KEY)


def test_unlocking_and_locking(server, encrypted):
    assert not encrypted.is_open()
    encrypted.unlock()
    assert encrypted.is_open()
    assert (server.state / "key").read_bytes() == KEY
    encrypted.lock()
    assert not encrypted.is_open()
    assert server.log() == [
        f"cryptsetup open --key-file - {volume.VOLUME} {volume.MAPPED}",
        f"mount -o noatime,nosuid,nodev /dev/mapper/{volume.MAPPED} /mnt/disk/backup",
        "umount /mnt/disk/backup",
    ]


def test_unlocking_twice_does_nothing_more(server, encrypted):
    encrypted.unlock()
    before = server.log()
    encrypted.unlock()
    assert server.log() == before


def test_locking_waits_for_a_volume_that_is_busy_for_a_moment(server, encrypted):
    encrypted.unlock()
    busy = '#!/bin/sh\n[ -e "$STATE/tried" ] || { : > "$STATE/tried"; echo busy >&2; exit 32; }\nrm "$STATE/mounted"\n'
    (server.bin / "umount").write_text(busy, "utf-8", newline="\n")
    encrypted.lock()
    assert not encrypted.is_open()


def test_the_key_is_never_on_a_command_line(server, encrypted):
    encrypted.unlock()
    assert KEY.decode() not in " ".join(server.argv) + (server.state / "log").read_text("utf-8")


def test_nothing_is_mounted_over_files(server, encrypted, tmp_path):
    (tmp_path / "backup").mkdir()
    (tmp_path / "backup" / "photo").write_bytes(b"x")
    encrypted.target.root = posix(tmp_path / "backup")
    with pytest.raises(TargetError, match="has files in it"):
        encrypted.unlock()
    assert server.log() == []


def test_a_wrong_key_mounts_nothing(server, encrypted):
    (server.bin / "cryptsetup").write_text('#!/bin/sh\necho "No key available" >&2; exit 2\n', "utf-8", newline="\n")
    with pytest.raises(TargetError, match="No key available"):
        encrypted.unlock()
    assert not encrypted.is_open()


def test_the_volume_is_the_folder_above_a_target_on_a_server(site, tmp_path):  # noqa: F811
    config = dataclasses.replace(site.config, backup_target="host:/mnt/disk/backup/photolib")
    assert volume.of(config).target.root == "/mnt/disk/backup"
    assert volume.of(dataclasses.replace(site.config, backup_target=str(tmp_path))) is None


class Fake:
    def __init__(self, opened=False, stuck=False) -> None:
        self.opened, self.stuck = opened, stuck

    def is_open(self):
        return self.opened

    def unlock(self):
        self.opened = True

    def lock(self):
        if self.stuck:
            raise TargetError("target is busy")
        self.opened = False


def test_a_backup_locks_what_it_unlocked_even_when_it_fails(monkeypatch, site):  # noqa: F811
    fake = Fake()
    monkeypatch.setattr(volume, "of", lambda config: fake)
    with backup._open_volume(site.config):
        assert fake.opened
    assert not fake.opened
    with pytest.raises(KeyboardInterrupt), backup._open_volume(site.config):
        raise KeyboardInterrupt
    assert not fake.opened


def test_a_backup_leaves_open_what_was_open(monkeypatch, site):  # noqa: F811
    fake = Fake(opened=True)
    monkeypatch.setattr(volume, "of", lambda config: fake)
    with backup._open_volume(site.config):
        pass
    assert fake.opened


def test_a_volume_that_will_not_lock_is_said(monkeypatch, site, capsys):  # noqa: F811
    monkeypatch.setattr(volume, "of", lambda config: Fake(stuck=True))
    with backup._open_volume(site.config):
        pass
    assert "STILL OPEN: target is busy" in capsys.readouterr().out


@pytest.mark.skipif(sys.platform != "win32", reason="DPAPI")
def test_the_key_file_is_read_back(tmp_path):
    made = tmp_path / "key"
    script = f"ConvertFrom-SecureString (ConvertTo-SecureString '{KEY.decode()}' -AsPlainText -Force) | Set-Content '{made}'"
    subprocess.run(["powershell", "-NoProfile", "-Command", script], check=True)
    assert KEY not in made.read_bytes()
    assert volume.read_key(made) == KEY
    with pytest.raises(TargetError, match="no key"):
        volume.read_key(tmp_path / "missing")
