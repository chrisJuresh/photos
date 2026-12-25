#!/usr/bin/env python3
"""Bring the main checkout up to date with the integration branch. Run it after every
landed change, once the session has left its worktree.

The guard hook allows `git pull` in the main checkout and denies `restore`, `merge` and
`reset` there. That left sessions stuck on files git lists as modified though their
content is what is committed, only with other line endings: the pull refuses over them and
nothing a session may type clears them. This clears those, which loses nothing, and pulls.

A file whose content really differs is somebody's work. It is never touched: if the pull
needs that file, git refuses, and this prints why and exits 1.
"""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path


def git(cwd: Path, *args: str) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        ["git", "-C", str(cwd), *args],
        stdin=subprocess.DEVNULL, capture_output=True, text=True, encoding="utf-8",
    )


def listed(cwd: Path, *args: str) -> set[str]:
    result = git(cwd, *args)
    if result.returncode:
        sys.exit(f"refused: {result.stderr.strip()}")
    return set(filter(None, result.stdout.split("\0")))


def main() -> int:
    common = git(Path.cwd(), "rev-parse", "--path-format=absolute", "--git-common-dir")
    if common.returncode:
        sys.exit(f"refused: {common.stderr.strip()}")
    checkout = Path(common.stdout.strip()).parent
    record = checkout / ".claude" / "worktree-per-change.json"
    branch = json.loads(record.read_text(encoding="utf-8"))["integrationBranch"]

    current = git(checkout, "branch", "--show-current").stdout.strip()
    if current != branch:
        sys.exit(f"refused: {checkout} is on `{current or 'no branch'}`, not `{branch}`.")

    # `diff-files` goes by size and time, `diff` reads the content.
    differing = listed(checkout, "diff", "--name-only", "-z")
    same = sorted(listed(checkout, "diff-files", "--name-only", "-z") - differing)
    if same:
        restored = git(checkout, "restore", "--", *same)
        if restored.returncode:
            sys.exit(f"could not restore {', '.join(same)}:\n{restored.stderr.strip()}")
        print(f"cleared, content already as committed: {', '.join(same)}")

    before = git(checkout, "rev-parse", "HEAD").stdout.strip()
    pulled = git(checkout, "pull", "--ff-only", "origin", branch)
    if pulled.returncode:
        print(f"{checkout} was not updated:\n{pulled.stderr.strip()}", file=sys.stderr)
        return 1
    print(git(checkout, "log", "--oneline", f"{before}..HEAD").stdout, end="")
    print(f"{checkout} is up to date with origin/{branch}")
    if differing:
        print(f"left alone, uncommitted changes: {', '.join(sorted(differing))}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
