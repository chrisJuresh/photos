<script>
  // The candidate rule, as an editable predicate, plus the explicit confirm.
  // Nothing here writes: `onconfirm` is what does, and only when pressed.
  import { bytes, count } from "./api.js";
  import { describe, sentence } from "./screens.js";

  let {
    candidate = null,
    screen,
    saving = false,
    // What the server counted for this very candidate, or null.
    counts = null,
    busy = false,
    onedit,
    onconfirm,
    onclear,
  } = $props();

  const COLUMNS = [
    "dir_segment",
    "dir_under",
    "ext",
    "root",
    "kind",
    "width",
    "height",
    "long_edge",
    "camera",
    "dims",
  ];

  // Mirrors photolib/triage.py's OPERATORS. A column offering an operator the
  // engine will refuse is a refusal round-trip for no reason.
  const OPS = {
    dir_segment: ["="],
    dir_under: ["="],
    ext: ["=", "in"],
    root: ["=", "in"],
    kind: ["=", "in", "is null"],
    width: ["=", "<=", ">", "is null"],
    height: ["=", "<=", ">", "is null"],
    long_edge: ["=", "<=", ">", "is null"],
    camera: ["="],
    dims: ["="],
  };

  const NAMES = {
    dir_segment: "Folder name",
    dir_under: "Folder and below",
    ext: "File type",
    root: "Top folder",
    kind: "Kind",
    width: "Width",
    height: "Height",
    long_edge: "Long side",
    camera: "Camera info (1 yes, 0 no)",
    dims: "Exact size",
  };
  const WORDS = { "=": "is", in: "is one of", "<=": "at most", ">": "over", "is null": "is unknown" };

  const INTS = new Set(["width", "height", "long_edge", "camera"]);

  const ops = $derived(candidate ? (OPS[candidate.column] ?? ["="]) : ["="]);
  const needsValue = $derived(Boolean(candidate) && candidate.op !== "is null");

  const excluding = $derived((candidate?.decision ?? "exclude") === "exclude");

  // What saving would change, against the rules as they stand.
  const effect = $derived.by(() => {
    if (!counts) {
      if (busy) return "Counting…";
      return excluding ? "Excludes these files." : "Keeps these files.";
    }
    const more = counts.candidate_excluded_paths - counts.excluded_paths;
    const size = bytes(Math.abs(counts.candidate_excluded_bytes - counts.excluded_bytes));
    if (!more) return "Changes nothing with your current rules.";
    const files = `${count(Math.abs(more))} ${Math.abs(more) === 1 ? "file" : "files"} (${size})`;
    return more > 0 ? `Excludes ${files} more.` : `Brings back ${files}.`;
  });

  function edit(field, raw) {
    const next = { ...candidate, [field]: raw };
    if (field === "column") {
      // The old operator may not exist on the new column, and the old value is
      // certainly the wrong type.
      const allowed = OPS[raw] ?? ["="];
      if (!allowed.includes(next.op)) next.op = allowed[0];
      next.value = INTS.has(raw) ? 0 : "";
    }
    if (field === "op" && raw === "is null") next.value = null;
    if (field === "value" && INTS.has(next.column)) next.value = Number(raw) || 0;
    onedit(next);
  }
</script>

{#if candidate && screen.rule === false}
  <div class="bar shown">
    <span>Showing {sentence(candidate).toLowerCase()}.</span>
    <button onclick={onclear}>Clear</button>
  </div>
{:else if candidate}
  <div class="bar">
    <div class="fields">
      <select
        value={candidate.decision ?? "exclude"}
        onchange={(e) => edit("decision", e.currentTarget.value)}
        aria-label="Exclude or keep"
      >
        <option value="exclude">Exclude</option>
        <option value="include">Keep</option>
      </select>

      <select
        value={candidate.column}
        onchange={(e) => edit("column", e.currentTarget.value)}
        aria-label="What to match"
      >
        {#each COLUMNS as column}<option value={column}>{NAMES[column]}</option>{/each}
      </select>

      <select
        value={candidate.op}
        onchange={(e) => edit("op", e.currentTarget.value)}
        aria-label="How to compare"
      >
        {#each ops as op}<option value={op}>{WORDS[op]}</option>{/each}
      </select>

      {#if needsValue}
        <input
          class="value"
          value={candidate.value ?? ""}
          oninput={(e) => edit("value", e.currentTarget.value)}
          aria-label="Value"
          spellcheck="false"
        />
      {/if}

      <select
        value={String(candidate.at ?? "end")}
        onchange={(e) => edit("at", e.currentTarget.value)}
        aria-label="Where in the rule list"
        title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."
      >
        <option value="end">as the last rule</option>
        <option value="0">as the first rule</option>
      </select>
    </div>

    <div class="act">
      <div class="says" aria-live="polite">
        <strong>{effect}</strong>
        <span title={describe(candidate)}>{sentence(candidate)}</span>
      </div>
      <button class="go" onclick={onconfirm} disabled={saving}>
        {saving ? "Saving…" : excluding ? "Exclude" : "Keep"}
      </button>
      <button onclick={onclear}>Cancel</button>
    </div>
  </div>
{/if}

<style>
  .bar {
    max-width: 880px;
    padding: var(--s-3);
    margin-bottom: var(--s-3);
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: var(--r-3);
  }

  .shown,
  .fields,
  .act {
    display: flex;
    gap: var(--s-2);
    align-items: center;
    flex-wrap: wrap;
  }

  .shown {
    justify-content: space-between;
  }

  .act {
    margin-top: var(--s-3);
  }

  .says {
    flex: 1;
    min-width: 16em;
    display: flex;
    flex-direction: column;
  }

  .says strong {
    font-size: var(--fs-400);
    font-weight: 600;
  }

  .says span {
    font-size: var(--fs-200);
    color: var(--text-2);
    word-break: break-all;
  }

  .value {
    flex: 1;
    min-width: 8em;
    font-family: var(--mono);
    font-size: var(--fs-200);
  }

  button {
    border-radius: var(--r-pill);
    padding: 0 var(--s-4);
  }

  .go:not(:disabled),
  .go:hover:not(:disabled) {
    color: var(--accent-ink);
    background: var(--accent);
    border-color: transparent;
  }
</style>
