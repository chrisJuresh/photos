"""The triage rule engine: ordered rules, first match wins, overrides beat all.

A rule is one `(column, operator, value)` predicate plus a decision. Rules evaluate
top-down, so an exception goes above the rule it is an exception to. A `triage_override`
row keyed on `sha256` beats every rule.

- Predicates are never SQL from the client: column and operator are whitelists and the
  value is always a bound parameter.
- Rules over bucket columns compile to one `CASE`; rules over directories to a `UNION ALL`
  of index seeks reduced by `min(position)`. The smaller position wins.
- Counts run against `triage_bucket` (see `photolib.pipeline.triage_survey`), not over
  1.4 million paths.
"""

from __future__ import annotations

import json
import re
import sqlite3
from dataclasses import dataclass

# Larger than any rule position, so `min()` over "no match" sentinels is still
# "no match". Not NULL, because NULL would poison the min.
NO_MATCH = 1 << 30

DECISIONS = ("exclude", "include")

# A directory-valued predicate resolves to a set of `triage_dir.id`; a bucket
# predicate is a boolean over `triage_bucket` columns. The two are combined by
# position, never mixed inside one rule.
DIR_COLUMNS = ("dir_segment", "dir_under")
# `ext` and `root` are interned; a predicate over them compares integers and
# resolves the text once per statement, not once per bucket.
INTERNED = {"ext": "triage_ext", "root": "triage_root"}
TEXT_COLUMNS = ("kind",)
INT_COLUMNS = ("width", "height", "long_edge", "camera")

OPERATORS = {
    "dir_segment": ("=",),
    "dir_under": ("=",),
    "ext": ("=", "in"),
    "root": ("=", "in"),
    "kind": ("=", "in", "is null"),
    "width": ("=", "<=", ">", "is null"),
    "height": ("=", "<=", ">", "is null"),
    "long_edge": ("=", "<=", ">", "is null"),
    "camera": ("=",),
    "dims": ("=",),
}

# Screen 4's exact `(width, height)`: one value to a rule, two bound integers in SQL.
DIMS = re.compile(r"^([0-9]{1,6})x([0-9]{1,6})$")

# A rule set is human input and the UI authors it. An `in` list is bounded so a
# single rule cannot generate unbounded SQL text.
MAX_IN_VALUES = 256
MAX_VALUE_CHARS = 1024


class PredicateError(ValueError):
    """The predicate was refused. Nothing was compiled and nothing ran."""


@dataclass(frozen=True)
class Compiled:
    """One validated predicate, as the query builder needs it.

    `kind` is `bucket`, where `sql` is a boolean over `triage_bucket` columns, or `dir`, where
    it is a SELECT yielding `dir_id`. A bucket expression carries `{a}.` qualifiers and is
    finished with `bound(alias)`, so `ext` and `size` cannot resolve to `origin`'s in a join.
    """

    kind: str
    sql: str
    params: list

    def bound(self, alias: str = "k") -> str:
        """The expression with its columns qualified by `alias`."""
        return self.sql.format(a=alias)


@dataclass(frozen=True)
class Rule:
    """A rule at a position in the evaluation order. Position is dense."""

    position: int
    predicate: str
    decision: str
    rule_id: int | None = None
    seq: int | None = None
    note: str | None = None


# --- predicates ---------------------------------------------------------------


def dir_stem(value: str) -> str:
    """The form a directory is compared in: lowercased, no trailing separator.

    Shared with the directory tree, so it shows the same files its exclude button takes.
    """
    stem = value.rstrip("\\/").lower()
    if not stem:
        raise PredicateError(f"a directory is needed, got {value!r}")
    return stem


def subtree_range(stem: str) -> tuple[str, str, str]:
    r"""`(stem, low, high)`: the directory itself, then everything below it.

    ']' is the character after '\', so [stem+'\', stem+']') is exactly what lies strictly
    below `stem` under BINARY collation. `stem` itself needs a separate equality.
    """
    return stem, stem + "\\", stem + "]"


def predicate(column: str, op: str, value) -> str:
    """One predicate as it is stored. Refuses to build what cannot be compiled."""
    text = json.dumps({"column": column, "op": op, "value": value})
    compile_predicate(text)
    return text


