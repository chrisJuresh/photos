"""The backup, over a plain directory and over a fake ssh.

The fake runs the real remote scripts in a local `sh` against a temporary
directory. No test runs ssh or reaches another machine.
"""

from __future__ import annotations

import dataclasses
import hashlib
import io
import json
import os
import re
import shutil
import sqlite3
import subprocess
import tarfile
from pathlib import Path

import pytest

from photolib import backup, days
from photolib.backup import BackupRefused
from photolib.backup_target import (
    BadSource,
    Item,
    LocalTarget,
    SshTarget,
    TargetError,
    batches,
    parse,
    safe_rel,
)
from photolib.config import Config
from test_days import Library

GIT_BIN = Path(r"C:\Program Files\Git\usr\bin")
SH = GIT_BIN / "sh.exe"


def posix(path: Path) -> str:
    """`C:\\a` as Git's sh spells it."""
    return f"/{path.drive[0].lower()}{path.as_posix()[2:]}"


class FakeSsh:
    """Runs the remote command locally. `cut` ends the next stdin after that many bytes."""

    def __init__(self) -> None:
        self.calls: list[list[str]] = []
        self.cut: int | None = None

    def __call__(self, argv, **kwargs):
        self.calls.append(argv)
        env = {**os.environ, "PATH": f"{GIT_BIN};{os.environ['PATH']}", "MSYS": "winsymlinks"}
        process = subprocess.Popen([str(SH), "-c", argv[-1]], env=env, **kwargs)
        if self.cut is not None and ".complete" in argv[-1]:
            process.stdin = CutPipe(process.stdin, self.cut)
            self.cut = None
        return process


class Tee:
    """Keeps a copy of one stdin in `streams`."""

    def __init__(self, pipe, streams: list) -> None:
        self.pipe, self.kept = pipe, []
        streams.append(self.kept)

    def write(self, data) -> int:
        self.kept.append(bytes(data))
        return self.pipe.write(data)

    def flush(self) -> None:
        self.pipe.flush()

    def close(self) -> None:
        self.pipe.close()


class CutPipe:
    """A connection that drops: takes some bytes, then closes and fails."""

    def __init__(self, pipe, left: int) -> None:
        self.pipe, self.left = pipe, left

    def write(self, data) -> int:
        self.pipe.write(data[: self.left])
        self.left -= len(data)
        if self.left <= 0:
            self.pipe.close()
            raise BrokenPipeError("connection lost")
        return len(data)

    def flush(self) -> None:
        self.pipe.flush()

    def close(self) -> None:
        self.pipe.close()


@pytest.fixture
def place(tmp_path):
    """(target, its directory on this disk)."""
    root = tmp_path / "disk" / "photolib"
    root.parent.mkdir()
    return LocalTarget(root), root


@pytest.fixture(params=["directory", "ssh"])
def either(request, tmp_path):
    """`place`, and again over the fake ssh, which is slow: forks are, on Windows."""
    root = tmp_path / "server disk" / "photolib"
    root.parent.mkdir()
    if request.param == "directory":
        return LocalTarget(root), root
    if not SH.is_file():
        pytest.skip("needs Git's sh to stand in for the server")
    return SshTarget("server", posix(root), popen=FakeSsh(), ssh="ssh.exe"), root


