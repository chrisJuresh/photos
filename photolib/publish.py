"""Puts the gallery on the owner's server, encrypted, for `photolib.hosted` to show.

    python -m photolib.publish             make and send what is missing
    python -m photolib.publish --dry-run   say how much that is
    python -m photolib.publish password    choose the password, which signs everybody out
    python -m photolib.publish site        set the server up to run the releases of `main`
    python -m photolib.publish app         the Android app, built if it is not yet, for the owner to update to

What goes: every gallery photograph as AVIF at four sizes, made from its 1536px preview by
`photolib.webpics`, a small picture of each face in them, a small catalogue, and then each photograph
at its own size, to zoom into, made from its original by `photolib.fullsize`. The catalogue has the names
of the people and pets the owner named, whose each face is, where in its photograph and roughly how
sure that is, for the People page. What does not go: an original, a path, a place, what a face is recognised by, or anything of a
photograph that was triaged out. One triaged out later is taken off the server by the next run.
Last, the front page of chrisj.uk is brought up to date with it (`update_landing`).

Each file is encrypted here (`photolib.sealed`) before it is sent, and kept beside the
catalog in `hosted`, or in `full_root`, so a run makes only what is new. Those at their own size
need the vault's disk: a run without it leaves them for the next. `hosted/key` is the library key. If it
is lost, or somebody else may have it, delete `hosted` here and `data` on the server, and
publish again, which makes those in `full_root` again too. A new password alone does not shut out a person who has both the old one and
an old copy of the server's `key.json`, since it locks the same key.
"""

from __future__ import annotations

import argparse
import ctypes
import hashlib
import io
import itertools
import json
import os
import shutil
import sqlite3
import subprocess
import sys
import tarfile
import time
import zlib
from concurrent.futures import ProcessPoolExecutor, as_completed
from concurrent.futures.process import BrokenProcessPool
from pathlib import Path

from cryptography.exceptions import InvalidTag

from photolib import answers, db, fullsize, mix, names, sealed, webpics
from photolib.backup import Progress, _retry, _stamp
from photolib.backup_target import Item, SshTarget, TargetError, batches, open_target
from photolib.config import Config, hosted_root, load, substrate_path
from photolib.fullsize import FULL, SHORT
from photolib.hosted import APP_FILE, CATALOG_FILE, CROP, EDGES, KEY_FILE
from photolib.pipeline.store import place

WORKERS = 6
AHEAD = 4 * WORKERS  # photographs handed out at a time
BATCH_FILES, BATCH_BYTES = 4000, 1 << 28
FULL_BATCH = 500  # photographs made at their own size before those are sent
FULL_BYTES = 1_300_000  # about what one is
SPARE_BYTES = 10 << 30  # left free on a disk they go to
PROGRESS_SECONDS = 30
BELOW_NORMAL = 0x00004000

REPO_ROOT = Path(__file__).resolve().parent.parent
DEPLOY = REPO_ROOT / "deploy" / "hosted"
ANDROID = REPO_ROOT / "android"


class PublishRefused(RuntimeError):
    """Raised before anything is sent."""


# --- the catalogue -----------------------------------------------------------

# What `photolib.browse` reads and no more. A sha256 is cut to the characters the site calls
# a photograph by, which halves what a phone downloads to list them; a place is only whether
# there is one.
_NAMED = f"CASE WHEN {{0}} LIKE '%-alone' THEN substr({{0}}, 1, {SHORT}) || '-alone' ELSE substr({{0}}, 1, {SHORT}) END"
# Only which of `names.level` a match is.
_SURE = (f"CASE WHEN w.sure >= {names.SURE} THEN {names.SURE} WHEN w.sure >= {names.LIKELY} THEN {names.LIKELY}"
         f" WHEN w.sure >= {names.UNSURE} THEN {names.UNSURE} WHEN w.sure IS NOT NULL THEN 0 END")
