"""Puts the gallery on the owner's server, encrypted, for `photolib.hosted` to show.

    python -m photolib.publish             make and send what is missing
    python -m photolib.publish --dry-run   say how much that is
    python -m photolib.publish password    choose the password, which signs everybody out
    python -m photolib.publish site        set the server up to run the releases of `main`

What goes: every gallery photograph as AVIF at four sizes, made from its 1536px preview by
`photolib.webpics`, and a small catalogue. What does not: an original, a path, a place, or
anything of a photograph that was triaged out. One triaged out later is taken off the server
by the next run.

Each file is encrypted here (`photolib.sealed`) before it is sent, and kept beside the
catalog in `hosted`, so a run makes only what is new. `hosted/key` is the library key. If it
is lost, or somebody else may have it, delete `hosted` here and `data` on the server, and
publish again. A new password alone does not shut out a person who has both the old one and
an old copy of the server's `key.json`, since it locks the same key.
"""

from __future__ import annotations

import argparse
import ctypes
import io
import itertools
import os
import shutil
import sqlite3
import subprocess
import sys
import tarfile
import time
import zlib
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

from photolib import db, mix, sealed, webpics
from photolib.backup import Progress, _retry, _stamp
from photolib.backup_target import Item, SshTarget, TargetError, batches, open_target
from photolib.config import Config, hosted_root, load, substrate_path
from photolib.hosted import CATALOG_FILE, EDGES, KEY_FILE
from photolib.pipeline.store import place

WORKERS = 6
AHEAD = 4 * WORKERS  # photographs handed out at a time
BATCH_FILES, BATCH_BYTES = 4000, 1 << 28
PROGRESS_SECONDS = 30
SHORT = 16  # hex characters of a sha256 that name a photograph on the site
BELOW_NORMAL = 0x00004000

REPO_ROOT = Path(__file__).resolve().parent.parent
DEPLOY = REPO_ROOT / "deploy" / "hosted"


class PublishRefused(RuntimeError):
    """Raised before anything is sent."""


# --- the catalogue -----------------------------------------------------------

