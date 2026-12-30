"""Where a backup goes: a plain directory, or a directory on a host over ssh.

Both offer the same few operations and the same promises:

  * a file appears under its real name only once it is whole;
  * `put` never replaces a file;
  * nothing is deleted except a superseded `data/catalog-*` snapshot, a picture
    under `p/`, which `photolib.publish` can make again, a by-day name that is still
    another name of its vault object, and `.incoming`.

The ssh side runs small fixed `sh` scripts and needs only GNU tools and tar. File
names travel on stdin or inside the tar, never on a command line. What it makes there is
for the account it logs in as and nobody else: the directories are 0700.
"""

from __future__ import annotations

import hashlib
import io
import itertools
import os
import re
import shlex
import shutil
import subprocess
import tarfile
import tempfile
import threading
from collections.abc import Callable, Iterable, Iterator
from dataclasses import dataclass
from pathlib import Path, PurePosixPath

CHUNK = 1 << 20
INCOMING = ".incoming"  # half-made transfers; safe to delete
ASIDE = ".set-aside"  # damaged files, kept rather than deleted
BY_DAY = "by-day"
BY_DAY_LIST = "by-day.tsv"  # the names we made there: "<vault path>\t<by-day path>"

# Snapshots of a backup, and the pictures `photolib.publish` can make again.
_PRUNABLE = re.compile(r"data/catalog-\d{8}T\d{6}Z\.sqlite3|p/[0-9a-f]{2}/[0-9a-f]{38}")
_PUBLISHED = re.compile(r"manifest\.json|RESTORE\.md|key\.json|catalog|app|locked|manifests/\d{8}T\d{6}Z\.json")


class TargetError(RuntimeError):
    """The target could not do what was asked. Trying again may help."""


class BadSource(RuntimeError):
    """A local file is not what it should be, so it must not be sent."""

    def __init__(self, item: Item, why: str) -> None:
        super().__init__(f"{item.rel}: {why}")
        self.item = item


@dataclass(frozen=True)
class Item:
    rel: str  # its path on the target, '/'-separated
    source: Path
    size: int
    sha256: str | None = None  # what it must hash to, where that is known


def safe_rel(rel: str) -> str:
    """`rel` if it is a plain relative path, else ValueError."""
    parts = PurePosixPath(rel).parts
    if not parts or rel.startswith("/") or ".." in parts or re.search(r"[\\:\x00-\x1f]", rel):
        raise ValueError(f"unsafe path {rel!r}")
    return rel


class _Reader:
    """Reads an item's file, and raises BadSource unless size and hash are right."""

    def __init__(self, item: Item, on_bytes: Callable[[int], None]) -> None:
        self.item, self.on_bytes = item, on_bytes
        self.digest = hashlib.sha256()
        self.left = item.size
        try:
            self.handle = item.source.open("rb")
        except OSError as exc:
            raise BadSource(item, str(exc)) from exc

    def read(self, count: int = CHUNK) -> bytes:
        try:
            data = self.handle.read(min(count, self.left))
        except OSError as exc:
            raise BadSource(self.item, str(exc)) from exc
        if not data and self.left:
            raise BadSource(self.item, "shorter than expected")
        self.left -= len(data)
        self.digest.update(data)
        self.on_bytes(len(data))
        return data

    def finish(self) -> str:
        with self.handle:
            if self.handle.read(1):
                raise BadSource(self.item, "longer than expected")
        found = self.digest.hexdigest()
        if self.item.sha256 not in (None, found):
            raise BadSource(self.item, f"hashes to {found}")
        return found


def _checksum_lines(sums: dict[str, str]) -> bytes:
    """`sha256sum -c` format."""
    return "".join(f"{sha}  {rel}\n" for rel, sha in sums.items()).encode()


def parse(target: str) -> tuple[str, str] | Path:
    """`host:/absolute/path`, else a local or UNC directory."""
    remote = re.fullmatch(r"((?:\w[\w.-]*@)?[A-Za-z0-9][\w.-]+):(/.+)", target)
    if remote:
        return remote[1], remote[2].rstrip("/")
    path = Path(target)
    if not path.is_absolute():
        raise ValueError(f"not host:/path and not an absolute directory: {target!r}")
    return path


def open_target(target: str) -> LocalTarget | SshTarget:
    where = parse(target)
    return LocalTarget(where) if isinstance(where, Path) else SshTarget(*where)


# --- a directory -------------------------------------------------------------


