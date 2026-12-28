"""The painter's larger pictures: which are fetched, which are kept, and which give way."""

from __future__ import annotations

import json
import subprocess

from client_js import ROOT, needs_node

# A graphics card that only counts, and a server that has everything but what starts with "no".
# Each step says what is wanted or pinned; `all` waits for everything on its way.
SCRIPT = """
import { createCloseups } from "./ui/src/lib/closeups.js";
globalThis.requestAnimationFrame = (then) => setTimeout(then, 0);
globalThis.cancelAnimationFrame = clearTimeout;
const asked = [];
globalThis.fetch = async (url) => {
  const hashes = url.split("=")[1].split(".");
  asked.push(hashes);
  const there = hashes.map((hash) => !hash.startsWith("no"));
  const body = new Uint8Array(hashes.length + there.filter(Boolean).length * 204800);
  there.forEach((one, i) => (body[i] = one ? 1 : 0));
  return { ok: true, arrayBuffer: async () => body.buffer };
};
let textures = 0;
const gl = new Proxy({ NO_ERROR: 0, SIGNALED: 1, getError: () => (textures > MOST ? 1 : 0),
  createTexture: () => ({ id: textures++ }), deleteTexture: () => textures--, getSyncParameter: () => 1 },
  { get: (own, name) => own[name] ?? (/^[A-Z]/.test(name) ? name : () => ({})) });
const { most, steps } = JSON.parse(process.argv[1]);
const MOST = most;
const told = new Set();
const closeups = createCloseups(gl, 0, (hashes) => hashes.forEach((hash) => told.add(hash)));
const out = [];
for (const { want, pin, look } of steps) {
  if (pin) closeups.pin(new Set(pin));
  if (want) closeups.want(want);
  await new Promise((done) => setTimeout(done, 250));
  out.push(look.map((hash) => closeups.find(hash)).map((at) => at && [at.texture.id, at.layer]));
}
process.stdout.write(JSON.stringify({ out, asked, told: [...told] }));
process.exit();
"""


def run(steps, *, most=24):
    result = subprocess.run(
        ["node", "--input-type=module", "-e", SCRIPT, json.dumps({"most": most, "steps": steps})],
        cwd=ROOT, input="", capture_output=True, text=True, timeout=60, check=True,
    )
    return json.loads(result.stdout)


def names(kind: str, count: int) -> list[str]:
    return [f"{kind}{at}" for at in range(count)]


@needs_node
def test_the_most_wanted_are_asked_for_first_and_each_once():
    want = names("a", 20)
    ran = run([{"want": want, "look": want}, {"want": want[::-1], "look": want}])
    assert [hash for hashes in ran["asked"] for hash in hashes] == want
    assert None not in ran["out"][0] and ran["out"][0] == ran["out"][1]
    assert len({tuple(at) for at in ran["out"][0]}) == 20  # no two in one place
    assert set(ran["told"]) == set(want)


@needs_node
def test_one_that_is_not_there_is_not_asked_for_over_and_over():
    ran = run([{"want": ["no1", "a1"], "look": ["no1", "a1"]}, {"want": ["no1"], "look": ["no1"]}])
    assert ran["out"][0][0] is None and ran["out"][0][1] is not None
    assert ran["asked"] == [["no1", "a1"]]


@needs_node
def test_what_is_no_longer_wanted_gives_way_unless_it_is_being_drawn():
    """On a card with memory for one texture, which is 32 photographs."""
    old, new = names("a", 32), names("b", 30)
    ran = run([
        {"want": old, "look": old},
        {"want": new, "pin": ["a3", "a7"], "look": [*new, "a3", "a7", "a0"]},
    ], most=1)
    assert None not in ran["out"][0]
    *here, a3, a7, a0 = ran["out"][1]
    assert None not in here
    assert [a3, a7] == [ran["out"][0][3], ran["out"][0][7]]
    assert a0 is None


@needs_node
def test_on_a_small_card_the_nearest_have_the_places():
    old, new = names("a", 40), names("b", 20)
    ran = run([{"want": old, "look": []}, {"want": [*new, *old], "look": new}], most=1)
    assert None not in ran["out"][1]


@needs_node
def test_more_than_there_is_room_for_does_not_go_round_for_ever():
    want = names("a", 40)
    ran = run([{"want": want, "look": want}], most=1)
    assert ran["out"][0].count(None) == 8
    assert sum(len(hashes) for hashes in ran["asked"]) == 40
