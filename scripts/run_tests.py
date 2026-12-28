"""Run each test file in a pytest of its own, several at a time. `run-tests.ps1` starts this.

One pytest over the whole suite takes ten minutes, nearly all of it on one core. The files do not
depend on each other, so they are handed out to a few workers instead. The output is each
file's transcript as it finishes, then what failed; the exit code is 0 only if every file passed.

    python scripts/run_tests.py [tests | tests/test_grid.py ...]
"""

from __future__ import annotations

import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# Other sessions share the computer, so this leaves them most of its 16 threads.
WORKERS = 6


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
    targets = expand(argv or ["tests"])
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
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