class LocalTarget:
    def __init__(self, root: Path) -> None:
        self.root = Path(root)

    def __str__(self) -> str:
        return str(self.root)

    def init(self) -> None:
        if not self.root.parent.is_dir():
            raise TargetError(f"{self.root.parent} does not exist")
        self.root.mkdir(exist_ok=True)

    def free(self) -> int:
        return shutil.disk_usage(self.root if self.root.exists() else self.root.parent).free

    def list(self) -> dict[str, int]:
        """Relative path -> size, of everything but the by-day tree."""
        found = {}
        for folder, folders, files in os.walk(self.root):
            below = Path(folder).relative_to(self.root).as_posix()
            if below == ".":
                folders[:] = [f for f in folders if f not in (INCOMING, ASIDE, BY_DAY)]
            for name in files:
                rel = name if below == "." else f"{below}/{name}"
                found[rel] = os.path.getsize(os.path.join(folder, name))
        return found

    def clean(self) -> None:
        stage = self.root / INCOMING
        for path in stage.glob("*") if stage.is_dir() else ():
            path.unlink()

    def put(self, items: list[Item], checksums: str, on_bytes=lambda n: None) -> None:
        stage = self.root / INCOMING
        stage.mkdir(exist_ok=True)
        sums = {}
        for n, item in enumerate(items):
            part = stage / str(n)
            reader = _Reader(item, on_bytes)
            with reader.handle, part.open("wb") as out:
                while data := reader.read():
                    out.write(data)
                sums[item.rel] = reader.finish()
                out.flush()
                os.fsync(out.fileno())
        # Checksums first: a file without one could not be verified later.
        part = stage / "checksums"
        part.write_bytes(_checksum_lines(sums))
        self._place(part, checksums)
        for n, item in enumerate(items):
            self._place(stage / str(n), item.rel)

    def _place(self, part: Path, rel: str) -> None:
        final = self.root / rel
        final.parent.mkdir(parents=True, exist_ok=True)
        if final.exists():
            part.unlink()
        else:
            part.rename(final)  # on Windows this refuses to replace

    def publish(self, rel: str, data: bytes) -> None:
        _check_published(rel)
        (self.root / INCOMING).mkdir(exist_ok=True)
        part = self.root / INCOMING / "published"
        part.write_bytes(data)
        (self.root / rel).parent.mkdir(exist_ok=True)
        part.replace(self.root / rel)

    def read(self, rel: str) -> bytes:
        try:
            return (self.root / safe_rel(rel)).read_bytes()
        except OSError as exc:
            raise TargetError(str(exc)) from exc

    def hashes(self, rels: Iterable[str]) -> dict[str, str]:
        """sha256 as it is on the target now. What cannot be read is left out."""
        found = {}
        for rel in rels:
            try:
                with (self.root / rel).open("rb") as handle:
                    found[rel] = hashlib.file_digest(handle, "sha256").hexdigest()
            except OSError:
                pass
        return found

    def fetch(self, rels: list[str], sink: Callable[[str, io.IOBase], None]) -> None:
        for rel in rels:
            try:
                handle = (self.root / rel).open("rb")
            except OSError:
                continue
            with handle:
                sink(rel, handle)

    def set_aside(self, rels: Iterable[str], stamp: str) -> None:
        for rel in rels:
            kept = self.root / ASIDE / stamp / safe_rel(rel)
            kept.parent.mkdir(parents=True, exist_ok=True)
            (self.root / rel).rename(kept)

    def prune(self, rels: Iterable[str]) -> None:
        for rel in _check_prunable(rels):
            (self.root / rel).unlink(missing_ok=True)

    def by_day(self, pairs: Iterable[tuple[str, str]], stamp: str) -> list[str]:
        """Make the by-day tree match `pairs`. Returns the names it left alone."""
        listing = self.root / BY_DAY_LIST
        old = set()
        if listing.exists():
            old = {tuple(line.split("\t")) for line in listing.read_text("utf-8").splitlines()}
        wanted = _check_pairs(pairs)
        self._write_list(old | wanted)  # so an interrupted run still knows its own names
        for vault, link in sorted(old - wanted):
            if self._same(vault, link):
                (self.root / link).unlink()
        blocked, made = [], set()
        for vault, link in sorted(wanted):
            if not self._same(vault, link):
                if not (self.root / vault).exists():
                    continue
                if (self.root / link).exists():
                    if (vault, link) not in old:
                        blocked.append(link)
                        continue
                    self.set_aside([link], stamp)
                (self.root / link).parent.mkdir(parents=True, exist_ok=True)
                try:
                    os.link(self.root / vault, self.root / link)
                except OSError as exc:
                    raise TargetError(f"cannot hardlink on the target: {exc}") from exc
            made.add((vault, link))
        self._write_list(made)
        return blocked

    def _same(self, vault: str, link: str) -> bool:
        try:
            return os.path.samefile(self.root / vault, self.root / link)
        except OSError:
            return False

    def _write_list(self, pairs: set[tuple[str, str]]) -> None:
        part = self.root / (BY_DAY_LIST + ".tmp")
        part.write_text("".join(f"{v}\t{l}\n" for v, l in sorted(pairs)), "utf-8", newline="\n")
        part.replace(self.root / BY_DAY_LIST)


