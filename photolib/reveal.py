"""Resolves a stored vault path and selects it in Explorer.

This is the one place the system crosses out of itself and into the OS, and two
independent things go wrong here. Both have prior art in v1.

The first is containment. `F05` is `vault.root / Path(row["object_relpath"])`
with nothing re-proving the result is still inside the vault
(`v1/media_vault/vault_ops.py:367`); `F13` is four different containment
implementations coexisting, three of them lexical and therefore unsound. There
is exactly one implementation here, it resolves before it compares, and it
compares by file identity rather than by string.

The second is Windows-specific and is what v1 shipped at
`v1/media_vault/review_api.py:465`:

    subprocess.Popen(["explorer.exe", f"/select,{path}"])

`list2cmdline` quotes any argv element containing a space, so a path with a
space becomes the single token `"/select,G:\\a b\\c.jpg"`. Explorer does not use
the CRT parser: it sees a token whose first character is a quote, fails to
recognise a switch, and opens a default window instead of selecting anything.
Pre-quoting the path is worse, because `list2cmdline` then backslash-escapes the
inner quotes. There is no argv form that works, because Explorer takes one
command-line string.

So the command line is built here, with the quotes around the *path* and never
around the switch, and the module is passed separately as lpApplicationName so
`CreateProcess` never searches the working directory for `explorer.exe` — which
is the other half of `F50`.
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

    The message names the reason for the log. It is never shown to the client:
    a refusal that echoes the path it refused hands back the one fact the check
    exists to withhold.
    """


def explorer_path() -> str:
    """`%SystemRoot%\\explorer.exe`, absolute.

    Never the bare name. `CreateProcess` resolves a bare name through a search
    order that includes the calling process's working directory, so an
    `explorer.exe` dropped beside the server would run instead of the shell.
    """
    system_root = os.environ.get("SystemRoot") or r"C:\Windows"
    path = os.path.join(system_root, "explorer.exe")
    if not os.path.isabs(path):
        raise RevealRefused(f"SystemRoot is not absolute: {system_root!r}")
    return path


def resolve(vault_relpath: str, base: Path, reveal_root: Path) -> Path:
    """The real, existing file `vault_relpath` names, proven inside `reveal_root`.

    `base` is what the relpath is relative to; `reveal_root` is the single root
    containment is proven against. They are not necessarily the same directory,
    which is why they are two arguments: before step 14 the base was
    `G:\\MediaVault` and the root `G:\\MediaVault\\objects`, and step 14 moved
    both together to `G:\\vault` — a promoted `vault_relpath` is
    `<aa>\\<bb>\\<sha256><ext>` relative to the vault root. Changing one without
    the other refuses every reveal, by design, rather than revealing the wrong
    file. There is one containment root, not a set: a set is how `F05` and `F13`
    happen.
    """
    if not vault_relpath or "\x00" in vault_relpath:
        raise RevealRefused("empty or NUL-bearing relpath")

    relative = PureWindowsPath(vault_relpath)
    if relative.drive or relative.root:
        # Path(r"G:\MediaVault") / r"C:\Windows\x" is WindowsPath("C:/Windows/x"):
        # __truediv__ discards the left operand for a drive-qualified or rooted
        # right operand, silently. Note `drive or root` and not is_absolute():
        # PureWindowsPath(r"\Windows\x") has a root, no drive, and is_absolute()
        # is False, while the join still throws the base away.
        raise RevealRefused(f"not a relative path: {vault_relpath!r}")

    # strict=True is not merely an existence check. It opens a handle, so 8.3
    # short names, case, junctions and symlinks all resolve. Non-strict realpath
    # falls back to lexical normalisation for anything it cannot open, which is
    # exactly the state an escape attempt produces.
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

    # Containment by identity, not by string. On Windows os.stat carries the
    # 128-bit file index in st_ino and the volume serial in st_dev, so samestat
    # is immune to case, to trailing separators, and to `objects` against
    # `objects_evil` — which a startswith or a commonpath comparison is not.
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

    Triage names its subjects by their `origin.path`, which is absolute and
    lives under `photos_root` -- a different root from the vault objects that
    `resolve` was written for. This does not add a *second* root to a search:
    the caller picks the root from the kind of id it was given, before anything
    resolves, and there is still exactly one root per resolution. `F05` and
    `F13` are a set of roots tried in turn until one passes, which is a
    different shape and not this one.

    Reduced to `resolve` rather than reimplemented, so the realpath and
    `samestat` containment proof stays in one place. The lexical `relative_to`
    only builds the argument; it proves nothing and is not relied on to.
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
        # Win32 forbids a quote in a filename, so this is a corrupt row or a
        # path from somewhere else. There is no correct escaping for it here,
        # so there is no attempt at one — refusing keeps the quoting provably
        # lossless rather than usually fine.
        raise RevealRefused("path contains a quote")
    return f'"{explorer}" {SELECT_SWITCH}"{text}"'


def _popen(command: str, executable: str) -> None:
    """Spawn Explorer. No shell, and the module named separately.

    `args` is a str, so subprocess hands it to CreateProcess as lpCommandLine
    verbatim and `list2cmdline` is never called. `executable` becomes
    lpApplicationName, so the module comes from that absolute path with no
    search. `shell=True` would reintroduce cmd.exe metacharacters and is never
    used.
    """
    subprocess.Popen(command, executable=executable, close_fds=True)  # noqa: S603


def reveal(target: Path, *, explorer: str | None = None, spawn=_popen) -> str:
    """Select `target` in Explorer. Returns the command line that was issued.

    `spawn` is the test seam: a recorder captures the exact string without
    launching anything.
    """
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