class Site:
    """A small library with everything a backup covers."""

    def __init__(self, conn, tmp_path: Path) -> None:
        self.home = tmp_path / "home"
        self.home.mkdir()
        self.library = Library(conn, self.home)
        self.library.ledger = tmp_path / days.LEDGER
        absent = tmp_path / "absent"
        values = {
            f.name: "unused" if f.type == "str" else absent / f.name
            for f in dataclasses.fields(Config)
        }
        self.config = Config(
            **{
                **values,
                "vault_root": self.library.vault,
                "days_root": self.library.days,
                "thumb_root": self.home / "thumb",
                "substrate_root": self.home / "substrate",
                "catalog_db": tmp_path / "catalog.sqlite3",
                "state_db": tmp_path / "state.sqlite3",
                "backup_target": "unused:/backup",
            }
        )
        self.jpg = self.library.file("jpg", ["P 1.JPG"])
        self.raw = self.library.file("raw", ["P 1.RW2"])
        self.library.tile(self.jpg, self.raw)
        # Triaged out one at a time: its original and previews are all still here.
        self.hidden = self.library.file("hidden", ["h.jpg"])
        for sha, says in ((self.jpg, ""), (self.hidden, "hidden ")):
            for root in (self.config.thumb_root, self.config.substrate_root):
                (root / sha[:2]).mkdir(parents=True, exist_ok=True)
                (root / sha[:2] / f"{sha}.webp").write_bytes((says + root.name).encode())
            conn.execute(
                "UPDATE file SET thumbhash = ? WHERE sha256 = ?", (f"{says}blur".encode(), sha)
            )
        (self.library.vault / "origins.jsonl").write_text("{}\n")
        self.config_path = self.home / "config.toml"
        self.config_path.write_text("a = 1\n")
        (self.home / ".env").write_text("IMMICH=sekrit-key\n")
        self.hub = self.home / "hub"
        for name in (
            "checkpoints/dinov2_vits14_pretrain.pth",
            "checkpoints/47534e2_face_detection_yunet_2023mar.onnx",
            "checkpoints/47534e2_face_recognition_sface_2021dec.onnx",
            "checkpoints/fasterrcnn_resnet50_fpn_v2_coco-dd69338a.pth",
            "checkpoints/photolib_taste_1.pth",
            "checkpoints/photolib_taste_2.pth",
            "checkpoints/photolib_covers_1.pth",
            "checkpoints/photolib_best_1.pth",
            "checkpoints/photolib_style_1.pth",
            "checkpoints/dinov3_vitl16_pretrain_lvd1689m-8aa4cbdd.pth",
            "checkpoints/photolib_match_1.pth",
            "checkpoints/photolib_judge_1.pth",
            "checkpoints/scrfd_10g_bnkps.onnx",
            "checkpoints/lvface_b_glint360k.onnx",
            "checkpoints/adaface_ir101_webface12m.safetensors",
            "checkpoints/avito_siglip2_giant_vision.safetensors",
            "checkpoints/photolib_pets_1.pth",
            "checkpoints/unrelated.pth",
            "facebookresearch_dinov2_main/hubconf.py",
            "facebookresearch_dinov2_main/dinov2/hub/__init__.py",
            "facebookresearch_dinov2_main/dinov2/__init__.py",
            "facebookresearch_dinov2_main/.env",
        ):
            path = self.hub / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(name.encode())
        self.labels = sqlite3.connect(tmp_path / "labels.sqlite3", isolation_level=None)
        self.labels.execute("PRAGMA journal_mode = WAL")
        self.labels.execute("PRAGMA wal_autocheckpoint = 0")
        self.labels.execute("CREATE TABLE answer (x)")
        self.labels.execute("INSERT INTO answer VALUES ('only in the WAL')")
        self.run_days()

    def run_days(self) -> None:
        self.library.run()

    def backup(self, target, stamp="20260101T000000Z", **kwargs):
        kwargs.setdefault("init", True)
        return backup.backup(
            self.config,
            target,
            config_path=self.config_path,
            hub=self.hub,
            stamp=stamp,
            sleep=lambda _: None,
            **kwargs,
        )

    def vault_rel(self, sha: str) -> str:
        return "vault/" + self.library.object(sha).relative_to(self.library.vault).as_posix()


@pytest.fixture
def site(conn, tmp_path):
    made = Site(conn, tmp_path)
    yield made
    made.labels.close()


def files(root: Path) -> dict[str, bytes]:
    return {p.relative_to(root).as_posix(): p.read_bytes() for p in root.rglob("*") if p.is_file()}


# --- a whole backup ----------------------------------------------------------


def test_a_backup_holds_the_whole_gallery_and_no_secret(site, either):
    target, root = either
    report = site.backup(target)
    assert report.problems == []
    there = files(root)
    for sha, body in ((site.jpg, b"jpg"), (site.raw, b"raw")):
        assert there[site.vault_rel(sha)] == body
    assert there[f"thumb/{site.jpg[:2]}/{site.jpg}.webp"] == b"thumb"
    assert there[f"substrate/{site.jpg[:2]}/{site.jpg}.webp"] == b"substrate"
    assert "models/facebookresearch_dinov2_main/dinov2/hub/__init__.py" in there
    assert "models/checkpoints/unrelated.pth" not in there
    names = {rel.split("-")[0] for rel in there if rel.startswith("data/")}
    # This library never uploaded to Immich, so it has no ledger for that.
    assert names == {f"data/{n}" for n in ("state", "labels", "days", "catalog", "origins", "config")}
    assert not any(".env" in rel for rel in there)
    assert not any(b"sekrit" in body for body in there.values())
    assert "RESTORE.md" in there
    assert not any(rel.startswith(".incoming/") for rel in there)
    if isinstance(target, SshTarget):  # no file name reached a command line
        for argv in target.popen.calls:
            assert argv[0] == "ssh.exe" and argv[-2] == "server" and "BatchMode=yes" in argv
            assert "ConnectTimeout=30" in argv
            assert not re.search(r"[0-9a-f]{64}|P 1", argv[-1])


