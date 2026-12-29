"""Applying triage to the grid: snapshot the state database, then rebuild the tiles.

An override lands in `state.sqlite3` at once, but a tile only leaves the grid when
`photolib.pipeline.group` rebuilds `photo`. That is not work for a request, so `start()`
runs the steps on a thread as subprocesses and `status()` reports on them.

First comes what was taken out on the website on the server, which is a decision like any other.
Then the snapshot, before anything is built, so a rebuild that dies has still left a restore point.
"""

from __future__ import annotations

import subprocess
import sys
import threading
import time
from collections.abc import Callable
from datetime import UTC, datetime
from pathlib import Path

# Where `-m photolib...` resolves from, whatever directory the server was started in.
REPO_ROOT = Path(__file__).resolve().parent.parent

STEPS: tuple[tuple[str, tuple[str, ...]], ...] = (
    ("website", ("-m", "photolib.taken_out")),
    ("snapshot", ("-m", "photolib.pipeline.backup_state")),
    ("tiles", ("-m", "photolib.pipeline.group")),
    ("stacks", ("-m", "photolib.stacks")),
    ("faces", ("-m", "photolib.faces")),
    ("pack", ("-m", "photolib.pack")),
)

# Far more than either step prints; it only bounds this process's memory.
MAX_LOG_LINES = 400
MAX_LINE_CHARS = 500


def _spawn(root: Path, args: tuple[str, ...], emit: Callable[[str], None]) -> int:
    """Run one step to completion, feeding `emit` its output a line at a time.

    stdin is `DEVNULL` because a parent with no console holds an invalid handle, and
    inheriting it fails the spawn with WinError 6.
    """
    process = subprocess.Popen(  # noqa: S603
        [sys.executable, *args],
        cwd=root,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        encoding="utf-8",
        errors="replace",
        close_fds=True,
    )
    with process:
        for line in process.stdout:
            emit(line.rstrip()[:MAX_LINE_CHARS])
    return process.returncode


class Rebuild:
    """The one rebuild job this process will run, and its status.

    Single-flight: `start()` refuses while a run is in flight.

    `permitted` keeps this off a server started on other databases. The steps read
    `config.toml` themselves, so they would act on the real catalog.

    `after` runs once on success, before the state says `done`. The server uses it to drop
    what it memoised from the old tiles.
    """

    def __init__(
        self,
        root: Path = REPO_ROOT,
        *,
        permitted: Callable[[], bool],
        after: Callable[[], None] = lambda: None,
        run: Callable[[Path, tuple[str, ...], Callable[[str], None]], int] = _spawn,
    ) -> None:
        self._root = Path(root)
        self._permitted = permitted
        self._after = after
        self._run = run
        self._lock = threading.Lock()
        self._state = "idle"
        self._error: str | None = None
        self._snapshot: str | None = None
        self._started_at: str | None = None
        self._started: float | None = None
        self._elapsed: float | None = None
        self._steps = self._fresh_steps()

    @staticmethod
    def _fresh_steps() -> list[dict]:
        return [
            {"name": name, "state": "pending", "seconds": None, "log": []}
            for name, _ in STEPS
        ]

    def _status(self) -> dict:
        """The status payload. Called with the lock held."""
        running = self._state == "running"
        return {
            "state": self._state,
            "error": self._error,
            "snapshot": self._snapshot,
            "started_at": self._started_at,
            "seconds": round(
                time.monotonic() - self._started
                if running and self._started is not None
                else (self._elapsed or 0.0),
                1,
            ),
            "steps": [dict(step, log=list(step["log"])) for step in self._steps],
        }

    def status(self) -> dict:
        with self._lock:
            return self._status()

    def start(self) -> tuple[int, dict]:
        """Enqueue a run. `(202, status)`, or `(409, status)` if it cannot."""
        with self._lock:
            if self._state == "running":
                return 409, self._status()
            if not self._permitted():
                self._state = "failed"
                self._error = (
                    "this server is not serving the configured databases, so a "
                    "rebuild here would act on the wrong catalog"
                )
                return 409, self._status()
            self._state = "running"
            self._error = None
            self._snapshot = None
            self._started_at = datetime.now(UTC).isoformat(timespec="seconds")
            self._started = time.monotonic()
            self._elapsed = None
            self._steps = self._fresh_steps()
            status = self._status()
        threading.Thread(target=self._work, daemon=True).start()
        return 202, status

    def _emit(self, index: int, line: str) -> None:
        with self._lock:
            log = self._steps[index]["log"]
            log.append(line)
            if len(log) > MAX_LOG_LINES:
                del log[0]
            # `backup_state` prints `<path>  <n> bytes` first.
            if STEPS[index][0] == "snapshot" and self._snapshot is None and "  " in line:
                self._snapshot = line.rsplit("  ", 1)[0]

    def _work(self) -> None:
        for index, (name, args) in enumerate(STEPS):
            with self._lock:
                self._steps[index]["state"] = "running"
            began = time.monotonic()
            try:
                code = self._run(self._root, args, lambda line, at=index: self._emit(at, line))
            except OSError as exc:
                self._finish(index, began, f"{name}: {exc}")
                return
            if code != 0:
                self._finish(index, began, f"{name} exited {code}")
                return
            with self._lock:
                self._steps[index]["state"] = "done"
                self._steps[index]["seconds"] = round(time.monotonic() - began, 1)

        # Before the state says `done`: the client refetches the moment it does.
        self._after()
        with self._lock:
            self._state = "done"
            self._elapsed = round(time.monotonic() - self._started, 1)

    def _finish(self, index: int, began: float, error: str) -> None:
        with self._lock:
            self._steps[index]["state"] = "failed"
            self._steps[index]["seconds"] = round(time.monotonic() - began, 1)
            self._state = "failed"
            self._error = error
            self._elapsed = round(time.monotonic() - self._started, 1)
