"""A browsable tree of the photographs, one folder per day, made of hardlinks.

`<days_root>/YYYY/YYYY-MM-DD/<original name>` for every file of every visible
tile. Each entry is a second name for a vault object, so the tree costs no space.
Files with no trustworthy capture date go in one folder of their own.

What was linked is recorded in `days.sqlite3` beside the catalog. A name is only
ever removed when that ledger lists it *and* it is the same file as a vault object
that still exists, so removing it cannot drop the last copy. Nothing that was not
made here is replaced or removed.

This writes names on `G:`; leave the drive alone while it runs.
"""

from __future__ import annotations

import argparse
import ctypes
import itertools
import ntpath
import os
import re
import sqlite3
import sys
from collections import Counter
from collections.abc import Iterable, Iterator, Mapping
from ctypes import wintypes
from dataclasses import dataclass, field
from datetime import UTC, date, datetime
from pathlib import Path

from photolib import db
from photolib.config import load
from photolib.reveal import RevealRefused, resolve

LEDGER = "days.sqlite3"  # beside the catalog
UNDATED = "No reliable date"
MAX_STEM_CHARS = 120  # keeps whole paths well under Explorer's 260
MAX_STEM_BYTES = 180  # and a name under the 255 bytes a Linux filesystem allows
COMMIT_EVERY = 500


class DaysRefused(RuntimeError):
    """The setup is unsafe. Nothing was written."""


# --- what goes where ---------------------------------------------------------


@dataclass(frozen=True)
class Member:
    sha256: str
    ext: str
    names: tuple[str, ...]  # every original basename, repeats included


@dataclass(frozen=True)
class Tile:
    folder: str
    members: tuple[Member, ...]  # representative first


def folder_for(taken: Iterable[tuple[str | None, str | None]]) -> str:
    """The day folder for a tile, from its members' (taken_at, taken_src).

    `taken_at` is already local wall-clock time, so its date is the day. A date
    that came from a file's mtime is a copy date, not a capture date. `match` is
    the date of the original an edited copy was made from, and `owner` one the owner chose.
    """
    days = []
    for taken_at, source in taken:
        if taken_at and source and (source.startswith("exif:") or source in ("filename", "match", "owner")):
            try:
                days.append(date.fromisoformat(taken_at[:10]))
            except ValueError:
                pass
    if not days:
        return UNDATED
    day = min(days).isoformat()
    return f"{day[:4]}/{day}"


def tiles(conn: sqlite3.Connection) -> list[Tile]:
    """Every visible tile, in a fixed order."""
    names: dict[str, list[str]] = {}
    for sha256, path in conn.execute(
        "SELECT o.sha256, o.path FROM photo_member AS m JOIN origin AS o ON o.sha256 = m.sha256"
    ):
        names.setdefault(sha256, []).append(ntpath.basename(path))
    rows = conn.execute(
        "SELECT p.id, m.sha256, f.ext, f.taken_at, f.taken_src FROM photo AS p "
        "JOIN photo_member AS m ON m.photo_id = p.id JOIN file AS f ON f.sha256 = m.sha256 "
        "WHERE f.state = 'published' "
        "ORDER BY p.sort_key, p.rep_sha256, m.sha256 <> p.rep_sha256, m.sha256"
    )
    result = []
    for _, group in itertools.groupby(rows, key=lambda row: row[0]):
        group = list(group)
        members = tuple(Member(sha, ext, tuple(names.get(sha, ()))) for _, sha, ext, _, _ in group)
        result.append(Tile(folder_for((row[3], row[4]) for row in group), members))
    return result


def safe_stem(stem: str) -> str:
    """`stem` as something Windows and Linux will both accept as a file name."""
    stem = re.sub(r'[<>:"/\\|?*\x00-\x1f\x7f\ud800-\udfff]', "_", stem)[:MAX_STEM_CHARS]
    while len(stem.encode()) > MAX_STEM_BYTES:
        stem = stem[:-1]
    stem = stem.rstrip(". ").lstrip(" ") or "_"
    return f"_{stem}" if ntpath.isreserved(stem) else stem


def _favourite(options: Iterable[str]) -> str:
    """The most common spelling; the shortest, then the alphabetically first, on a tie."""
    return min(Counter(options).items(), key=lambda item: (-item[1], len(item[0]), item[0]))[0]


def _stem(tile: Tile) -> str:
    """The original stem the members share, else the representative's own."""
    per_member = [[ntpath.splitext(name)[0] for name in m.names] for m in tile.members]
    shared = set.intersection(*({stem.casefold() for stem in stems} for stems in per_member))
    if shared:
        return _favourite(s for stems in per_member for s in stems if s.casefold() in shared)
    return _favourite(per_member[0]) if per_member[0] else tile.members[0].sha256