def test_nothing_of_a_triaged_out_photograph_is_sent(site, place):
    target, root = place
    site.backup(target)
    there = files(root)
    assert not any(site.hidden in rel for rel in there)
    assert not any(b"hidden" in body for body in there.values() if len(body) < 100)
    (catalog,) = (body for rel, body in there.items() if rel.startswith("data/catalog-"))
    assert b"hidden blur" not in catalog and b"blur" in catalog
    # Which it was, and that it was turned down, is still known. The real catalog is untouched.
    assert site.hidden.encode() in catalog
    blurs = site.library.conn.execute("SELECT count(*) FROM file WHERE thumbhash IS NOT NULL")
    assert blurs.fetchone() == (2,)


def test_what_is_sent_can_be_read_only_by_the_account_there(site, ssh):
    target, _, fake = ssh
    sent = []

    def record(argv, **kwargs):
        process = fake(argv, **kwargs)
        if ".complete" in argv[-1]:
            process.stdin = Tee(process.stdin, sent)
        return process

    target.popen = record
    assert site.backup(target).problems == []
    assert all("umask 077" in argv[-1] for argv in fake.calls)
    assert any('chmod 700 "$1"' in argv[-1] for argv in fake.calls)
    modes = set()
    for stream in sent:
        with tarfile.open(fileobj=io.BytesIO(b"".join(stream)), mode="r|") as tar:
            modes |= {info.mode for info in tar}
    assert modes == {0o400, 0o600}


def test_what_was_triaged_out_after_it_was_sent_is_counted(site, place, capsys):
    target, _ = place
    site.backup(target)
    assert "triaged out since" not in capsys.readouterr().out
    site.library.conn.execute("DELETE FROM photo_member")
    site.backup(target, "20260102T000000Z")
    assert "4 files there are of photographs triaged out since" in capsys.readouterr().out


def test_the_by_day_tree_is_browsable_there_and_costs_nothing(site, place):
    target, root = place
    site.backup(target)
    folder = root / "by-day/2024/2024-05-01"
    assert sorted(p.name for p in folder.iterdir()) == ["P 1.JPG", "P 1.RW2"]
    assert os.path.samefile(folder / "P 1.JPG", root / site.vault_rel(site.jpg))


def test_a_second_run_sends_nothing(site, place):
    target, root = place
    site.backup(target)
    before = files(root)
    report = site.backup(target, "20260102T000000Z", init=False)
    assert (report.sent, report.problems) == (0, [])
    after = files(root)
    assert {k for k in after if k not in before} == {"manifests/20260102T000000Z.json"}


def test_only_the_new_photograph_is_sent(site, place):
    target, _ = place
    site.backup(target)
    site.library.tile(site.library.file("new", ["new.jpg"]))
    assert site.backup(target, "20260102T000000Z", groups=["photos"]).sent == 1


def test_dry_run_writes_nothing_even_on_an_empty_target(site, place):
    target, root = place
    site.backup(target, dry_run=True, init=False)
    assert not root.exists()


def test_an_empty_target_needs_init(site, place):
    target, root = place
    with pytest.raises(BackupRefused, match="--init"):
        site.backup(target, init=False)
    assert not root.exists()


def test_a_missing_parent_is_not_created(site, tmp_path):
    with pytest.raises((TargetError, OSError)):
        site.backup(LocalTarget(tmp_path / "not mounted" / "photolib"))
    assert not (tmp_path / "not mounted").exists()


def test_too_little_space_is_refused(site, place, monkeypatch):
    target, root = place
    monkeypatch.setattr(target, "free", lambda: 1)
    with pytest.raises(BackupRefused, match="free"):
        site.backup(target)
    assert not root.exists()


# --- databases ---------------------------------------------------------------


