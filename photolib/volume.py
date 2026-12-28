"""The encrypted volume on the server that the backup is in.

    python -m photolib.volume            whether it is open
    python -m photolib.volume unlock     a backup does this by itself, and locks it again
    python -m photolib.volume lock       closes it
    python -m photolib.volume key        prints the key, to keep in a password manager

`VOLUME` is one LUKS2 file, mounted on the folder above the backup target. Without the key
it is noise to whoever has the disk. While it is open, the account the backup logs in as can
read the photographs in it, and so can anybody with sudo there.

The key is on this computer only, as a DPAPI blob this Windows account can read, and goes to
the server on standard input: it is never written there, and never on a command line. If this
computer is lost, so is the blob, which is what the copy in a password manager is for.

Closed, the folder is empty and nothing can be written in it, so no backup can land beside
the volume instead of in it. It is kept closed except while a backup runs. Nothing on the server
reads it: the owner's Immich shows other photographs, and not these.
"""

from __future__ import annotations

import argparse
import os
import subprocess
import sys
from pathlib import Path, PurePosixPath

from photolib.backup_target import SshTarget, TargetError, parse
from photolib.config import Config, load

VOLUME = "/mnt/bay6/photolib-encrypted/volume.luks"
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


def read_key(path: Path | None = None) -> bytes:
    path = path or Path.home() / KEY_FILE
    if not path.is_file():
        raise TargetError(f"no key at {path}")
    powershell = Path(os.environ["SystemRoot"], "System32", "WindowsPowerShell", "v1.0", "powershell.exe")
    done = subprocess.run(
        [str(powershell), "-NoProfile", "-NonInteractive", "-Command", _DECRYPT],
        input=path.read_bytes(),
        capture_output=True,
    )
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
    """The volume the backup goes into, or None where the target is a plain directory."""
    where = parse(config.backup_target)
    if isinstance(where, Path):
        return None
    host, root = where
    return Volume(SshTarget(host, str(PurePosixPath(root).parent)))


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
