"""`Open Photo Vault.pyw`: what it asks before closing, and that nothing outlives it."""

from __future__ import annotations

import ctypes
import http.server
import importlib.machinery
import importlib.util
import json
import subprocess
import sys
import threading
from pathlib import Path

import pytest

if sys.platform != "win32":
    pytest.skip("the app is Windows only", allow_module_level=True)

APP = Path(__file__).resolve().parent.parent / "Open Photo Vault.pyw"
LOADER = importlib.machinery.SourceFileLoader("vault_app", str(APP))
app = importlib.util.module_from_spec(importlib.util.spec_from_loader("vault_app", LOADER))
LOADER.exec_module(app)


@pytest.fixture
def site():
    answers = {"/api/triage/rebuild": {"state": "idle"}, "/api/import": {"running": None}}

    class Handler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            self.send_response(200)
            self.end_headers()
            self.wfile.write(json.dumps(answers[self.path]).encode())

        def log_message(self, *args):
            pass

    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{server.server_address[1]}/", answers
    server.shutdown()
    server.server_close()


def test_closing_asks_only_while_something_is_running(site):
    url, answers = site
    assert app.unfinished(url) is None
    answers["/api/import"] = {"running": "add"}
    assert "added" in app.unfinished(url)
    answers["/api/triage/rebuild"] = {"state": "running"}
    assert "rebuilt" in app.unfinished(url)


def test_a_server_that_has_gone_does_not_stop_it_closing():
    assert app.unfinished("http://127.0.0.1:1/") is None


def test_what_it_started_ends_when_it_is_killed():
    code = (
        "import importlib.machinery, importlib.util, subprocess, sys, time\n"
        f"loader = importlib.machinery.SourceFileLoader('a', {str(APP)!r})\n"
        "app = importlib.util.module_from_spec(importlib.util.spec_from_loader('a', loader))\n"
        "loader.exec_module(app)\n"
        "app.end_children_with_me()\n"
        "child = subprocess.Popen([sys.executable, '-c', 'import time; time.sleep(60)'],\n"
        "                         stdin=subprocess.DEVNULL, stderr=subprocess.DEVNULL)\n"
        "print(child.pid, flush=True)\n"
        "time.sleep(60)\n"
    )
    parent = subprocess.Popen(
        [sys.executable, "-c", code],
        stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True,
    )
    kernel32 = ctypes.WinDLL("kernel32")
    kernel32.OpenProcess.restype = ctypes.c_void_p
    kernel32.WaitForSingleObject.argtypes = (ctypes.c_void_p, ctypes.c_uint32)
    kernel32.CloseHandle.argtypes = (ctypes.c_void_p,)
    with parent:
        child = kernel32.OpenProcess(0x00100000, False, int(parent.stdout.readline()))
        assert child
        parent.kill()
    try:
        assert kernel32.WaitForSingleObject(child, 10_000) == 0
    finally:
        kernel32.CloseHandle(child)