def _ext(member: Member, stem: str) -> str:
    """The extension as the camera spelled it."""
    found = [e for s, e in map(ntpath.splitext, member.names) if s.casefold() == stem.casefold()]
    ext = _favourite(found) if found else member.ext
    return re.sub(r"[^.\w-]", "_", ext).rstrip(".")[:16]


def plan(all_tiles: Iterable[Tile], previous: Mapping[str, str]) -> dict[str, str]:
    """sha256 -> path below the root, `/`-separated.

    A file already linked in the right folder keeps its name, so names are stable
    as photographs come and go. A new name that is taken (ignoring case) gets
    ` ~<start of its sha256>`, the same one for the whole tile.
    """
    all_tiles = list(all_tiles)
    result: dict[str, str] = {}
    for tile in all_tiles:
        for member in tile.members:
            kept = previous.get(member.sha256)
            if kept and kept.rpartition("/")[0] == tile.folder:
                result[member.sha256] = kept
    taken = {rel.casefold() for rel in result.values()}

    for tile in all_tiles:
        new = [m for m in tile.members if m.sha256 not in result]
        if not new:
            continue
        original = _stem(tile)
        kept = [result[m.sha256] for m in tile.members if m.sha256 in result]
        base = ntpath.splitext(ntpath.basename(kept[0]))[0] if kept else safe_stem(original)
        rep = tile.members[0].sha256
        for suffix in ("", f" ~{rep[:6]}", f" ~{rep[:12]}", f" ~{rep}"):
            names: dict[str, str] = {}
            for member in new:
                rel = f"{tile.folder}/{base}{suffix}{_ext(member, original)}"
                if rel.casefold() in {name.casefold() for name in names.values()}:
                    # Two members with one extension: only their hashes differ.
                    root, ext = ntpath.splitext(rel)
                    rel = f"{root} ~{member.sha256[:12]}{ext}"
                names[member.sha256] = rel
            if not any(rel.casefold() in taken for rel in names.values()):
                break
        result.update(names)
        taken.update(rel.casefold() for rel in names.values())
    return result


# --- the ledger --------------------------------------------------------------

_LEDGER_SCHEMA = """
CREATE TABLE IF NOT EXISTS link (
  root    TEXT NOT NULL,   -- the days_root it was made under
  sha256  TEXT NOT NULL,
  relpath TEXT NOT NULL,   -- '/'-separated, below root
  at      TEXT NOT NULL,
  PRIMARY KEY (root, sha256)
) WITHOUT ROWID;
"""


def open_ledger(path: Path) -> sqlite3.Connection:
    conn = sqlite3.connect(path, isolation_level=None)
    conn.execute("PRAGMA journal_mode = WAL")
    conn.executescript(_LEDGER_SCHEMA)
    return conn


def recorded(path: Path, root: Path) -> dict[str, str]:
    """sha256 -> relpath as last linked under `root`. Empty where there is no ledger."""
    if not path.is_file():
        return {}
    conn = sqlite3.connect(f"{path.as_uri()}?mode=ro", uri=True)
    try:
        return dict(conn.execute("SELECT sha256, relpath FROM link WHERE root = ?", (str(root),)))
    finally:
        conn.close()


# --- names on disk -----------------------------------------------------------


def _long(path: Path) -> str:
    """The `\\\\?\\` spelling of a path too long for the plain one."""
    text = os.path.abspath(path)
    return "\\\\?\\" + text if len(text) >= 240 and text[1:2] == ":" else text


def check_roots(days_root: Path, vault_root: Path) -> None:
    """Refuse a tree that could not be hardlinks, or that overlaps the vault."""
    if not vault_root.is_dir():
        raise DaysRefused(f"no vault at {vault_root}")
    days = Path(os.path.realpath(days_root))
    vault = Path(os.path.realpath(vault_root, strict=True))
    if days.parent == days:
        raise DaysRefused(f"days_root {days_root} is a whole drive")
    existing = next((p for p in (days, *days.parents) if p.exists()), None)
    if existing is None or existing.stat().st_dev != vault.stat().st_dev:
        raise DaysRefused(f"{days_root} is not on the same volume as {vault_root}")
    for inner, outer in ((days, vault), (vault, days)):
        if outer.exists() and any(
            p.exists() and os.path.samefile(p, outer) for p in (inner, *inner.parents)
        ):
            raise DaysRefused(f"{days_root} and {vault_root} overlap")


_DELETE, _READ_ATTRIBUTES = 0x00010000, 0x80
_SHARE_READ_WRITE, _SHARE_DELETE = 0x3, 0x4
_OPEN_EXISTING, _OPEN_REPARSE_POINT = 3, 0x00200000
_DISPOSITION_EX = 21
_DELETE_POSIX_IGNORE_READONLY = 0x1 | 0x2 | 0x10


