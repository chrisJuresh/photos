"""Verified copies and the vault's content-addressed layout."""

from __future__ import annotations

import hashlib
from pathlib import Path

import pytest

from photolib.pipeline import store

PAYLOAD = b"some photograph" * 1000
SHA = hashlib.sha256(PAYLOAD).hexdigest()


@pytest.fixture
def source(tmp_path: Path) -> Path:
    path = tmp_path / "holiday.jpg"
    path.write_bytes(PAYLOAD)
    return path


def test_a_copy_lands_at_its_hash_and_leaves_the_source(source: Path, tmp_path: Path):
    assert store.sha256_of(source) == SHA
    target = store.object_path(tmp_path / "vault", SHA, ".jpg")
    assert target == tmp_path / "vault" / SHA[:2] / SHA[2:4] / f"{SHA}.jpg"

    assert store.copy_verified(source, target, SHA) == len(PAYLOAD)
    assert target.read_bytes() == PAYLOAD
    assert source.read_bytes() == PAYLOAD


def test_bytes_that_do_not_verify_are_not_placed(source: Path, tmp_path: Path):
    target = tmp_path / "vault" / "object.jpg"
    with pytest.raises(store.ChecksumMismatch):
        store.copy_verified(source, target, "0" * 64)
    assert list(target.parent.iterdir()) == []


def test_an_existing_object_is_never_overwritten(source: Path, tmp_path: Path):
    target = tmp_path / "object.jpg"
    target.write_bytes(b"already here")
    with pytest.raises(FileExistsError):
        store.copy_verified(source, target, SHA)
    assert target.read_bytes() == b"already here"


def test_place_leaves_no_partial_behind(tmp_path: Path):
    target = tmp_path / "aa" / "x.webp"
    store.place(target, b"one")
    store.place(target, b"two")
    assert target.read_bytes() == b"two"
    assert [path.name for path in target.parent.iterdir()] == ["x.webp"]
