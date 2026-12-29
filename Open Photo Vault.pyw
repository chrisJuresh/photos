"""The photo vault as an app: one window, and a server that lives exactly as long as it does.

Double-click this, or use a shortcut to it. The window is Brave's app mode, or Edge's, with a
profile of its own beside the catalog, so its process ends when its window is closed.
Opened again, it brings the window it already has to the front.

Everything it starts is in one job object, which Windows ends with this process however that
ends, so a server is never left behind. A server started by hand (`python -m photolib.grid`)
is shown and left running.
"""

from __future__ import annotations

import argparse
import ctypes
import json
import os
import socket
import subprocess
import sys
import time
import urllib.request
from ctypes import wintypes
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))

from photolib import config

BROWSERS = (
    r"%ProgramFiles%\BraveSoftware\Brave-Browser\Application\brave.exe",
    r"%LocalAppData%\BraveSoftware\Brave-Browser\Application\brave.exe",
    r"%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe",
)
TITLE = "Photo Vault"
START_SECONDS = 60
ERROR_ALREADY_EXISTS = 183
KILL_ON_JOB_CLOSE = 0x2000
EXTENDED_LIMITS = 9
SW_RESTORE = 9
MB_YESNO, MB_ICONERROR, MB_ICONWARNING, MB_TOPMOST, IDYES = 0x4, 0x10, 0x30, 0x40000, 6

kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
user32 = ctypes.WinDLL("user32", use_last_error=True)
kernel32.CreateMutexW.argtypes = (wintypes.LPVOID, wintypes.BOOL, wintypes.LPCWSTR)
kernel32.CreateMutexW.restype = wintypes.HANDLE
kernel32.CreateJobObjectW.argtypes = (wintypes.LPVOID, wintypes.LPCWSTR)
kernel32.CreateJobObjectW.restype = wintypes.HANDLE
kernel32.SetInformationJobObject.argtypes = (
    wintypes.HANDLE, ctypes.c_int, wintypes.LPVOID, wintypes.DWORD
)
kernel32.GetCurrentProcess.restype = wintypes.HANDLE
kernel32.AssignProcessToJobObject.argtypes = (wintypes.HANDLE, wintypes.HANDLE)
WindowSeen = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)


class ExtendedLimits(ctypes.Structure):
    _fields_ = [
        ("times", ctypes.c_int64 * 2),
        ("flags", wintypes.DWORD),
        ("working_set", ctypes.c_size_t * 2),
        ("processes", wintypes.DWORD),
        ("affinity", ctypes.c_size_t),
        ("priority", wintypes.DWORD * 2),
        ("io", ctypes.c_uint64 * 6),
        ("memory", ctypes.c_size_t * 4),
    ]


def end_children_with_me() -> None:
    """The job's one handle is never closed here, so Windows closes it as this process ends."""
    job = kernel32.CreateJobObjectW(None, None)
    limits = ExtendedLimits(flags=KILL_ON_JOB_CLOSE)
    if not (
        kernel32.SetInformationJobObject(
            job, EXTENDED_LIMITS, ctypes.byref(limits), ctypes.sizeof(limits)
        )
        and kernel32.AssignProcessToJobObject(job, kernel32.GetCurrentProcess())
    ):
        raise ctypes.WinError(ctypes.get_last_error())


def window_of(pid: int) -> int | None:
    found: list[int] = []

    def look(hwnd, _):
        owner = wintypes.DWORD()
        user32.GetWindowThreadProcessId(hwnd, ctypes.byref(owner))
        if owner.value == pid and user32.IsWindowVisible(hwnd):
            found.append(hwnd)
        return True

    user32.EnumWindows(WindowSeen(look), 0)
    return found[0] if found else None


def bring_forward(pid_file: Path) -> None:
    """The window that is already open, or about to be: the first copy may still be starting."""
    until = time.monotonic() + START_SECONDS
    while time.monotonic() < until:
        try:
            hwnd = window_of(int(pid_file.read_text()))
        except (OSError, ValueError):
            hwnd = None
        if hwnd:
            if user32.IsIconic(hwnd):
                user32.ShowWindow(hwnd, SW_RESTORE)
            user32.SetForegroundWindow(hwnd)
            return
        time.sleep(0.1)