# The faces that go: whoever has a name or may be given one, but not who the owner said is nobody.
_FACES = f"""FROM main.face AS f LEFT JOIN ({names.WHOSE}) AS w ON w.id = f.id
WHERE f.sha256 IN (SELECT rep_sha256 FROM photo)
  AND (w.person IS NOT NULL OR f.friend = 1 OR f.animal IS NOT NULL OR f.grp IS NOT NULL
    OR EXISTS (SELECT 1 FROM state.face_not AS x WHERE x.sha256 = f.sha256 AND x.spot = f.spot))
  AND NOT EXISTS (SELECT 1 FROM state.face_said AS s
    WHERE s.sha256 = f.sha256 AND s.spot = f.spot AND s.person IS NULL)"""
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
    # Whose each face is, with the owner's answers already in it. `spot` is what an answer given there comes home by. `hosted.open_catalog`
    # makes `face` of this: a release from before it would take a table of that name for the library's
    # own, and fail.
    (
        "known (id INTEGER PRIMARY KEY, sha256 TEXT, spot INTEGER, person INTEGER, sure REAL, friend INTEGER,"
        " animal TEXT, grp INTEGER, clear REAL, shows REAL, crop TEXT, x REAL, y REAL, w REAL, h REAL)",
        f"SELECT f.id, substr(f.sha256, 1, {SHORT}), f.spot, w.person, {_SURE}, f.friend, f.animal, f.grp,"
        f" round(f.clear, 3), round({names.SHOWS}, 3), crop_name(f.crop),"
        f" round(f.x, 4), round(f.y, 4), round(f.w, 4), round(f.h, 4) {_FACES}",
    ),
    (
        "person (id INTEGER PRIMARY KEY, name TEXT)",
        f"SELECT id, name FROM state.person WHERE id IN (SELECT person FROM ({names.WHOSE})"
        " WHERE sha256 IN (SELECT rep_sha256 FROM photo))",
    ),
    (
        "face_no (sha256 TEXT, spot INTEGER, person INTEGER, created_at TEXT)",
        f"SELECT substr(sha256, 1, {SHORT}), spot, person, created_at FROM state.face_not"
        " WHERE sha256 IN (SELECT rep_sha256 FROM photo)",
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
    conn.create_function("crop_name", 1, crop_name, deterministic=True)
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
            out.execute("CREATE TABLE brought (entry TEXT PRIMARY KEY) WITHOUT ROWID")
            out.executemany("INSERT INTO brought VALUES (?)", [(one,) for one in answers.brought(conn)])
            out.execute(names.JOINED)
            out.executemany("INSERT INTO person_joined VALUES (?, ?)", answers.joined(conn))
        finally:
            conn.execute("ROLLBACK")
        for index in _INDEXES:
            out.execute(index)
        return out.serialize()
    finally:
        out.close()


def crop_name(crop: bytes) -> str | None:
    """A face's picture goes by what is in it, so that one made again is sent again."""
    return hashlib.sha256(crop).hexdigest()[:SHORT] if crop else None


def crops(conn: sqlite3.Connection, key: bytes, root: Path, *, make: bool) -> tuple[set[str], int]:
    """What the pictures of the faces in the catalogue are called, and how many of them were not here.
    `make` has them made: they are in the library as they are, so it takes only the encrypting."""
    named, new, held = set(), 0, _held(root)
    for (crop,) in conn.execute(f"SELECT f.crop {_FACES}"):
        if not crop or (name := sealed.picture_name(key, crop_name(crop), CROP)) in named:
            continue
        named.add(name)
        if name not in held:
            new += 1
            if make:
                place(root / name, sealed.seal(key, name, bytes(crop)))
    return named, new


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


def _make_full(source: Path, key: bytes, name: str, root: Path) -> str | None:
    """The same for one at its own size."""
    try:
        place(root / name, sealed.seal(key, name, fullsize.encode(source)))
    except Exception as exc:
        return f"at its own size: {type(exc).__name__}: {exc}"
    return None


def make(work, owed: dict[str, tuple]) -> list[str]:
    """`work` for each photograph owed, with what it is given for it. Returns the problems.
    Resumable: a picture that is there is done."""
    problems: list[str] = []
    if not owed:
        return problems
    done = 0
    started = announced = time.monotonic()
    try:
        with ProcessPoolExecutor(WORKERS) as pool:
            for batch in itertools.batched(owed.items(), AHEAD):
                jobs = {pool.submit(work, *given): sha for sha, given in batch}
                for job in as_completed(jobs):
                    done += 1
                    if error := job.result():
                        problems.append(f"{jobs[job]}  {error}")
                now = time.monotonic()
                if now - announced >= PROGRESS_SECONDS:
                    announced = now
                    left = (len(owed) - done) * (now - started) / done / 60
                    print(f"  made {done:,}/{len(owed):,} photographs, ~{left:,.0f} min left", flush=True)
    except BrokenProcessPool:  # a decoder took its process down, and with it whatever else was waiting
        problems.append(f"{len(owed) - done:,} photographs were not made: one of the next {AHEAD} stopped the encoder")
    return problems


def _held(root: Path) -> set[str]:
    return {
        f"p/{path.parent.name}/{path.name}"
        for path in (root / "p").glob("??/*")
        if path.suffix != ".part"
    }


# --- sending -----------------------------------------------------------------


def _send(target, root: Path, names: set[str], remote: dict[str, int], stamp: str, sleep) -> int:
    """Send those of `names` that the server lacks. Returns how many."""
    owed = [
        Item(name, path, path.stat().st_size)
        for name in sorted(names)
        if remote.get(name) != (path := root / name).stat().st_size
    ]
    # `put` never replaces, and a picture is only ever sent whole, so one of another size
    # was made with another encoder: it goes, and is sent again.
    target.prune(item.rel for item in owed if item.rel in remote)
    progress = Progress("sent", len(owed), sum(item.size for item in owed))
    for n, batch in enumerate(batches(owed, BATCH_FILES, BATCH_BYTES)):

        def put(batch=batch, name=f"checksums/{stamp}-{n:05}.sha256") -> None:
            progress.restart_batch()
            target.put(batch, name, progress.add)

        _retry(put, sleep)
        progress.settle(len(batch), sum(item.size for item in batch))
    if owed:
        progress.show()
    return len(owed)


def run(config: Config, target=None, *, dry_run: bool = False, sleep=time.sleep) -> list[str]:
    """Make the server hold exactly the gallery. Returns the problems."""
    root = hosted_root(config.catalog_db)
    target = target or open_target(config.hosted_target)
    key = library_key(root, make=not dry_run)
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    try:
        shas = gallery(conn)
        if not shas:
            raise PublishRefused("the gallery is empty, which would empty the site")
        database = catalogue(conn)
        faces, new_faces = crops(conn, key, root, make=not dry_run)
        originals = fullsize.sources(conn, larger_than=max(EDGES))
    finally:
        conn.close()
    wanted = {
        sha: {edge: sealed.picture_name(key, sha[:SHORT], edge) for edge in EDGES} for sha in shas
    }
    full = {sha: sealed.picture_name(key, sha[:SHORT], FULL) for sha in shas if sha in originals}
    held, full_held = _held(root), _held(config.full_root)
    owed = {
        sha: (substrate_path(config.substrate_root, sha), key, names, root)
        for sha, names in wanted.items()
        if not held.issuperset(names.values())
    }
    full_owed = {
        sha: (config.vault_root / originals[sha], key, name, config.full_root)
        for sha, name in full.items()
        if name not in full_held
    }
    if dry_run:
        print(
            f"{len(shas):,} photographs, {len(owed):,} to encode, and {len(full_owed):,} at their own size,"
            f" and {new_faces:,} faces."
            " Nothing was made or sent."
        )
        return []

    problems = make(_make, owed)
    held = _held(root)
    names = faces.union(name for every in wanted.values() for name in every.values())

    target.init()
    target.clean()
    remote = target.list()
    stamp = _stamp()
    sent = _send(target, root, names & held, remote, stamp, sleep)
    # The pictures first: a catalogue never names one that is not there.
    blob = sealed.seal(key, CATALOG_FILE, zlib.compress(database, 9))
    _retry(lambda: target.publish(CATALOG_FILE, blob), sleep)
    # And only now what it no longer names, there and here.
    kept = names.union(full.values())
    gone = [rel for rel in remote if rel.startswith("p/") and rel not in kept]
    target.prune(gone)
    for here, those in ((root, held), (config.full_root, full_held)):
        for name in those - kept:
            (here / name).unlink(missing_ok=True)
    print(
        f"{target}: {len(shas):,} photographs, {sent:,} pictures sent, {len(gone):,} taken off.",
        flush=True,
    )
    if _retry(lambda: send_app(config, target, make=False), sleep) is None:
        print(f"Version {app_file(config)[0]} of the app is not made yet: `python -m photolib.publish app`.", flush=True)
    if KEY_FILE not in remote:
        print("No password yet: `python -m photolib.publish password` sets one.", flush=True)

    # Last, because the first run takes hours over them and the site is whole without them.
    ready = full_held.intersection(full.values())
    sent = _send(target, config.full_root, ready, remote, f"{stamp}-full", sleep)
    if full_owed and (why := _cannot_make_full(config, target, len(full_owed))):
        print(f"{len(full_owed):,} wait to be made at their own size: {why}.", flush=True)
        full_owed = {}
    done = 0
    for n, some in enumerate(itertools.batched(full_owed.items(), FULL_BATCH)):
        problems += make(_make_full, dict(some))
        made = {full[sha] for sha, _ in some if (config.full_root / full[sha]).exists()}
        sent += _send(target, config.full_root, made, remote, f"{stamp}-full-{n:03}", sleep)
        done += len(some)
        print(f"  at their own size: {done:,}/{len(full_owed):,} photographs", flush=True)
    print(f"{target}: {sent:,} pictures sent at their own size.", flush=True)
    return problems


def update_landing(config: Config) -> None:
    """Has the front page of chrisj.uk, a project of its own, take up what the gallery has now. It
    decides for itself what may be shown there; whatever becomes of it, what was published stands."""
    python = config.landing_root / "private/venv/Scripts/python.exe"
    if not python.exists():
        return
    print("Bringing chrisj.uk up to date.", flush=True)
    try:
        subprocess.run([python, "-W", "ignore", "pipeline/sync.py"], cwd=config.landing_root, check=True)
    except (OSError, subprocess.CalledProcessError) as exc:
        print(f"chrisj.uk was not brought up to date, and the next publish tries again: {exc}", flush=True)


def _cannot_make_full(config: Config, target, count: int) -> str | None:
    if not config.vault_root.is_dir():
        return f"{config.vault_root} is not there"
    config.full_root.mkdir(parents=True, exist_ok=True)
    needed = count * FULL_BYTES + SPARE_BYTES
    for name, free in ((config.full_root, shutil.disk_usage(config.full_root).free), (target, target.free())):
        if free < needed:
            return f"{name} has {free / 1e9:,.0f} GB free and they need {needed / 1e9:,.0f}"
    return None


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
        "to type on a phone. Not one you gave to an account: it would go on opening that account and nothing\n"
        "else. It shows while you type, and is wiped off the screen when you press Enter."
    )
    password = _read_seen("New password: ")
    if len(password) < sealed.MIN_PASSWORD:
        raise PublishRefused("that is too short; nothing was changed")
    set_password(config, password)
    print("The password is set. Anybody who was signed in has been signed out.")
    print("If the old one was found out, see the end of `python -m photolib.publish --help` as well.")


