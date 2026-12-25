"""The by-day tree. Real hardlinks, in temporary folders only."""

from __future__ import annotations

import ctypes
import hashlib
import json
import os
import sqlite3
import stat
from pathlib import Path

import pytest

from photolib import days, reveal
from photolib.days import UNDATED, DaysRefused, Member, Tile, plan
from test_grid import make_grid, reveal_post, selected  # noqa: F401


class Library:
    """A migrated catalog over a small vault of read-only objects."""

    def __init__(self, conn: sqlite3.Connection, root: Path) -> None:
        self.conn = conn
        self.vault = root / "vault"
        self.days = root / "Photos by day"
        self.ledger = root / days.LEDGER
        self.vault.mkdir()

    def file(self, body: str, names: list[str], taken="2024-05-01T10:00:00", src="exif:DateTimeOriginal"):
        data = body.encode()
        sha = hashlib.sha256(data).hexdigest()
        ext = os.path.splitext(names[0])[1].lower()
        rel = f"{sha[:2]}\\{sha[2:4]}\\{sha}{ext}"
        path = self.vault / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
        path.chmod(stat.S_IREAD)
        self.conn.execute(
            "INSERT INTO file (sha256, size, ext, kind, taken_at, taken_src, vault_relpath, state,"
            " feature_ver) VALUES (?, ?, ?, 'image', ?, ?, ?, 'published', 't')",
            (sha, len(data), ext, taken, src, rel),
        )
        for n, name in enumerate(names):
            self.conn.execute(
                "INSERT INTO origin (path, root, ext, size, sha256, seen_at) VALUES (?, 'r', ?, 1, ?, 't')",
                (f"G:\\photos\\{body}{n}\\{name}", ext, sha),
            )
        return sha

    def tile(self, *shas: str) -> int:
        key = self.conn.execute("SELECT taken_at FROM file WHERE sha256 = ?", (shas[0],)).fetchone()[0]
        cursor = self.conn.execute(
            "INSERT INTO photo (rep_sha256, sort_key) VALUES (?, ?)", (shas[0], key or "-")
        )
        for sha in shas:
            self.conn.execute("INSERT INTO photo_member VALUES (?, ?)", (sha, cursor.lastrowid))
        return cursor.lastrowid

    def drop_tile(self, sha: str) -> None:
        self.conn.execute("DELETE FROM photo_member WHERE sha256 = ?", (sha,))
        self.conn.execute("DELETE FROM photo WHERE rep_sha256 = ?", (sha,))

    def object(self, sha: str) -> Path:
        rel = self.conn.execute("SELECT vault_relpath FROM file WHERE sha256 = ?", (sha,)).fetchone()[0]
        return self.vault / rel

    def run(self, **kwargs) -> days.Report:
        return days.run(self.conn, self.ledger, self.vault, self.days, **kwargs)

    def tree(self) -> list[str]:
        return sorted(p.relative_to(self.days).as_posix() for p in self.days.rglob("*") if p.is_file())


@pytest.fixture
def library(conn, tmp_path):
    return Library(conn, tmp_path)


def test_a_pair_lands_in_its_day_under_its_camera_name_and_costs_nothing(library):
    jpg = library.file("j", ["P1000.JPG", "copy of P1000.JPG", "P1000.JPG"])
    raw = library.file("r", ["P1000.RW2"])
    library.tile(jpg, raw)
    report = library.run()
    assert library.tree() == ["2024/2024-05-01/P1000.JPG", "2024/2024-05-01/P1000.RW2"]
    assert os.path.samefile(library.days / "2024/2024-05-01/P1000.JPG", library.object(jpg))
    assert (report.files, report.linked, report.removed) == (2, 2, 0)


def test_a_second_run_changes_nothing(library):
    library.tile(library.file("a", ["a.jpg"]))
    library.run()
    report = library.run()
    assert (report.linked, report.removed, report.blocked) == (0, 0, [])


def test_untrustworthy_dates_get_their_own_folder(library):
    library.tile(library.file("m", ["m.jpg"], src="mtime"))
    library.tile(library.file("n", ["n.jpg"], taken=None, src="none"))
    library.tile(library.file("f", ["20200102_030405.jpg"], taken="2020-01-02T03:04:05", src="filename"))
    library.tile(library.file("e", ["e-border.jpg"], taken="2021-06-18T11:28:20", src="match"))
    library.tile(library.file("o", ["o.jpg"], taken="2022-06-14T12:19:08", src="owner"))
    library.run()
    assert library.tree() == [
        "2020/2020-01-02/20200102_030405.jpg",
        "2021/2021-06-18/e-border.jpg",
        "2022/2022-06-14/o.jpg",
        f"{UNDATED}/m.jpg",
        f"{UNDATED}/n.jpg",
    ]


def test_only_visible_tiles_are_linked(library):
    library.file("hidden", ["hidden.jpg"])
    library.tile(library.file("a", ["a.jpg"]))
    library.run()
    assert library.tree() == ["2024/2024-05-01/a.jpg"]


