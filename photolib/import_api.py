"""`/api/import/*`: the website's half of adding photos.

Handlers read the catalog, write keep/discard choices to `state.sqlite3`, or start
`photolib.pipeline.importer`, which does the work and records how far it has got in
`import_batch`. No handler opens a photograph, and none writes the catalog.
"""

from __future__ import annotations

import base64
import collections
import ctypes
import json
import os
import re
import shutil
import sqlite3
import string
import subprocess
import sys
import threading
from collections.abc import Callable
from datetime import UTC, datetime
from pathlib import Path

from photolib import migrate
from photolib.config import import_root, substrate_path, thumb_path
from photolib.rebuild import REPO_ROOT

SCHEMA = 17
MAX_BODY = 512 * 1024
MAX_PATH_CHARS = 1000
PICTURE = re.compile(r"^/api/import/(t|p)/([0-9a-f]{64})\.webp$")
SHA = re.compile(r"^[0-9a-f]{64}$")
CHOICES = ("keep", "discard")
PICK_SECONDS = 600
STOPPED = 2  # the importer's exit code when its last line says why, for the owner
DRIVE_REMOVABLE = 2


class Refused(ValueError):
    """What the owner is told, in words, and the status it goes with."""

    def __init__(self, why: str, status: int = 400) -> None:
        super().__init__(why)
        self.status = status


# --- the job -----------------------------------------------------------------


def _spawn(args: list[str]) -> subprocess.Popen:
    """The importer, told which process to stop with."""
    return subprocess.Popen(  # noqa: S603
        [sys.executable, "-X", "utf8", "-m", "photolib.pipeline.importer", *args,
         "--server", str(os.getpid())],
        cwd=REPO_ROOT,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        encoding="utf-8",
        errors="replace",
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )


class ImportJob:
    """The one importer process this server will run at a time.

    `permitted` keeps it off a server started on other databases than the configured
    ones, which the importer reads for itself. `after` runs when a job ends well.
    """

    def __init__(
        self,
        *,
        permitted: Callable[[], bool],
        after: Callable[[], None] = lambda: None,
        spawn: Callable[[list[str]], subprocess.Popen] = _spawn,
    ) -> None:
        self._permitted, self._after, self._spawn = permitted, after, spawn
        self._lock = threading.Lock()
        self._process: subprocess.Popen | None = None
        self.action: str | None = None  # while one is running
        self.error: str | None = None  # why the last one stopped, in words

    def start(self, *args: str) -> None:
        with self._lock:
            if self.action:
                raise Refused("Something is already running.", 409)
            if not self._permitted():
                raise Refused("This server is not showing the configured library.", 409)
            try:
                self._process = self._spawn(list(args))
            except OSError as exc:
                raise Refused("The import could not be started.", 500) from exc
            self.action, self.error = args[0], None
        threading.Thread(target=self._watch, args=(self._process,), daemon=True).start()

    def _watch(self, process: subprocess.Popen) -> None:
        said = collections.deque(maxlen=40)
        for line in process.stdout:
            said.append(line.rstrip())
        code = process.wait()
        if code == 0:
            self._after()
        with self._lock:
            self.action = None
            if code:
                self.error = self.error or (
                    said[-1] if code == STOPPED and said
                    else "The import stopped unexpectedly. Everything done so far is kept."
                )
        if code not in (0, STOPPED):
            print("\n".join(said), flush=True)  # a traceback, for the server's window

    def stop(self) -> None:
        with self._lock:
            if self.action:
                self.error = "Stopped. Everything done so far is kept."
                self._process.kill()


# --- choosing a source ----------------------------------------------------------


def drives() -> list[dict]:
    """Every removable drive with something in it: cards, sticks, cameras as disks."""
    kernel32 = ctypes.windll.kernel32
    found = []
    mask = kernel32.GetLogicalDrives()
    for bit, letter in enumerate(string.ascii_uppercase):
        root = f"{letter}:\\"
        if not mask >> bit & 1 or kernel32.GetDriveTypeW(root) != DRIVE_REMOVABLE:
            continue
        label = ctypes.create_unicode_buffer(261)
        if not kernel32.GetVolumeInformationW(root, label, 261, None, None, None, None, 0):
            continue  # a reader with no card in it
        try:
            usage = shutil.disk_usage(root)
        except OSError:
            continue
        found.append({"path": root, "label": label.value, "used": usage.used, "size": usage.total})
    return found