def _check_published(rel: str) -> None:
    if not _PUBLISHED.fullmatch(rel):
        raise ValueError(f"not a file that may be replaced: {rel!r}")


def _check_prunable(rels: Iterable[str]) -> list[str]:
    rels = list(rels)
    if bad := [rel for rel in rels if not _PRUNABLE.fullmatch(rel)]:
        raise ValueError(f"not something that is ever deleted: {bad}")
    return rels


def _check_pairs(pairs: Iterable[tuple[str, str]]) -> set[tuple[str, str]]:
    pairs = set(pairs)
    for vault, link in pairs:
        if not (safe_rel(vault).startswith("vault/") and safe_rel(link).startswith(f"{BY_DAY}/")):
            raise ValueError(f"not a by-day link: {vault!r} -> {link!r}")
    return pairs


# --- over ssh ----------------------------------------------------------------

# $1 is always the root. `set -eu` and `umask 077` are prepended to each.

_INIT = '[ -d "$(dirname "$1")" ] || { echo "$(dirname "$1") does not exist" >&2; exit 1; }; mkdir -p "$1"; chmod 700 "$1"'

_FREE = 'd=$1; [ -d "$d" ] || d=$(dirname "$d"); df -Pk "$d" | awk \'NR == 2 { print $4 }\''

_LIST = r"""
[ -d "$1" ] || exit 0
cd "$1"
find . \( -path ./.incoming -o -path ./.set-aside -o -path ./by-day \) -prune \
  -o -type f -printf '%s\t%P\n'
"""

_CLEAN = 'rm -rf -- "$1/.incoming"'

# `.complete` is the tar's last member: without it the connection broke, and what
# arrived is thrown away. `mv` within one filesystem is a rename, so it is atomic.
# Checksums go first: a file without one could not be verified later.
_PUT = r"""
root=$1; stage=$1/.incoming/$2
mkdir -p "$stage"
cd "$stage"
tar -xf - --no-same-owner
[ -f .complete ] || { echo "the transfer was cut short" >&2; exit 1; }
rm .complete
sync -f . 2>/dev/null || sync
find . -type d > ../"$2".dirs
(cd "$root"; xargs -d '\n' mkdir -p -- < "$stage.dirs")
mv -n -- checksums/* "$root/checksums/"
find . -type f > ../"$2".files
while IFS= read -r f; do
  [ -e "$root/$f" ] || mv -n -- "$f" "$root/$f"
done < ../"$2".files
cd "$root"
rm -rf -- "$stage" "$stage.dirs" "$stage.files"
"""

_PUBLISH = r"""
mkdir -p "$1/.incoming" "$(dirname "$1/$2")"
part=$1/.incoming/published.$$
cat > "$part"
[ "$(wc -c < "$part")" -eq "$3" ] || { echo "the transfer was cut short" >&2; exit 1; }
sync -f "$part" 2>/dev/null || sync
mv -f -- "$part" "$1/$2"
"""

_READ = 'cat -- "$1/$2"'

# A file that cannot be read is missing from the answer, which the caller reports.
_HASH = 'cd "$1"; tr "\\n" "\\0" | xargs -0 -r sha256sum -- || [ $? -eq 123 ]'

_FETCH = 'cd "$1"; tar -cf - --hard-dereference --ignore-failed-read -T -'

_SET_ASIDE = r"""
cd "$1"
while IFS= read -r f; do
  mkdir -p ".set-aside/$2/$(dirname "$f")"
  mv -n -- "$f" ".set-aside/$2/$f"
done
"""

_PRUNE = 'cd "$1"; while IFS= read -r f; do case $f in data/catalog-*.sqlite3|p/[0-9a-f][0-9a-f]/*) rm -f -- "$f";; esac; done'

