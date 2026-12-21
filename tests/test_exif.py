"""exiftool readings and the capture-time chain, against synthetic files."""

from __future__ import annotations

import io
import shutil
from datetime import datetime
from pathlib import Path

import pytest
from PIL import Image

from photolib.pipeline import exif
from photolib.pipeline.exif import (
    ExifTool,
    Reading,
    camera_name,
    capture_iso,
    capture_time,
    filename_date,
    mtime_date,
    normalise_offset,
    reading,
)

EXIFTOOL = shutil.which("exiftool")
needs_exiftool = pytest.mark.skipif(EXIFTOOL is None, reason="exiftool is not on PATH")

CEILING = datetime(2026, 8, 2)
MTIME_2021 = int(datetime(2021, 12, 6, 21, 2, 1).timestamp()) * 1_000_000_000


# --- the chain ---------------------------------------------------------------


def test_exif_beats_the_filename_and_the_mtime() -> None:
    found = Reading(taken_at="2019-07-04T12:00:00", taken_src="exif:CreateDate")
    origins = [("cam\\20211206_210201.jpg", MTIME_2021)]
    assert capture_time(found, origins, ceiling=CEILING) == (
        "2019-07-04T12:00:00", "exif:CreateDate", None
    )


def test_the_filename_beats_the_mtime_and_the_earliest_name_wins() -> None:
    origins = [("b\\20211206_210201.jpg", MTIME_2021), ("a\\20190704_123456.jpg", MTIME_2021)]
    for order in (origins, origins[::-1]):
        assert capture_time(Reading(), order, ceiling=CEILING) == (
            "2019-07-04T12:34:56", "filename", None
        )


def test_the_earliest_mtime_across_every_copy_wins() -> None:
    later = int(datetime(2024, 1, 1).timestamp()) * 1_000_000_000
    taken_at, source, offset = capture_time(
        Reading(), [("copy\\P1.RW2", later), ("P1.RW2", MTIME_2021)], ceiling=CEILING
    )
    assert (taken_at, source) == ("2021-12-06T21:02:01", "mtime")
    assert offset


@pytest.mark.parametrize("origins", [[], [("P1.RW2", None)], [("P1.RW2", 0)]])
def test_no_plausible_source_is_none(origins) -> None:
    assert capture_time(Reading(), origins, ceiling=CEILING) == (None, "none", None)


# --- a reading ---------------------------------------------------------------


def test_a_reading_is_normalised() -> None:
    found = reading(
        {
            "DateTimeOriginal": "2019:07:04 12:00:00", "OffsetTimeOriginal": "+0100",
            "CreateDate": "2020:01:01 00:00:00", "Make": "Panasonic", "Model": "DMC-G80",
            "LensModel": "LUMIX 12-60", "ImageWidth": 3448, "ImageHeight": 4592,
            "GPSLatitude": 51.5, "GPSLongitude": -0.1, "Software": "Ver.1.0",
        }
    )
    assert found == Reading(
        long_edge=4592, taken_at="2019-07-04T12:00:00", taken_src="exif:DateTimeOriginal",
        taken_offset="+01:00", camera="Panasonic DMC-G80", lens="LUMIX 12-60",
        gps_lat=51.5, gps_lon=-0.1, software="Ver.1.0",
    )
    assert reading({}) == Reading()


def test_an_unreadable_tag_falls_through_to_the_next() -> None:
    found = reading(
        {"DateTimeOriginal": "0000:00:00 00:00:00", "CreateDate": "2020:01:01 10:00:00Z"}
    )
    assert (found.taken_at, found.taken_src) == ("2020-01-01T10:00:00", "exif:CreateDate")
    assert found.taken_offset == "+00:00"


def test_camera_name_does_not_repeat_the_make() -> None:
    assert camera_name("Canon", "Canon EOS 5D") == "Canon EOS 5D"
    assert camera_name("SONY", "ILCE-7M3") == "SONY ILCE-7M3"
    assert camera_name("SONY", None) == "SONY"
    assert camera_name(None, None) is None


# --- exiftool itself ---------------------------------------------------------


def jpeg(path: Path, size: tuple[int, int], **tags: str) -> Path:
    metadata = Image.Exif()
    metadata[0x0131] = tags.get("software", "")
    metadata.get_ifd(0x8769)[0x9003] = tags.get("taken", "")
    out = io.BytesIO()
    Image.new("RGB", size, (90, 120, 60)).save(out, format="JPEG", exif=metadata)
    path.write_bytes(out.getvalue())
    return path


