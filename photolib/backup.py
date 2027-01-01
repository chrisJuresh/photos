"""Copies everything the site needs to a server, and brings it back.

    python -m photolib.backup --init             the first run, on an empty target
    python -m photolib.backup                    every run after that
    python -m photolib.backup --dry-run          what is owed; writes nothing
    python -m photolib.backup --only data        some of: photos,data,thumbs,substrates,models
    python -m photolib.backup --verify [full|N]  re-hash N files (200) or all of them, there
    python -m photolib.backup --verify --locked  the older photographs as well
    python -m photolib.backup restore <target> --to <dir>
    python -m photolib.backup key                prints the key, to keep in a password manager

Only what the target lacks is sent, in batches, so an interrupted run costs one
batch and a re-run carries on. Photographs are never deleted from the target.

A backup of the photographs to config.toml's own target ends by bringing the website there
up to date (`photolib.publish`).

Only the gallery goes: no original, preview or blur of a photograph that was triaged
out. What goes to a server is encrypted here first (`photolib.sealed_target`), and the key never
goes there. What goes to a directory is plain files: `RESTORE` below is their layout, and is
written there as RESTORE.md.

The API key in `.env` is never sent. This reads the vault on `G:`; leave the drive
alone while it runs.
"""

from __future__ import annotations

import argparse
import contextlib
import getpass
import hashlib
import json
import os
import random
import re
import shutil
import sqlite3
import sys
import tempfile
import time
from collections.abc import Callable, Iterable
from dataclasses import dataclass, field
from datetime import UTC, datetime
from pathlib import Path

from photolib import days, db, immich, sealed, volume
from photolib.backup_target import (
    BY_DAY,
    BadSource,
    Item,
    LocalTarget,
    SshTarget,
    TargetError,
    batches,
    open_target,
    safe_rel,
)
from photolib.config import CONFIG_PATH, Config, hosted_root, load
from photolib.sealed_target import KEY_FILE, SealedTarget, parse_key, show_key

GROUPS = ("data", "photos", "thumbs", "substrates", "models")
LABELS = "labels.sqlite3"  # beside the catalog
OPTIONAL = ("immich", "days")  # ledgers of passes that may never have run
CATALOGS_KEPT = 5  # 2.6 GB each. Every other database's snapshots are kept for good.
BATCH_FILES = 2000
BATCH_BYTES = 1 << 30
VERIFY_SAMPLE = 200
RETRY_WAITS = (5, 30, 120)  # seconds
PROGRESS_SECONDS = 10

# What `photolib.looks`, `people`, `taste` and `matches` load from torch hub's cache: DINOv2 and
# DINOv3, the bodies, two for faces, and the tastes in covers and photographs, the styles and
# the matching, which cannot be downloaded again. Named here because importing those would need numpy; a test compares them.
MODEL_FILES = (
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
)
MODEL_CODE = (
    "facebookresearch_dinov2_main",
    "facebookresearch_dinov3_6876159a11b4df116f30f667f8c9888617df0751",
)

Target = LocalTarget | SshTarget | SealedTarget

RESTORE = """\
# photolib backup

Plain files; nothing here needs photolib to be read.

- `vault/<aa>/<bb>/<sha256><ext>` - every original in the gallery. The name is its SHA-256.
  Photographs that were triaged out are not here. `state` still knows which they were.
- `by-day/YYYY/YYYY-MM-DD/` - the same files under their camera names (hardlinks, no extra space).
- `data/<name>-<UTC time>` - database snapshots, `origins.jsonl` (every original path) and `config.toml`.
  `state` is the triage decisions, `labels` the labelling answers: neither can be made again.
- `thumb/`, `substrate/` - the generated images. `models/` - torch hub's cache.
- `manifest.json` - which `data/` files belong together, with their SHA-256. Older ones are in `manifests/`.
- `checksums/` - SHA-256 of everything sent, in `sha256sum -c` format.
- `.set-aside/` - damaged files that were replaced. `.incoming/` - unfinished transfers, safe to delete.

## Restoring

1. Clone the photos repository, and install Python with its dependencies.
2. `python -m photolib.backup restore <this place> --to <an empty directory>`
   It checks every file, and running it again carries on after an interruption.
3. Point `config.toml` at the result: `vault_root` and `reveal_root` at `vault`, `catalog_db`, `state_db`,
   `thumb_root` and `substrate_root` at what is in `photolib`, `days_root` beside `vault`.
   The restored `config.toml` holds the old values.
4. Copy the contents of `models` into `~/.cache/torch/hub`.
5. `python -m photolib.days`, then `python -m photolib.grid --open`.

By hand, without photolib: copy `vault`, `thumb` and `substrate`, and take the `data/` files that
`manifest.json` names. The Immich API key (`.env`) is not in this backup; make a new one.
"""


