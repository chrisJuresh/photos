"""`update_main.py` pulls the main checkout forward and never costs anybody work."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import pytest

SCRIPT = Path(__file__).resolve().parents[1] / ".claude" / "scripts" / "update_main.py"
BUNDLE = "bundle.js"


def git(cwd: Path, *args: str) -> str:
    return subprocess.run(
        ["git", "-C", str(cwd), *args],
        stdin=subprocess.DEVNULL, capture_output=True, text=True, check=True,
    ).stdout


def update(cwd: Path) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [sys.executable, str(SCRIPT)],
        cwd=cwd, stdin=subprocess.DEVNULL, capture_output=True, text=True,
    )


@pytest.fixture
def behind(tmp_path: Path) -> Path:
    """A main checkout one commit behind its remote, with CRLF files as Windows has them."""
    remote, author, main = tmp_path / "remote.git", tmp_path / "author", tmp_path / "main"
    git(tmp_path, "init", "-q", "--bare", "-b", "development", str(remote))
    git(tmp_path, "clone", "-q", str(remote), str(author))
    git(author, "switch", "-q", "-C", "development")
    for key, value in (("user.name", "t"), ("user.email", "t@example.invalid")):
        git(author, "config", key, value)
    (author / ".claude").mkdir()
    (author / ".claude" / "worktree-per-change.json").write_text(
        '{"integrationBranch": "development"}', encoding="utf-8"
    )
    (author / BUNDLE).write_bytes(b"one\ntwo\n")
    git(author, "add", ".")
    git(author, "commit", "-qm", "first")
    git(author, "push", "-q", "origin", "development")
    git(tmp_path, "clone", "-q", "-c", "core.autocrlf=true", str(remote), str(main))
    (author / BUNDLE).write_bytes(b"one\nthree\n")
    git(author, "commit", "-qam", "second")
    git(author, "push", "-q", "origin", "development")
    return main


def test_a_file_that_differs_only_in_line_endings_does_not_block_the_update(behind: Path):
    (behind / BUNDLE).write_bytes(b"one\ntwo\n")
    assert BUNDLE in git(behind, "status", "--porcelain")
    blocked = subprocess.run(
        ["git", "-C", str(behind), "pull", "--ff-only", "origin", "development"],
        stdin=subprocess.DEVNULL, capture_output=True,
    )
    assert blocked.returncode != 0

    result = update(behind)

    assert result.returncode == 0, result.stderr
    assert (behind / BUNDLE).read_bytes().split() == [b"one", b"three"]
    assert git(behind, "status", "--porcelain") == ""


def test_a_real_edit_is_kept_and_the_update_refused(behind: Path):
    (behind / BUNDLE).write_bytes(b"somebody's work\n")

    result = update(behind)

    assert result.returncode == 1 and BUNDLE in result.stderr
    assert (behind / BUNDLE).read_bytes() == b"somebody's work\n"


def test_from_a_worktree_it_updates_the_main_checkout(behind: Path):
    tree = behind / "tree"
    git(behind, "worktree", "add", "-q", str(tree), "-b", "topic")

    assert update(tree).returncode == 0
    assert git(behind, "log", "-1", "--format=%s").strip() == "second"
    assert git(tree, "log", "-1", "--format=%s").strip() == "first"


def test_a_main_checkout_on_another_branch_is_left_there(behind: Path):
    git(behind, "switch", "-qc", "elsewhere")

    result = update(behind)

    assert result.returncode != 0 and "elsewhere" in result.stderr
    assert git(behind, "log", "-1", "--format=%s").strip() == "first"
