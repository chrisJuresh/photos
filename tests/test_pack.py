"""The textures: what is packed, what survives a crash, and what the server's reader sees."""

from __future__ import annotations

import io
import shutil
import sqlite3
import subprocess
from collections import namedtuple

import pytest
import synthetic
from import_media import config_in
from PIL import Image

from photolib import migrate, pack
from photolib.config import mid_path, pack_root, substrate_path, thumb_path

COLOURS = [(250, 20, 20), (20, 250, 20), (20, 20, 250), (240, 240, 20), (20, 240, 240)]


class Shelf:
    """A library of plain-coloured thumbnails, and its pack."""

    def __init__(self, root) -> None:
        self.config = config_in(root)
        migrate.apply(self.config.catalog_db, self.config.state_db)
        self.root = pack_root(self.config.thumb_root)
        self.shas: list[str] = []  # oldest first

    def add(self, count: int = 1, *, thumbnails: bool = True) -> list[str]:
        first = len(self.shas)
        new = [synthetic.sha_of(f"tile-{first + i}") for i in range(count)]
        conn = sqlite3.connect(self.config.catalog_db)
        try:
            synthetic.insert(conn, [
                (first + i + 1, sha, "image", f"2025-01-{first + i + 1:02d}T00:00:00", 400, 300, None)
                for i, sha in enumerate(new)
            ])
        finally:
            conn.close()
        for i, sha in enumerate(new):
            if thumbnails:
                self.draw(sha, COLOURS[(first + i) % len(COLOURS)])
        self.shas += new
        return new

    def draw(self, sha: str, colour) -> None:
        path = thumb_path(self.config.thumb_root, sha)
        path.parent.mkdir(parents=True, exist_ok=True)
        Image.new("RGB", (384, 288), colour).save(path, "WEBP")

    def substrate(self, sha: str, size=(1536, 1024), colour=(250, 20, 20)) -> None:
        path = substrate_path(self.config.substrate_root, sha)
        path.parent.mkdir(parents=True, exist_ok=True)
        Image.new("RGB", size, colour).save(path, "WEBP")

    def run(self, edge: int = pack.EDGE, **kwargs) -> dict:
        """The tally of one size. Both are always packed."""
        return pack.run(self.config, **kwargs)[edge]

    def packed(self) -> list[str]:
        return [d.hex() for d in pack.digests(self.root, 0, pack.slots(self.root))]

    def files(self) -> tuple[bytes, bytes]:
        return (self.root / pack.TILES).read_bytes(), (self.root / pack.SHAS).read_bytes()


@pytest.fixture
def shelf(tmp_path) -> Shelf:
    return Shelf(tmp_path)