class BackupRefused(RuntimeError):
    """The setup is wrong. Nothing was written."""


@dataclass
class Report:
    sent: int = 0
    sent_bytes: int = 0
    problems: list[str] = field(default_factory=list)


def _stamp() -> str:
    return datetime.now(UTC).strftime("%Y%m%dT%H%M%SZ")


def _say(text: str) -> None:
    print(text, flush=True)


def _retry[T](action: Callable[[], T], sleep: Callable[[float], None]) -> T:
    """Run `action` again after a lost connection, a few times."""
    for wait in RETRY_WAITS:
        try:
            return action()
        except TargetError as exc:
            _say(f"  {exc}; trying again in {wait}s")
            sleep(wait)
    return action()


class Progress:
    """`done/total` with a rate and an ETA, every few seconds."""

    def __init__(self, label: str, files: int, total: int, clock=time.monotonic) -> None:
        self.label, self.files, self.total, self.clock = label, files, total, clock
        self.settled_files = self.settled = self.current = 0
        self.started = self.last = clock()

    def add(self, count: int) -> None:
        self.current += count
        if self.clock() - self.last >= PROGRESS_SECONDS:
            self.show()

    def restart_batch(self) -> None:
        self.current = 0

    def settle(self, files: int, size: int) -> None:
        self.settled_files += files
        self.settled += size
        self.current = 0

    def show(self) -> None:
        self.last = self.clock()
        done = self.settled + self.current
        rate = done / max(self.last - self.started, 1e-9)
        minutes = max(self.total - done, 0) / max(rate, 1) / 60
        left = f"{minutes / 60:.1f}h" if minutes >= 90 else f"{minutes:.0f}min"
        _say(
            f"  {self.label}: {self.settled_files:,}/{self.files:,} files,"
            f" {done / 1e9:,.2f}/{self.total / 1e9:,.2f} GB, {rate / 1e6:,.1f} MB/s, ~{left} left"
        )


# --- what there is to back up ------------------------------------------------


def _gallery(conn: sqlite3.Connection) -> set[str]:
    """What was not triaged out. No picture of anything else may be sent."""
    return {sha for (sha,) in conn.execute("SELECT sha256 FROM photo_member")}


def _tree(root: Path, below: str, gallery: set[str]) -> list[Item]:
    """The `<aa>/<sha256>.webp` files of one generated tree, for what is in the gallery."""
    found = []
    for shard in sorted(p for p in root.glob("[0-9a-f][0-9a-f]") if p.is_dir()):
        for entry in sorted(os.scandir(shard), key=lambda e: e.name):
            named = re.fullmatch(r"([0-9a-f]{64})\.webp", entry.name)
            if named and named[1] in gallery:
                rel = f"{below}/{shard.name}/{entry.name}"
                found.append(Item(rel, Path(entry.path), entry.stat().st_size))
    return found


def _photos(conn: sqlite3.Connection, vault_root: Path) -> list[Item]:
    """Every original in the gallery. Listed from the catalog, not by walking `G:`."""
    return [
        Item("vault/" + safe_rel(rel.replace("\\", "/")), vault_root / rel, size, sha)
        for sha, size, rel in conn.execute(
            "SELECT sha256, size, vault_relpath FROM file "
            "WHERE state = 'published' AND vault_relpath IS NOT NULL "
            "AND sha256 IN (SELECT sha256 FROM photo_member) ORDER BY vault_relpath"
        )
    ]