# stdin is the wanted list and then `.end`; without that line it was cut short, and
# acting on it would remove names that are still wanted.
_BY_DAY = r"""
export LC_ALL=C
cd "$1"
work=.incoming/by-day; mkdir -p "$work"
cat > "$work/in"
[ "$(tail -n 1 "$work/in")" = .end ] || { echo "the transfer was cut short" >&2; exit 1; }
sed '$d' "$work/in" | sort -u > "$work/new"
[ -f by-day.tsv ] || : > by-day.tsv
sort -u by-day.tsv > "$work/old"
sort -u "$work/old" "$work/new" > by-day.tsv.tmp
mv -f by-day.tsv.tmp by-day.tsv
tab=$(printf '\t')
comm -23 "$work/old" "$work/new" > "$work/stale"
while IFS=$tab read -r v l; do
  if [ "$v" -ef "$l" ]; then rm -f -- "$l"; fi
done < "$work/stale"
exec 3> "$work/made"
last=
while IFS=$tab read -r v l; do
  if ! [ "$v" -ef "$l" ]; then
    [ -e "$v" ] || continue
    if [ -e "$l" ]; then
      if ! grep -qxF -e "$v$tab$l" "$work/old"; then printf '%s\n' "$l"; continue; fi
      mkdir -p ".set-aside/$2/$(dirname "$l")"
      mv -n -- "$l" ".set-aside/$2/$l"
    fi
    d=${l%/*}
    if [ "$d" != "$last" ]; then mkdir -p "$d"; last=$d; fi
    ln -- "$v" "$l"
  fi
  printf '%s\t%s\n' "$v" "$l" >&3
done < "$work/new"
exec 3>&-
mv -f "$work/made" by-day.tsv
rm -rf -- "$work"
"""


def _ssh() -> str:
    """Windows' own ssh by absolute path, so nothing in the working directory runs."""
    ours = Path(os.environ.get("SystemRoot", r"C:\Windows")) / "System32" / "OpenSSH" / "ssh.exe"
    found = str(ours) if ours.is_file() else shutil.which("ssh")
    if not found:
        raise TargetError("no ssh client found")
    return found