def _check_value(column: str, op: str, value):
    if op == "is null":
        if value is not None:
            raise PredicateError(f"{column} 'is null' takes no value, got {value!r}")
        return None
    if op == "in":
        if not isinstance(value, list) or not value:
            raise PredicateError(f"{column} 'in' needs a non-empty list, got {value!r}")
        if len(value) > MAX_IN_VALUES:
            raise PredicateError(f"{column} 'in' holds {len(value)} values, limit {MAX_IN_VALUES}")
        for item in value:
            if not isinstance(item, str) or len(item) > MAX_VALUE_CHARS:
                raise PredicateError(f"{column} 'in' values must be short strings, got {item!r}")
        return list(value)
    if column in INT_COLUMNS:
        # isinstance(True, int) is True, and a bool is not a pixel count.
        if type(value) is not int or value < 0:
            raise PredicateError(f"{column} needs a non-negative integer, got {value!r}")
        return value
    if not isinstance(value, str) or len(value) > MAX_VALUE_CHARS:
        raise PredicateError(f"{column} needs a string, got {value!r}")
    # '' is a real extension -- 641,764 paths in this corpus carry none -- so it
    # is only the columns where emptiness is meaningless that reject it.
    if not value and column != "ext":
        raise PredicateError(f"{column} needs a non-empty string")
    return value


def compile_predicate(text: str) -> Compiled:
    """`{"column": "ext", "op": "=", "value": ".svg"}` -> a bound-parameter form.

    Every rejection here is a real input: the predicate arrives from a TEXT
    column that a human, or the triage UI, wrote.
    """
    try:
        parsed = json.loads(text)
    except json.JSONDecodeError as exc:
        raise PredicateError(f"predicate is not JSON: {text!r}") from exc
    if not isinstance(parsed, dict) or set(parsed) != {"column", "op", "value"}:
        raise PredicateError(f"predicate needs exactly column, op and value: {text!r}")
    column, op, value = parsed["column"], parsed["op"], parsed["value"]
    if column not in OPERATORS:
        raise PredicateError(f"unknown predicate column {column!r}")
    if op not in OPERATORS[column]:
        raise PredicateError(f"{column!r} does not take operator {op!r}")
    value = _check_value(column, op, value)

    if column == "dir_segment":
        # One directory name, matched whole. Not a substring: `dist` must not
        # take `redistributable`, which is exactly what a LIKE would do.
        if "\\" in value or "/" in value:
            raise PredicateError("dir_segment is one directory name, not a path")
        return Compiled("dir", "SELECT dir_id FROM triage_dir_segment WHERE seg = ?", [value.lower()])
    if column == "dir_under":
        stem = dir_stem(value)
        return Compiled(
            "dir",
            "SELECT id AS dir_id FROM triage_dir WHERE path_key = ? "
            "OR (path_key >= ? AND path_key < ?)",
            list(subtree_range(stem)),
        )

    if column == "dims":
        # Screen 4's exact cluster. The bucket table already carries `width` and
        # `height`, so this needs no column, no migration and no survey rebuild
        # -- only a value shape and two bound integers.
        match = DIMS.match(value)
        if not match:
            raise PredicateError(f"dims is '<width>x<height>', got {value!r}")
        return Compiled(
            "bucket",
            "({a}.width = ? AND {a}.height = ?)",
            [int(match.group(1)), int(match.group(2))],
        )

    if column in INTERNED:
        # Uncorrelated, so the text is resolved to an id once per statement.
        table = INTERNED[column]
        if op == "in":
            placeholders = ", ".join("?" * len(value))
            return Compiled(
                "bucket",
                f"{{a}}.{column}_id IN (SELECT id FROM {table} WHERE {column} IN ({placeholders}))",
                [item.lower() for item in value],
            )
        return Compiled(
            "bucket",
            f"{{a}}.{column}_id = (SELECT id FROM {table} WHERE {column} = ?)",
            [value.lower()],
        )
    if op == "is null":
        return Compiled("bucket", f"{{a}}.{column} IS NULL", [])
    if op == "in":
        return Compiled(
            "bucket", f"{{a}}.{column} IN ({', '.join('?' * len(value))})", list(value)
        )
    return Compiled("bucket", f"{{a}}.{column} {op} ?", [value])


def describe(text: str) -> str:
    """A stored predicate for human eyes: `ext = '.svg'`."""
    parsed = json.loads(text)
    if parsed["op"] == "is null":
        return f"{parsed['column']} is null"
    return f"{parsed['column']} {parsed['op']} {parsed['value']!r}"


# --- reading the rule set ------------------------------------------------------


def load_rules(conn: sqlite3.Connection) -> list[Rule]:
    """Every stored rule in evaluation order, `(seq, id)`, with a dense `position`."""
    rows = conn.execute(
        "SELECT id, seq, predicate, decision, note FROM state.triage_rule ORDER BY seq, id"
    ).fetchall()
    rules = []
    for position, (rule_id, seq, text, decision, note) in enumerate(rows):
        if decision not in DECISIONS:
            raise PredicateError(f"rule {rule_id} has decision {decision!r}")
        compile_predicate(text)  # refuse the whole set rather than skip a row
        rules.append(Rule(position, text, decision, rule_id, seq, note))
    return rules