def _pictured(rel: str) -> str | None:
    """The photograph a file on the target is of, if it is of one."""
    named = re.fullmatch(r"(?:vault/..|thumb|substrate)/../([0-9a-f]{64})(\.[^/]*)?", rel)
    return named and named[1]


def hub_dir() -> Path:
    """torch hub's cache, found as torch finds it but without importing torch."""
    cache = os.environ.get("XDG_CACHE_HOME") or Path.home() / ".cache"
    return Path(os.environ.get("TORCH_HOME") or Path(cache) / "torch") / "hub"


def _models(hub: Path, problems: list[str]) -> list[Item]:
    paths = []
    for name in MODEL_FILES:
        if (hub / name).is_file():
            paths.append(hub / name)
        else:
            problems.append(f"not backed up, there is no {hub / name}")
    for path in sorted(path for code in MODEL_CODE for path in (hub / code).rglob("*")):
        parts = path.relative_to(hub).parts
        if path.is_file() and "__pycache__" not in parts and not any(p[0] == "." for p in parts):
            paths.append(path)
    return [Item(f"models/{p.relative_to(hub).as_posix()}", p, p.stat().st_size) for p in paths]


def data_sources(config: Config, config_path: Path) -> dict[str, Path]:
    """The irreplaceable small things, by the name they have in the backup."""
    beside = config.catalog_db.parent
    return {
        "state": config.state_db,
        "labels": beside / LABELS,
        "immich": beside / immich.LEDGER,
        "days": beside / days.LEDGER,
        "catalog": config.catalog_db,
        "origins": config.vault_root / "origins.jsonl",
        "config": config_path,
    }


