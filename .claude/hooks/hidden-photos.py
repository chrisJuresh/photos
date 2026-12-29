#!/usr/bin/env python3
"""Claude does not open a photograph the owner marked as never to be looked at.

The owner marks them on the website's `/out` page: see `photolib/hidden.py`. This runs before
Claude reads a file or opens an address, and refuses a marked one wherever it is: a preview and a
vault object have the sha256 in their name, and any other picture is known by its contents, so a
copy elsewhere under another name is refused too.

It cannot know a picture made from a marked one. CLAUDE.md covers those.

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


def marked() -> frozenset[str]:
    config = Path(os.environ.get("PHOTOLIB_CONFIG") or Path(__file__).resolve().parents[2] / "config.toml")
    if not config.is_file():
        return frozenset()
    state = Path(tomllib.loads(config.read_text(encoding="utf-8"))["state_db"])
    if not state.is_file():
        return frozenset()
    conn = sqlite3.connect(f"{state.as_uri()}?mode=ro", uri=True, timeout=5)
    try:
        if not conn.execute("SELECT 1 FROM sqlite_master WHERE name = 'claude_hidden'").fetchone():
            return frozenset()
        return frozenset(row[0] for row in conn.execute("SELECT sha256 FROM claude_hidden"))
    finally:
        conn.close()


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
        hidden = marked()
        if not hidden:
            return None
        found = any(one in hidden for one in named)
        if not found and picture:
            with open(path, "rb") as handle:
                found = hashlib.file_digest(handle, "sha256").hexdigest() in hidden
    except (OSError, sqlite3.Error, ValueError, KeyError) as exc:
        return f"Cannot tell whether the owner marked this never to be looked at ({type(exc).__name__}), so it stays shut."
    if not found:
        return None
    return (
        "The owner marked this photograph as one Claude must never look at unless it is blurred or censored. "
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