def test_rows_still_in_the_wal_are_in_the_snapshot(site, place, tmp_path):
    # The control: the database file alone does not have them.
    shutil.copy(tmp_path / "labels.sqlite3", tmp_path / "plain-copy.sqlite3")
    with pytest.raises(sqlite3.DatabaseError):
        sqlite3.connect(tmp_path / "plain-copy.sqlite3").execute("SELECT * FROM answer").fetchall()

    target, root = place
    site.backup(target, groups=["data"])
    manifest = json.loads((root / "manifest.json").read_bytes())
    entry = manifest["data"]["labels"]
    assert entry["rows"] == {"answer": 1}
    conn = sqlite3.connect(root / entry["path"])
    assert conn.execute("SELECT x FROM answer").fetchall() == [("only in the WAL",)]
    conn.close()


def test_the_weights_are_the_ones_the_stacking_pass_loads():
    looks = pytest.importorskip("photolib.looks")
    people = pytest.importorskip("photolib.people")
    taste = pytest.importorskip("photolib.taste")
    best = pytest.importorskip("photolib.best")
    style = pytest.importorskip("photolib.style")
    matches = pytest.importorskip("photolib.matches")
    judge = pytest.importorskip("photolib.judge")
    covers = pytest.importorskip("photolib.covers")
    faces = pytest.importorskip("photolib.faces")
    pets = pytest.importorskip("photolib.pets")
    assert set(backup.MODEL_FILES) == {
        f"checkpoints/{looks.MODEL}_pretrain.pth",
        f"checkpoints/{looks.FACE_FILE}",
        f"checkpoints/{people.FACE_FILE}",
        f"checkpoints/{people.BODY_FILE}",
        f"checkpoints/{taste.MODEL_FILE}",
        f"checkpoints/{taste.COVER_FILE}",
        f"checkpoints/{covers.MODEL_FILE}",
        f"checkpoints/{best.MODEL_FILE}",
        f"checkpoints/{style.MODEL_FILE}",
        f"checkpoints/{matches.MODEL_FILE}",
        f"checkpoints/{matches.HEAD_FILE}",
        f"checkpoints/{judge.MODEL_FILE}",
        f"checkpoints/{faces.FINDER_FILE}",
        f"checkpoints/{faces.VIT_FILE}",
        f"checkpoints/{faces.IR_FILE}",
        f"checkpoints/{pets.MODEL_FILE}",
        f"checkpoints/{pets.KINDS_FILE}",
    }
    # As torch hub names the folder of a commit: owner, repository, commit.
    assert matches.CODE.replace("/", "_").replace(":", "_") in backup.MODEL_CODE


def test_missing_weights_are_reported_and_the_rest_is_sent(site, place):
    target, root = place
    (site.hub / backup.MODEL_FILES[0]).unlink()
    (problem,) = site.backup(target, groups=["models"]).problems
    assert "dinov2_vits14" in problem
    assert (root / "models" / backup.MODEL_FILES[1]).exists()


def test_every_table_of_state_comes_back_known_here_or_not(site, place, tmp_path):
    """The owner's stack corrections are in tables this module has never heard of."""
    target, _ = place
    conn = site.library.conn
    for name in ("stack_fix", "stack_cover", "some_later_table"):
        conn.execute(f"CREATE TABLE IF NOT EXISTS state.{name} (one TEXT)")
    conn.execute("INSERT INTO state.some_later_table VALUES ('kept')")
    tables = "SELECT name FROM {}sqlite_master WHERE type = 'table' ORDER BY 1"
    expected = conn.execute(tables.format("state.")).fetchall()
    site.backup(target, groups=["data"])
    backup.restore(target, tmp_path / "restored", sleep=lambda _: None)
    restored = sqlite3.connect(tmp_path / "restored/photolib/state.sqlite3")
    assert restored.execute(tables.format("")).fetchall() == expected
    assert restored.execute("SELECT one FROM some_later_table").fetchall() == [("kept",)]
    restored.close()


def test_old_catalogs_are_pruned_and_every_labels_snapshot_is_kept(site, place, monkeypatch):
    monkeypatch.setattr(backup, "CATALOGS_KEPT", 2)
    target, root = place
    for n in range(1, 5):
        site.labels.execute("INSERT INTO answer VALUES (?)", (n,))
        site.library.conn.execute("UPDATE file SET phash = ?", (n,))
        site.backup(target, f"202601{n:02}T000000Z", groups=["data"])
    kept = sorted(p.name for p in (root / "data").iterdir())
    assert sum(name.startswith("labels-") for name in kept) == 4
    assert [n for n in kept if n.startswith("catalog-")] == [
        f"catalog-202601{n:02}T000000Z.sqlite3" for n in range(3, 5)
    ]