def _check_database(path: Path) -> dict[str, int]:
    """Rows per table. Raises unless SQLite calls the file intact."""
    conn = sqlite3.connect(f"{path.as_uri()}?mode=ro", uri=True)
    try:
        (answer,) = conn.execute("PRAGMA integrity_check(1)").fetchone()
        if answer != "ok":
            raise sqlite3.DatabaseError(f"{path.name}: {answer}")
        tables = conn.execute("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
        return {
            name: conn.execute(f'SELECT count(*) FROM "{name}"').fetchone()[0]
            for (name,) in tables.fetchall()
        }
    finally:
        conn.close()


def snapshot(source: Path, dest: Path) -> dict[str, int]:
    """A checked one-file copy of a live database, what is still in its WAL included."""
    live = sqlite3.connect(f"{source.as_uri()}?mode=ro", uri=True)
    copy = sqlite3.connect(dest)
    try:
        live.backup(copy)
        copy.execute("PRAGMA journal_mode = DELETE")
    finally:
        copy.close()
        live.close()
    return _check_database(dest)


def _blank_triaged_out(catalog: Path) -> None:
    """Remove from a snapshot the blurred placeholders of what is not in the gallery."""
    conn = sqlite3.connect(catalog, isolation_level=None)
    try:
        conn.execute(
            "UPDATE file SET thumbhash = NULL WHERE thumbhash IS NOT NULL "
            "AND sha256 NOT IN (SELECT sha256 FROM photo_member)"
        )
        conn.execute("UPDATE import_file SET thumbhash = NULL")  # not decided on yet
        conn.execute("VACUUM")  # what was removed is still in the file until this
    finally:
        conn.close()


def _sha256(path: Path) -> str:
    with path.open("rb") as handle:
        return hashlib.file_digest(handle, "sha256").hexdigest()


# --- sending -----------------------------------------------------------------


class Sender:
    def __init__(self, target: Target, remote: dict[str, int], stamp: str, sleep) -> None:
        self.target, self.remote, self.stamp, self.sleep = target, remote, stamp, sleep
        self.report = Report()
        self.batch = 0

    def owed(self, items: Iterable[Item]) -> list[Item]:
        return [item for item in items if self.remote.get(item.rel) != item.size]

    def send(self, label: str, items: list[Item]) -> None:
        owed = self.owed(items)
        if not owed:
            return
        progress = Progress(label, len(owed), sum(item.size for item in owed))
        for batch in batches(owed, BATCH_FILES, BATCH_BYTES):
            self._send_batch([item for item in batch if self._usable(item)], progress)
        progress.show()

    def _problem(self, text: str) -> None:
        self.report.problems.append(text)

    def _usable(self, item: Item) -> bool:
        """Catch a missing or truncated file before a whole batch is spent on it."""
        try:
            size = item.source.stat().st_size
        except OSError as exc:
            self._problem(f"not sent, {item.rel}: {exc}")
            return False
        if size != item.size:
            self._problem(f"not sent, {item.rel}: {size:,} bytes here, expected {item.size:,}")
            return False
        return True

    def _send_batch(self, batch: list[Item], progress: Progress) -> None:
        if wrong := [item.rel for item in batch if item.rel in self.remote]:
            self.target.set_aside(wrong, self.stamp)  # there, with the wrong size
            for rel in wrong:
                del self.remote[rel]
        while batch:
            self.batch += 1
            name = f"checksums/{self.stamp}-{self.batch:05}.sha256"

            def put() -> None:
                progress.restart_batch()
                self.target.put(batch, name, progress.add)

            try:
                _retry(put, self.sleep)
            except BadSource as exc:
                self._problem(f"not sent, {exc}")
                batch = [item for item in batch if item != exc.item]
                continue
            size = sum(item.size for item in batch)
            self.remote.update((item.rel, item.size) for item in batch)
            self.report.sent += len(batch)
            self.report.sent_bytes += size
            progress.settle(len(batch), size)
            return


def _read_manifest(target: Target, remote: dict[str, int]) -> dict:
    if "manifest.json" not in remote:
        return {"format": 1, "data": {}, "contents": {}}
    return json.loads(target.read("manifest.json"))


def _publish_manifest(target: Target, manifest: dict, stamp: str) -> None:
    manifest["created"] = stamp
    text = json.dumps(manifest, indent=1, sort_keys=True).encode()
    target.publish(f"manifests/{stamp}.json", text)
    target.publish("manifest.json", text)


def _send_data(sender: Sender, sources: dict[str, Path], manifest: dict) -> None:
    """Snapshot, send, and re-hash on the target. Then drop old catalog snapshots."""
    target, stamp = sender.target, sender.stamp
    problems = sender.report.problems
    entries, items = {}, []
    with tempfile.TemporaryDirectory(prefix="photolib-backup-") as scratch:
        for name, source in sources.items():
            if not source.is_file():
                if name in OPTIONAL:
                    _say(f"  no {source}, so none is backed up")
                else:
                    problems.append(f"not backed up, there is no {source}")
                continue
            entry: dict = {}
            path = source
            if source.suffix == ".sqlite3":
                path = Path(scratch) / f"{name}.sqlite3"
                try:
                    entry["rows"] = snapshot(source, path)
                    if name == "catalog":
                        _blank_triaged_out(path)
                        entry["rows"] = _check_database(path)
                except sqlite3.Error as exc:
                    problems.append(f"not backed up, {source}: {exc}")
                    continue
            entry["sha256"], entry["size"] = _sha256(path), path.stat().st_size
            before = manifest["data"].get(name, {})
            if before.get("sha256") == entry["sha256"] and before["path"] in sender.remote:
                continue  # unchanged since the last snapshot
            entry["path"] = f"data/{name}-{stamp}{source.suffix}"
            entries[name] = entry
            items.append(Item(entry["path"], path, entry["size"], entry["sha256"]))
        sender.send("data", items)
        found = target.hashes(item.rel for item in items if item.rel in sender.remote)
    for name, entry in entries.items():
        if found.get(entry["path"]) == entry["sha256"]:
            manifest["data"][name] = entry
        else:
            problems.append(f"{entry['path']} did not verify on the target")
    _publish_manifest(target, manifest, stamp)

    current = manifest["data"].get("catalog", {}).get("path")
    catalogs = sorted((rel for rel in sender.remote if rel.startswith("data/catalog-")), reverse=True)
    if old := [rel for rel in catalogs[CATALOGS_KEPT:] if rel != current]:
        target.prune(old)


def backup(
    config: Config,
    target: Target,
    *,
    groups: Iterable[str] = GROUPS,
    dry_run: bool = False,
    init: bool = False,
    config_path: Path = CONFIG_PATH,
    hub: Path | None = None,
    stamp: str | None = None,
    sleep: Callable[[float], None] = time.sleep,
) -> Report:
    """Send what the target lacks. Resumable; a finished backup sends nothing."""
    groups = set(groups)
    if "photos" in groups and not config.vault_root.is_dir():
        raise BackupRefused(f"no vault at {config.vault_root}")
    remote = target.list()
    if not getattr(target, "own", remote) and not init and not dry_run:
        # An unmounted disk looks exactly like this, and 435 GB would go beside it.
        raise BackupRefused(f"{target} is empty. If that is right, run again with --init")

    sender = Sender(target, remote, stamp or _stamp(), sleep)
    report = sender.report
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    try:
        gallery = _gallery(conn)
        files: dict[str, list[Item]] = {}
        if "photos" in groups:
            files["photos"] = _photos(conn, config.vault_root)
        if "thumbs" in groups:
            files["thumbs"] = _tree(config.thumb_root, "thumb", gallery)
        if "substrates" in groups:
            files["substrates"] = _tree(config.substrate_root, "substrate", gallery)
        if "models" in groups:
            files["models"] = _models(hub or hub_dir(), report.problems)
        links = []
        if "photos" in groups:
            ledger = config.catalog_db.parent / days.LEDGER
            links = [
                (f"vault/{obj}", f"{BY_DAY}/{rel}")
                for obj, rel in days.pairs(conn, ledger, config.days_root)
            ]
    finally:
        conn.close()

    sources = data_sources(config, config_path) if "data" in groups else {}
    owed_bytes = sum(path.stat().st_size for path in sources.values() if path.is_file())
    for label, items in files.items():
        owed = sender.owed(items)
        size = sum(item.size for item in owed)
        owed_bytes += size
        _say(f"{label}: {len(items):,} files, {len(owed):,} to send ({size / 1e9:,.2f} GB)")
    if left := sum(sha not in gallery for sha in map(_pictured, remote) if sha):
        _say(f"{left:,} files there are of photographs triaged out since; nothing here deletes them")
    if dry_run:
        for name, path in sources.items():
            if path.is_file():
                _say(f"data: {name}, up to {path.stat().st_size / 1e9:,.2f} GB, sent if it changed")
        return report
    if (free := target.free()) < owed_bytes:
        raise BackupRefused(f"{target} has {free / 1e9:,.1f} GB free and {owed_bytes / 1e9:,.1f} GB is owed")

    target.init()
    target.clean()
    target.publish("RESTORE.md", RESTORE.encode())
    manifest = _read_manifest(target, remote)
    if sources:
        _send_data(sender, sources, manifest)
    for label, items in files.items():
        sender.send(label, items)
        there = [item for item in items if remote.get(item.rel) == item.size]
        manifest["contents"][label] = {
            "files": len(there),
            "bytes": sum(item.size for item in there),
            "missing": len(items) - len(there),
            "at": sender.stamp,
        }
    if files:
        _publish_manifest(target, manifest, sender.stamp)
    if "photos" in groups:
        try:
            for name in target.by_day(links, sender.stamp):
                report.problems.append(f"left alone, another file has the name {name}")
        except TargetError as exc:
            report.problems.append(f"the by-day tree is incomplete: {exc}")
    return report


# --- verifying ---------------------------------------------------------------


def _known_sums(target: Target, remote: dict[str, int], manifest: dict) -> dict[str, str]:
    """What each file on the target should hash to: its name, or what was recorded."""
    sums = {rel: sha for rel, (_, sha) in getattr(target, "held", {}).items()}
    texts: dict[str, bytes] = {}
    lists = sorted(rel for rel in remote if rel.startswith("checksums/"))
    if lists:
        target.fetch(lists, lambda rel, stream: texts.__setitem__(rel, stream.read()))
    for rel in lists:  # oldest first, so a file sent again has its newest sum
        for line in texts.get(rel, b"").decode().splitlines():
            sums[line[66:]] = line[:64]
    for rel in remote:
        if named := re.fullmatch(r"vault/../../([0-9a-f]{64})(\.[^/]*)?", rel):
            sums[rel] = named[1]
    for entry in manifest["data"].values():
        sums[entry["path"]] = entry["sha256"]
    return {rel: sha for rel, sha in sums.items() if rel in remote}


def verify(
    config: Config, target: Target, *, sample: int | None, repair: bool = False, locked: bool = False
) -> list[str]:
    """Re-hash files on the target, all of them if `sample` is None. Returns the problems.

    The current database snapshots are always among them. `repair` moves damaged
    files aside, so that the next run sends them again. `locked` opens the volume of the
    older photographs and has those checked too.
    """
    remote = target.list()
    manifest = _read_manifest(target, remote)
    known = _known_sums(target, remote, manifest)
    if (away := getattr(target, "held", {})) and not locked:
        known = {rel: sha for rel, sha in known.items() if rel not in away}
        _say(f"{len(away):,} older files are in the locked volume and not checked. --locked checks them too.")
    problems = []

    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    try:
        photos = _photos(conn, config.vault_root)
    finally:
        conn.close()
    absent = sum(item.rel not in remote for item in photos)
    if absent:
        problems.append(f"{absent:,} of {len(photos):,} photographs are not on the target")
    for name, entry in manifest["data"].items():
        if entry["path"] not in remote:
            problems.append(f"missing: {entry['path']} ({name})")

    always = [e["path"] for e in manifest["data"].values() if e["path"] in remote]
    rest = sorted(set(known) - set(always))
    chosen = always + (rest if sample is None else random.sample(rest, min(sample, len(rest))))
    items = [Item(rel, Path(), remote[rel]) for rel in chosen]
    progress = Progress("verified", len(items), sum(item.size for item in items))
    damaged = []
    for batch in batches(items, 500, 10 * BATCH_BYTES):
        found = target.hashes(item.rel for item in batch)
        damaged += [item.rel for item in batch if found.get(item.rel) != known[item.rel]]
        progress.settle(len(batch), sum(item.size for item in batch))
        progress.show()
    problems += [f"damaged: {rel}" for rel in damaged]
    if repair and damaged:
        target.set_aside(damaged, _stamp())
        _say(f"{len(damaged):,} damaged files moved aside; the next backup sends them again")
    return problems


# --- restoring ---------------------------------------------------------------

MARKER = ".photolib-restore"  # present while a restore is unfinished
_RESTORED_AS = {"origins": "vault/origins.jsonl", "config": "config.toml"}
_RESTORED_UNDER = {
    "vault": "vault",
    "thumb": "photolib/thumb",
    "substrate": "photolib/substrate",
    "models": "models",
}


def _open_destination(to: Path, target: Target) -> None:
    """Refuse a directory with anything in it, unless it is this same restore, unfinished."""
    marker = to / MARKER
    if to.exists() and any(to.iterdir()):
        if not marker.is_file() or marker.read_text("utf-8") != str(target):
            raise BackupRefused(f"{to} is not empty")
    to.mkdir(parents=True, exist_ok=True)
    marker.write_text(str(target), "utf-8")


def restore(target: Target, to: Path, *, sleep: Callable[[float], None] = time.sleep) -> list[str]:
    """Bring everything back under `to`, checking each file. Returns the problems."""
    remote = target.list()
    if "manifest.json" not in remote:
        raise BackupRefused(f"no manifest.json in {target}: not a backup, or its disk is not mounted")
    to = to.absolute()
    _open_destination(to, target)
    manifest = _read_manifest(target, remote)
    known = _known_sums(target, remote, manifest)
    problems: list[str] = []

    dest = {
        entry["path"]: _RESTORED_AS.get(name, f"photolib/{name}.sqlite3")
        for name, entry in manifest["data"].items()
    }
    for rel in list(dest):
        if rel not in remote:
            problems.append(f"missing from the backup: {rel}")
            del dest[rel]
    for rel in sorted(remote):
        top, _, rest = rel.partition("/")
        if top in _RESTORED_UNDER and rest:
            dest[safe_rel(rel)] = f"{_RESTORED_UNDER[top]}/{rest}"

    owed = [
        Item(rel, to / place, remote[rel])
        for rel, place in dest.items()
        # Files take their real name only once checked, so one that is there is done.
        if not ((to / place).exists() and (to / place).stat().st_size == remote[rel])
    ]
    size = sum(item.size for item in owed)
    if (free := shutil.disk_usage(to).free) < size:
        raise BackupRefused(f"{to} has {free / 1e9:,.1f} GB free and {size / 1e9:,.1f} GB is needed")
    progress = Progress("restored", len(owed), size)
    for batch in batches(owed, BATCH_FILES, BATCH_BYTES):
        problems += _fetch_batch(target, batch, known, progress, sleep)
        progress.settle(len(batch), sum(item.size for item in batch))
    progress.show()

    for name in manifest["data"]:
        path = to / "photolib" / f"{name}.sqlite3"
        if name not in _RESTORED_AS and path.exists():
            try:
                _check_database(path)
            except sqlite3.Error as exc:
                problems.append(f"{path}: {exc}")
    catalog = to / "photolib" / "catalog.sqlite3"
    if catalog.exists():
        conn = sqlite3.connect(f"{catalog.as_uri()}?mode=ro", uri=True)
        try:
            for item in _photos(conn, to / "vault"):
                if item.rel not in remote:
                    problems.append(f"in the catalog but not in the backup: {item.rel}")
        finally:
            conn.close()
    if not problems:
        (to / MARKER).unlink()
    return problems


def _fetch_batch(target, batch: list[Item], known, progress: Progress, sleep) -> list[str]:
    waiting = {item.rel: item for item in batch}
    problems = []

    def sink(rel: str, stream) -> None:
        item = waiting[rel]
        item.source.parent.mkdir(parents=True, exist_ok=True)
        part = item.source.with_name(item.source.name + ".partial")
        digest = hashlib.sha256()
        try:
            with part.open("wb") as out:
                while data := stream.read(1 << 20):
                    digest.update(data)
                    out.write(data)
                    progress.add(len(data))
        except sealed.Damaged:
            part.unlink()
            problems.append(f"damaged in the backup, not restored: {rel}")
            del waiting[rel]
            return
        if part.stat().st_size != item.size:
            raise TargetError(f"{rel} arrived incomplete")
        if known.get(rel, digest.hexdigest()) != digest.hexdigest():
            part.unlink()
            problems.append(f"damaged in the backup, not restored: {rel}")
        else:
            if rel not in known:
                problems.append(f"restored but there is no checksum to check it against: {rel}")
            part.replace(item.source)
            if rel.startswith("vault/"):
                item.source.chmod(0o444)  # originals are read-only, as they were
        del waiting[rel]

    def fetch() -> None:
        target.fetch(list(waiting), sink)
        if waiting:
            raise TargetError(f"{len(waiting):,} files did not arrive")

    try:
        _retry(fetch, sleep)
    except TargetError as exc:
        problems += [f"not restored, {rel}: {exc}" for rel in waiting]
    return problems


# --- the command -------------------------------------------------------------


def _groups(text: str) -> list[str]:
    chosen = [part.strip() for part in text.split(",") if part.strip()]
    if not chosen or set(chosen) - set(GROUPS):
        raise argparse.ArgumentTypeError(f"choose from {','.join(GROUPS)}")
    return chosen


def _sample(text: str) -> int | None:
    if text == "full":
        return None
    if not text.isdigit():
        raise argparse.ArgumentTypeError("a number of files, or full")
    return int(text)


def _finish(problems: list[str]) -> int:
    for problem in problems[:50]:
        print(f"  {problem}")
    if len(problems) > 50:
        print(f"  and {len(problems) - 50:,} more")
    return 1 if problems else 0


def _restore_main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(prog="python -m photolib.backup restore")
    parser.add_argument("target", help="host:/path or a directory")
    parser.add_argument("--to", type=Path, required=True, help="an empty directory")
    args = parser.parse_args(argv)
    target = _open(args.target, ask=True)
    with target if isinstance(target, SealedTarget) else contextlib.nullcontext():
        problems = restore(target, args.to)
    _say(f"Restored to {args.to}." if not problems else f"{len(problems):,} problems:")
    if problems:
        _say("Running the same command again retries what is missing.")
    return _finish(problems)


def _backup_key(*, ask: bool = False) -> bytes:
    path = Path.home() / KEY_FILE
    if ask and not path.exists():  # another computer than the one it was made on
        return parse_key(getpass.getpass("The backup's key, from the password manager: "))
    return parse_key(volume.read_key(path).decode())


def _open(text: str, *, ask: bool = False) -> LocalTarget | SealedTarget:
    """Nothing readable goes on a server's disk, so what is not on this computer is encrypted."""
    target = open_target(text)
    if isinstance(target, LocalTarget):
        return target
    return SealedTarget(target, _backup_key(ask=ask), unlock=volume.inside)


def _key_main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(prog="python -m photolib.backup key")
    parser.add_argument("--new", action="store_true", help="make it, once, before the first backup")
    path = Path.home() / KEY_FILE
    if parser.parse_args(argv).new:
        if path.exists():
            raise BackupRefused(f"there is a key already, in {path}")
        volume.write_key(path, show_key(sealed.new_key()).encode())
        _say("Made. Without --new this prints it: keep it in a password manager.")
    else:
        _say(show_key(_backup_key()))
    return 0


def _publish(config: Config) -> None:
    """Brings the website on the server up to date, once there is one. The backup stands either way."""
    if not (hosted_root(config.catalog_db) / "key").exists():
        return
    from photolib import publish  # it imports this module

    try:
        for problem in publish.run(config):
            _say(f"  not on the website: {problem}")
        publish.update_landing(config)
    except (publish.PublishRefused, TargetError, OSError, ValueError, sqlite3.Error) as exc:
        _say(f"The website was not brought up to date: {exc}")


def _backup_main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(
        prog="python -m photolib.backup",
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    parser.add_argument("--target", help="instead of config.toml's backup_target")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--init", action="store_true", help="allow an empty target")
    parser.add_argument("--only", type=_groups, default=list(GROUPS), metavar="GROUPS")
    parser.add_argument(
        "--verify", type=_sample, nargs="?", const=VERIFY_SAMPLE, default=False, metavar="full|N"
    )
    parser.add_argument("--repair", action="store_true", help="with --verify: move damaged files aside")
    parser.add_argument("--locked", action="store_true", help="with --verify: the older photographs too")
    args = parser.parse_args(argv)
    if (args.repair or args.locked) and args.verify is False:
        parser.error("--repair and --locked go with --verify")

    config = load()
    target = _open(args.target or config.backup_target)
    if isinstance(target, LocalTarget) and target.root.is_relative_to(config.vault_root):
        raise BackupRefused("the target is inside the vault it would back up")
    with target if isinstance(target, SealedTarget) else contextlib.nullcontext():
        return _run(args, config, target)


def _run(args: argparse.Namespace, config: Config, target: Target) -> int:
    if args.verify is not False:
        problems = verify(config, target, sample=args.verify, repair=args.repair, locked=args.locked)
        _say("Everything checked is intact." if not problems else f"{len(problems):,} problems:")
        return _finish(problems)
    report = backup(config, target, groups=args.only, dry_run=args.dry_run, init=args.init)
    if args.dry_run:
        _say("Nothing was written.")
    else:
        _say(f"{target}: {report.sent:,} files sent ({report.sent_bytes / 1e9:,.2f} GB).")
        if "photos" in args.only and not args.target:
            _publish(config)
    return _finish(report.problems)


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    sys.stdout.reconfigure(errors="backslashreplace")
    try:
        if argv[:1] == ["restore"]:
            return _restore_main(argv[1:])
        if argv[:1] == ["key"]:
            return _key_main(argv[1:])
        return _backup_main(argv)
    except (BackupRefused, TargetError, OSError, ValueError) as exc:
        print(f"Stopped: {exc}", file=sys.stderr)
        return 2
    except KeyboardInterrupt:
        print("\nStopped. What was sent is kept; the same command carries on.", file=sys.stderr)
        return 130


if __name__ == "__main__":
    sys.exit(main())
