"""deploy/hosted/update.sh, in Git's sh with a docker that only writes down what it was asked."""

from __future__ import annotations

import os
import shutil
import subprocess

import pytest
from test_backup import GIT_BIN, SH, posix

from photolib import publish

pytestmark = pytest.mark.skipif(not SH.is_file(), reason="needs Git's sh to stand in for the server")

# Tags are files that hold an image's id. `bad` is the id of an image that never comes up.
DOCKER = r"""#!/bin/sh
echo "$*" >>"$FAKE/calls"
name() { echo "$FAKE/tags/$(echo "$1" | tr '/:' '__')"; }
case "$1 $2" in
    "pull --quiet") cp "$FAKE/registry" "$(name "$3")" ;;
    "image inspect") cat "$(name "$5")" ;;
    "image prune") ;;
    "compose up") [ "$(cat "$(name gallery:local)")" != bad ] ;;
    tag*) # by a name or by an id
        if [ -f "$(name "$2")" ]; then cp "$(name "$2")" "$(name "$3")"; else printf %s "$2" >"$(name "$3")"; fi ;;
    *) echo "unexpected: $*" >&2; exit 99 ;;
esac
"""


class Server:
    def __init__(self, root) -> None:
        self.root, self.fake = root / "gallery", root / "fake"
        (self.root / "app").mkdir(parents=True)
        (self.fake / "tags").mkdir(parents=True)
        shutil.copy(publish.DEPLOY / "update.sh", self.root / "app")
        (self.fake / "docker").write_text(DOCKER, newline="\n")
        (self.fake / "flock").write_text("#!/bin/sh\n", newline="\n")
        self.release("one")

    def release(self, image: str) -> None:
        (self.fake / "registry").write_text(image)

    def update(self, *args: str) -> int:
        (self.fake / "calls").unlink(missing_ok=True)
        path = os.pathsep.join([str(self.fake), str(GIT_BIN), os.environ["PATH"]])
        script = f"{posix(self.root)}/app/update.sh"
        return subprocess.run(
            [str(SH), script, *args],
            env={**os.environ, "PATH": path, "FAKE": posix(self.fake)},
            stdin=subprocess.DEVNULL,
            capture_output=True,
            timeout=60,
        ).returncode

    @property
    def local(self) -> str:
        return (self.fake / "tags" / "gallery_local").read_text()

    @property
    def starts(self) -> int:
        return (self.fake / "calls").read_text().count("compose up")


@pytest.fixture
def server(tmp_path) -> Server:
    return Server(tmp_path)


def test_a_new_release_is_run_and_the_same_one_is_left_alone(server):
    assert (server.update("now"), server.local, server.starts) == (0, "one", 1)
    assert (server.update(), server.starts) == (0, 0)
    server.release("two")
    assert (server.update(), server.local, server.starts) == (0, "two", 1)


def test_a_release_that_does_not_come_up_is_put_back_and_not_tried_again(server):
    server.update("now")
    server.release("bad")
    assert (server.update(), server.local, server.starts) == (1, "one", 2)
    assert (server.update(), server.local, server.starts) == (0, "one", 0)
    server.release("three")
    assert (server.update(), server.local, server.starts) == (0, "three", 1)


def test_now_starts_it_again_for_a_changed_compose_file(server):
    server.update("now")
    assert (server.update("now"), server.starts) == (0, 1)