# --- compiling a rule set into one verdict expression ---------------------------


@dataclass(frozen=True)
class DirRelation:
    """The directory rules of one rule set, as a joinable relation or as nothing.

    `cte` is None when there are none, and then the join must not be emitted: SQLite builds no
    index for an empty CTE and re-scans it once per bucket (30 ms became 1,446 ms).
    """

    cte: str | None
    params: list
    alias: str

    @property
    def pos(self) -> str:
        return f"{self.alias}.pos" if self.cte else "NULL"

    @property
    def matched(self) -> str:
        return f"{self.alias}.dir_id IS NOT NULL" if self.cte else "0"

    @property
    def join(self) -> str:
        if not self.cte:
            return ""
        return f"LEFT JOIN {self.alias} ON {self.alias}.dir_id = k.dir_id"


def _dir_cte(rules: list[Rule], alias: str, restrict: str | None = None) -> DirRelation:
    """`alias`(dir_id, pos): the lowest-positioned directory rule per directory.

    `restrict` names a relation with a `dir_id` column that bounds every branch. It cannot
    change an answer, because this is only reached by a LEFT JOIN on `dir_id`, and it takes a
    small subtree from ~1 s to ~13 ms. Never client input.
    """
    where = f" WHERE dir_id IN (SELECT dir_id FROM {restrict})" if restrict else ""
    branches, params = [], []
    for rule in rules:
        compiled = compile_predicate(rule.predicate)
        if compiled.kind != "dir":
            continue
        branches.append(f"SELECT dir_id, {rule.position} AS pos FROM ({compiled.sql}){where}")
        params.extend(compiled.params)
    if not branches:
        return DirRelation(None, [], alias)
    union = " UNION ALL ".join(branches)
    return DirRelation(
        f"{alias}(dir_id, pos) AS MATERIALIZED "
        f"(SELECT dir_id, min(pos) FROM ({union}) GROUP BY dir_id)",
        params,
        alias,
    )


def _with(*relations: DirRelation) -> str:
    """The WITH prefix for whichever directory relations exist."""
    parts = [relation.cte for relation in relations if relation.cte]
    return f"WITH {', '.join(parts)} " if parts else ""


def _bucket_case(rules: list[Rule], alias: str = "k") -> tuple[str, list]:
    """The bucket rules as one CASE yielding the winning position.

    CASE stops at its first true branch, so position order is first-match-wins.
    """
    branches, params = [], []
    for rule in rules:
        compiled = compile_predicate(rule.predicate)
        if compiled.kind != "bucket":
            continue
        branches.append(f"WHEN {compiled.bound(alias)} THEN {rule.position}")
        params.extend(compiled.params)
    if not branches:
        return str(NO_MATCH), []
    return "CASE " + " ".join(branches) + f" ELSE {NO_MATCH} END", params


def _winner(dirs: DirRelation, case_sql: str) -> str:
    """The position of the first matching rule, or NO_MATCH.

    The directory rules and the bucket rules each produce their own lowest
    matching position; the smaller of the two is the rule that actually wins.
    """
    return f"min(coalesce({dirs.pos}, {NO_MATCH}), {case_sql})"


def _kept(winner: str, rules: list[Rule]) -> str:
    """1 if the rule at `winner` keeps the row. Positions are integers we made."""
    excluded = [rule.position for rule in rules if rule.decision == "exclude"]
    if not excluded:
        return "1"
    return f"({winner} NOT IN ({', '.join(str(p) for p in excluded)}))"


def _kept_expression(dirs: DirRelation, rules: list[Rule], alias: str = "k") -> tuple[str, list]:
    """`(kept expression, params)` for a query that scores rows one at a time.

    Returned together because a rule set with no `exclude` collapses to the constant 1, and
    then its bound values have to go too.
    """
    case_sql, case_params = _bucket_case(rules, alias)
    if not any(rule.decision == "exclude" for rule in rules):
        return "1", []
    return _kept(_winner(dirs, case_sql), rules), case_params


# --- the count ------------------------------------------------------------------

# Scores the saved set and the candidate in one pass, grouped by which rule won. Summing
# decisions instead re-runs the whole CASE per aggregate (1,193 ms against 222 ms);
# positions become kept/excluded in Python.
_TALLY_CTE = """tally AS (
   SELECT {winner} AS w,
          ({cand_bucket} OR {cand_dir}) AS hit,
          k.paths AS n, k.bytes AS b
   FROM triage_bucket k
   {dv_join}
   {cv_join}
 )"""