class _FileInfo(ctypes.Structure):  # BY_HANDLE_FILE_INFORMATION
    _fields_ = [
        ("attributes", wintypes.DWORD),
        ("times", wintypes.FILETIME * 3),
        ("volume", wintypes.DWORD),
        ("size_high", wintypes.DWORD),
        ("size_low", wintypes.DWORD),
        ("links", wintypes.DWORD),
        ("index_high", wintypes.DWORD),
        ("index_low", wintypes.DWORD),
    ]


def unlink_name(link: Path, original: Path) -> bool:
    """Remove the name `link`, only if `original` is another name of the same file.

    Checked and deleted through one handle, while a second handle keeps `original`
    from being deleted, so nothing can change between the check and the removal.
    The read-only attribute belongs to the file and not to a name, so it is
    ignored here rather than cleared, which would clear it on the vault object.
    """
    k32 = ctypes.WinDLL("kernel32", use_last_error=True)
    k32.CreateFileW.restype = wintypes.HANDLE
    k32.CreateFileW.argtypes = [
        wintypes.LPCWSTR, wintypes.DWORD, wintypes.DWORD, ctypes.c_void_p,
        wintypes.DWORD, wintypes.DWORD, wintypes.HANDLE,
    ]  # fmt: skip
    k32.CloseHandle.argtypes = [wintypes.HANDLE]
    k32.GetFileInformationByHandle.argtypes = [wintypes.HANDLE, ctypes.POINTER(_FileInfo)]
    k32.SetFileInformationByHandle.argtypes = [
        wintypes.HANDLE, ctypes.c_int, ctypes.c_void_p, wintypes.DWORD,
    ]  # fmt: skip

    if os.path.normcase(os.path.realpath(link)) == os.path.normcase(os.path.realpath(original)):
        return False
    handles, infos = [], []
    try:
        for path, access, share in (
            (original, _READ_ATTRIBUTES | 0x1, _SHARE_READ_WRITE),
            (link, _READ_ATTRIBUTES | _DELETE, _SHARE_READ_WRITE | _SHARE_DELETE),
        ):
            handle = k32.CreateFileW(
                _long(path), access, share, None, _OPEN_EXISTING, _OPEN_REPARSE_POINT, None
            )
            if handle == wintypes.HANDLE(-1).value:
                return False
            handles.append(handle)
            info = _FileInfo()
            if not k32.GetFileInformationByHandle(handle, ctypes.byref(info)):
                return False
            infos.append(info)
        first, second = ((i.volume, i.index_high, i.index_low) for i in infos)
        if first != second or infos[1].links < 2:
            return False
        flags = wintypes.DWORD(_DELETE_POSIX_IGNORE_READONLY)
        return bool(
            k32.SetFileInformationByHandle(
                handles[1], _DISPOSITION_EX, ctypes.byref(flags), ctypes.sizeof(flags)
            )
        )
    finally:
        for handle in handles:
            k32.CloseHandle(handle)


def _existing(root: Path) -> set[str]:
    """Every file below `root`, as casefolded relpaths."""
    base = _long(root)
    found = set()
    for folder, _, files in os.walk(base):
        below = os.path.relpath(folder, base).replace("\\", "/")
        found.update(f"{below}/{name}".casefold() for name in files)
    return found


# --- the pass ----------------------------------------------------------------


@dataclass
class Report:
    files: int = 0
    linked: int = 0
    removed: int = 0
    missing: list[str] = field(default_factory=list)  # no such object in the vault
    blocked: list[str] = field(default_factory=list)  # somebody else's file has the name
    left: list[str] = field(default_factory=list)  # stale, but not provably ours