def answering(port: int) -> bool:
    try:
        with socket.create_connection(("127.0.0.1", port), timeout=0.5):
            return True
    except OSError:
        return False


def start_server(port: int, extra: list[str], log: Path) -> None:
    # python.exe with a hidden console, not pythonw: what the server starts (ffmpeg, exiftool)
    # shares that console, and would otherwise each open a window.
    with log.open("wb") as out:
        server = subprocess.Popen(
            [str(Path(sys.executable).with_name("python.exe")), "-X", "utf8", "-u",
             "-m", "photolib.grid", "--port", str(port), *extra],
            cwd=ROOT, stdin=subprocess.DEVNULL, stdout=out, stderr=subprocess.STDOUT,
            creationflags=subprocess.CREATE_NO_WINDOW,
        )
    until = time.monotonic() + START_SECONDS
    while not answering(port):
        if server.poll() is not None or time.monotonic() > until:
            said = log.read_text("utf-8", "replace").strip()[-1200:]
            raise RuntimeError(f"The vault could not start.\n\n{said}\n\n{log}")
        time.sleep(0.05)


def open_window(url: str, profile: Path) -> subprocess.Popen:
    paths = (Path(os.path.expandvars(path)) for path in BROWSERS)
    browser = next((path for path in paths if path.exists()), None)
    if browser is None:
        raise RuntimeError("Neither Brave nor Edge was found.")
    first = []
    if not profile.exists():
        first = ["--start-maximized"]  # after that it remembers its place
        profile.mkdir()
        # Brave's usage reports, off, and the bar across the window that asks about them.
        quiet = {"brave": {"p3a": {"enabled": False, "notice_acknowledged": True}}}
        (profile / "Local State").write_text(json.dumps(quiet), "utf-8")
    return subprocess.Popen(
        [str(browser), f"--app={url}", f"--user-data-dir={profile}", "--no-first-run",
         "--no-default-browser-check", "--disable-background-mode", *first]
    )


def unfinished(url: str) -> str | None:
    """What closing now would cut short, in words."""

    def ask(path: str) -> dict:
        with urllib.request.urlopen(url + path, timeout=5) as answer:
            return json.load(answer)

    try:
        if ask("api/triage/rebuild").get("state") == "running":
            return "The grid is still being rebuilt."
        if ask("api/import").get("running"):
            return "Photographs are still being added."
    except (OSError, ValueError):
        pass  # a server that has gone has nothing left to finish
    return None


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8770)
    parser.add_argument("--home", type=Path, help="the window's profile and the server's log")
    args, extra = parser.parse_known_args()  # the rest is for photolib.grid
    home = args.home or config.load().catalog_db.parent / "app"
    home.mkdir(parents=True, exist_ok=True)
    pid_file = home / "window.pid"

    _mutex = kernel32.CreateMutexW(None, False, f"Local\\PhotoVault-{args.port}")
    if ctypes.get_last_error() == ERROR_ALREADY_EXISTS:
        bring_forward(pid_file)
        return
    pid_file.unlink(missing_ok=True)

    end_children_with_me()
    url = f"http://127.0.0.1:{args.port}/"
    mine = not answering(args.port)
    if mine:
        start_server(args.port, extra, home / "server.log")
    while True:
        window = open_window(url, home / "browser")
        pid_file.write_text(str(window.pid))
        window.wait()
        doing = unfinished(url) if mine else None
        if not doing or user32.MessageBoxW(
            None, f"{doing}\n\nStop it and close? What is done so far is kept.",
            TITLE, MB_YESNO | MB_ICONWARNING | MB_TOPMOST,
        ) == IDYES:
            return


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:  # noqa: BLE001  there is no console to say it in
        user32.MessageBoxW(None, str(exc) or repr(exc), TITLE, MB_ICONERROR | MB_TOPMOST)
        sys.exit(1)
