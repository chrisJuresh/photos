"""Run each test file in a pytest of its own, several at a time. `run-tests.ps1` starts this.

One pytest over the whole suite takes ten minutes, nearly all of it on one core. The files do not
depend on each other, so they are handed out to a few workers instead. The output is each
file's transcript as it finishes, then what failed; the exit code is 0 only if every file passed.

Whole suites on this computer take turns, whichever worktree they are in: two at once used up its
memory. Files given by name never wait.

    python scripts/run_tests.py [tests | tests/test_grid.py ...]
"""

from __future__ import annotations

import msvcrt
import os
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import BinaryIO

ROOT = Path(__file__).resolve().parents[1]

# Other sessions share the computer, so this leaves them most of its 16 threads.
WORKERS = 6

# For each test process. numpy sets memory aside for every thread it may use, 0.5 GB, and torch
# 1.1 GB more for the graphics card, which no test needs.
ENVIRONMENT = {"OPENBLAS_NUM_THREADS": "1", "CUDA_VISIBLE_DEVICES": "-1"}

TURN = Path(tempfile.gettempdir()) / "photos-whole-suite.lock"
TURN_SECONDS = 20 * 60  # a suite takes two or three minutes


def take_turn(path: Path = TURN, limit: float = TURN_SECONDS) -> BinaryIO | None:
    """Wait until no other whole suite is running. The turn lasts while the file returned is open.

    Windows drops the lock when the process ends, however it ends. None is a turn not waited for
    any longer.
    """
    handle = open(path, "ab")
    started = time.monotonic()
    waiting = False
    while True:
        try:
            handle.seek(0)
            msvcrt.locking(handle.fileno(), msvcrt.LK_NBLCK, 1)
            return handle
        except OSError:
            if not waiting:
                print("waiting: another whole suite is running on this computer", flush=True)
                waiting = True
            if time.monotonic() - started >= limit:
                print(f"waited {limit / 60:.0f} minutes for the other suite: running anyway", flush=True)
                handle.close()
                return None
            time.sleep(1)


def expand(targets: list[str]) -> list[str]:
    """Directories become their test files, largest first so that a long one is not left to last."""
    found: list[str] = []
    for target in targets:
        if (ROOT / target).is_dir():
            files = sorted(
                (ROOT / target).rglob("test_*.py"), key=lambda f: f.stat().st_size, reverse=True
            )
            # Never hand pytest nothing: with no path it runs the whole suite.
            if not files:
                raise SystemExit(f"no test files in {target}")
            found += [f.relative_to(ROOT).as_posix() for f in files]
        else:
            found.append(target)
    return list(dict.fromkeys(found))


def run(target: str) -> tuple[str, int, float, str]:
    started = time.monotonic()
    result = subprocess.run(
        # No cache: the files would all be writing the same one.
        [sys.executable, "-m", "pytest", target, "-q", "-p", "no:cacheprovider"],
        cwd=ROOT,
        env=os.environ | ENVIRONMENT,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        # A console each, so that a Ctrl-C meant for one file's children stays there.
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )
    output = result.stdout.decode("utf-8", errors="replace").replace("\r\n", "\n")
    return target, result.returncode, time.monotonic() - started, output


def main(argv: list[str]) -> int:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    asked = argv or ["tests"]
    targets = expand(asked)
    turn = take_turn() if any((ROOT / target).is_dir() for target in asked) else None
    started = time.monotonic()
    failed: list[tuple[str, int, str]] = []
    with ThreadPoolExecutor(WORKERS) as pool:
        for job in as_completed([pool.submit(run, target) for target in targets]):
            target, code, seconds, output = job.result()
            print(f"=== {target} ({seconds:.0f} s, exit {code})\n{output}", flush=True)
            if code:
                failed.append((target, code, output))

    print("=" * 72)
    for target, code, output in failed:
        print(f"FAILED {target} (exit {code})")
        for line in output.splitlines():
            if line.startswith(("FAILED ", "ERROR ")):
                print(f"  {line}")
    print(
        f"{len(targets) - len(failed)} of {len(targets)} files passed "
        f"in {time.monotonic() - started:.0f} s"
    )
    if turn:
        turn.close()
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
