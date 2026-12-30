"""Teach `photolib.judge` what belongs together, from what agents said, and test what it adds.

    python scripts/train_judge.py pairs <work>                # the answered pairs, split by whole days
    python scripts/train_judge.py train <work> <model> --minutes 60    # one fifth of the days held back
    python scripts/train_judge.py answer <work> <model>       # what `stacks` would ask of those days
    python scripts/train_judge.py mix <work>                  # what an answer should weigh, and what it is worth
    python scripts/train_judge.py merge <work> <model>        # writes photolib_judge_1.pth in the work folder
    python scripts/train_judge.py check <work> <model>        # that photolib.judge gives the same answers

<model> is a folder with Qwen/Qwen3-VL-2B-Instruct (Apache 2.0) as Hugging Face has it. Needs
`transformers` 4.57.6, `peft` and `scikit-learn`, best in an environment of their own, and a card with
8 GB free. The site needs none of them: `merge` leaves one file of weights that `photolib.judge` reads.

Run `scripts/fit_stacks.py` first and put its numbers in `photolib/stacks.py`. The work folder says
what is in the photographs of this library, so it stays on this computer. Reads the catalog and
`labels.sqlite3` and changes neither. `train` keeps its place, and goes on from there if it is
started again, so take a new work folder for a new try. It needs that: graphics drivers do give up in the middle of an hour like this one.
"""

from __future__ import annotations

import argparse
import functools
import json
import math
import os
import sys
import time
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import fit_stacks

from photolib import db, judge, stacks, together, verdicts
from photolib.config import load, substrate_path

QUESTION = (
    "Two photographs taken by one person on the same day. Which is true?\n"
    "A: Both are of the very same subject: the same building, view, statue, dish, object, animal or people, in the"
    " same place on the same occasion, even if the camera moved, turned, zoomed, or the light changed.\n"
    "B: They look like the same kind of picture, but the subject is a different one: another animal, another painting,"
    " another house, another plate, another stretch of the path, other people.\n"
    "C: They do not look alike.\nAnswer with one letter.")
LEARNS = (r".*language_model.*\.(q_proj|k_proj|v_proj|o_proj|up_proj|down_proj|gate_proj)"
          r"|.*visual.*\.(qkv|proj|linear_fc1|linear_fc2)")
IMAGE = 151655  # the word that stands for a photograph in the question
HELD = 0  # the fold no weights are taught from
CLOSE = 3.0  # a score nearer to nothing than this is a close call
OFTEN = 3.0  # and is drawn this many times as often
ALIKE_COUNTS = 0.5  # of what being the same does, in what is learned
RATE, STEPS_UP, LEAST = 1e-4, 50, 0.05
BATCH, PART = 8, 4  # pairs a step, and in the card at once
MOST, TESTED = 24_000, 500
SAVED = 75  # seconds


def pairs(work: Path) -> None:
    """Every answered pair, with its fold and what the scoring says that was not fitted to its day."""
    config = load()
    conn = db.connect(config.catalog_db, config.state_db, read_only=True)
    said = together.pairs(conn, together.read(verdicts.path(config)))
    conn.close()
    days = fit_stacks.measured(config, {name for pair in said for name in pair})
    rows = fit_stacks.truth(days, said)
    fold = fit_stacks.split(rows)
    where = np.array([fold[at] for at in rows[:, 0]])
    taught = {k: fit_stacks.teach(days, rows[where != k]) for k in set(fold.values())}
    out, asked = [], []
    for at, k in fold.items():
        same, similar = fit_stacks.scored(days[at], taught[k])
        names = days[at].names
        out += [{"one": names[i], "other": names[j], "day": at, "fold": k, "same": s, "similar": like, "run": run,
                 "score": [float(same[i, j]), float(similar[i, j])]}
                for _, i, j, s, like, run in rows[rows[:, 0] == at].tolist()]
        if k == HELD:
            questions = stacks.questions(same, similar)
            asked.append({"day": at, "names": names, "same": same.tolist(), "similar": similar.tolist(),
                          "questions": [(one.tolist(), other.tolist(), some) for one, other, some in questions]})
    work.mkdir(parents=True, exist_ok=True)
    (work / "pairs.json").write_text(json.dumps(out), encoding="utf-8")
    (work / "held.json").write_text(json.dumps(asked), encoding="utf-8")
    print(f"{len(out):,} pairs on {len(fold)} days, {sum(abs(one['score'][0]) < CLOSE for one in out):,} of them close;"
          f" {sum(len(some) for one in asked for *_, some in one['questions']):,} to ask on the {len(asked)} days held back")


