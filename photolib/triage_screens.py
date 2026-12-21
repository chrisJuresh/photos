"""The survey queries behind the eight triage screens and the directory tree.

Each screen has two shapes: *rows*, the aggregate it is about (extensions, directory names,
dimension bands, roots), always over what the current rules still keep; and *page*, a
keyset page of the paths a candidate predicate would take, in `/api/photos`' contract
(`before` + `before_id` in, `{"photos": [...], "next": {...}}` out), ascending by path.
"""

from __future__ import annotations

import base64
import sqlite3

from photolib import triage

DEFAULT_LIMIT = 500
MAX_LIMIT = 1000

# Screen 3's bands. The long edge is orientation-invariant, so
# a header reading that has not been transposed still lands in the right band.
DIMENSION_BANDS = (64, 256, 512, 1024)

SCREENS = (
    "no_image_content",
    "containers",
    "file_type",
    "dimensions",
    "exact_dimensions",
    "camera",
    "source_folder",
    "undecided",
)

# How many aggregate rows a screen returns. The contact sheet is paged; the
# aggregate is a leaderboard and a long tail nobody reads.
TOP_N = 200

# Screen 1 re-costs this many of the largest segments and returns the best TOP_N. The
# whole vocabulary would cost 2.7 s.
SEGMENT_POOL = 1000


def _kept_bucket_cte(
    rules: list[triage.Rule], restrict: str | None = None
) -> tuple[triage.Verdict, str]:
    """`kept_bucket(id, dir_id, ...)`: the buckets the current rules still keep.

    `restrict` is passed to `triage.verdict_expression`.
    """
    verdict = triage.verdict_expression(rules, restrict=restrict)
    cte = f"""kept_bucket AS (
      SELECT k.id, k.dir_id, k.root_id, k.ext_id, k.kind, k.width, k.height,
             k.long_edge, k.camera, k.paths, k.bytes
      FROM triage_bucket k
      {verdict.join}
      WHERE {verdict.kept}
    )"""
    return verdict, cte


# --- the aggregates -------------------------------------------------------------

_AGGREGATES = {
    # Screen 1's live form, ~2 s; `aggregate` serves the 2.5 ms rollup unless asked.
    "containers_live": """
      SELECT ds.seg, count(DISTINCT ds.dir_id), sum(b.paths), sum(b.bytes)
      FROM (SELECT seg FROM triage_segment ORDER BY paths DESC LIMIT ?) top
      JOIN triage_dir_segment ds ON ds.seg = top.seg
      JOIN kept_bucket b ON b.dir_id = ds.dir_id
      GROUP BY 1 ORDER BY 3 DESC LIMIT ?
    """,
    "file_type": """
      SELECT e.ext, NULL, sum(b.paths), sum(b.bytes)
      FROM kept_bucket b JOIN triage_ext e ON e.id = b.ext_id
      GROUP BY 1 ORDER BY 3 DESC LIMIT ?
    """,
    "dimensions": """
      SELECT CASE WHEN long_edge IS NULL THEN 'unknown'
                  WHEN long_edge <= 64   THEN '<=64'
                  WHEN long_edge <= 256  THEN '<=256'
                  WHEN long_edge <= 512  THEN '<=512'
                  WHEN long_edge <= 1024 THEN '<=1024'
                  ELSE '>1024' END,
             NULL, sum(paths), sum(bytes)
      FROM kept_bucket GROUP BY 1 ORDER BY 3 DESC LIMIT ?
    """,
    "exact_dimensions": """
      SELECT width || 'x' || height, NULL, sum(paths), sum(bytes)
      FROM kept_bucket WHERE width IS NOT NULL AND height IS NOT NULL
      GROUP BY 1 ORDER BY 3 DESC LIMIT ?
    """,
    "camera": """
      SELECT CASE camera WHEN 1 THEN 'exif camera' ELSE 'no exif camera' END,
             NULL, sum(paths), sum(bytes)
      FROM kept_bucket GROUP BY 1 ORDER BY 3 DESC LIMIT ?
    """,
    "source_folder": """
      SELECT r.root, NULL, sum(b.paths), sum(b.bytes)
      FROM kept_bucket b JOIN triage_root r ON r.id = b.root_id
      GROUP BY 1 ORDER BY 3 DESC LIMIT ?
    """,
}


