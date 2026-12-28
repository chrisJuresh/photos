"""exiftool readings, and when a photograph was taken.

The capture-time chain, first hit wins, recorded in `file.taken_src`:

    exif:<tag>  the first readable one of `CAPTURE_TAGS`
    filename    `20211206_210201.jpg`
    mtime       the earliest across every copy; often a copy date, so last
    none

`match` is not in the chain: it is the date of the original an edited export was made from,
written over an `mtime` one once the two pictures were matched. Nor is `owner`, a date the
owner chose, which can be approximate.

An EXIF time with no UTC offset is a resolved *local* time, not an ambiguous one.
QuickTime's CreateDate is UTC by specification and is taken as written, like every
other video already in the catalog.
"""

from __future__ import annotations

import json
import re
import subprocess
import time
from collections.abc import Iterable
from dataclasses import dataclass
from datetime import datetime

EXIFTOOL_TIMEOUT_S = 30.0
EXIFTOOL_MAX_BYTES = 4 << 20

# A filename or mtime outside [this, now] is not a capture date.
PLAUSIBLE_FLOOR = datetime(1990, 1, 1)

# Most trustworthy first. `MediaCreateDate` on are what a video has when `CreateDate` is zeroed.
CAPTURE_TAGS = (
    "DateTimeOriginal", "CreateDate", "MediaCreateDate", "TrackCreateDate",
    "ContentCreateDate", "DateCreated",
)
OFFSET_TAGS = ("OffsetTimeOriginal", "OffsetTimeDigitized", "OffsetTime")
LENS_TAGS = ("LensModel", "LensType", "LensID")


# --- exiftool ----------------------------------------------------------------