_picking = threading.Lock()


def pick(run: Callable = subprocess.run) -> str | None:
    """Show the folder dialog on this machine. None if it was cancelled."""
    if not _picking.acquire(blocking=False):
        raise Refused("The folder window is already open.", 409)
    try:
        done = run(
            [sys.executable, "-m", "photolib.pick_folder"],
            cwd=REPO_ROOT, capture_output=True, timeout=PICK_SECONDS, stdin=subprocess.DEVNULL,
            encoding="utf-8", creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
    except subprocess.TimeoutExpired:
        return None
    finally:
        _picking.release()
    if done.returncode:
        raise Refused("The folder window could not be opened. Type the path instead.", 500)
    chosen = done.stdout.strip()
    return str(Path(chosen)) if chosen else None


def check_source(value: object, roots) -> str:
    """A folder that may be scanned, or a refusal. `Copy as path` leaves quotes on."""
    if not isinstance(value, str) or len(value) > MAX_PATH_CHARS or "\0" in value:
        raise Refused("That is not a folder.")
    text = value.strip().strip('"').strip()
    if not text:
        raise Refused("Choose a folder first.")
    if re.fullmatch(r"[A-Za-z]:", text):
        text += "\\"
    source = Path(text)
    if not source.is_absolute():
        raise Refused("Give the whole path, starting with a drive letter.")
    if not source.is_dir():
        raise Refused("There is no folder there.")
    source = source.resolve()
    own = (roots.vault_root, roots.thumb_root, roots.substrate_root, roots.catalog_db.parent)
    for root in own:
        root = root.resolve()
        if source == root or root in source.parents or source in root.parents:
            raise Refused("The library itself is in there. Choose the folder the new photos are in.")
    return str(source)


# --- reading ----------------------------------------------------------------------


def _batch(conn: sqlite3.Connection) -> tuple | None:
    return conn.execute(
        "SELECT id, source, created_at, phase, progress, summary FROM import_batch "
        "WHERE phase <> 'dropped' ORDER BY id DESC LIMIT 1"
    ).fetchone()


def status(conn: sqlite3.Connection, job: ImportJob) -> dict:
    """The newest batch, and whether anything is working on it."""
    if migrate.version(conn) < SCHEMA:
        return {"ready": False}
    # The job first: read the other way round, one that ends in between looks interrupted.
    payload = {"ready": True, "running": job.action, "error": job.error, "batch": None}
    row = _batch(conn)
    if row:
        batch, source, created_at, phase, progress, summary = row
        files, size, counts = 0, 0, {}
        for state, count, total in conn.execute(
            "SELECT status, count(*), sum(size) FROM import_item WHERE batch = ? GROUP BY status",
            (batch,),
        ):
            counts[state or "waiting"] = count
            files, size = files + count, size + total
        payload["batch"] = {
            "id": batch, "source": source, "created_at": created_at, "phase": phase,
            "progress": json.loads(progress) if progress else None,
            "summary": json.loads(summary) if summary else None,
            "files": files, "bytes": size, "counts": counts,
        }
    return payload


def shots(conn: sqlite3.Connection) -> dict:
    """Everything there is to decide on, in the order it was taken."""
    row = _batch(conn)
    if row is None or row[3] != "review":
        raise Refused("There is nothing to review.", 409)
    names: dict[str, list[tuple]] = {}
    for shot, path, size, state in conn.execute(
        "SELECT f.shot, i.path, i.size, i.status FROM import_item AS i "
        "JOIN import_file AS f ON f.sha256 = i.sha256 "
        "WHERE i.batch = ? AND i.status IN ('new', 'turned_down') ORDER BY i.path", (row[0],)
    ):
        names.setdefault(shot, []).append((path, size, state))
    found = []
    for (
        sha256, kind, taken_at, taken_src, width, height, thumbhash, stack, score, hint,
        choice, twin, twin_w, twin_h, twin_taken,
    ) in conn.execute(
        "SELECT f.sha256, f.kind, f.taken_at, f.taken_src, f.width, f.height, f.thumbhash, "
        "f.stack, f.score, f.hint, c.choice, t.sha256, t.width, t.height, t.taken_at "
        "FROM import_file AS f LEFT JOIN state.import_choice AS c ON c.sha256 = f.sha256 "
        "LEFT JOIN file AS t ON t.sha256 = f.twin "
        "WHERE f.shot = f.sha256 ORDER BY coalesce(f.taken_at, '9'), f.sha256"
    ):
        files = names.get(sha256)
        if not files:
            continue  # it would not open, and is reported as that
        old = files[0][2] == "turned_down"
        found.append({
            "s": sha256, "k": kind, "t": taken_at, "w": width, "h": height,
            # An mtime is when the file was written, which may be a copy.
            "sure": bool(taken_src) and taken_src != "mtime",
            "th": base64.b64encode(thumbhash).decode("ascii") if thumbhash else None,
            "files": [os.path.basename(path) for path, _, _ in files],
            "folder": os.path.dirname(files[0][0]), "bytes": sum(size for _, size, _ in files),
            "g": stack or sha256, "score": score, "hint": hint, "old": old,
            "keep": (choice or ("discard" if old else "keep")) == "keep",
            "twin": twin and {"s": twin, "w": twin_w, "h": twin_h, "t": twin_taken},
        })
    return {"batch": row[0], "source": row[1], "shots": found}


def picture(conn: sqlite3.Connection, roots, tier: str, sha256: str) -> Path | None:
    """The preview of a file in the open batch, and of nothing else.

    A file turned down before may only have the thumbnail it was turned down with.
    """
    if not conn.execute("SELECT 1 FROM import_file WHERE sha256 = ?", (sha256,)).fetchone():
        return None
    staging = import_root(roots.catalog_db)
    options = [thumb_path(staging / "t", sha256), thumb_path(roots.thumb_root, sha256)]
    if tier == "p":
        options = [
            thumb_path(staging / "p", sha256), substrate_path(roots.substrate_root, sha256), *options
        ]
    return next((path for path in options if path.is_file()), None)


# --- deciding -----------------------------------------------------------------------


def choose(conn: sqlite3.Connection, writer: sqlite3.Connection, job: ImportJob, payload: dict) -> None:
    """`{"keep": [shot, ...], "discard": [shot, ...]}`. Every file of a shot goes with it."""
    row = _batch(conn)
    if job.action or row is None or row[3] != "review":
        raise Refused("There is nothing to review.", 409)
    now = datetime.now(UTC).isoformat(timespec="seconds")
    rows = []
    for choice in CHOICES:
        named = payload.get(choice, [])
        if not isinstance(named, list) or any(
            not isinstance(shot, str) or not SHA.match(shot) for shot in named
        ):
            raise Refused("That is not a list of photos.")
        for shot in named:
            members = conn.execute(
                "SELECT sha256 FROM import_file WHERE shot = ?", (shot,)
            ).fetchall()
            if not members:
                raise Refused("That photo is not in this import.", 404)
            rows += [(sha256, choice, now) for (sha256,) in members]
    writer.execute("BEGIN IMMEDIATE")
    try:
        writer.executemany("INSERT OR REPLACE INTO import_choice VALUES (?, ?, ?)", rows)
        writer.execute("COMMIT")
    except BaseException:
        writer.execute("ROLLBACK")
        raise


# --- routes ----------------------------------------------------------------------------


def read(path: str, server) -> dict | None:
    if path == "/api/import":
        return status(server.connection(), server.imports)
    if path == "/api/import/drives":
        return {"drives": drives()}
    if path == "/api/import/shots":
        return shots(server.connection())
    return None


def write(path: str, server, payload: dict) -> dict | None:
    job = server.imports
    if path == "/api/import/pick":
        return {"path": pick()}
    if path == "/api/import/scan":  # with no source, carry on with the last
        if "source" in payload:
            row = _batch(server.connection())
            if row and row[3] != "done":
                raise Refused("Finish the import in hand first, or cancel it.", 409)
            job.start("scan", "--source", check_source(payload["source"], server.roots))
        else:
            job.start("scan")
    elif path == "/api/import/choose":
        choose(server.connection(), server.state_writer(), job, payload)
    elif path == "/api/import/add":
        if server.rebuild.status()["state"] == "running":
            raise Refused("Triage is being applied to the grid. Try again in a minute.", 409)
        job.start("add")
    elif path == "/api/import/stop":
        job.stop()
    elif path == "/api/import/drop":
        job.start("drop")
    else:
        return None
    return {"ok": True}