# What `photolib.browse` reads and no more. A sha256 is cut to the characters the site calls
# a photograph by, which halves what a phone downloads to list them; a place is only whether
# there is one.
_NAMED = f"CASE WHEN {{0}} LIKE '%-alone' THEN substr({{0}}, 1, {SHORT}) || '-alone' ELSE substr({{0}}, 1, {SHORT}) END"
_TABLES = (
    (
        "file (sha256 TEXT PRIMARY KEY, size INTEGER, ext TEXT, kind TEXT, width INTEGER, height INTEGER,"
        " taken_src TEXT, camera TEXT, lens TEXT, gps_lat INTEGER, gps_lon INTEGER, thumbhash BLOB, quality TEXT)",
        f"SELECT substr(sha256, 1, {SHORT}), size, ext, kind, width, height, taken_src, camera, lens,"
        " CASE WHEN gps_lat IS NULL THEN NULL ELSE 0 END, CASE WHEN gps_lon IS NULL THEN NULL ELSE 0 END,"
        " thumbhash, CASE WHEN quality IS NULL THEN NULL ELSE json_object("
        "'sharpness', json_extract(quality, '$.sharpness'),"
        " 'resolution_class', json_extract(quality, '$.resolution_class')) END"
        " FROM file WHERE sha256 IN (SELECT rep_sha256 FROM photo)",
    ),
    (
        "photo (id INTEGER PRIMARY KEY, rep_sha256 TEXT, sort_key TEXT)",
        f"SELECT id, substr(rep_sha256, 1, {SHORT}), sort_key FROM photo",
    ),
    ("photo_member (photo_id INTEGER)", "SELECT photo_id FROM photo_member"),
    (
        "near_dup (sha256 TEXT PRIMARY KEY)",
        f"SELECT substr(sha256, 1, {SHORT}) FROM near_dup WHERE sha256 IN (SELECT rep_sha256 FROM photo)",
    ),
    (
        "stack (level TEXT, sha256 TEXT, stack TEXT, score REAL, PRIMARY KEY (level, sha256)) WITHOUT ROWID",
        f"SELECT level, substr(sha256, 1, {SHORT}), {_NAMED.format('stack')}, score FROM stack"
        " WHERE sha256 IN (SELECT rep_sha256 FROM photo)",
    ),
    (
        "best (sha256 TEXT PRIMARY KEY, score REAL) WITHOUT ROWID",
        f"SELECT substr(sha256, 1, {SHORT}), score FROM best WHERE sha256 IN (SELECT rep_sha256 FROM photo)",
    ),
    (
        f"style (sha256 TEXT PRIMARY KEY, {' REAL, '.join(mix.COLUMNS)} REAL) WITHOUT ROWID",
        f"SELECT substr(sha256, 1, {SHORT}), {', '.join(mix.COLUMNS)} FROM style"
        " WHERE sha256 IN (SELECT rep_sha256 FROM photo)",
    ),
    (
        "people (sha256 TEXT PRIMARY KEY, subjects INTEGER) WITHOUT ROWID",
        f"SELECT substr(sha256, 1, {SHORT}), subjects FROM people WHERE sha256 IN (SELECT rep_sha256 FROM photo)",
    ),
    (
        "origin (sha256 TEXT, root TEXT)",
        f"SELECT DISTINCT substr(sha256, 1, {SHORT}), root FROM origin"
        " WHERE sha256 IN (SELECT rep_sha256 FROM photo)",
    ),
    (
        "stack_fix (sha256 TEXT PRIMARY KEY, stack TEXT) WITHOUT ROWID",
        f"SELECT substr(sha256, 1, {SHORT}), {_NAMED.format('stack')} FROM state.stack_fix"
        " WHERE sha256 IN (SELECT rep_sha256 FROM photo)",
    ),
    (
        "stack_cover (sha256 TEXT PRIMARY KEY, stack TEXT) WITHOUT ROWID",
        f"SELECT substr(sha256, 1, {SHORT}), NULL FROM state.stack_cover"
        " WHERE sha256 IN (SELECT rep_sha256 FROM photo)",
    ),
)
_INDEXES = (
    "CREATE INDEX photo_sort ON photo(sort_key DESC, id DESC)",
    "CREATE INDEX photo_member_photo ON photo_member(photo_id)",
    "CREATE INDEX origin_sha ON origin(sha256)",
    "CREATE INDEX people_count ON people(sha256, subjects)",
)


def catalogue(conn: sqlite3.Connection) -> bytes:
    """The site's database, as a file's bytes."""
    out = sqlite3.connect(":memory:", isolation_level=None)
    try:
        conn.execute("BEGIN")  # one moment of the library, whatever is being written to it
        try:
            for table, select in _TABLES:
                out.execute(f"CREATE TABLE {table}")
                rows = conn.execute(select)
                marks = ", ".join("?" * len(rows.description))
                # A plain INSERT: two photographs with one short name stop the run here.
                out.execute("BEGIN")
                out.executemany(f"INSERT INTO {table.split(' ')[0]} VALUES ({marks})", rows)
                out.execute("COMMIT")
        finally:
            conn.execute("ROLLBACK")
        for index in _INDEXES:
            out.execute(index)
        return out.serialize()
    finally:
        out.close()


def gallery(conn: sqlite3.Connection) -> list[str]:
    """The photographs that are shown, newest first."""
    rows = conn.execute("SELECT rep_sha256 FROM photo ORDER BY sort_key DESC, id DESC")
    return list(dict.fromkeys(sha for (sha,) in rows))


# --- the pictures ------------------------------------------------------------


def library_key(root: Path, *, make: bool = False) -> bytes:
    path = root / "key"
    if not path.exists() and make:
        root.mkdir(parents=True, exist_ok=True)
        if any(root.glob("p/*")):
            raise PublishRefused(f"{root} holds pictures but no key; delete it and start again")
        with path.open("xb") as handle:
            handle.write(sealed.new_key())
    try:
        key = path.read_bytes()
    except FileNotFoundError:
        raise PublishRefused("nothing has been published yet; run `python -m photolib.publish`") from None
    if len(key) != sealed.KEY_BYTES:
        raise PublishRefused(f"{path} is damaged")
    return key


def _make(source: Path, key: bytes, names: dict[int, str], root: Path) -> str | None:
    """One photograph's pictures, encrypted and in place. In a worker; returns what went wrong."""
    try:
        for edge, picture in webpics.encode(source.read_bytes()).items():
            place(root / names[edge], sealed.seal(key, names[edge], picture))
    except Exception as exc:  # one bad preview does not end the run
        return f"{type(exc).__name__}: {exc}"
    return None