_COUNT_TAIL = "SELECT w, hit, sum(n), sum(b) FROM tally GROUP BY 1, 2"

_OVERRIDE_SQL = """
SELECT o.decision, {kept} AS kept_now, count(*), coalesce(sum(g.size), 0)
FROM state.triage_override o
CROSS JOIN origin g ON g.sha256 = o.sha256
JOIN triage_path tp ON tp.origin_id = g.id
JOIN triage_bucket k ON k.id = tp.bucket_id
{dv_join}
GROUP BY 1, 2
"""


def _override_correction(conn: sqlite3.Connection, rules: list[Rule]) -> dict[str, int]:
    """How the overrides move paths and bytes away from the rules' verdict.

    A delta on the kept side; the excluded side is its negation. `CROSS JOIN` pins the join
    order: otherwise the planner scans all of `origin` to find a handful of overrides.
    """
    dirs = _dir_cte(rules, "dv")
    kept, case_params = _kept_expression(dirs, rules)
    sql = _with(dirs) + _OVERRIDE_SQL.format(kept=kept, dv_join=dirs.join)
    delta = {"paths": 0, "bytes": 0}
    for decision, kept_now, paths, size in conn.execute(sql, [*dirs.params, *case_params]):
        wanted = 1 if decision == "include" else 0
        if wanted == kept_now:
            continue
        sign = 1 if wanted else -1
        delta["paths"] += sign * paths
        delta["bytes"] += sign * size
    return delta


def candidate_relation(candidate: Rule | None) -> tuple[DirRelation, str, list]:
    """A candidate rule as `(directory relation, boolean over `k`, params)`.

    Exactly one of the two carries the predicate; the caller pastes both unconditionally.
    """
    if candidate is None:
        return DirRelation(None, [], "cv"), "0", []
    dirs = _dir_cte([candidate], "cv")
    compiled = compile_predicate(candidate.predicate)
    if compiled.kind == "bucket":
        return dirs, compiled.bound("k"), compiled.params
    return dirs, "0", []


def count_sql(rules: list[Rule], candidate: Rule | None = None) -> tuple[str, list]:
    """The counting query and its bound parameters.

    Returns `(winning position, candidate hit, paths, bytes)` per group.
    """
    dirs = _dir_cte(rules, "dv")
    case_sql, case_params = _bucket_case(rules)
    cand_dirs, cand_bucket, cand_params = candidate_relation(candidate)

    ctes = [relation.cte for relation in (dirs, cand_dirs) if relation.cte]
    ctes.append(
        _TALLY_CTE.format(
            winner=_winner(dirs, case_sql),
            cand_bucket=cand_bucket,
            cand_dir=cand_dirs.matched,
            dv_join=dirs.join,
            cv_join=cand_dirs.join,
        )
    )
    sql = "WITH " + ",\n ".join(ctes) + "\n" + _COUNT_TAIL
    # In statement order: the dv CTE, the cv CTE, then the tally SELECT's own two
    # expressions -- the saved bucket CASE, then the candidate's predicate.
    return sql, [*dirs.params, *cand_dirs.params, *case_params, *cand_params]


def _decisions(rules: list[Rule]) -> list[bool]:
    """`kept[position]` for every rule, plus a trailing True for "no rule matched"."""
    return [rule.decision == "include" for rule in rules] + [True]