def draw(every: list[dict], among: list[int], many: int, rng: np.random.Generator) -> list[int]:
    """Pairs to learn from: close calls more often, and a big day less than its size."""
    _, place, count = np.unique([every[at]["day"] for at in among], return_inverse=True, return_counts=True)
    weight = np.array([OFTEN if abs(every[at]["score"][0]) < CLOSE else 1.0 for at in among]) / np.sqrt(count[place])
    return [int(at) for at in rng.choice(among, min(many, len(among)), replace=False, p=weight / weight.sum())]


def tested(every: list[dict]) -> list[int]:
    """Close calls of the days held back, one from each day in turn."""
    rng, days = np.random.default_rng(1), defaultdict(list)
    for at in rng.permutation([at for at, one in enumerate(every) if one["fold"] == HELD and one["same"] >= 0
                               and abs(one["score"][0]) < CLOSE]):
        days[every[at]["day"]].append(int(at))
    out: list[int] = []
    while len(out) < TESTED and any(days.values()):
        out += [some.pop() for some in days.values() if some]
    return out[:TESTED]


def odds(answers):
    """The three answers as two log-odds: of the very same subject, and of looking alike."""
    if isinstance(answers, np.ndarray):
        very, kind, neither = answers.T
        return very - np.logaddexp(kind, neither), np.logaddexp(very, kind) - neither
    return answers[:, 0] - answers[:, 1:].logsumexp(1), answers[:, :2].logsumexp(1) - answers[:, 2]