def make(config: Config, key: bytes, wanted: dict[str, dict[int, str]], held: set[str]) -> list[str]:
    """Encode what `held` lacks. Returns the problems. Resumable: a picture there is done."""
    root = hosted_root(config.catalog_db)
    owed = [sha for sha, names in wanted.items() if not held.issuperset(names.values())]
    problems: list[str] = []
    if not owed:
        return problems
    done = 0
    started = announced = time.monotonic()
    with ProcessPoolExecutor(WORKERS) as pool:
        for batch in itertools.batched(owed, AHEAD):
            jobs = {
                pool.submit(_make, substrate_path(config.substrate_root, sha), key, wanted[sha], root): sha
                for sha in batch
            }
            for job in as_completed(jobs):
                done += 1
                if error := job.result():
                    problems.append(f"{jobs[job]}  {error}")
            now = time.monotonic()
            if now - announced >= PROGRESS_SECONDS:
                announced = now
                left = (len(owed) - done) * (now - started) / done / 60
                print(f"  made {done:,}/{len(owed):,} photographs, ~{left:,.0f} min left", flush=True)
    return problems


def _held(root: Path) -> set[str]:
    return {
        f"p/{path.parent.name}/{path.name}"
        for path in (root / "p").glob("??/*")
        if path.suffix != ".part"
    }


# --- sending -----------------------------------------------------------------


def run(config: Config, target=None, *, dry_run: bool = False, sleep=time.sleep) -> list[str]:
    """Make the server hold exactly the gallery. Returns the problems."""
    root = hosted_root(config.catalog_db)
    target = target or open_target(config.hosted_target)
    key = library_key(root, make=not dry_run)
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    try:
        shas = gallery(conn)
        database = catalogue(conn)
    finally:
        conn.close()
    if not shas:
        raise PublishRefused("the gallery is empty, which would empty the site")
    wanted = {
        sha: {edge: sealed.picture_name(key, sha[:SHORT], edge) for edge in EDGES} for sha in shas
    }
    held = _held(root)
    if dry_run:
        owed = sum(not held.issuperset(names.values()) for names in wanted.values())
        print(f"{len(shas):,} photographs, {owed:,} to encode. Nothing was made or sent.")
        return []

    problems = make(config, key, wanted, held)
    held = _held(root)
    names = {name for every in wanted.values() for name in every.values()}

    target.init()
    target.clean()
    remote = target.list()
    owed = [
        Item(name, path, path.stat().st_size)
        for name in sorted(names & held)
        if remote.get(name) != (path := root / name).stat().st_size
    ]
    # `put` never replaces, and a picture is only ever sent whole, so one of another size
    # was made with another encoder: it goes, and is sent again.
    target.prune(item.rel for item in owed if item.rel in remote)
    stamp = _stamp()
    progress = Progress("sent", len(owed), sum(item.size for item in owed))
    for n, batch in enumerate(batches(owed, BATCH_FILES, BATCH_BYTES)):

        def put(batch=batch, name=f"checksums/{stamp}-{n:05}.sha256") -> None:
            progress.restart_batch()
            target.put(batch, name, progress.add)

        _retry(put, sleep)
        progress.settle(len(batch), sum(item.size for item in batch))
    if owed:
        progress.show()
    # The pictures first: a catalogue never names one that is not there.
    blob = sealed.seal(key, CATALOG_FILE, zlib.compress(database, 9))
    _retry(lambda: target.publish(CATALOG_FILE, blob), sleep)
    # And only now what it no longer names, there and here.
    gone = [rel for rel in remote if rel.startswith("p/") and rel not in names]
    target.prune(gone)
    for name in held - names:
        (root / name).unlink(missing_ok=True)
    print(
        f"{target}: {len(shas):,} photographs, {len(owed):,} pictures sent, {len(gone):,} taken off.",
        flush=True,
    )
    if KEY_FILE not in remote:
        print("No password yet: `python -m photolib.publish password` sets one.", flush=True)
    return problems


