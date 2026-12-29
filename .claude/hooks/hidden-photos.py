#!/usr/bin/env python3
"""Claude does not open a photograph that is hidden from it.

That is every one the owner marked on the website's `/out` page, and everything a triage rule took
out: see `photolib/hidden.py`. This runs before Claude reads a file or opens an address, and refuses
a hidden one wherever it is: a preview and a
vault object have the sha256 in their name, and any other picture is known by its contents, so a
copy elsewhere under another name is refused too.

It cannot know a picture made from a hidden one. CLAUDE.md covers those.

With no library on this computer it refuses nothing. With one it cannot read, it refuses pictures.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import sqlite3
import sys
import tomllib
from pathlib import Path
from urllib.parse import unquote, urlsplit

SHA = re.compile(r"(?<![0-9a-f])[0-9a-f]{64}(?![0-9a-f])")
PICTURES = frozenset(
    ".jpg .jpeg .jpe .jfif .png .gif .webp .bmp .tif .tiff .heic .heif .avif .svg .ico .pdf "
    ".rw2 .arw .dng .cr2 .cr3 .nef .orf .raf .mp4 .mov .m4v .avi .mkv .webm .mts .3gp".split()
)


class Library:
    """What is hidden, read from the two databases `config.toml` names. Nothing, where there are none."""

    def __init__(self) -> None:
        self.marked: frozenset[str] = frozenset()
        self._catalog = None
        config = Path(os.environ.get("PHOTOLIB_CONFIG") or Path(__file__).resolve().parents[2] / "config.toml")
        if not config.is_file():
            return
        named = tomllib.loads(config.read_text(encoding="utf-8"))
        state, catalog = Path(named["state_db"]), Path(named["catalog_db"])
        if state.is_file():
            conn = self._open(state)
            if conn.execute("SELECT 1 FROM sqlite_master WHERE name = 'claude_hidden'").fetchone():
                self.marked = frozenset(row[0] for row in conn.execute("SELECT sha256 FROM claude_hidden"))
            if catalog.is_file():
                self._catalog = self._open(catalog)
                self._catalog.execute("ATTACH DATABASE ? AS state", (f"{state.as_uri()}?mode=ro",))

    @staticmethod
    def _open(path: Path) -> sqlite3.Connection:
        return sqlite3.connect(f"{path.as_uri()}?mode=ro", uri=True, timeout=5)

    def hides(self, sha256: str) -> bool:
        if sha256 in self.marked:
            return True
        return self._catalog is not None and self._catalog.execute(
            "SELECT 1 FROM file AS f WHERE f.sha256 = ? AND f.state = 'excluded' AND (NOT EXISTS (SELECT 1 "
            "FROM state.triage_override AS o WHERE o.sha256 = f.sha256 AND o.decision = 'exclude') OR EXISTS "
            "(SELECT 1 FROM promotion AS p WHERE p.sha256 = f.sha256 AND p.decided_by LIKE 'rule %'))", (sha256,)
        ).fetchone() is not None


def target(tool_input: dict, cwd: str) -> tuple[str, Path | None]:
    """What is about to be opened, as text, and the file it is, if it is one here."""
    text = str(tool_input.get("file_path") or tool_input.get("url") or "")
    if text.lower().startswith("file:"):
        parts = urlsplit(text)
        # `file://G:/a.jpg` has the drive where a host goes; a real host is a network share.
        drive = re.fullmatch(r"[A-Za-z]:", parts.netloc)
        host = parts.netloc if drive or parts.netloc in ("", "localhost") else f"//{parts.netloc}"
        text = unquote(("" if host == "localhost" else host) + parts.path)
    elif "url" in tool_input and re.match(r"[a-z][a-z0-9+.-]+:", text, re.I) and not re.match(r"[a-z]:", text, re.I):
        return text, None
    text = re.sub(r"^/+([A-Za-z])(?=:|/)(:?)", r"\1:", text)  # /c/Users, as Git Bash has it, and /C:/Users
    try:
        path = Path(cwd, os.path.expanduser(text))
        return text, path if path.is_file() else None
    except (OSError, ValueError):
        return text, None


def refusal(tool_input: dict, cwd: str) -> str | None:
    text, path = target(tool_input, cwd)
    picture = path is not None and path.suffix.lower() in PICTURES
    named = SHA.findall(text.lower())
    if not picture and not named:
        return None
    try:
        library = Library()
        found = any(library.hides(one) for one in named)
        if not found and picture:
            with open(path, "rb") as handle:
                found = library.hides(hashlib.file_digest(handle, "sha256").hexdigest())
    except (OSError, sqlite3.Error, ValueError, KeyError) as exc:
        return f"Cannot tell whether this is hidden from Claude ({type(exc).__name__}), so it stays shut."
    if not found:
        return None
    return (
        "This photograph is hidden from Claude: the owner marked it, or a triage rule took it out. It must never "
        "be looked at unless it is blurred or censored. "
        "Do not open it, or a copy, crop or contact sheet of it, in any other way. If the work needs it, "
        "`python -m photolib.hidden blur <file> <new file>` makes a copy that may be looked at."
    )


def main() -> int:
    try:
        payload = json.load(sys.stdin.buffer)  # UTF-8, which is not what Windows reads text as
        tool_input = payload.get("tool_input")
    except (ValueError, AttributeError):
        return 0
    if not isinstance(tool_input, dict):
        return 0
    asked = [tool_input]
    if isinstance(batch := tool_input.get("actions"), list):
        asked += [one["input"] for one in batch if isinstance(one, dict) and isinstance(one.get("input"), dict)]
    reasons = (refusal(one, payload.get("cwd") or ".") for one in asked)
    reason = next((one for one in reasons if one), None)
    if reason:
        print(json.dumps({"hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": reason,
        }}))
    return 0


if __name__ == "__main__":
    sys.exit(main())