def test_collisions_ignore_case_get_a_suffix_and_stay_put(library):
    first = library.file("1", ["IMG_1.jpg"], taken="2024-05-01T09:00:00")
    second = library.file("2", ["img_1.JPG"], taken="2024-05-01T11:00:00")
    library.tile(first)
    library.tile(second)
    library.run()
    before = library.tree()
    assert before == sorted(["2024/2024-05-01/IMG_1.jpg", f"2024/2024-05-01/img_1 ~{second[:6]}.JPG"])

    # An earlier photograph with the same name arrives, and must not take the name.
    earlier = library.file("0", ["IMG_1.jpg"], taken="2024-05-01T08:00:00")
    library.tile(earlier)
    library.run()
    assert set(before) < set(library.tree())
    assert f"2024/2024-05-01/IMG_1 ~{earlier[:6]}.jpg" in library.tree()


def test_a_colliding_pair_keeps_one_stem():
    tiles = [
        Tile("d", (Member("1" * 64, ".jpg", ("A.jpg",)),)),
        Tile("d", (Member("2" * 64, ".jpg", ("A.jpg",)), Member("3" * 64, ".rw2", ("A.rw2",)))),
    ]
    result = plan(tiles, {})
    assert result["2" * 64] == "d/A ~222222.jpg"
    assert result["3" * 64] == "d/A ~222222.rw2"


def test_two_members_with_one_name_do_not_collide():
    shas = [f"{n:064x}"[::-1] for n in range(1, 4)]
    tile = Tile("d", tuple(Member(sha, ".jpg", ("A.jpg",)) for sha in shas))
    assert len(set(plan([tile], {}).values())) == 3


@pytest.mark.parametrize("name", ["CON.jpg", "nul.jpg", "COM1.jpg", "trailing. .jpg", "a:b?.jpg", "é" * 300 + ".jpg"])
def test_awkward_names_become_ones_windows_accepts(library, name):
    library.tile(library.file("x", [name]))
    assert library.run().linked == 1
    (entry,) = (library.days / "2024/2024-05-01").iterdir()
    assert not os.path.isreserved(entry.name)
    assert len(entry.name.encode()) <= 255
    assert os.path.samefile(entry, next(library.vault.rglob("*.jpg")))


def test_a_path_past_260_characters(library, tmp_path):
    library.days = tmp_path / ("d" * 120) / ("e" * 100)
    sha = library.file("x", ["n" * 110 + ".jpg"])
    library.tile(sha)
    assert library.run().linked == 1
    library.drop_tile(sha)
    assert library.run().removed == 1
    assert library.object(sha).exists()


def test_a_dropped_tile_loses_its_link_and_never_its_object(library):
    sha = library.file("a", ["a.jpg"])
    library.tile(sha)
    library.run()
    library.drop_tile(sha)
    assert library.run().removed == 1
    assert library.tree() == []
    assert not (library.days / "2024").exists()
    assert library.object(sha).read_bytes() == b"a"
    assert not library.object(sha).stat().st_mode & stat.S_IWRITE  # still read-only


def test_the_last_copy_is_never_removed(library):
    sha = library.file("a", ["a.jpg"])
    library.tile(sha)
    library.run()
    library.object(sha).chmod(stat.S_IWRITE)
    library.object(sha).unlink()  # the vault loses it: the link is now the only copy
    library.drop_tile(sha)
    report = library.run()
    assert report.left == ["2024/2024-05-01/a.jpg"]
    assert (library.days / "2024/2024-05-01/a.jpg").read_bytes() == b"a"


def test_a_file_the_owner_put_in_place_of_a_link_is_left_alone(library):
    sha = library.file("a", ["a.jpg"])
    library.tile(sha)
    library.run()
    link = library.days / "2024/2024-05-01/a.jpg"
    assert days.unlink_name(link, library.object(sha))
    link.write_bytes(b"an edit")
    library.drop_tile(sha)
    assert library.run().left == ["2024/2024-05-01/a.jpg"]
    assert link.read_bytes() == b"an edit"


def test_a_foreign_file_is_never_replaced(library):
    folder = library.days / "2024/2024-05-01"
    folder.mkdir(parents=True)
    (folder / "A.JPG").write_bytes(b"mine")
    library.tile(library.file("a", ["a.jpg"]))
    assert library.run().blocked == ["2024/2024-05-01/a.jpg"]
    assert (folder / "A.JPG").read_bytes() == b"mine"
    assert days.recorded(library.ledger, library.days) == {}


def test_a_lost_ledger_adopts_the_links_it_finds(library):
    library.tile(library.file("a", ["a.jpg"]))
    library.run()
    library.ledger.unlink()
    report = library.run()
    assert (report.linked, report.blocked) == (1, [])
    assert len(days.recorded(library.ledger, library.days)) == 1


def test_a_corrected_date_moves_the_link(library):
    sha = library.file("a", ["a.jpg"])
    library.tile(sha)
    library.run()
    library.conn.execute("UPDATE file SET taken_at = '2023-01-02T00:00:00'")
    library.run()
    assert library.tree() == ["2023/2023-01-02/a.jpg"]