@needs_exiftool
def test_one_exiftool_process_reads_many_files(tmp_path: Path) -> None:
    first = jpeg(
        tmp_path / "c\u00e1mara.jpg", (900, 600),
        software="Adobe Photoshop 25.0", taken="2019:07:04 12:00:00",
    )
    second = jpeg(tmp_path / "b.jpg", (200, 100))
    with ExifTool(EXIFTOOL) as tool:
        pid = tool.proc.pid
        found = reading(tool.read(str(first)))
        assert (found.long_edge, found.software) == (900, "Adobe Photoshop 25.0")
        assert (found.taken_at, found.taken_src) == (
            "2019-07-04T12:00:00", "exif:DateTimeOriginal"
        )
        assert reading(tool.read(str(second))).long_edge == 200
        assert tool.proc.pid == pid


@needs_exiftool
def test_a_missing_file_reads_as_nothing(tmp_path: Path) -> None:
    with ExifTool(EXIFTOOL, timeout_s=5.0) as tool:
        assert reading(tool.read(str(tmp_path / "nothing-here.jpg"))) == Reading()


# --- parsing dates -----------------------------------------------------------


@pytest.mark.parametrize(
    "text, expected",
    [
        ("2021:12:01 09:06:42", "2021-12-01T09:06:42"),      # the canonical spelling
        ("2019-05-02 01:14:42", "2019-05-02T01:14:42"),      # dashes, not colons
        ("2021:12:01 09:06:42+01:00", "2021-12-01T09:06:42"),  # offset dropped, date kept
        ("2020:07:17 10:36-07:00", "2020-07-17T10:36:00"),   # seconds omitted
        ("Tue Jan 17 15:45:20 2012", "2012-01-17T15:45:20"),  # ctime(3)
        ("Mon Aug 30 12:09:46 2010", "2010-08-30T12:09:46"),
        ("0000:00:00 00:00:00", None),                        # the EXIF null placeholder
        ("['8/1/96', '4:59 PM']", None),                      # ambiguous day/month
        ("2020:07:17 10:36:99", None),      # a bad seconds field is not a HH:MM reading
        ("Tue Xxx 17 15:45:20 2012", None),                   # not a month
        ("Tue Jan 32 15:45:20 2012", None),                   # not a day
        ("", None),
        (None, None),
    ],
)
def test_capture_iso(text: str | None, expected: str | None) -> None:
    assert capture_iso(text) == expected


@pytest.mark.parametrize(
    "relative, expected",
    [
        ("cam\\20211206_210201.jpg", "2021-12-06T21:02:01"),
        ("cam\\IMG_20190704_123456.jpg", "2019-07-04T12:34:56"),
        ("cam\\Screenshot_20190704-123456_Gallery.jpg", "2019-07-04T12:34:56"),
        # the date is in the directory, and that directory is a backup date
        ("photos-backup-14-03-2023\\DSC00641.JPG", None),
        ("dcim\\108_PANA\\P1080096.RW2", None),       # a Lumix sequence number
        ("shots\\1920x1080.png", None),               # a resolution
        ("thumbs\\1000000010.jpg", None),             # an Android thumbnail id
        ("cam\\19800704_123456.jpg", None),           # before 1990
        ("cam\\20991231_235959.jpg", None),           # in the future
        ("cam\\20190732_123456.jpg", None),           # no 32nd of July
        ("cam\\120190704_1234567.jpg", None),         # a longer run is not a date
    ],
)
def test_filename_date(relative: str, expected: str | None) -> None:
    got = filename_date(relative, CEILING)
    assert (got.strftime("%Y-%m-%dT%H:%M:%S") if got else None) == expected


def test_a_date_with_no_time_is_not_a_capture_time() -> None:
    assert exif.FILENAME_RULE.search("20140812-alaska-vacation-15.jpg") is None


def test_mtime_rejects_the_implausible() -> None:
    assert mtime_date(0, CEILING) is None
    resolved = mtime_date(MTIME_2021, CEILING)
    assert resolved is not None
    stamp, offset = resolved
    assert stamp.strftime("%Y-%m-%d") == "2021-12-06"
    assert normalise_offset(offset) == offset


@pytest.mark.parametrize(
    "text, expected",
    [("Z", "+00:00"), ("+0200", "+02:00"), ("+01:00", "+01:00"),
     ("-07:00", "-07:00"), ("", None), (None, None), ("nonsense", None)],
)
def test_normalise_offset(text: str | None, expected: str | None) -> None:
    assert normalise_offset(text) == expected
