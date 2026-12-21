"""Fills `file.width`/`height` from image headers, for triage's dimension screens.

`Image.open` reads the header and stops; no pixel is decoded. Readings land with
`dims_src = 'header'`, which for a JPEG with EXIF orientation 5-8 is transposed relative to
the picture, and never overwrite a measurement from a decode.
"""

from __future__ import annotations

import argparse
import sqlite3
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from photolib import db, migrate, triage
from photolib.config import Config, load

# Latency-bound: a few kilobytes from the head of each file on a USB HDD.
READ_WORKERS = 32
PROGRESS_SECONDS = 30

# What Pillow can measure from a header. Not raw formats, which need a real decoder, nor
# extension-less files, which are nearly all `.git` objects and cache entries.
HEADER_FORMATS = frozenset(
    {".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp", ".tif", ".tiff", ".ico"}
)


def _worklist_sql(
    verdict: triage.Verdict, formats: list[str], *, select: str, suffix: str = ""
) -> tuple[str, list]:
    """The worklist query, as either its rows or a count over them, with its parameters.

    `candidate` sits between the verdict's directory CTE and the `kept` expression, so the
    bind order is dir, formats, case, formats. Filtered on `origin.ext` because one content
    hash can have paths with different extensions and the prober needs one it can open.
    """
    placeholders = ", ".join("?" * len(formats))
    sql = verdict.query(
        f"""candidate AS (
      SELECT sha256 FROM file WHERE width IS NULL AND lower(ext) IN ({placeholders})
    )""",
        tail=f"""SELECT {select}
      FROM candidate c
      CROSS JOIN origin g ON g.sha256 = c.sha256
      JOIN triage_path tp ON tp.origin_id = g.id
      JOIN triage_bucket k ON k.id = tp.bucket_id
      {verdict.join}
      WHERE {verdict.kept} AND lower(g.ext) IN ({placeholders})
      {suffix}""",
    )
    return sql, [*verdict.dir_params, *formats, *verdict.case_params, *formats]


def worklist(
    conn: sqlite3.Connection,
    rules: list[triage.Rule] | None = None,
    *,
    formats: frozenset[str] = HEADER_FORMATS,
) -> list[tuple]:
    """`(sha256, path)` for every kept file with no dimensions and a readable header.

    One path per file, and only what the current rule set keeps.
    """
    rules = triage.load_rules(conn) if rules is None else rules
    verdict = triage.verdict_expression(rules)
    sql, params = _worklist_sql(
        verdict,
        sorted(formats),
        select="g.sha256, min(g.path)",
        suffix="GROUP BY g.sha256 ORDER BY 2",
    )
    return conn.execute(sql, params).fetchall()


def pending(
    conn: sqlite3.Connection,
    rules: list[triage.Rule] | None = None,
    *,
    formats: frozenset[str] = HEADER_FORMATS,
) -> dict:
    """How much work the probe has, without doing any of it.

    What the triage UI's probe button reports: the probe itself reads `G:` and writes the
    catalog, so a request only counts and names the command.
    """
    rules = triage.load_rules(conn) if rules is None else rules
    verdict = triage.verdict_expression(rules)
    ordered = sorted(formats)
    sql, params = _worklist_sql(verdict, ordered, select="count(DISTINCT g.sha256)")
    count = conn.execute(sql, params).fetchone()[0]
    return {
        "worklist": count,
        "formats": ordered,
        "command": "python -m photolib.probe" if count else None,
    }


def measure(path: Path) -> tuple[int, int] | None:
    """`(width, height)` from the header, or None if it could not be read."""
    from PIL import Image

    try:
        with Image.open(path) as image:
            width, height = image.size
    except (OSError, ValueError, Image.DecompressionBombError):
        # It stays dimensionless, and screen 3 shows it under 'unknown'.
        return None
    if width <= 0 or height <= 0:
        return None
    return width, height


def probe(
    todo: list[tuple],
    *,
    workers: int = READ_WORKERS,
    progress=None,
) -> tuple[list[tuple], dict]:
    """Measure every item. Returns the rows to write and a tally; writes nothing."""
    say = progress or (lambda _message: None)
    results: list[tuple] = []
    unreadable = 0
    started = announced = time.perf_counter()

    with ThreadPoolExecutor(max(workers, 1)) as pool:
        for done, (item, size) in enumerate(
            zip(todo, pool.map(lambda row: measure(Path(row[1])), todo)), 1
        ):
            if size is None:
                unreadable += 1
            else:
                results.append((size[0], size[1], max(size), item[0]))
            now = time.perf_counter()
            if now - announced >= PROGRESS_SECONDS:
                announced = now
                say(f"  probe    {done:>7,}/{len(todo):,}  {done / (now - started):.0f}/s")

    elapsed = time.perf_counter() - started
    return results, {
        "measured": len(results),
        "unreadable": unreadable,
        "elapsed_s": elapsed,
        "rate": len(todo) / elapsed if elapsed else 0.0,
    }


def store(conn: sqlite3.Connection, rows: list[tuple]) -> int:
    """Write the readings.

    Guarded on `width IS NULL` here too, in case a decode landed since the worklist.
    """
    conn.execute("BEGIN")
    conn.executemany(
        "UPDATE file SET width = ?, height = ?, dims_src = 'header' "
        "WHERE sha256 = ? AND width IS NULL",
        [(width, height, sha) for width, height, _long_edge, sha in rows],
    )
    conn.execute("COMMIT")
    return len(rows)


def run(
    config: Config | None = None,
    *,
    workers: int = READ_WORKERS,
    limit: int | None = None,
    dry_run: bool = False,
    formats: frozenset[str] = HEADER_FORMATS,
) -> int:
    config = config or load()
    conn = db.connect(config.catalog_db, config.state_db)
    try:
        if migrate.version(conn, "main") < 5:
            raise SystemExit("catalog schema is behind; run python -m photolib.migrate first")

        started = time.perf_counter()
        todo = worklist(conn, formats=formats)
        print(
            f"worklist  {len(todo):,} kept files with no dimensions and a readable header "
            f"({time.perf_counter() - started:.1f}s, pure SQL)",
            flush=True,
        )
        if limit is not None:
            todo = todo[:limit]
            print(f"limit     probing {len(todo):,} of them", flush=True)
        if dry_run or not todo:
            return 0

        rows, tally = probe(todo, workers=workers, progress=lambda m: print(m, flush=True))
        print(
            f"\nprobed    {tally['measured']:,} measured, {tally['unreadable']:,} unreadable "
            f"in {tally['elapsed_s']:.1f}s at {tally['rate']:.0f} files/s"
        )
        if limit is not None:
            remaining = len(todo)
            print(
                f"projected {remaining:,} at this rate is "
                f"{remaining / max(tally['rate'], 1e-9) / 60:.1f} min"
            )
        written = store(conn, rows)
        print(f"stored    {written:,} rows, dims_src = 'header'")
        print("          rebuild the survey: python -m photolib.pipeline.triage_survey")
        return 0
    finally:
        conn.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--workers", type=int, default=READ_WORKERS)
    parser.add_argument("--limit", type=int, help="probe at most this many, for a measurement")
    parser.add_argument("--dry-run", action="store_true", help="report the worklist and stop")
    parser.add_argument(
        "--ext", help="comma-separated extensions to probe instead of the default list"
    )
    args = parser.parse_args()
    chosen = HEADER_FORMATS
    if args.ext:
        chosen = frozenset(part.strip().lower() for part in args.ext.split(",") if part.strip())
    sys.exit(
        run(workers=args.workers, limit=args.limit, dry_run=args.dry_run, formats=chosen)
    )