def colour_of(texture: bytes, edge: int = pack.EDGE) -> tuple[int, ...]:
    """The middle pixel of a BC1 texture, read back through Pillow."""
    out = io.BytesIO()
    Image.new("RGB", (edge, edge)).save(out, "DDS", pixel_format="DXT1")
    header = out.getvalue()[:-(edge * edge // 2)]
    with Image.open(io.BytesIO(header + texture)) as image:
        return image.convert("RGB").getpixel((edge // 2, edge // 2))


# --- packing ---------------------------------------------------------------------


def test_every_photograph_is_packed_newest_first(shelf):
    shelf.add(5)
    assert shelf.run() == {"added": 5, "absent": 0, "broken": 0, "packed": 5}
    assert shelf.packed() == shelf.shas[::-1]
    tiles, shas = shelf.files()
    assert (len(tiles), len(shas)) == (5 * 32768, 5 * 32)


def test_a_slot_holds_its_own_photograph(shelf):
    shelf.add(5)
    shelf.run()
    for texture, wanted in zip(pack.Reader(shelf.root).read(shelf.shas), COLOURS):
        assert len(texture) == 32768
        assert all(abs(a - b) < 16 for a, b in zip(colour_of(texture), wanted))


def test_more_than_one_batch_keeps_its_order(shelf, monkeypatch):
    monkeypatch.setattr(pack, "BATCH_BYTES", 2 * pack.SLOT)
    shelf.add(5)
    shelf.run()
    assert shelf.packed() == shelf.shas[::-1]


def test_a_second_run_packs_only_what_is_new(shelf, monkeypatch):
    shelf.add(3)
    shelf.run()
    before = shelf.files()
    asked = []
    real = pack.encode
    monkeypatch.setattr(pack, "encode", lambda config, sha: asked.append(sha) or real(config, sha))

    assert shelf.run()["added"] == 0
    assert asked == [] and shelf.files() == before

    new = shelf.add(2)
    assert shelf.run()["added"] == 2
    assert sorted(asked) == sorted(new)
    assert all(now.startswith(then) for now, then in zip(shelf.files(), before))


def test_a_photograph_added_while_it_runs_is_packed_too(shelf, monkeypatch):
    """A rebuild's own run is refused while the one the server started has the lock."""
    shelf.add(2)
    real, late = pack.append, []

    def append(root, tiles, size):
        real(root, tiles, size)
        if not late:
            late.extend(shelf.add())

    monkeypatch.setattr(pack, "append", append)
    assert shelf.run()["added"] == 3
    assert shelf.packed()[-1] == late[0]


def test_a_torn_tail_is_cut_off_and_packed_again(shelf):
    shelf.add(4)
    shelf.run()
    whole = shelf.files()
    # Killed part of the way through the last slot's data, and through a digest.
    with open(shelf.root / pack.TILES, "r+b") as handle:
        handle.truncate(3 * pack.SLOT + 100)
    with open(shelf.root / pack.SHAS, "ab") as handle:
        handle.write(b"torn")
    assert pack.slots(shelf.root) == 3

    assert shelf.run() == {"added": 1, "absent": 0, "broken": 0, "packed": 4}
    assert shelf.files() == whole


def test_data_without_its_digest_does_not_count(shelf):
    shelf.add(2)
    shelf.run()
    whole = shelf.files()
    with open(shelf.root / pack.TILES, "ab") as handle:
        handle.write(b"\0" * pack.SLOT)
    assert shelf.run()["added"] == 0
    assert shelf.files() == whole


def test_the_data_is_written_before_the_digests(shelf, monkeypatch):
    """A crash between the two leaves nothing that claims a texture it does not have."""
    shelf.add(2)

    def dies(_):
        raise OSError("the disk went away")

    monkeypatch.setattr(pack.os, "fsync", dies)
    with pytest.raises(OSError):
        shelf.run()
    assert (shelf.root / pack.TILES).stat().st_size
    assert (shelf.root / pack.SHAS).stat().st_size == 0
    monkeypatch.undo()
    assert shelf.run()["added"] == 2


def test_a_corrupt_thumbnail_is_reported_and_passed_over(shelf, capsys):
    shelf.add(3)
    bad = shelf.shas[1]
    thumb_path(shelf.config.thumb_root, bad).write_bytes(b"not a webp")
    assert shelf.run() == {"added": 2, "absent": 0, "broken": 1, "packed": 2}
    assert bad in capsys.readouterr().out
    assert shelf.packed() == [shelf.shas[2], shelf.shas[0]]


def test_a_photograph_with_no_thumbnail_is_counted(shelf):
    shelf.add(2)
    shelf.add(1, thumbnails=False)
    assert shelf.run() == {"added": 2, "absent": 1, "broken": 0, "packed": 2}


def test_a_dry_run_writes_nothing(shelf, capsys):
    shelf.add(3)
    assert pack.main(["--dry-run"], shelf.config) == 0
    assert "3 owed" in capsys.readouterr().out
    assert not shelf.root.exists()


def test_a_disk_error_does_not_fail_apply_to_grid(shelf, monkeypatch, capsys):
    shelf.add(1)

    def broken(*_):
        raise PermissionError("locked")

    monkeypatch.setattr(pack, "append", broken)
    assert pack.main([], shelf.config) == 0
    assert "locked" in capsys.readouterr().out


def test_a_full_disk_is_refused_before_anything_is_packed(shelf, monkeypatch, capsys):
    shelf.add(3)
    usage = namedtuple("usage", "total used free")
    monkeypatch.setattr(shutil, "disk_usage", lambda _: usage(10**6, 10**6, pack.SLOT))
    assert pack.main([], shelf.config) == 0
    assert "refused" in capsys.readouterr().out
    assert pack.slots(shelf.root) == 0


# --- the larger size ----------------------------------------------------------------


def test_a_photograph_with_a_substrate_has_the_larger_ones_too(shelf):
    first, second = shelf.add(2)
    shelf.substrate(first, colour=(20, 250, 20))
    tally = pack.run(shelf.config)
    assert tally[pack.EDGE]["packed"] == 2
    assert tally[pack.LARGE.edge] == {"added": 1, "absent": 1, "broken": 0, "packed": 1}

    there, not_there = pack.Reader(shelf.root, pack.LARGE).read([first, second])
    assert not_there is None and len(there) == pack.LARGE.slot
    assert colour_of(there, pack.LARGE.edge) == pytest.approx((20, 250, 20), abs=12)
    with Image.open(mid_path(shelf.config.thumb_root, first)) as mid:
        assert mid.size == (768, 512)
    assert shelf.run(pack.LARGE.edge)["added"] == 0


def test_a_small_photograph_is_not_enlarged(shelf):
    [sha] = shelf.add()
    shelf.substrate(sha, (500, 300))
    shelf.run()
    with Image.open(mid_path(shelf.config.thumb_root, sha)) as mid:
        assert mid.size == (500, 300)


def test_whatever_is_in_the_pack_has_its_picture(shelf, monkeypatch):
    """The picture goes first, so a run that is cut short makes it again rather than never."""
    [sha] = shelf.add()
    shelf.substrate(sha)
    monkeypatch.setattr(pack.os, "replace", lambda *_: (_ for _ in ()).throw(OSError("full")))
    assert shelf.run(pack.LARGE.edge)["broken"] == 1
    monkeypatch.undo()
    assert shelf.run(pack.LARGE.edge)["added"] == 1
    assert mid_path(shelf.config.thumb_root, sha).is_file()


def test_a_second_writer_leaves_cleanly(shelf, capsys):
    shelf.add(2)
    with pack.only_one(shelf.root):
        assert pack.main([], shelf.config) == 0
        assert "already being packed" in capsys.readouterr().out
        assert pack.slots(shelf.root) == 0
    assert pack.main([], shelf.config) == 0  # the lock file stays, and holds nothing up
    assert pack.slots(shelf.root) == 2


def test_the_server_starts_it_with_no_window_and_no_stdin(monkeypatch):
    seen = {}
    monkeypatch.setattr(
        subprocess, "Popen", lambda args, **kwargs: seen.update(kwargs, args=args)
    )
    pack.start()
    assert seen["args"][1:] == ["-m", "photolib.pack"]
    assert seen["stdin"] == subprocess.DEVNULL
    assert seen["creationflags"] == subprocess.CREATE_NO_WINDOW


# --- reading -----------------------------------------------------------------------


def test_a_reader_with_no_pack_finds_nothing(shelf):
    assert pack.Reader(shelf.root).read(["a" * 64, "b" * 64]) == [None, None]


def test_a_reader_sees_the_pack_appear_and_grow(shelf):
    reader = pack.Reader(shelf.root)
    first = shelf.add(2)
    assert reader.read(first) == [None, None]
    shelf.run()
    assert None not in reader.read(first)

    second = shelf.add(1)
    assert reader.read(second) == [None]
    shelf.run()
    assert None not in reader.read(first + second)


def test_a_reader_forgets_a_pack_that_was_made_again(shelf):
    """The slots are in another order then, and an old one is another photograph."""
    old = shelf.add(1)
    shelf.run()
    reader = pack.Reader(shelf.root)
    texture = reader.read(old)
    shelf.add(1)
    shutil.rmtree(shelf.root)
    shelf.run()
    assert shelf.packed()[0] != old[0]
    assert reader.read(old) == texture
