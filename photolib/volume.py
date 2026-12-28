"""The encrypted volume on the server that holds the backup made until 2026-12-28.

    python -m photolib.volume            whether it is open
    python -m photolib.volume unlock     a restore does this by itself, and locks it again
    python -m photolib.volume lock       closes it
    python -m photolib.volume key        prints its key

Backups are encrypted on this computer now (`photolib.sealed_target`) and do not touch it. It
stays as it is, closed, so that 400 GB need not be sent again: a restore, or
`photolib.backup --verify --locked`, opens it.

`VOLUME` is one LUKS2 file, mounted on `MOUNTED`. Without the key it is noise to whoever has the
disk. While it is open, the account the backup logs in as can read the photographs in it, and so
can anybody with sudo there.

The key is on this computer only, as a DPAPI blob this Windows account can read, and goes to
the server on standard input: it is never written there, and never on a command line. The new
backup holds a copy of it, encrypted, so the backup's key is the only one to keep.

Closed, the folder is empty and nothing can be written in it. Nothing on the server reads it:
the owner's Immich shows other photographs, and not these.
"""

from __future__ import annotations

import argparse
import contextlib
import os
import subprocess
import sys
from collections.abc import Iterator
from pathlib import Path

from photolib.backup_target import SshTarget, TargetError, parse
from photolib.config import Config, load

VOLUME = "/mnt/bay6/photolib-encrypted/volume.luks"
MOUNTED = "/mnt/bay6/photolib-backup"
MAPPED = "photolib"  # its name under /dev/mapper
KEY_FILE = ".photolib-volume-key"  # in the home directory

# $1 is where it is mounted, $2 the volume, $3 its mapped name.
_STATUS = 'if mountpoint -q "$1"; then echo open; else echo closed; fi'

_UNLOCK = r"""
if ! mountpoint -q "$1"; then
  [ -z "$(ls -A "$1")" ] || { echo "$1 has files in it, which this would hide" >&2; exit 1; }
  [ -e "/dev/mapper/$3" ] || cryptsetup open --key-file - "$2" "$3"
  mount -o noatime,nosuid,nodev "/dev/mapper/$3" "$1"
fi
"""

_LOCK = r"""
for wait in 1 2 4 8 0; do  # it can be busy for a moment after the last file in it is closed
  mountpoint -q "$1" || break
  if [ $wait = 0 ]; then umount "$1"; else umount "$1" 2> /dev/null || sleep $wait; fi
done
if [ -e "/dev/mapper/$3" ]; then cryptsetup close "$3"; fi
"""

_DECRYPT = (
    "$s = ConvertTo-SecureString ([Console]::In.ReadToEnd().Trim());"
    "[Console]::Out.Write([Net.NetworkCredential]::new('', $s).Password)"
)


_ENCRYPT = (
    "$s = ConvertTo-SecureString ([Console]::In.ReadToEnd().Trim()) -AsPlainText -Force;"
    "[Console]::Out.Write((ConvertFrom-SecureString $s))"
)


def _powershell(script: str, given: bytes) -> subprocess.CompletedProcess:
    powershell = Path(os.environ["SystemRoot"], "System32", "WindowsPowerShell", "v1.0", "powershell.exe")
    return subprocess.run(
        [str(powershell), "-NoProfile", "-NonInteractive", "-Command", script],
        input=given,
        capture_output=True,
        check=False,
    )


def write_key(path: Path, key: bytes) -> None:
    """Keep `key` where only this Windows account can read it. Never replaces one."""
    done = _powershell(_ENCRYPT, key)
    if done.returncode or not done.stdout:
        raise TargetError("Windows would not encrypt the key")
    with path.open("xb") as handle:
        handle.write(done.stdout)


def read_key(path: Path | None = None) -> bytes:
    path = path or Path.home() / KEY_FILE
    if not path.is_file():
        raise TargetError(f"no key at {path}")
    done = _powershell(_DECRYPT, path.read_bytes())
    if done.returncode or not done.stdout:
        raise TargetError(f"{path} cannot be decrypted by this Windows account")
    return done.stdout


class Volume:
    def __init__(self, target: SshTarget, read_key=read_key) -> None:
        self.target, self.read_key = target, read_key

    def _run(self, script: str, key: bytes = b"") -> str:
        args = (script, VOLUME, MAPPED)
        return self.target.as_root(*args, feed=lambda stdin: stdin.write(key)).decode().strip()

    def is_open(self) -> bool:
        return self._run(_STATUS) == "open"

    def unlock(self) -> None:
        self._run(_UNLOCK, self.read_key())

    def lock(self) -> None:
        self._run(_LOCK)


def of(config: Config) -> Volume | None:
    """The volume on the server the backup goes to, or None where that is a plain directory."""
    where = parse(config.backup_target)
    if isinstance(where, Path):
        return None
    return Volume(SshTarget(where[0], MOUNTED))


@contextlib.contextmanager
def unlocked(encrypted: Volume) -> Iterator[None]:
    """Open while this lasts, and closed again however it ends."""
    if encrypted.is_open():  # something else may be using it
        print("The encrypted volume on the server was already open, and will be left open.", flush=True)
        yield
        return
    print("Unlocking the encrypted volume on the server.", flush=True)
    try:
        encrypted.unlock()
        yield
    finally:
        try:
            encrypted.lock()
            print("Locked the encrypted volume again.", flush=True)
        except (TargetError, OSError) as exc:
            print(f"THE ENCRYPTED VOLUME IS STILL OPEN: {exc}", flush=True)
            print("Close it with: python -m photolib.volume lock", flush=True)


@contextlib.contextmanager
def inside(where: str, key: str) -> Iterator[SshTarget]:
    """The old backup at `where`, `host:/path`, with the volume open around it."""
    host, root = parse(where)
    with unlocked(Volume(SshTarget(host, MOUNTED), read_key=key.encode)):
        yield SshTarget(host, root)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python -m photolib.volume", description=__doc__.splitlines()[0])
    parser.add_argument("do", nargs="?", choices=("status", "unlock", "lock", "key"), default="status")
    do = parser.parse_args(argv).do
    try:
        if do == "key":
            print(read_key().decode())
            return 0
        volume = of(load())
        if volume is None:
            raise TargetError("the backup target is not on a server")
        if do != "status":
            getattr(volume, do)()
        print("The encrypted volume is " + ("open." if volume.is_open() else "locked."))
    except (TargetError, OSError, ValueError) as exc:
        print(f"Stopped: {exc}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