class Student:
    """The model as Hugging Face runs it, with the question and the reading of photographs."""

    def __init__(self, model: Path) -> None:
        import torch
        from transformers import AutoProcessor, Qwen3VLForConditionalGeneration

        self.root = load().substrate_root
        self.processor = AutoProcessor.from_pretrained(model)
        self.processor.tokenizer.padding_side = "left"
        self.letters = [self.processor.tokenizer.encode(letter, add_special_tokens=False)[0] for letter in "ABC"]
        self.text = self.processor.apply_chat_template(
            [{"role": "user", "content": [{"type": "image"}, {"type": "image"}, {"type": "text", "text": QUESTION}]}],
            add_generation_prompt=True, tokenize=False)
        self.net = Qwen3VLForConditionalGeneration.from_pretrained(
            model, device_map={"": 0}, dtype=torch.bfloat16, attn_implementation="sdpa")
        self.pool = ThreadPoolExecutor(5)
        self.read = functools.lru_cache(8000)(self._read)

    def _read(self, name: str) -> np.ndarray:
        frame = judge.prepare(substrate_path(self.root, name))  # as the site will show it them
        if frame is None:
            raise FileNotFoundError(f"there is no preview of {name}")
        return frame

    def batch(self, some: list[tuple[str, str, bool]]):
        """The question about each `(one, other, mirrored)`, ready for the network."""
        from PIL import Image

        frames = list(self.pool.map(self.read, [name for one, other, _ in some for name in (one, other)]))
        turned = [frame[:, ::-1] if some[at // 2][2] else frame for at, frame in enumerate(frames)]
        images = [Image.fromarray(np.ascontiguousarray(frame)) for frame in turned]
        return self.processor(
            text=[self.text] * len(some), images=[images[at:at + 2] for at in range(0, len(images), 2)],
            padding=True, return_tensors="pt", do_resize=False)

    def answers(self, inputs):
        import torch

        with torch.autocast("cuda", torch.bfloat16):
            return self.net(**inputs, logits_to_keep=1).logits[:, -1, self.letters].float()

    def ask(self, some: list[tuple[str, str]], said: str = "") -> np.ndarray:
        import torch

        self.net.eval()
        out, started = [], time.perf_counter()
        with torch.inference_mode():
            for start in range(0, len(some), BATCH):
                here = [(one, other, False) for one, other in some[start:start + BATCH]]
                out.append(self.answers(self.batch(here).to("cuda")).cpu().numpy())
                if said and start // BATCH % 200 == 199:
                    done = start + len(here)
                    left = (len(some) - done) * (time.perf_counter() - started) / done / 60
                    print(f"  {said} {done:,}/{len(some):,}, {left:.0f} min left", flush=True)
        return np.concatenate(out)


def portion(inputs, start: int, stop: int) -> dict:
    """Pairs `start` to `stop` of a batch. The patches of every photograph are in one long row."""
    sizes = inputs["image_grid_thw"].prod(1).cumsum(0).tolist()
    edges = [0, *sizes]
    out = {}
    for name, value in inputs.items():
        if name in ("input_ids", "attention_mask"):
            out[name] = value[start:stop]
        elif name == "image_grid_thw":
            out[name] = value[2 * start:2 * stop]
        elif name == "pixel_values":
            out[name] = value[edges[2 * start]:edges[2 * stop]]
        else:
            raise KeyError(f"{name}: this is for transformers 4.57.6")
    return out


def tell(answers: np.ndarray, every: list[dict], test: list[int], when: str) -> None:
    from sklearn.metrics import log_loss, roc_auc_score

    yes = np.array([every[at]["same"] for at in test])
    score = np.array([every[at]["score"][0] for at in test])
    very = odds(answers)[0]
    likely = 1 / (1 + np.exp(-np.clip(very, -30, 30)))
    print(f"{when}, on {len(test)} close calls held back: loss {log_loss(yes, likely):.3f},"
          f" wrong {((very > 0) != yes).mean():.3f}, AUC {roc_auc_score(yes, very):.3f};"
          f" the scoring alone: wrong {((score > 0) != yes).mean():.3f}, AUC {roc_auc_score(yes, score):.3f};"
          f" added together: AUC {roc_auc_score(yes, very + score):.3f}", flush=True)


def train(work: Path, model: Path, minutes: float) -> None:
    import torch
    from peft import LoraConfig, get_peft_model

    every = json.loads((work / "pairs.json").read_text(encoding="utf-8"))
    test, rng = tested(every), np.random.default_rng(3)
    order = draw(every, [at for at, one in enumerate(every) if one["fold"] != HELD], MOST, rng)
    student = Student(model)
    student.net.requires_grad_(False)
    net = student.net = get_peft_model(
        student.net, LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05, target_modules=LEARNS))
    learns = [each for each in net.parameters() if each.requires_grad]
    for each in learns:
        each.data = each.data.float()
    net.print_trainable_parameters()
    net.gradient_checkpointing_enable(gradient_checkpointing_kwargs={"use_reentrant": False})
    net.enable_input_require_grads()
    steps = torch.optim.AdamW(learns, lr=RATE, weight_decay=0.01)
    cross = functools.partial(torch.nn.functional.binary_cross_entropy_with_logits, reduction="none")
    kept, begin, used = work / "training.pt", 0, 0.0
    if kept.is_file():
        state = torch.load(kept, map_location="cuda", weights_only=True)
        for each, value in zip(learns, state["weights"]):
            each.data.copy_(value)
        steps.load_state_dict(state["steps"])
        begin, used = state["done"], state["used"]
        print(f"going on from {begin:,} pairs", flush=True)
    else:
        named = [(every[at]["one"], every[at]["other"]) for at in test]
        tell(student.ask(named), every, test, "untaught")
    started = saved = time.time()
    started -= used
    losses: list[float] = []
    ahead = ThreadPoolExecutor(1)

    def ready(start: int):
        some = []
        for at in order[start:start + BATCH]:
            one, other = every[at]["one"], every[at]["other"]
            swapped, mirrored = rng.random(2) < 0.5
            some.append((other, one, mirrored) if swapped else (one, other, mirrored))
        return student.batch(some)

    coming = ahead.submit(ready, begin)
    for start in range(begin, len(order) - BATCH + 1, BATCH):
        # Whichever runs out first, the minutes or the pairs, so that it always ends with small steps.
        gone = max((time.time() - started) / (minutes * 60), start / len(order))
        if gone >= 1:
            break
        for group in steps.param_groups:
            group["lr"] = RATE * min(1, (start / BATCH + 1) / STEPS_UP) * (
                LEAST + (1 - LEAST) * (1 + math.cos(math.pi * gone)) / 2)
        inputs = coming.result().to("cuda")
        coming = ahead.submit(ready, start + BATCH)
        truth = torch.tensor([[every[at]["same"], every[at]["similar"]] for at in order[start:start + BATCH]]).cuda()
        net.train()
        total = 0.0
        for first in range(0, BATCH, PART):
            last = min(first + PART, BATCH)
            here = truth[first:last]  # -1 where nobody knows, and then nothing is learned
            loss = sum(
                share * (cross(guess, here[:, at].clamp(min=0).float()) * (here[:, at] >= 0)).sum()
                for at, (guess, share) in enumerate(zip(
                    odds(student.answers(portion(inputs, first, last))), (1.0, ALIKE_COUNTS)))) / BATCH
            loss.backward()
            total += loss.item()
        if math.isfinite(total) and torch.isfinite(torch.nn.utils.clip_grad_norm_(learns, 1.0)):
            steps.step()
            losses.append(total)
        steps.zero_grad(set_to_none=True)
        if start // BATCH % 100 == 99:
            print(f"  {start + BATCH:,} pairs, {gone:.0%} of the way, loss"
                  f" {np.mean(losses[-100:]):.3f}", flush=True)
        if time.time() - saved > SAVED:
            saved = time.time()
            torch.save({"weights": [each.data for each in learns], "steps": steps.state_dict(),
                        "done": start + BATCH, "used": saved - started}, kept.with_suffix(".part"))
            os.replace(kept.with_suffix(".part"), kept)
    net.save_pretrained(work / "taught")
    named = [(every[at]["one"], every[at]["other"]) for at in test]
    answers = student.ask(named)
    tell(answers, every, test, "taught")
    keep(work, dict(zip(named, answers.tolist())))


def keep(work: Path, new: dict[tuple[str, str], list[float]]) -> None:
    path = work / "answers.json"
    old = {(one, other): said for one, other, said in json.loads(path.read_text())} if path.is_file() else {}
    path.write_text(json.dumps([[*pair, said] for pair, said in (old | new).items()]), encoding="utf-8")


def taught(work: Path, model: Path) -> Student:
    from peft import PeftModel

    student = Student(model)
    student.net = PeftModel.from_pretrained(student.net, work / "taught").merge_and_unload().eval()
    return student


def answer(work: Path, model: Path) -> None:
    """Ask the taught model all that `stacks` would ask of the days it was not taught from."""
    held = json.loads((work / "held.json").read_text(encoding="utf-8"))
    todo = [(day["names"][i], day["names"][j]) for day in held for *_, some in day["questions"] for i, j in some]
    student = taught(work, model)
    for start in range(0, len(todo), 2000):
        some = todo[start:start + 2000]
        keep(work, dict(zip(some, student.ask(some, f"from {start:,}:").tolist())))


def mix(work: Path) -> None:
    """How much an answer should count beside what was measured, and what that does to whole stacks.
    The figures are from weights fitted to one half of the days held back and tried on the other."""
    from sklearn.linear_model import LogisticRegression

    every = json.loads((work / "pairs.json").read_text(encoding="utf-8"))
    said: dict[tuple[str, str], np.ndarray] = {}
    for one, other, three in json.loads((work / "answers.json").read_text(encoding="utf-8")):
        said[one, other] = said[other, one] = np.concatenate(odds(np.array([three])))
    by_day = defaultdict(list)
    for one in every:
        by_day[one["day"]].append(one)
    held = json.loads((work / "held.json").read_text(encoding="utf-8"))

    def weights(days: set[int], which: int) -> tuple[float, float, float]:
        some = [one for day in days for one in by_day[day]
                if one[("same", "similar")[which]] >= 0 and (one["one"], one["other"]) in said]
        x = np.array([(one["score"][which], said[one["one"], one["other"]][which]) for one in some])
        _, place, count = np.unique([one["day"] for one in some], return_inverse=True, return_counts=True)
        model = LogisticRegression().fit(
            x, [one[("same", "similar")[which]] for one in some], sample_weight=1 / np.sqrt(count[place]))
        return *map(float, model.coef_[0]), float(model.intercept_[0])

    days = {day["day"] for day in held}
    print("# for photolib/stacks.py")
    for which, name in enumerate(("SAME_HEARD", "SIMILAR_HEARD")):
        print(f"{name} = ({', '.join(f'{number:.4f}' for number in weights(days, which))})")
    half = set(np.random.default_rng(0).permutation(sorted(days))[::2].tolist())
    total: dict = defaultdict(lambda: np.zeros(4, int))
    for trying, fitted in ((half, days - half), (days - half, half)):
        mixed = [weights(fitted, which) for which in (0, 1)]
        for day in (day for day in held if day["day"] in trying):
            at = {name: i for i, name in enumerate(day["names"])}
            rows = np.array([(0, at[one["one"]], at[one["other"]], one["same"], one["similar"]) for one in by_day[day["day"]]])
            asked = [(np.array(one), np.array(other), [tuple(pair) for pair in some]) for one, other, some in day["questions"]]
            for which, (level, column) in enumerate((("subject", 3), ("day", 4))):
                table = np.array(day[("same", "similar")[which]])
                heard = {pair: float(said[names][which]) for *_, some in asked for pair in some
                         if (names := (day["names"][pair[0]], day["names"][pair[1]])) in said}
                for name, scores in (("measured", table), ("and asked", stacks.heed(table, asked, heard, mixed[which]))):
                    labels = stacks.group(scores, stacks.LEVELS[level], stacks.AVERAGE[level])
                    total[level, name] += fit_stacks.count(labels, rows, column)
    for (level, name), counted in total.items():
        print(f"{level:8} {name:9} F1 {fit_stacks.f1(counted):.3f}, {counted[1]} joined wrongly, {counted[2]} missed")


def merge(work: Path, model: Path) -> None:
    """One file for `photolib.judge`: what was learned put into the weights, and the question as the
    numbers its words become, so that nothing there has to read words."""
    import torch
    from peft import PeftModel
    from transformers import AutoProcessor, Qwen3VLForConditionalGeneration

    processor = AutoProcessor.from_pretrained(model)
    text = processor.apply_chat_template(
        [{"role": "user", "content": [{"type": "image"}, {"type": "image"}, {"type": "text", "text": QUESTION}]}],
        add_generation_prompt=True, tokenize=False)
    words = processor.tokenizer.encode(text, add_special_tokens=False)
    first, second = (at for at, word in enumerate(words) if word == IMAGE)
    letters = [processor.tokenizer.encode(letter, add_special_tokens=False)[0] for letter in "ABC"]
    net = Qwen3VLForConditionalGeneration.from_pretrained(model, dtype=torch.bfloat16)
    net = PeftModel.from_pretrained(net, work / "taught").merge_and_unload()
    out = {name.removeprefix("model."): value for name, value in net.state_dict().items() if "lm_head" not in name}
    table = out.pop("language_model.embed_tokens.weight")
    for name, some in (("before", words[:first]), ("between", words[first + 1:second]), ("after", words[second + 1:])):
        out[f"prompt.{name}"] = table[some]
    out["answers"] = table[letters]
    # The network takes two frames of a film at once, and a photograph is the same frame twice.
    film = out.pop("visual.patch_embed.proj.weight")
    out["visual.patch_embed.weight"] = film.float().sum(2).to(film.dtype)
    out["visual.patch_embed.bias"] = out.pop("visual.patch_embed.proj.bias")
    torch.save({name: value.contiguous().clone() for name, value in out.items()}, work / judge.MODEL_FILE)
    print(f"wrote {work / judge.MODEL_FILE}: copy it beside the other weights")


def check(work: Path, model: Path, many: int = 300) -> None:
    """What `photolib.judge` says of some pairs against what the model it was made from says."""
    import torch

    from photolib import taste

    pairs_ = [(one["one"], one["other"]) for one in json.loads((work / "pairs.json").read_text(encoding="utf-8"))]
    some = [pairs_[at] for at in np.random.default_rng(0).choice(len(pairs_), min(many, len(pairs_)), replace=False)]
    student = taught(work, model)
    theirs = np.stack(odds(student.ask(some).astype(float)))
    root = student.root
    del student
    torch.cuda.empty_cache()
    taste.model_file = lambda: work / "beside"  # so that the new file is read, and not the one in use
    names = sorted({name for pair in some for name in pair})
    at = {name: i for i, name in enumerate(names)}
    ours = np.stack(odds(judge.compare(
        judge.Judge(), [substrate_path(root, name) for name in names], [(at[a], at[b]) for a, b in some])))
    off = np.abs(ours - theirs)
    print(f"{len(some)} pairs: log-odds off by {np.median(off):.3f} usually and {off.max():.3f} at most,"
          f" correlation {np.corrcoef(ours[0], theirs[0])[0, 1]:.4f}")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("do", choices=("pairs", "train", "answer", "mix", "merge", "check"))
    parser.add_argument("work", type=Path)
    parser.add_argument("model", type=Path, nargs="?")
    parser.add_argument("--minutes", type=float, default=60)
    args = parser.parse_args(argv)
    if args.do in ("pairs", "mix"):
        {"pairs": pairs, "mix": mix}[args.do](args.work)
        return 0
    if args.model is None:
        parser.error("say where the model is")
    if args.do == "train":
        train(args.work, args.model, args.minutes)
    else:
        {"answer": answer, "merge": merge, "check": check}[args.do](args.work, args.model)
    return 0


if __name__ == "__main__":
    sys.exit(main())