def aggregate(
    conn: sqlite3.Connection,
    screen: str,
    rules: list[triage.Rule],
    *,
    limit: int = TOP_N,
    live: bool = False,
) -> list[dict]:
    """The screen's aggregate rows, over what the current rule set still keeps.

    Screen 0 reports the rules themselves and screen 7 has no aggregate. Screen 1 serves the
    survey-time rollup unless `live` is passed; its `scope` says which.
    """
    if screen == "no_image_content":
        summary = triage.counts(conn, rules)
        return [
            {
                "key": triage.describe(rule.predicate),
                "detail": rule.decision,
                "paths": summary["per_rule"][rule.position]["paths"],
                "bytes": summary["per_rule"][rule.position]["bytes"],
                "scope": "this rule's own take",
            }
            for rule in rules
            if rule.decision == "exclude"
        ]
    if screen == "undecided":
        return []
    if screen == "containers" and not live:
        rows = conn.execute(
            "SELECT seg, dirs, paths, bytes FROM triage_segment ORDER BY paths DESC LIMIT ?",
            (limit,),
        ).fetchall()
        return [
            {"key": key, "detail": dirs, "paths": paths, "bytes": size, "scope": "whole inventory"}
            for key, dirs, paths, size in rows
        ]

    key = "containers_live" if screen == "containers" else screen
    if key not in _AGGREGATES:
        raise ValueError(f"unknown screen {screen!r}")
    verdict, cte = _kept_bucket_cte(rules)
    sql = verdict.query(cte, tail=_AGGREGATES[key])
    tail_params = [SEGMENT_POOL, limit] if key == "containers_live" else [limit]
    rows = conn.execute(sql, [*verdict.params, *tail_params]).fetchall()
    return [
        {"key": key, "detail": detail, "paths": paths, "bytes": size, "scope": "still kept"}
        for key, detail, paths, size in rows
    ]


def second_level(conn: sqlite3.Connection, rules: list[triage.Rule], root: str) -> list[dict]:
    """Screen 6's drill-down: the directories one level inside one source root."""
    verdict, cte = _kept_bucket_cte(rules)
    # The component after `G:\photos\<root>\`. Computed from the stored
    # directory rather than re-split per path: 315,680 strings, not 1,374,328.
    tail = """
      SELECT CASE WHEN instr(rest, '\\') = 0 THEN rest
                  ELSE substr(rest, 1, instr(rest, '\\') - 1) END, NULL,
             sum(paths), sum(bytes)
      FROM (
        SELECT substr(d.path_key, length(?) + 2) AS rest, b.paths, b.bytes
        FROM kept_bucket b
        JOIN triage_dir d ON d.id = b.dir_id
        JOIN triage_root r ON r.id = b.root_id
        WHERE r.root = ? AND length(d.path_key) > length(?) + 1
      )
      GROUP BY 1 ORDER BY 3 DESC LIMIT ?
    """
    sql = verdict.query(cte, tail=tail)
    prefix = f"g:\\photos\\{root.lower()}"
    rows = conn.execute(sql, [*verdict.params, prefix, root.lower(), prefix, TOP_N]).fetchall()
    return [
        {"key": key, "detail": detail, "paths": paths, "bytes": size, "scope": "still kept"}
        for key, detail, paths, size in rows
    ]


# --- the directory tree ------------------------------------------------------------

# One node's children, grouped on the first component of `rest`, the path below the node;
# '' is the files directly in it. `deeper` is whether a child gets an expander.
_TREE_TAIL = r"""
SELECT CASE WHEN instr(n.rest, '\') = 0 THEN n.rest
            ELSE substr(n.rest, 1, instr(n.rest, '\') - 1) END AS name,
       max(instr(n.rest, '\') > 0), sum(k.paths), sum(k.bytes)
FROM node n JOIN kept_bucket k ON k.dir_id = n.dir_id
GROUP BY 1 ORDER BY name = '' DESC, 3 DESC LIMIT ?
"""

# The node's subtree. MATERIALIZED because the restricted plan reads it once per
# directory rule.
_NODE_CTE = """node(dir_id, rest) AS MATERIALIZED (
   SELECT id, substr(path_key, ?) FROM triage_dir
   WHERE path_key = ? OR (path_key >= ? AND path_key < ?)
 )"""

_NODE_DIRS = (
    "SELECT count(*) FROM triage_dir WHERE path_key = ? OR (path_key >= ? AND path_key < ?)"
)

# Restricting costs linearly in the subtree and not restricting is flat at ~1.2 s. They
# cross at about this many directories.
RESTRICT_MAX_DIRS = 5000