def test_dry_run_writes_nothing(library):
    library.tile(library.file("a", ["a.jpg"]))
    assert library.run(dry_run=True).linked == 1
    assert not library.days.exists() and not library.ledger.exists()


def test_unlink_name_refuses_the_object_itself_and_a_different_file(library, tmp_path):
    first, second = (library.object(library.file(b, ["a.jpg"])) for b in "12")
    assert not days.unlink_name(first, first)
    assert not days.unlink_name(first, second)
    assert first.exists() and second.exists()


def test_unsafe_roots_are_refused(library, tmp_path, monkeypatch):
    for bad in (library.vault, library.vault / "days", tmp_path, Path(tmp_path.anchor)):
        with pytest.raises(DaysRefused):
            days.check_roots(bad, library.vault)
    with pytest.raises(DaysRefused):
        days.check_roots(library.days, tmp_path / "no vault")

    real = Path.stat

    def other_volume(self, **kwargs):
        result = real(self, **kwargs)
        if self == library.vault:
            return os.stat_result(result[:2] + (result.st_dev + 1,) + result[3:])
        return result

    monkeypatch.setattr(Path, "stat", other_volume)
    with pytest.raises(DaysRefused, match="same volume"):
        days.check_roots(library.days, library.vault)


# --- reveal ------------------------------------------------------------------


@pytest.fixture
def linked(library, make_grid):  # noqa: F811
    """A server whose photo 1 is a pair, with the server's own catalog and ledger."""
    grid = make_grid(count=2)
    conn = sqlite3.connect(grid.roots.catalog_db)
    conn.execute("DELETE FROM photo")
    own = Library.__new__(Library)
    own.conn, own.vault = conn, grid.roots.vault_root
    own.days = own.vault.parent / "Photos by day"
    own.ledger = grid.roots.catalog_db.parent / days.LEDGER
    jpg, raw = own.file("j", ["P1.JPG"]), own.file("r", ["P1.RW2"])
    photo = own.tile(jpg, raw)
    conn.commit()
    own.run()
    conn.commit()
    object.__setattr__(grid.roots, "days_root", own.days)
    chosen: list = []
    grid.server.select = chosen.append
    yield grid, own, json.dumps({"id": photo}).encode(), chosen, (jpg, raw)
    conn.close()


def test_reveal_selects_the_whole_tile_in_its_day_folder(linked):
    grid, own, body, chosen, _ = linked  # noqa: F811
    assert reveal_post(grid, body)[0] == 204
    folder = own.days / "2024" / "2024-05-01"
    assert chosen == [[folder / "P1.JPG", folder / "P1.RW2"]]
    assert grid.spawns == []


def test_reveal_falls_back_to_the_vault_when_a_link_is_gone_or_replaced(linked):
    grid, own, body, chosen, (jpg, raw) = linked  # noqa: F811
    link = own.days / "2024/2024-05-01/P1.RW2"
    objects = [str(own.object(sha)) for sha in (jpg, raw)]
    assert days.unlink_name(link, own.object(raw))
    assert reveal_post(grid, body)[0] == 204
    link.write_bytes(b"something else")
    assert reveal_post(grid, body)[0] == 204
    assert chosen == [] and selected(grid.spawns) == objects * 2


def test_a_ledger_row_cannot_point_outside_the_tree(linked):
    grid, own, body, chosen, (jpg, _) = linked  # noqa: F811
    outside = own.days.parent / "outside.jpg"
    os.link(own.object(jpg), outside)
    ledger = days.open_ledger(own.ledger)
    ledger.execute("UPDATE link SET relpath = '../outside.jpg' WHERE sha256 = ?", (jpg,))
    ledger.close()
    assert reveal_post(grid, body)[0] == 204
    assert chosen == [] and len(grid.spawns) == 2


def test_select_hands_the_shell_every_file_of_one_folder(tmp_path):
    """Real shell item ids, with the call that opens a window replaced."""
    targets = [tmp_path / "a, b.jpg", tmp_path / "é.rw2"]
    for target in targets:
        target.write_bytes(b"x")
    seen = []

    def record(shell32, folder, count, children):
        shell32.ILCombine.restype = ctypes.c_void_p
        shell32.ILCombine.argtypes = [ctypes.c_void_p, ctypes.c_void_p]
        shell32.SHGetPathFromIDListW.argtypes = [ctypes.c_void_p, ctypes.c_wchar_p]
        for n in range(count):
            whole = shell32.ILCombine(folder, children[n])
            text = ctypes.create_unicode_buffer(260)
            assert shell32.SHGetPathFromIDListW(whole, text)
            shell32.ILFree(whole)
            seen.append(text.value)
        return 0

    reveal.open_and_select(targets, record)
    assert [Path(p).resolve() for p in seen] == [t.resolve() for t in targets]


def test_select_falls_back_to_one_window_a_file_when_the_shell_refuses(tmp_path):
    target = tmp_path / "a.jpg"
    target.write_bytes(b"x")
    spawned = []
    thread = reveal.select(
        [target], spawn=lambda command, exe: spawned.append(command), open_folder=lambda *_: -1
    )
    thread.join(10)
    assert len(spawned) == 1 and str(target) in spawned[0]