# --- the Android app ---------------------------------------------------------


def app_file(config: Config) -> tuple[int, Path, bool]:
    """The version of the app that this checkout has the source of, where it is once it was signed, and whether it was,
    of that source: another branch may have had a version by the same number."""
    made = json.loads((ANDROID / "made.json").read_text("utf-8"))
    path = hosted_root(config.catalog_db).parent / "android" / f"photos-{made['version']}.apk"
    of = path.with_suffix(".parts")
    return made["version"], path, path.exists() and of.exists() and of.read_text("utf-8") == made["parts"]


def send_app(config: Config, target=None, *, make: bool = True) -> int | None:
    """The version that is on the site then, which the phones that have an earlier one offer to install. It is in front of
    the file. None is that this checkout's was never signed, which `make` has done now."""
    key = library_key(hosted_root(config.catalog_db))
    version, path, signed = app_file(config)
    if not signed:
        if not make:
            return None
        if subprocess.run([sys.executable, ANDROID / "build.py"], check=False).returncode or not app_file(config)[2]:
            raise PublishRefused("the app was not built")
    target = target or open_target(config.hosted_target)
    target.init()
    there = 0
    if APP_FILE in target.list():
        try:
            there = int.from_bytes(sealed.unseal(key, APP_FILE, target.read(APP_FILE))[:4], "big")
        except (InvalidTag, ValueError):
            pass  # no phone can have it either
    if there >= version:  # an older checkout than the one that sent it
        return there
    target.publish(APP_FILE, sealed.seal(key, APP_FILE, version.to_bytes(4, "big") + path.read_bytes()))
    return version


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
    parser.add_argument("what", nargs="?", choices=("pictures", "password", "site", "app"), default="pictures")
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
        if args.what == "app":
            print(f"Version {send_app(config)} of the app is on the site. Phones that have an earlier one offer it in their menu.")
            return 0
        problems = run(config, dry_run=args.dry_run)
        if not args.dry_run:
            update_landing(config)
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