def run(
    conn: sqlite3.Connection,
    ledger_path: Path,
    vault_root: Path,
    days_root: Path,
    *,
    dry_run: bool = False,
) -> Report:
    """Bring the tree in line with the catalog. Resumable and idempotent."""
    check_roots(days_root, vault_root)
    previous = recorded(ledger_path, days_root)
    wanted = plan(tiles(conn), previous)
    objects = dict(conn.execute("SELECT sha256, vault_relpath FROM file WHERE state = 'published'"))
    present = _existing(days_root)
    stale = {sha: rel for sha, rel in previous.items() if wanted.get(sha) != rel}
    owed = {
        sha: rel
        for sha, rel in wanted.items()
        if previous.get(sha) != rel or rel.casefold() not in present
    }
    report = Report(files=len(wanted))
    if dry_run:
        report.linked, report.removed = len(owed), len(stale)
        return report

    ledger = open_ledger(ledger_path)
    key = str(days_root)
    try:
        for batch in itertools.batched(stale.items(), COMMIT_EVERY):
            ledger.execute("BEGIN")
            for sha, rel in batch:
                _drop(days_root, vault_root, rel, objects.get(sha), present, report)
                ledger.execute("DELETE FROM link WHERE root = ? AND sha256 = ?", (key, sha))
            ledger.execute("COMMIT")
        for batch in itertools.batched(owed.items(), COMMIT_EVERY):
            ledger.execute("BEGIN")
            for sha, rel in batch:
                if _link(days_root, vault_root, rel, sha, objects.get(sha), report):
                    now = datetime.now(UTC).isoformat(timespec="seconds")
                    ledger.execute(
                        "INSERT OR REPLACE INTO link VALUES (?, ?, ?, ?)", (key, sha, rel, now)
                    )
            ledger.execute("COMMIT")
            print(f"  {report.linked:,}/{len(owed):,} linked", flush=True)
    finally:
        ledger.close()
    return report


def _drop(days_root, vault_root, rel, vault_relpath, present, report: Report) -> None:
    if rel.casefold() not in present:
        return  # already gone
    link = days_root / rel
    try:
        original = resolve(vault_relpath or "", vault_root, vault_root)
    except RevealRefused:
        report.left.append(rel)
        return
    if not unlink_name(link, original):
        report.left.append(rel)
        return
    report.removed += 1
    for folder in link.parents:
        if folder == days_root:
            break
        try:
            os.rmdir(_long(folder))  # only ever succeeds on an empty folder
        except OSError:
            break


def _link(days_root, vault_root, rel, sha, vault_relpath, report: Report) -> bool:
    try:
        original = resolve(vault_relpath or "", vault_root, vault_root)
    except RevealRefused:
        report.missing.append(sha)
        return False
    link = _long(days_root / rel)
    os.makedirs(os.path.dirname(link), exist_ok=True)
    try:
        os.link(original, link)  # fails rather than replacing
    except FileExistsError:
        # Left by an interrupted run, or not ours at all.
        if not os.path.samefile(original, link):
            report.blocked.append(rel)
            return False
    report.linked += 1
    return True


# --- for the website ---------------------------------------------------------


def day_links(objects: list[Path], days_root: Path | None, ledger_path: Path) -> list[Path] | None:
    """The day-folder names of these vault objects, or None to use the objects.

    None unless every one of them is linked, still the same file, and in one
    folder, since one Explorer window can only select inside one folder.
    """
    if days_root is None or not objects:
        return None
    try:
        names = recorded(ledger_path, days_root)
        found = []
        for target in objects:  # a vault object is named by its sha256
            link = resolve(names[target.stem], days_root, days_root)
            if not os.path.samefile(link, target):
                return None
            found.append(link)
    except (KeyError, OSError, RevealRefused, sqlite3.Error):
        return None
    return found if len({link.parent for link in found}) == 1 else None


def pairs(conn: sqlite3.Connection, ledger_path: Path, days_root: Path) -> Iterator[tuple[str, str]]:
    """(vault relpath, day relpath) for the whole tree, both `/`-separated."""
    objects = dict(conn.execute("SELECT sha256, vault_relpath FROM file WHERE state = 'published'"))
    for sha, rel in plan(tiles(conn), recorded(ledger_path, days_root)).items():
        if objects.get(sha):
            yield objects[sha].replace("\\", "/"), rel


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python -m photolib.days", description=__doc__.split("\n")[0])
    parser.add_argument("--dry-run", action="store_true", help="say what would change; write nothing")
    args = parser.parse_args(argv)
    sys.stdout.reconfigure(errors="backslashreplace")

    config = load()
    conn = db.connect(read_only=True)
    try:
        report = run(
            conn,
            config.catalog_db.parent / LEDGER,
            config.vault_root,
            config.days_root,
            dry_run=args.dry_run,
        )
    except DaysRefused as exc:
        print(f"Refused: {exc}", file=sys.stderr)
        return 2
    finally:
        conn.close()

    if args.dry_run:
        print(
            f"{report.files:,} files belong under {config.days_root}: {report.linked:,} links to"
            f" make, {report.removed:,} to remove. Nothing was written."
        )
        return 0
    print(f"{config.days_root}: {report.files:,} files, {report.linked:,} linked, {report.removed:,} removed.")
    for label, entries in (
        ("missing from the vault", report.missing),
        ("name taken by another file, left alone", report.blocked),
        ("no longer wanted but not provably ours, left alone", report.left),
    ):
        for entry in entries:
            print(f"  {label}: {entry}")
    return 1 if report.missing or report.blocked else 0


if __name__ == "__main__":
    sys.exit(main())