def test_a_damaged_database_does_not_replace_the_good_snapshot(site, place, tmp_path):
    target, root = place
    site.backup(target, groups=["data"])
    good = json.loads((root / "manifest.json").read_bytes())["data"]["state"]
    (tmp_path / "days.sqlite3").write_bytes(b"not a database" * 100)
    report = site.backup(target, "20260102T000000Z", groups=["data"])
    manifest = json.loads((root / "manifest.json").read_bytes())
    assert any("days.sqlite3" in problem for problem in report.problems)
    assert manifest["data"]["state"] == good
    assert manifest["data"]["days"]["path"] == "data/days-20260101T000000Z.sqlite3"


# --- never losing or damaging anything there ---------------------------------


def test_a_corrupt_original_is_reported_and_not_sent(site, place):
    target, root = place
    path = site.library.object(site.raw)
    path.chmod(0o600)
    path.write_bytes(b"rot")  # same length as "raw"
    report = site.backup(target)
    assert any(site.raw in problem for problem in report.problems)
    assert not (root / site.vault_rel(site.raw)).exists()
    assert (root / site.vault_rel(site.jpg)).read_bytes() == b"jpg"


def test_a_missing_or_short_original_does_not_stop_the_rest(site, place):
    target, root = place
    site.library.tile(site.hidden)
    for sha, body in ((site.raw, None), (site.hidden, b"hid")):
        path = site.library.object(sha)
        path.chmod(0o600)
        path.unlink() if body is None else path.write_bytes(body)
    assert len(site.backup(target).problems) == 2
    assert (root / site.vault_rel(site.jpg)).exists()


def test_put_never_replaces_a_file(either, tmp_path):
    target, root = either
    target.init()
    source = tmp_path / "new"
    source.write_bytes(b"new!")
    (root / "vault").mkdir()
    (root / "vault/x").write_bytes(b"old!")
    target.put([Item("vault/x", source, 4)], "checksums/1.sha256")
    assert (root / "vault/x").read_bytes() == b"old!"


def test_a_file_of_the_wrong_size_is_kept_aside_and_sent_again(site, either):
    target, root = either
    site.backup(target, groups=["photos"])
    there = root / site.vault_rel(site.jpg)
    there.chmod(0o600)
    there.write_bytes(b"half a jp")
    assert site.backup(target, "20260102T000000Z", groups=["photos"]).problems == []
    assert there.read_bytes() == b"jpg"
    aside = root / ".set-aside/20260102T000000Z"
    assert (aside / site.vault_rel(site.jpg)).read_bytes() == b"half a jp"
    link = root / "by-day/2024/2024-05-01/P 1.JPG"
    assert os.path.samefile(link, there)


def test_photographs_dropped_from_the_library_stay_on_the_target(site, place):
    target, root = place
    site.backup(target)
    site.library.conn.execute("DELETE FROM photo_member WHERE sha256 = ?", (site.raw,))
    site.library.conn.execute("UPDATE file SET state = 'excluded' WHERE sha256 = ?", (site.raw,))
    site.run_days()
    site.backup(target, "20260102T000000Z")
    assert (root / site.vault_rel(site.raw)).read_bytes() == b"raw"
    assert not (root / "by-day/2024/2024-05-01/P 1.RW2").exists()  # only its by-day name went


def test_by_day_never_removes_or_replaces_what_it_did_not_make(either):
    target, root = either
    target.init()
    for name in ("vault/a", "vault/b", "by-day/d/foreign.jpg", "by-day/d/unlisted.jpg"):
        (root / name).parent.mkdir(parents=True, exist_ok=True)
        (root / name).write_bytes(name.encode())
    first = [("vault/a", "by-day/d/a.jpg"), ("vault/b", "by-day/d/b.jpg")]
    assert target.by_day(first, "s1") == []
    (root / "by-day/d/a.jpg").unlink()
    (root / "by-day/d/a.jpg").write_bytes(b"an edit")  # no longer the vault's file
    blocked = target.by_day([("vault/b", "by-day/d/foreign.jpg")], "s2")
    assert blocked == ["by-day/d/foreign.jpg"]
    assert (root / "by-day/d/foreign.jpg").read_bytes() == b"by-day/d/foreign.jpg"
    assert (root / "by-day/d/unlisted.jpg").exists()
    assert (root / "by-day/d/a.jpg").read_bytes() == b"an edit"
    assert not (root / "by-day/d/b.jpg").exists()
    assert (root / "vault/a").exists() and (root / "vault/b").exists()