def counts(
    conn: sqlite3.Connection,
    rules: list[Rule] | None = None,
    *,
    candidate: Rule | None = None,
    at: int | None = None,
    overrides: bool = True,
) -> dict:
    """Kept and excluded paths and bytes, for the saved set and for a candidate.

    `at` is where the candidate would be inserted, the end by default. `per_rule` is what each
    rule actually takes, and `page_paths` the size of the candidate's contact sheet.
    """
    rules = load_rules(conn) if rules is None else rules
    position = len(rules) if at is None else at
    if candidate is not None:
        candidate = Rule(position, candidate.predicate, candidate.decision)

    sql, params = count_sql(rules, candidate)
    kept_by_position = _decisions(rules)
    cand_kept = candidate is not None and candidate.decision == "include"

    result = dict.fromkeys(
        (
            "kept_paths",
            "kept_bytes",
            "excluded_paths",
            "excluded_bytes",
            "candidate_kept_paths",
            "candidate_kept_bytes",
            "candidate_excluded_paths",
            "candidate_excluded_bytes",
            "page_paths",
        ),
        0,
    )
    per_rule = [{"paths": 0, "bytes": 0} for _ in range(len(rules) + 1)]

    for winner, hit, paths, size in conn.execute(sql, params):
        index = len(rules) if winner >= NO_MATCH else winner
        per_rule[index]["paths"] += paths
        per_rule[index]["bytes"] += size

        kept = kept_by_position[index]
        side = "kept" if kept else "excluded"
        result[f"{side}_paths"] += paths
        result[f"{side}_bytes"] += size

        # The candidate sits at `position`, so it takes every row whose saved
        # winner is at or below it -- including "no rule matched".
        taken = bool(hit) and candidate is not None and winner >= position
        side = "kept" if (cand_kept if taken else kept) else "excluded"
        result[f"candidate_{side}_paths"] += paths
        result[f"candidate_{side}_bytes"] += size

        # `triage_screens.page`'s own relation, so the client can size its scrollbar.
        # Overrides are reported per tile there and not filtered on, so not counted here.
        if kept and (candidate is None or hit):
            result["page_paths"] += paths

    if overrides:
        delta = _override_correction(conn, rules)
        for prefix in ("", "candidate_"):
            result[f"{prefix}kept_paths"] += delta["paths"]
            result[f"{prefix}kept_bytes"] += delta["bytes"]
            result[f"{prefix}excluded_paths"] -= delta["paths"]
            result[f"{prefix}excluded_bytes"] -= delta["bytes"]
    result["per_rule"] = per_rule
    return result


# --- the verdict of one path, and of one file -----------------------------------


@dataclass(frozen=True)
class Verdict:
    """The kept/excluded expression of one rule set, for the screens to embed.

    `ctes` and `join` are empty when there is no directory rule, so all four pieces can be
    composed unconditionally.

    Bind order matters. `dir_params` belongs to the directory CTE, which `query` emits first;
    `case_params` belongs to `kept`, wherever the caller pastes it. `params` is the two
    together, and wrong for a caller that puts a parameterised CTE of its own between them.
    """

    ctes: list[str]
    join: str
    kept: str
    dir_params: list
    case_params: list

    @property
    def params(self) -> list:
        """Both groups, in text order, for a caller that interposes nothing."""
        return [*self.dir_params, *self.case_params]

    def query(self, *ctes: str, tail: str) -> str:
        """`WITH <dir CTE?>, <the caller's CTEs> <tail>`."""
        parts = [*self.ctes, *ctes]
        return ("WITH " + ",\n ".join(parts) + "\n" if parts else "") + tail


def verdict_expression(rules: list[Rule], alias: str = "k", restrict: str | None = None) -> Verdict:
    """The verdict the counts use, for a query over individual rows.

    The caller joins `triage_bucket AS <alias>`. `restrict` is `_dir_cte`'s.
    """
    dirs = _dir_cte(rules, "dv", restrict)
    kept, case_params = _kept_expression(dirs, rules, alias)
    join = dirs.join.replace("k.dir_id", f"{alias}.dir_id")
    ctes = [dirs.cte] if dirs.cte else []
    return Verdict(ctes, join, kept, dirs.params, case_params)


def file_counts(conn: sqlite3.Connection, rules: list[Rule] | None = None) -> dict[str, int]:
    """The same verdict folded to distinct content: a file is kept if any of its paths is.

    About 3 s against 220 ms for `counts`, so it is a separate call. The two disagree slightly
    because a rule reads `origin.ext`, which is per path.
    """
    rules = load_rules(conn) if rules is None else rules
    verdict = verdict_expression(rules)
    sql = verdict.query(
        f"""per AS (
       SELECT g.sha256 AS sha256, max({verdict.kept}) AS kept, max(g.size) AS size
       FROM origin g
       JOIN triage_path tp ON tp.origin_id = g.id
       JOIN triage_bucket k ON k.id = tp.bucket_id
       {verdict.join}
       GROUP BY g.sha256
     )""",
        """final AS (
       SELECT coalesce(CASE o.decision WHEN 'include' THEN 1 WHEN 'exclude' THEN 0 END,
                       per.kept) AS kept,
              per.size AS size
       FROM per LEFT JOIN state.triage_override o ON o.sha256 = per.sha256
     )""",
        tail="""SELECT coalesce(sum(kept), 0), coalesce(sum(kept * size), 0),
           coalesce(sum(1 - kept), 0), coalesce(sum((1 - kept) * size), 0)
    FROM final""",
    )
    row = conn.execute(sql, verdict.params).fetchone()
    return {
        "kept_files": row[0],
        "kept_bytes": row[1],
        "excluded_files": row[2],
        "excluded_bytes": row[3],
    }
