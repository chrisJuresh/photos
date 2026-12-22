"""Resolves a stored vault path and selects it in Explorer.

Two things go wrong here. Containment: a path is resolved first, then proven inside one
root by file identity, never by comparing strings. Quoting: Explorer does not parse argv
like the CRT, and `list2cmdline` would quote the whole `/select,path` token, which makes
Explorer open a default window. So the command line is built here, with quotes around the
path and never around the switch.
"""

from __future__ import annotations

import ctypes
import os
import subprocess
import threading
from ctypes import wintypes
from pathlib import Path, PureWindowsPath

SELECT_SWITCH = "/select,"


class RevealRefused(ValueError):
    """The path was not proven to sit inside the reveal root. Nothing spawned.

    The message is for the log and never shown to the client.
    """


def explorer_path() -> str:
    r"""`%SystemRoot%\explorer.exe`, absolute.

    `CreateProcess` would search the working directory for a bare name.
    """
    system_root = os.environ.get("SystemRoot") or r"C:\Windows"
    path = os.path.join(system_root, "explorer.exe")
    if not os.path.isabs(path):
        raise RevealRefused(f"SystemRoot is not absolute: {system_root!r}")
    return path


def resolve(vault_relpath: str, base: Path, reveal_root: Path) -> Path:
    """The real, existing file `vault_relpath` names, proven inside `reveal_root`.

    `base` is what the relpath is relative to; containment is proven against the one
    `reveal_root`. One root, never a list tried in turn.
    """
    if not vault_relpath or "\x00" in vault_relpath:
        raise RevealRefused("empty or NUL-bearing relpath")

    relative = PureWindowsPath(vault_relpath)
    if relative.drive or relative.root:
        # Joining a drive-qualified or rooted path silently discards the base. Not
        # is_absolute(), which is False for a rooted path with no drive.
        raise RevealRefused(f"not a relative path: {vault_relpath!r}")

    # strict=True so that short names, junctions and symlinks really resolve; otherwise
    # realpath falls back to lexical normalisation for whatever it cannot open.
    try:
        root = Path(os.path.realpath(reveal_root, strict=True))
    except OSError as exc:
        raise RevealRefused(f"reveal root does not resolve: {reveal_root}") from exc
    try:
        target = Path(os.path.realpath(Path(base) / relative, strict=True))
    except OSError as exc:
        raise RevealRefused(f"cannot resolve: {vault_relpath!r}") from exc

    if not os.path.isfile(target):
        raise RevealRefused(f"not a regular file: {vault_relpath!r}")

    # By identity, so case, trailing separators and `objects` against `objects_evil`
    # cannot fool it.
    root_stat = os.stat(root)
    for parent in target.parents:
        try:
            if os.path.samestat(os.stat(parent), root_stat):
                return target
        except OSError:
            break
    raise RevealRefused(f"outside reveal root: {vault_relpath!r}")


def resolve_absolute(absolute: str, root: Path) -> Path:
    """The real, existing file `absolute` names, proven inside `root`.

    Triage names its subjects by `origin.path`, which is absolute. The lexical `relative_to`
    only builds the argument for `resolve`, which holds the containment proof.
    """
    if not absolute or "\x00" in absolute:
        raise RevealRefused("empty or NUL-bearing path")
    try:
        relative = PureWindowsPath(absolute).relative_to(PureWindowsPath(root))
    except ValueError:
        raise RevealRefused(f"not under the reveal root: {absolute!r}") from None
    if not str(relative) or str(relative) == ".":
        raise RevealRefused(f"is the reveal root itself: {absolute!r}")
    return resolve(str(relative), Path(root), Path(root))


def command_line(target: Path, explorer: str) -> str:
    """The exact lpCommandLine. Quotes go around the path, never around the switch."""
    text = str(target)
    if '"' in text or '"' in explorer:
        # Win32 forbids a quote in a filename, and there is no correct escaping for one.
        raise RevealRefused("path contains a quote")
    return f'"{explorer}" {SELECT_SWITCH}"{text}"'


def _popen(command: str, executable: str) -> None:
    """Spawn Explorer without a shell.

    A str `args` goes to CreateProcess verbatim, and `executable` names the module so there
    is no search for it.
    """
    subprocess.Popen(command, executable=executable, close_fds=True)  # noqa: S603


def reveal(target: Path, *, explorer: str | None = None, spawn=_popen) -> str:
    """Select `target` in Explorer. Returns the command line issued. `spawn` is the test seam."""
    executable = explorer or explorer_path()
    command = command_line(target, executable)
    spawn(command, executable)
    return command


# --- several files in one window ---------------------------------------------


def _open_folder(shell32, folder, count, children) -> int:
    return shell32.SHOpenFolderAndSelectItems(folder, count, children, 0)


def open_and_select(targets: list[Path], open_folder=_open_folder) -> None:
    """One Explorer window on the folder `targets` share, with all of them selected.

    Paths go to the shell as item ids, so there is no command line to quote.
    `open_folder` is the test seam. Raises OSError if the shell refuses.
    """
    shell32, ole32 = ctypes.WinDLL("shell32"), ctypes.WinDLL("ole32")
    shell32.ILCreateFromPathW.restype = ctypes.c_void_p
    shell32.ILCreateFromPathW.argtypes = [wintypes.LPCWSTR]
    shell32.ILFindLastID.restype = ctypes.c_void_p
    shell32.ILFindLastID.argtypes = [ctypes.c_void_p]
    shell32.ILFree.argtypes = [ctypes.c_void_p]
    shell32.SHOpenFolderAndSelectItems.restype = ctypes.c_long
    shell32.SHOpenFolderAndSelectItems.argtypes = [
        ctypes.c_void_p, wintypes.UINT, ctypes.POINTER(ctypes.c_void_p), wintypes.DWORD,
    ]  # fmt: skip

    initialised = ole32.CoInitializeEx(None, 0x2) >= 0  # apartment-threaded
    ids = []
    try:
        for path in (targets[0].parent, *targets):
            item = shell32.ILCreateFromPathW(str(path))
            if not item:
                raise OSError(f"the shell has no item for {path}")
            ids.append(item)
        children = (ctypes.c_void_p * len(targets))(*(shell32.ILFindLastID(i) for i in ids[1:]))
        result = open_folder(shell32, ids[0], len(targets), children)
        if result < 0:
            raise OSError(f"SHOpenFolderAndSelectItems: {result & 0xFFFFFFFF:#010x}")
    finally:
        for item in ids:
            shell32.ILFree(item)
        if initialised:
            ole32.CoUninitialize()


def select(targets: list[Path], *, spawn=_popen, open_folder=_open_folder) -> threading.Thread:
    """Select `targets`, which share a folder, off the calling thread.

    The shell call can block while Explorer starts. If it fails, each file gets
    the ordinary `/select,` window instead.
    """

    def work() -> None:
        try:
            open_and_select(targets, open_folder)
        except OSError:
            for target in targets:
                reveal(target, spawn=spawn)

    thread = threading.Thread(target=work, name="reveal", daemon=True)
    thread.start()
    return thread