def test_by_day_keeps_the_last_copy(either):
    target, root = either
    target.init()
    (root / "vault").mkdir()
    (root / "vault/a").write_bytes(b"a")
    target.by_day([("vault/a", "by-day/d/a.jpg")], "s1")
    (root / "vault/a").unlink()
    target.by_day([], "s2")
    assert (root / "by-day/d/a.jpg").read_bytes() == b"a"


def test_by_day_copes_with_awkward_names(either):
    target, root = either
    target.init()
    (root / "vault").mkdir()
    (root / "vault/a").write_bytes(b"a")
    names = ["it's $(x) `y` & 100%.jpg", "-rf é 日本.jpg", "a  b.jpg"]
    target.by_day([("vault/a", f"by-day/d/{name}") for name in names], "s1")
    assert sorted(p.name for p in (root / "by-day/d").iterdir()) == sorted(names)


def test_only_a_catalog_snapshot_can_be_pruned(place):
    target, _ = place
    for rel in ("vault/a", "data/state-20260101T000000Z.sqlite3", "data/catalog-x/../../a"):
        with pytest.raises(ValueError):
            target.prune([rel])
    with pytest.raises(ValueError):
        target.publish("vault/a", b"")


# --- interruptions -----------------------------------------------------------


@pytest.fixture
def ssh(tmp_path):
    if not SH.is_file():
        pytest.skip("needs Git's sh to stand in for the server")
    root = tmp_path / "server" / "photolib"
    root.parent.mkdir()
    fake = FakeSsh()
    return SshTarget("server", posix(root), popen=fake, ssh="ssh.exe"), root, fake


# Inside a file, and with only the final marker missing.
@pytest.mark.parametrize("cut", [600, 4096])
def test_a_dropped_connection_leaves_no_file_and_a_retry_finishes(ssh, tmp_path, cut):
    target, root, fake = ssh
    target.init()
    items = []
    for name in "ab":
        source = tmp_path / name
        source.write_bytes(name.encode() * 700)
        items.append(Item(f"vault/{name}", source, 700))
    fake.cut = cut
    with pytest.raises(TargetError):
        target.put(items, "checksums/1.sha256")
    assert not (root / "vault").exists()
    target.clean()
    target.put(items, "checksums/1.sha256")
    assert (root / "vault/a").read_bytes() == b"a" * 700


def test_a_backup_rides_out_a_dropped_connection(site, ssh):
    target, root, fake = ssh
    fake.cut = 1500
    assert site.backup(target, groups=["photos"]).problems == []
    assert (root / site.vault_rel(site.jpg)).read_bytes() == b"jpg"


def test_a_cut_short_by_day_list_changes_nothing(ssh):
    from photolib.backup_target import _BY_DAY

    target, root, _ = ssh
    target.init()
    (root / "vault").mkdir()
    (root / "vault/a").write_bytes(b"a")
    target.by_day([("vault/a", "by-day/d/a.jpg")], "s1")
    with pytest.raises(TargetError, match="cut short"):
        target._run(_BY_DAY, "s2", feed=lambda stdin: stdin.write(b"vault/b\tby-day/d/"))
    assert (root / "by-day/d/a.jpg").exists()


def test_a_cut_short_manifest_does_not_replace_the_old_one(ssh):
    from photolib.backup_target import _PUBLISH

    target, root, _ = ssh
    target.init()
    target.publish("manifest.json", b"whole")
    with pytest.raises(TargetError, match="cut short"):
        target._run(_PUBLISH, "manifest.json", "99", feed=lambda stdin: stdin.write(b"ha"))
    assert (root / "manifest.json").read_bytes() == b"whole"


def test_an_interrupted_directory_copy_leaves_no_half_file(tmp_path):
    target = LocalTarget(tmp_path / "t")
    target.init()
    source = tmp_path / "a"
    source.write_bytes(b"a" * 100)

    def stop(_):
        raise KeyboardInterrupt

    with pytest.raises(KeyboardInterrupt):
        target.put([Item("vault/a", source, 100)], "checksums/1.sha256", stop)
    assert target.list() == {}
    target.clean()
    assert not files(target.root)


def test_a_bad_source_stops_the_batch_before_anything_is_placed(either, tmp_path):
    target, root = either
    target.init()
    (tmp_path / "a").write_bytes(b"good")
    (tmp_path / "b").write_bytes(b"bad!")
    items = [Item("vault/a", tmp_path / "a", 4), Item("vault/b", tmp_path / "b", 4, "0" * 64)]
    with pytest.raises(BadSource):
        target.put(items, "checksums/1.sha256")
    assert not (root / "vault").exists()