def tree(conn: sqlite3.Connection, rules: list[triage.Rule], path: str) -> dict:
    """One directory node's still-kept children, for the tree screen.

    Bounding the verdict to the node's subtree makes an ordinary node 23-54 ms. The few that
    hold most of the corpus, the root above all, take 2-3 s.
    """
    stem = triage.dir_stem(path)
    subtree = triage.subtree_range(stem)
    # One indexed count, then the cheaper of the two plans. See RESTRICT_MAX_DIRS.
    node_dirs = conn.execute(_NODE_DIRS, subtree).fetchone()[0]
    restrict = "node" if node_dirs < RESTRICT_MAX_DIRS else None
    verdict, kept = _kept_bucket_cte(rules, restrict)
    sql = verdict.query(kept, _NODE_CTE, tail=_TREE_TAIL)
    # `node` is written last, so its parameters bind after the verdict's. TOP_N + 2 rows:
    # one for the node's own '' group, one to observe that there were more.
    rows = conn.execute(sql, [*verdict.params, len(stem) + 2, *subtree, TOP_N + 2]).fetchall()

    here = {"paths": 0, "bytes": 0}
    children = []
    for name, deeper, paths, size in rows:
        if name == "":
            here = {"paths": paths, "bytes": size}
            continue
        children.append(
            {
                "name": name,
                "path": f"{stem}\\{name}",
                "paths": paths,
                "bytes": size,
                "deeper": bool(deeper),
            }
        )
    # A node with more children than the client will read still reports how many
    # it got, rather than presenting a truncated list as the whole of it.
    truncated = len(children) > TOP_N
    return {"path": stem, "here": here, "children": children[:TOP_N], "truncated": truncated}


# --- the contact sheet ------------------------------------------------------------

# `o.decision` is what the sheet's per-file toggle shows.
_PAGE_TAIL = """
SELECT g.id, g.path, g.sha256, f.width, f.height, f.thumbhash, o.decision
FROM origin g
JOIN triage_path tp ON tp.origin_id = g.id
JOIN kept_bucket k ON k.id = tp.bucket_id
{cv_join}
LEFT JOIN file f ON f.sha256 = g.sha256
LEFT JOIN state.triage_override o ON o.sha256 = g.sha256
WHERE {candidate}{cursor}
ORDER BY g.path, g.id
LIMIT ?
"""


def page(
    conn: sqlite3.Connection,
    rules: list[triage.Rule],
    *,
    candidate: triage.Rule | None = None,
    cursor: tuple[str, int] | None = None,
    limit: int = DEFAULT_LIMIT,
) -> dict:
    """One keyset page of the paths a candidate rule would take.

    With no candidate this is screen 7: everything the current rules leave undecided. `next`
    is set from whether a `limit + 1`-th row existed.
    """
    limit = min(max(int(limit), 1), MAX_LIMIT)
    verdict, cte = _kept_bucket_cte(rules)
    params = list(verdict.params)

    cand_dirs, cand_bucket, cand_params = triage.candidate_relation(candidate)
    if candidate is None:
        predicate_sql = "1"
    else:
        predicate_sql = f"({cand_bucket} OR {cand_dirs.matched})"
        params = [*verdict.params, *cand_dirs.params, *cand_params]

    cursor_sql = ""
    if cursor is not None:
        cursor_sql = " AND (g.path, g.id) > (?, ?)"
        params += [cursor[0], cursor[1]]
    params.append(limit + 1)

    # The candidate's CTE is defined last even though it is joined first: a
    # CTE may be referenced before it is defined, and the parameter order
    # follows the *text*, so putting it here is what keeps the bound values
    # lined up with the placeholders.
    ctes = [*verdict.ctes, cte, *([cand_dirs.cte] if cand_dirs.cte else [])]
    sql = "WITH " + ",\n ".join(ctes) + "\n" + _PAGE_TAIL.format(
        cv_join=cand_dirs.join, candidate=predicate_sql, cursor=cursor_sql
    )
    rows = conn.execute(sql, params).fetchall()

    has_more = len(rows) > limit
    rows = rows[:limit]
    photos = [
        {
            "id": row[0],
            "p": row[1],
            "s": row[2],
            "w": row[3],
            "h": row[4],
            "th": base64.b64encode(row[5]).decode("ascii") if row[5] is not None else None,
            # `include` | `exclude` | null -- the per-file override, which beats
            # every rule. Null is the ordinary case and is not an absence of
            # information: it means the rules decide this one.
            "o": row[6],
        }
        for row in rows
    ]
    following = None
    if has_more and rows:
        following = {"before": rows[-1][1], "before_id": rows[-1][0]}
    return {"photos": photos, "next": following, "limit": limit}