class ExifTool:
    """One `-stay_open` exiftool process for a whole run, used as a context manager.

    A round trip that outlives `timeout_s` or `EXIFTOOL_MAX_BYTES` kills the process,
    and that file and every later one read as `{}`.
    """

    ARGS = (
        "-j", "-n",
        *(f"-{tag}" for tag in (*CAPTURE_TAGS, *OFFSET_TAGS, *LENS_TAGS)),
        "-Make", "-Model", "-Software", "-CreatorTool", "-HistoryAction",
        "-ImageWidth", "-ImageHeight",
        "-Composite:GPSLatitude", "-Composite:GPSLongitude",  # signed; the EXIF ones are not
    )

    def __init__(self, exiftool: str, *, timeout_s: float = EXIFTOOL_TIMEOUT_S) -> None:
        self.exiftool = exiftool
        self.timeout_s = timeout_s
        self.proc: subprocess.Popen | None = None
        self._serial = 0

    def __enter__(self) -> ExifTool:
        self.proc = subprocess.Popen(
            [self.exiftool, "-stay_open", "True", "-@", "-"],
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
        return self

    def __exit__(self, *exc: object) -> None:
        proc, self.proc = self.proc, None
        if proc is None:
            return
        try:
            proc.stdin.write(b"-stay_open\nFalse\n")
            proc.stdin.flush()
            proc.wait(timeout=5)
        except (OSError, ValueError, subprocess.TimeoutExpired):
            proc.kill()

    def read(self, path: str) -> dict:
        """The raw tags of one file, or `{}` if exiftool would not produce them."""
        proc = self.proc
        if proc is None:
            return {}
        self._serial += 1
        sentinel = f"{{ready{self._serial}}}".encode("ascii")
        block = "\n".join(
            ["-charset", "filename=UTF8", *self.ARGS, path, f"-execute{self._serial}"]
        )
        try:
            proc.stdin.write(block.encode("utf-8") + b"\n")
            proc.stdin.flush()
        except (OSError, ValueError):
            self.proc = None
            return {}

        deadline = time.monotonic() + self.timeout_s
        buffer = bytearray()
        while sentinel not in buffer:
            if time.monotonic() > deadline or len(buffer) > EXIFTOOL_MAX_BYTES:
                proc.kill()
                self.proc = None
                return {}
            line = proc.stdout.readline()
            if not line:
                self.proc = None
                return {}
            buffer += line
        try:
            parsed = json.loads(buffer.split(sentinel)[0].decode("utf-8", "replace"))
        except json.JSONDecodeError:
            return {}
        return parsed[0] if isinstance(parsed, list) and parsed else {}


@dataclass(frozen=True, slots=True)
class Reading:
    """One file's metadata, in the shape the `file` table wants it."""

    long_edge: int | None = None  # as the container states it
    taken_at: str | None = None  # ISO 8601 local time
    taken_src: str | None = None  # 'exif:<tag>', or None when no tag was readable
    taken_offset: str | None = None  # '+01:00'
    camera: str | None = None
    lens: str | None = None
    gps_lat: float | None = None
    gps_lon: float | None = None
    software: str | None = None
    edited: bool = False


def _first(tags: dict, names: Iterable[str]) -> str | None:
    return next((str(tags[name]) for name in names if tags.get(name) not in (None, "")), None)


def reading(tags: dict) -> Reading:
    """`ExifTool.read`'s dict, normalised. An empty dict gives an empty `Reading`."""
    taken_at = taken_src = offset = None
    for tag in CAPTURE_TAGS:
        text = str(tags.get(tag) or "").strip()
        if taken_at := capture_iso(text):
            taken_src = f"exif:{tag}"
            offset = normalise_offset(text[19:]) or normalise_offset(_first(tags, OFFSET_TAGS))
            break
    return Reading(
        long_edge=max(tags.get("ImageWidth") or 0, tags.get("ImageHeight") or 0) or None,
        taken_at=taken_at,
        taken_src=taken_src,
        taken_offset=offset,
        camera=camera_name(tags.get("Make"), tags.get("Model")),
        lens=_first(tags, LENS_TAGS),
        gps_lat=tags.get("GPSLatitude"),
        gps_lon=tags.get("GPSLongitude"),
        software=_first(tags, ("Software", "CreatorTool")),
        edited=bool(tags.get("HistoryAction")),
    )


def camera_name(make: str | None, model: str | None) -> str | None:
    """One display string. Most models already carry the make; some do not."""
    make, model = str(make or "").strip(), str(model or "").strip()
    if not model:
        return make or None
    if not make or model.casefold().startswith(make.casefold()):
        return model
    return f"{make} {model}"


# --- parsing dates -------------------------------------------------------------

_CTIME = re.compile(r"[A-Za-z]{3} ([A-Za-z]{3}) +(\d{1,2}) (\d{2}):(\d{2}):(\d{2}) (\d{4})")
_MONTHS = {
    name: number
    for number, name in enumerate(
        ("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"), 1
    )
}

# Anchored both sides so a longer digit run cannot pass as a date. The time is
# required: date-only names, and every date found in a *directory*, turned out to be
# ids and backup dates when checked against files that also have EXIF.
FILENAME_RULE = re.compile(
    r"(?<!\d)((?:19|20)\d{2})(\d{2})(\d{2})[_\-. ](\d{2})(\d{2})(\d{2})(?!\d)"
)


def capture_iso(text: str | None) -> str | None:
    """EXIF `2021:12:01 09:06:42` as ISO 8601 local time, or None.

    Any trailing offset is dropped. Also reads a time with the seconds omitted and
    the ctime(3) spelling some muxers write, but never falls back to the minutes
    when a seconds field is present and invalid.
    """
    if not text:
        return None
    text = text.strip()
    # Before the 'T' separator is normalised away, which would eat the T of 'Tue'.
    # An explicit month table, because strptime's %b depends on the locale.
    ctime = _CTIME.fullmatch(text)
    if ctime and ctime[1] in _MONTHS:
        when = _at(ctime[6], _MONTHS[ctime[1]], *ctime.group(2, 3, 4, 5))
        return iso(when) if when else None
    date, _, rest = text.replace("T", " ").partition(" ")
    date = date.replace(":", "-", 2)
    for pattern, size in (("%Y-%m-%d %H:%M:%S", 8), ("%Y-%m-%d %H:%M", 5)):
        if size == 5 and rest[5:6] == ":":
            break
        try:
            return iso(datetime.strptime(f"{date} {rest[:size]}", pattern))
        except ValueError:
            continue
    return None


def _at(*parts) -> datetime | None:
    """A datetime, or None for digits that only look like a date."""
    try:
        return datetime(*(int(part) for part in parts))
    except ValueError:
        return None


def iso(when: datetime) -> str:
    return when.strftime("%Y-%m-%dT%H:%M:%S")


def normalise_offset(text: str | None) -> str | None:
    """`+0100`, `+01:00`, `Z` -> `+01:00`, `+01:00`, `+00:00`. None for anything else."""
    text = (text or "").strip()
    if text in ("Z", "z"):
        return "+00:00"
    match = re.fullmatch(r"([+-])(\d{2}):?(\d{2})", text)
    return f"{match[1]}{match[2]}:{match[3]}" if match else None


def filename_date(path: str, ceiling: datetime) -> datetime | None:
    """The capture time this path's *basename* states, or None."""
    match = FILENAME_RULE.search(path.rsplit("\\", 1)[-1])
    when = _at(*match.groups()) if match else None
    return when if when and PLAUSIBLE_FLOOR <= when <= ceiling else None


def mtime_date(mtime_ns: int, ceiling: datetime) -> tuple[datetime, str | None] | None:
    """A local timestamp and its UTC offset, or None if implausible."""
    try:
        aware = datetime.fromtimestamp(mtime_ns // 1_000_000_000).astimezone()
    except (OSError, OverflowError, ValueError):  # Windows refuses an epoch-zero mtime
        return None
    naive = aware.replace(tzinfo=None)
    if not PLAUSIBLE_FLOOR <= naive <= ceiling:
        return None
    return naive, normalise_offset(aware.strftime("%z"))


def capture_time(
    found: Reading,
    origins: Iterable[tuple[str, int | None]],
    *,
    ceiling: datetime | None = None,
) -> tuple[str | None, str, str | None]:
    """`(taken_at, taken_src, taken_offset)` for one file, down the chain above.

    `origins` is every `(path, mtime_ns)` the bytes are known by. The earliest wins
    in each tier, so the answer does not depend on their order.
    """
    if found.taken_at and found.taken_src:
        return found.taken_at, found.taken_src, found.taken_offset
    ceiling = ceiling or datetime.now()
    origins = list(origins)
    named = [when for path, _ in origins if (when := filename_date(path, ceiling))]
    if named:
        return iso(min(named)), "filename", None
    mtimes = [mtime_ns for _, mtime_ns in origins if mtime_ns is not None]
    if mtimes and (stamped := mtime_date(min(mtimes), ceiling)):
        return iso(stamped[0]), "mtime", stamped[1]
    return None, "none", None