def set_password(config: Config, password: str, target=None) -> None:
    """Everybody is signed out: a session belongs to the `key.json` it was made with."""
    key = library_key(hosted_root(config.catalog_db))
    target = target or open_target(config.hosted_target)
    target.init()
    target.publish(KEY_FILE, sealed.lock(key, password))


def _read_seen(prompt: str) -> str:
    """A line that shows as it is typed and is wiped off the screen once it is entered."""
    os.system("")  # has a Windows console obey what is printed below
    typed = input(prompt)
    rows = (len(prompt) + len(typed)) // shutil.get_terminal_size().columns + 1
    print(f"\x1b[{rows}A\x1b[J", end="", flush=True)
    return typed


def _ask_password(config: Config) -> None:
    print(
        f"At least {sealed.MIN_PASSWORD} characters. Four or five random words are strong and easy\n"
        "to type on a phone. It shows while you type, and is wiped off the screen when you press Enter."
    )
    password = _read_seen("New password: ")
    if len(password) < sealed.MIN_PASSWORD:
        raise PublishRefused("that is too short; nothing was changed")
    set_password(config, password)
    print("The password is set. Anybody who was signed in has been signed out.")
    print("If the old one was found out, see the end of `python -m photolib.publish --help` as well.")


# --- the site itself ---------------------------------------------------------

# `app` is the server's copy of deploy/hosted. cron's line is replaced, not added again.
_SITE = r"""
command -v crontab >/dev/null || { echo "the server has no cron" >&2; exit 1; }
new=$1/app.new
rm -rf -- "$new"
mkdir -p "$new" "$1/data" "$1/sessions" "$1/out"
chmod 700 "$1" "$1/data" "$1/sessions" "$1/out"
tar -xf - -C "$new" --no-same-owner
[ -f "$new/.complete" ] || { echo "the transfer was cut short" >&2; exit 1; }
rm -rf -- "$1/app.old"
[ ! -e "$1/app" ] || mv -- "$1/app" "$1/app.old"
mv -- "$new" "$1/app"
sh "$1/app/update.sh" now 1>&2
{
    crontab -l 2>/dev/null | grep -vF "$1/app/update.sh" || true
    echo "*/2 * * * * sh $1/app/update.sh 2>&1 | logger -t gallery-update"
} | crontab -
"""


def site_files() -> list[tuple[str, Path]]:
    return [(name, DEPLOY / name) for name in ("compose.yml", "update.sh")]


def send_site(config: Config) -> None:
    """How the server runs the site and fetches its releases, beside the `data` the pictures go to."""
    host, _, root = config.hosted_target.partition(":")
    if not root.endswith("/data"):
        raise PublishRefused("hosted_target has to end in /data")

    def feed(stdin) -> None:
        with tarfile.open(fileobj=stdin, mode="w|", format=tarfile.GNU_FORMAT) as tar:
            for name, path in site_files():
                info = tarfile.TarInfo(name)
                data = path.read_bytes()
                info.size, info.mode = len(data), 0o644
                tar.addfile(info, io.BytesIO(data))
            tar.addfile(tarfile.TarInfo(".complete"))

    SshTarget(host, root.removesuffix("/data"))._run(_SITE, feed=feed)
    print("The site is running the last release of main, and will fetch the next one itself.")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="python -m photolib.publish",
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    parser.add_argument("what", nargs="?", choices=("pictures", "password", "site"), default="pictures")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args(argv)
    config = load()
    try:
        if args.what == "password":
            _ask_password(config)
            return 0
        if args.what == "site":
            send_site(config)
            return 0
        problems = run(config, dry_run=args.dry_run)
    except (PublishRefused, TargetError, OSError, ValueError, sqlite3.Error) as exc:
        print(f"Stopped: {exc}", file=sys.stderr)
        return 2
    except KeyboardInterrupt:
        print("\nStopped. What was made and sent is kept; the same command carries on.", file=sys.stderr)
        return 130
    for problem in problems[:20]:
        print(f"  {problem}")
    if len(problems) > 20:
        print(f"  and {len(problems) - 20:,} more")
    return 1 if problems else 0


if __name__ == "__main__":
    # -1 is this process, and its workers take after it.
    ctypes.windll.kernel32.SetPriorityClass(ctypes.c_void_p(-1), BELOW_NORMAL)
    sys.exit(main())