def test_hashing_setting_aside_and_pruning_over_ssh(ssh, tmp_path):
    target, root, _ = ssh
    target.init()
    catalog = "data/catalog-20260101T000000Z.sqlite3"
    for rel in ("vault/a b", "vault/c", catalog):
        (root / rel).parent.mkdir(exist_ok=True)
        (root / rel).write_bytes(rel.encode())
    # What cannot be read is left out, and does not spoil the rest.
    assert target.hashes(["vault/a b", "vault/gone"]) == {
        "vault/a b": hashlib.sha256(b"vault/a b").hexdigest()
    }
    target.set_aside(["vault/c"], "s1")
    target.prune([catalog])
    assert set(files(root)) == {"vault/a b", ".set-aside/s1/vault/c"}
    assert target.list() == {"vault/a b": 9}


def test_what_the_server_says_is_reported(ssh):
    target, _, _ = ssh
    with pytest.raises(TargetError, match="No such file"):
        target.read("manifest.json")


# --- targets and paths --------------------------------------------------------------


@pytest.mark.parametrize(
    ("text", "expected"),
    [
        ("a3server:/mnt/bay6/photolib", ("a3server", "/mnt/bay6/photolib")),
        ("me@host:/x/", ("me@host", "/x")),
        (r"D:\backup", Path(r"D:\backup")),
        ("D:/backup", Path("D:/backup")),
        (r"\\nas\share\x", Path(r"\\nas\share\x")),
    ],
)
def test_targets_parse(text, expected):
    assert parse(text) == expected


@pytest.mark.parametrize("text", ["-oProxyCommand=x:/y", "-x@host:/y", "host:relative", "relative"])
def test_bad_targets_are_refused(text):
    with pytest.raises(ValueError):
        parse(text)


@pytest.mark.parametrize("rel", ["", "/a", "../a", "a/../../b", "a\\b", "C:/a", "a\nb", "a\tb"])
def test_unsafe_paths_are_refused(rel):
    with pytest.raises(ValueError):
        safe_rel(rel)


def test_batches_are_bounded():
    items = [Item(str(n), Path(), size) for n, size in enumerate((5, 5, 20, 1, 1, 1))]
    assert [[i.size for i in b] for b in batches(items, 2, 10)] == [[5, 5], [20], [1, 1], [1]]


# --- verify ------------------------------------------------------------------


@pytest.mark.parametrize("victim", ["vault", "thumb"])
def test_verify_finds_damage_and_repair_leads_to_a_good_copy(site, place, victim):
    target, root = place
    groups = ["photos", "thumbs"]
    site.backup(target, groups=groups)
    assert backup.verify(site.config, target, sample=None) == []
    rel = site.vault_rel(site.jpg) if victim == "vault" else f"thumb/{site.jpg[:2]}/{site.jpg}.webp"
    good = (root / rel).read_bytes()
    (root / rel).chmod(0o600)
    (root / rel).write_bytes(b"X" * len(good))  # same size, so only a hash can tell
    assert backup.verify(site.config, target, sample=None, repair=True) == [f"damaged: {rel}"]
    site.backup(target, "20260102T000000Z", groups=groups)
    assert (root / rel).read_bytes() == good
    assert backup.verify(site.config, target, sample=None) == []


def test_verify_reports_photographs_that_are_not_there(site, place):
    target, _ = place
    site.backup(target, groups=["data"])
    assert backup.verify(site.config, target, sample=5) == ["2 of 2 photographs are not on the target"]


# --- restore -----------------------------------------------------------------


def test_restore_round_trip(site, either, tmp_path):
    target, _ = either
    site.backup(target)
    to = tmp_path / "restored"
    assert backup.restore(target, to) == []
    for sha, body in ((site.jpg, b"jpg"), (site.raw, b"raw")):
        path = to / site.vault_rel(sha)
        assert path.read_bytes() == body
        assert not os.access(path, os.W_OK)
    assert (to / f"photolib/thumb/{site.jpg[:2]}/{site.jpg}.webp").read_bytes() == b"thumb"
    assert (to / f"photolib/substrate/{site.jpg[:2]}/{site.jpg}.webp").read_bytes() == b"substrate"
    assert (to / "models/checkpoints/dinov2_vits14_pretrain.pth").exists()
    assert (to / "config.toml").read_text() == "a = 1\n"
    assert (to / "vault/origins.jsonl").exists()
    conn = sqlite3.connect(to / "photolib/labels.sqlite3")
    assert conn.execute("SELECT x FROM answer").fetchall() == [("only in the WAL",)]
    conn.close()
    conn = sqlite3.connect(to / "photolib/catalog.sqlite3")
    assert conn.execute("SELECT count(*) FROM file").fetchone() == (3,)
    # The restored library works: its day folders can be made again.
    report = days.run(conn, to / "photolib/days.sqlite3", to / "vault", to / "by day")
    conn.close()
    assert report.linked == 2