class SshTarget:
    """`popen` is the test seam: it receives the whole ssh argument list."""

    def __init__(self, host: str, root: str, *, popen=subprocess.Popen, ssh: str | None = None) -> None:
        self.host, self.root, self.popen, self.ssh = host, root, popen, ssh
        self._batch = itertools.count()

    def __str__(self) -> str:
        return f"{self.host}:{self.root}"

    def _command(self, script: str, args: tuple[str, ...]) -> list[str]:
        remote = shlex.join(["sh", "-c", "set -eu\numask 077\n" + script, "sh", self.root, *args])
        # ConnectTimeout also ends the wait on a server that accepts and then says nothing.
        options = ["-T", "-o", "BatchMode=yes", "-o", "ConnectTimeout=30", "-o", "ServerAliveInterval=30"]
        return [self.ssh or _ssh(), *options, self.host, remote]

    def _run(self, script: str, *args: str, feed=None, drain=None) -> bytes:
        """Run one script. `feed(stdin)` writes to it, `drain(stdout)` reads from it.

        Both happen at once, on two threads, so neither side can fill a pipe the
        other is not reading.
        """
        out = b""
        failure: list[BaseException] = []
        with tempfile.TemporaryFile() as errors:
            try:
                process = self.popen(
                    self._command(script, args),
                    stdin=subprocess.PIPE,
                    stdout=subprocess.PIPE,
                    stderr=errors,
                )
            except OSError as exc:
                raise TargetError(f"could not start ssh: {exc}") from exc

            def write() -> None:
                try:
                    if feed:
                        feed(process.stdin)
                    process.stdin.close()
                except BaseException as exc:  # handed to the calling thread below
                    failure.append(exc)
                    if not isinstance(exc, OSError):
                        process.kill()  # so the far end never sees a tidy end of file
                    try:
                        process.stdin.close()
                    except OSError:
                        pass

            writer = threading.Thread(target=write, daemon=True)
            writer.start()
            try:
                out = (drain or (lambda stream: stream.read()))(process.stdout)
                writer.join()
                code = process.wait()
            finally:
                if process.poll() is None:
                    process.kill()
                    process.wait()
                process.stdout.close()
            if failure and not isinstance(failure[0], OSError):
                raise failure[0]
            if code or failure:
                errors.seek(0)
                said = errors.read().decode("utf-8", "replace").strip()[-500:]
                raise TargetError(f"{self.host} (exit {code}): {said or (failure or ['no message'])[0]}")
        return out or b""

    def as_root(self, script: str, *args: str, feed=None) -> bytes:
        """Run `script` there with sudo, which must not need a password. $1 is the root."""
        inner = 'root=$1; script=$2; shift 2; exec sudo -n sh -c "$script" sh "$root" "$@"'
        return self._run(inner, "set -eu\n" + script, *args, feed=feed)

    def _lines(self, script: str, rels: Iterable[str], *args: str) -> bytes:
        data = "".join(f"{safe_rel(rel)}\n" for rel in rels).encode()
        return self._run(script, *args, feed=lambda stdin: stdin.write(data))

    def init(self) -> None:
        self._run(_INIT)

    def free(self) -> int:
        return int(self._run(_FREE)) * 1024

    def list(self) -> dict[str, int]:
        found = {}
        for line in self._run(_LIST).decode("utf-8", "surrogateescape").split("\n"):
            size, tab, rel = line.partition("\t")
            if tab:
                found[rel] = int(size)
        return found

    def clean(self) -> None:
        self._run(_CLEAN)

    def put(self, items: list[Item], checksums: str, on_bytes=lambda n: None) -> None:
        def feed(stdin) -> None:
            sums = {}
            with tarfile.open(
                fileobj=stdin, mode="w|", bufsize=CHUNK, format=tarfile.GNU_FORMAT, copybufsize=CHUNK
            ) as tar:
                for item in items:
                    reader = _Reader(item, on_bytes)
                    with reader.handle:
                        info = tarfile.TarInfo(item.rel)
                        info.size = item.size
                        info.mtime = int(item.source.stat().st_mtime)
                        info.mode = 0o400 if item.rel.startswith("vault/") else 0o600
                        tar.addfile(info, reader)
                        sums[item.rel] = reader.finish()
                for name, data in ((checksums, _checksum_lines(sums)), (".complete", b"")):
                    info = tarfile.TarInfo(name)
                    info.size = len(data)
                    info.mode = 0o600
                    tar.addfile(info, io.BytesIO(data))

        self._run(_PUT, f"{os.getpid()}-{next(self._batch)}", feed=feed)

    def publish(self, rel: str, data: bytes) -> None:
        _check_published(rel)
        self._run(_PUBLISH, rel, str(len(data)), feed=lambda stdin: stdin.write(data))

    def read(self, rel: str) -> bytes:
        return self._run(_READ, safe_rel(rel))

    def hashes(self, rels: Iterable[str]) -> dict[str, str]:
        out = self._lines(_HASH, rels).decode("utf-8", "surrogateescape")
        return {line[66:]: line[:64] for line in out.split("\n") if len(line) > 66}

    def fetch(self, rels: list[str], sink: Callable[[str, io.IOBase], None]) -> None:
        data = "".join(f"{safe_rel(rel)}\n" for rel in rels).encode()
        wanted = set(rels)

        broken: list[Exception] = []

        def drain(stdout) -> bytes:
            try:
                with tarfile.open(fileobj=stdout, mode="r|", bufsize=CHUNK) as tar:
                    for info in tar:
                        if info.isfile() and info.name in wanted:
                            sink(info.name, tar.extractfile(info))
            except tarfile.ReadError as exc:
                broken.append(exc)  # ssh's own message, if it has one, says more
            while stdout.read(CHUNK):
                pass
            return b""

        self._run(_FETCH, feed=lambda stdin: stdin.write(data), drain=drain)
        if broken:
            raise TargetError(f"{self.host}: the transfer was cut short ({broken[0]})")

    def set_aside(self, rels: Iterable[str], stamp: str) -> None:
        self._lines(_SET_ASIDE, rels, stamp)

    def prune(self, rels: Iterable[str]) -> None:
        self._lines(_PRUNE, _check_prunable(rels))

    def by_day(self, pairs: Iterable[tuple[str, str]], stamp: str) -> list[str]:
        lines = [f"{vault}\t{link}\n" for vault, link in sorted(_check_pairs(pairs))]
        data = ("".join(lines) + ".end\n").encode()
        out = self._run(_BY_DAY, stamp, feed=lambda stdin: stdin.write(data))
        return [line for line in out.decode("utf-8", "surrogateescape").split("\n") if line]


def batches(items: Iterable[Item], max_files: int, max_bytes: int) -> Iterator[list[Item]]:
    """Groups small enough that an interruption costs little."""
    batch: list[Item] = []
    size = 0
    for item in items:
        if batch and (len(batch) >= max_files or size + item.size > max_bytes):
            yield batch
            batch, size = [], 0
        batch.append(item)
        size += item.size
    if batch:
        yield batch
