"""The photograph at its own size, and what is said of it: `ui/src/lib/detail.js`."""

import json
import subprocess

import pytest
from client_js import ROOT, call, needs_node

MODULE = "ui/src/lib/detail.js"
pytestmark = needs_node


def read(answer):
    script = """
      const { read } = await import("./ui/src/lib/detail.js");
      globalThis.fetch = async () => %s;
      const shares = [];
      const got = await read("/x", (share) => shares.push(share)).then((blob) => blob && blob.size, (error) => "" + error);
      console.log(JSON.stringify([got, shares]));
    """ % answer
    done = subprocess.run(["node", "--input-type=module", "-e", script], cwd=ROOT, stdin=subprocess.DEVNULL,
                          capture_output=True, text=True, check=True, timeout=60)
    return json.loads(done.stdout)


def test_it_says_how_much_is_here_and_leaves_room_for_the_decoding():
    body = "new ReadableStream({ start(c) { c.enqueue(new Uint8Array(25)); c.enqueue(new Uint8Array(75)); c.close(); } })"
    size, shares = read("new Response(%s, { headers: { 'Content-Length': 100 } })" % body)
    assert size == 100 and shares == pytest.approx([0.23, 0.92])
    assert read(f"new Response({body})") == [100, [None, None]]


def test_none_that_large_is_not_a_failure():
    assert read("new Response('', { status: 404 })") == [None, []]
    assert read("new Response('', { status: 500 })")[0] == "Error: 500"


def test_a_smaller_one_the_phone_kept_is_not_called_the_full_size():
    assert call(MODULE, "arrived", 1536, 1024, 1536) == {"state": "failed"}
    assert call(MODULE, "arrived", 4000, 6000, 1536) == {"state": "full", "pixels": 24_000_000}


@pytest.mark.parametrize(("pixels", "words"), [(24_160_000, "24 MP"), (3_145_728, "3.1 MP"), (9_990_000, "10 MP")])
def test_megapixels_are_said_as_a_camera_says_them(pixels, words):
    assert call(MODULE, "megapixels", pixels) == words


@pytest.mark.parametrize(("connection", "computer", "free"), [
    ({"type": "wifi"}, False, True),
    ({"type": "cellular"}, False, False),
    ({"type": "cellular"}, True, False),
    ({"type": "wifi", "saveData": True}, False, False),
    ({}, True, True),
    (None, True, True),
    (None, False, False),  # an iPhone, which does not say
])
def test_only_a_connection_nobody_pays_for_is_used_early(connection, computer, free):
    assert call(MODULE, "unmetered", connection, computer) is free