def test_restore_refuses_a_directory_with_anything_in_it(site, place, tmp_path):
    target, _ = place
    site.backup(target)
    to = tmp_path / "restored"
    to.mkdir()
    (to / "mine.txt").write_text("mine")
    with pytest.raises(BackupRefused, match="not empty"):
        backup.restore(target, to)
    assert files(to) == {"mine.txt": b"mine"}


def test_a_finished_restore_is_not_restored_over(site, place, tmp_path):
    target, _ = place
    site.backup(target)
    backup.restore(target, tmp_path / "restored")
    with pytest.raises(BackupRefused):
        backup.restore(target, tmp_path / "restored")


def test_a_damaged_backup_file_is_not_restored_and_the_restore_can_resume(site, place, tmp_path):
    target, root = place
    site.backup(target, groups=["photos"])
    there = root / site.vault_rel(site.jpg)
    there.chmod(0o600)
    there.write_bytes(b"XXX")
    to = tmp_path / "restored"
    problems = backup.restore(target, to, sleep=lambda _: None)
    assert problems == [f"damaged in the backup, not restored: {site.vault_rel(site.jpg)}"]
    assert not (to / site.vault_rel(site.jpg)).exists()
    there.write_bytes(b"jpg")
    assert backup.restore(target, to) == []
    assert (to / site.vault_rel(site.jpg)).read_bytes() == b"jpg"


def test_a_restore_interrupted_half_way_resumes(site, place, tmp_path, monkeypatch):
    target, _ = place
    site.backup(target)
    to = tmp_path / "restored"
    real = target.fetch

    def dies(rels, sink):
        def once(rel, stream):
            if rel.startswith("vault/"):
                raise KeyboardInterrupt
            sink(rel, stream)

        real(rels, once)

    monkeypatch.setattr(target, "fetch", dies)
    with pytest.raises(KeyboardInterrupt):
        backup.restore(target, to)
    monkeypatch.setattr(target, "fetch", real)
    assert backup.restore(target, to) == []


def test_restore_refuses_a_place_with_no_backup(place, tmp_path):
    target, _ = place
    with pytest.raises(BackupRefused, match="not a backup"):
        backup.restore(target, tmp_path / "restored")
    assert not (tmp_path / "restored").exists()


# --- the command -------------------------------------------------------------


def test_the_command_line(site, tmp_path, monkeypatch, capsys):
    monkeypatch.setattr(backup, "load", lambda: site.config)
    monkeypatch.setattr(backup, "hub_dir", lambda: site.hub)
    root = tmp_path / "copy"
    assert backup.main(["--target", str(root)]) == 2
    assert "--init" in capsys.readouterr().err
    assert backup.main(["--target", str(root), "--init", "--only", "photos,thumbs"]) == 0
    assert backup.main(["--target", str(root), "--verify"]) == 0
    assert backup.main(["--target", str(root), "--dry-run"]) == 0
    assert backup.main(["--target", str(site.library.vault / "x"), "--init"]) == 2
    with pytest.raises(SystemExit):
        backup.main(["--only", "everything"])


def test_a_backup_updates_the_website_once_there_is_one(site, tmp_path, monkeypatch, capsys):
    from photolib import publish

    config = dataclasses.replace(site.config, backup_target=str(tmp_path / "copy"))
    monkeypatch.setattr(backup, "load", lambda: config)
    updated = []

    def run(config):
        updated.append(config)
        raise publish.PublishRefused("no server")

    monkeypatch.setattr(publish, "run", run)
    assert backup.main(["--init", "--only", "photos"]) == 0
    assert updated == []

    publish.library_key(backup.hosted_root(config.catalog_db), make=True)
    backup.main(["--only", "photos", "--dry-run"])
    backup.main(["--only", "thumbs"])
    assert updated == []
    assert backup.main(["--only", "photos"]) == 0  # the backup stands
    assert updated == [config]
    assert "not brought up to date: no server" in capsys.readouterr().out
