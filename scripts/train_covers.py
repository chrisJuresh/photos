"""Teach the two models that choose the photograph on top of a stack, from what agents said.

    python scripts/train_covers.py series <work> <folder>   # optional: public series to learn from first
    python scripts/train_covers.py image <work>             # SigLIP2, which scores one photograph
    python scripts/train_covers.py reader <work> <model>    # Qwen3.5-9B, which is shown a whole stack
    python scripts/train_covers.py mix <work>               # how good each is, and both together
    python scripts/train_covers.py pack <work> <model>      # photolib_taste_2.pth and photolib_covers_1.pth
    python scripts/train_covers.py check <work>             # that the site's own code gives the same answers

<work> is the folder `scripts/cover_sheets.py` drew its sheets in, with the answers. <model> is a
folder with Qwen/Qwen3.5-9B as Hugging Face has it. <folder> has FGAesthetics unpacked: its lists of
ranks (*.txt), and its natural photographs, named <series>-<number>.

Needs `timm`, `transformers` 5.27, `peft` and `bitsandbytes`, best in an environment of their own, and
a card with 12 GB. The site needs none of them. The work folder has copies of private photographs, so it
stays on this computer, and so do the weights. Changes no database.

`image` and `reader` keep their place and go on from there if they are started again: graphics
drivers do give up in the middle of an hour like these. For a new try, take away <work>/image.* or
<work>/reader*. Both learn from `train` alone. Choose settings by `val`, and look at `test` last.
"""

from __future__ import annotations

import argparse
import json
import math
import os
import random
import re
import sys
import time
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from cover_sheets import Row, answered, chance, key_of

from photolib import covers, judge, taste
from photolib.config import load, substrate_path

SEER = "vit_so400m_patch16_siglip_512.v2_webli"  # as timm calls it
RANK, TAUGHT = 16, 12  # of what is learned beside each matrix, and in how many of the last blocks
STRENGTH = 2.0  # what is learned counts this many times
EPOCHS, TOGETHER, STEP = 3, 14, 4  # photographs in the card at once, and how many such batches make a step
RATE, HEAD_RATE = 1e-4, 5e-4
READER_EPOCHS, READER_TOGETHER, READER_STEP = 2, 8, 4
LEARNS = (r".*language_model.*\.(q_proj|k_proj|v_proj|o_proj|up_proj|down_proj|gate_proj|in_proj_qkv|out_proj)"
          r"|.*visual.*\.(qkv|proj|linear_fc1|linear_fc2)")
FOUR = r"language_model\..*(_proj|_proj_\w+)\.weight|visual\..*\.(qkv|proj|linear_fc[12])\.weight"
NEXT = 0.5  # what each further group of a stack's order counts, of the one before
NO_CHOICE = 0.05  # and a stack where all are as good, which only asks that they score alike
LETTERS = "ABCDEFGHIJKLMNOP"[:covers.MOST]
QUESTION = (
    "These are {n} photographs of one moment from a personal photo library. One of them will stand for the rest."
    " Best means: the main person looks good (eyes open, natural, flattering), nothing is in the way, the subject"
    " is whole and well placed, it is in focus, and the light and colour are rich and not washed out."
    " Which photograph is the best? Answer with its letter only.")
SIDE = 1024  # of the copies that are learned from
SAVED = 75  # seconds
CARD = 0.86  # of its memory: with more, Windows starts to lend it memory and everything crawls
WORKERS = 6


# What to learn from


def shrink(job: tuple[str, str]) -> bool:
    from PIL import Image, ImageOps

    source, target = job
    try:
        with Image.open(source) as image:
            image.draft("RGB", (1400, 1400))
            image = ImageOps.exif_transpose(image).convert("RGB")
        image.thumbnail((SIDE, SIDE), Image.LANCZOS, reducing_gap=3.0)
        image.save(target, quality=94, subsampling=0)
        return True
    except OSError:
        return False


def copies(jobs: list[tuple[Path, Path]]) -> None:
    """A smaller JPEG of each, which is read many times faster."""
    todo = [(str(source), str(target)) for source, target in jobs if not target.is_file()]
    if todo:
        with ProcessPoolExecutor(WORKERS) as pool:
            done = sum(pool.map(shrink, todo, chunksize=32))
        print(f"made {done:,} smaller copies of {len(todo):,}", flush=True)


def judged(work: Path) -> dict[str, list[Row]]:
    """The answers, by part, with a copy of every photograph in them."""
    parts = {part: list(answered(work, part)[0].values()) for part in ("train", "val", "test")}
    root, folder = load().substrate_root, work / "pictures"
    folder.mkdir(exist_ok=True)
    names = sorted({name for rows in parts.values() for row in rows for name in row.photos})
    copies([(substrate_path(root, name), folder / f"{name}.jpg") for name in names])
    return {part: [row for row in rows if all((folder / f"{name}.jpg").is_file() for name in row.photos)]
            for part, rows in parts.items()}


def series(work: Path, folder: Path) -> None:
    """Public series of near-identical photographs, ranked by people, as if each were a stack. The
    lists say `series one other share rank rank`, one line for each two photographs compared."""
    ranks: dict[int, dict[int, int]] = defaultdict(dict)
    for file in sorted(folder.rglob("natural*.txt")):
        for line in file.read_text(encoding="utf-8-sig").splitlines():
            said = line.split()
            if len(said) == 6:
                which, one, other, first, second = (int(said[at]) for at in (0, 1, 2, 4, 5))
                ranks[which][one], ranks[which][other] = first, second
    target = work / "pictures" / "series"
    target.mkdir(parents=True, exist_ok=True)
    found = {}
    for path in folder.rglob("*"):
        name = re.fullmatch(r"(\d+)-(\d+)", path.stem)
        if name and path.suffix.lower() in (".jpg", ".jpeg", ".png") and int(name[1]) in ranks:
            found[int(name[1]), int(name[2])] = path
    copies([(path, target / f"{which}-{at}.jpg") for (which, at), path in found.items()])
    rows = []
    for which, ranked in sorted(ranks.items()):
        numbers = [at for at in sorted(ranked) if (target / f"{which}-{at}.jpg").is_file()]
        if len(numbers) > 1:
            tiers = [[i for i, at in enumerate(numbers) if ranked[at] == rank] for rank in sorted({ranked[at] for at in numbers})]
            rows.append({"photos": [f"series/{which}-{at}" for at in numbers], "tiers": tiers})
    (work / "series.json").write_text(json.dumps(rows), encoding="utf-8")
    print(f"{len(rows):,} series of {sum(len(row['photos']) for row in rows):,} photographs")


def public(work: Path) -> list[Row]:
    file = work / "series.json"
    if not file.is_file():
        return []
    return [Row(row["photos"], {row["photos"][at] for at in row["tiers"][0]}, row["tiers"], 2 if len(row["tiers"]) > 1 else 0, "")
            for row in json.loads(file.read_text(encoding="utf-8"))]


def loss_of(scores: list, rows: list[Row]):
    """How far each stack's scores are from the order it was put in: its best against all of it, then
    the next best against what is left, and so on, by how sure the judge was."""
    import torch

    total, counted = 0.0, 0.0
    for score, row in zip(scores, rows):
        if row.sure == 0:
            total = total + NO_CHOICE * score.var(unbiased=False)
            counted += NO_CHOICE
            continue
        left, weight = torch.ones(len(score), dtype=torch.bool, device=score.device), float(row.sure)
        for tier in row.tiers[:-1]:
            here = torch.zeros_like(left)
            here[tier] = True
            total = total + weight * (torch.logsumexp(score[left], 0) - torch.logsumexp(score[here], 0))
            counted += weight
            left, weight = left & ~here, weight * NEXT
    return total / max(counted, 1e-6)


def right(rows: list[Row], scores: list, least: int = 1) -> float:
    """How often the one that scores highest is one of the judge's favourites."""
    return float(np.mean([row.photos[int(np.argmax(score))] in row.best
                          for row, score in zip(rows, scores) if row.sure >= least]))


def tell(name: str, rows: list[Row], scores: list) -> None:
    chosen = [row for row in rows if row.sure]
    if chosen:
        clear = f"{right(rows, scores, 2):.1%}" if any(row.sure > 1 for row in rows) else "-"
        print(f"{name:14} {len(chosen):4} stacks: right {right(rows, scores):.1%}, where it is clear {clear},"
              f" by chance {chance(chosen):.1%}", flush=True)


class Place:
    """Where a run is, kept on disk, so that it goes on after a crash."""

    def __init__(self, path: Path, learns: list, *parts) -> None:
        import torch

        self.path, self.learns, self.parts = path, learns, parts
        self.step, self.used, self.saved = 0, 0.0, time.time()
        if path.is_file():
            state = torch.load(path, map_location="cpu", weights_only=True)
            self.step, self.used = state["step"], state["used"]
            for part, was in zip(parts, state["parts"]):
                part.load_state_dict(was)
            with torch.no_grad():
                for each, value in zip(learns, state["learns"]):
                    each.copy_(value)
            print(f"going on from step {self.step:,}", flush=True)
        self.began = time.time() - self.used

    def keep(self, step: int, last: bool) -> None:
        import torch

        if last or time.time() - self.saved > SAVED:
            self.saved = time.time()
            torch.save({"step": step, "used": self.saved - self.began, "learns": [each.detach().cpu() for each in self.learns],
                        "parts": [part.state_dict() for part in self.parts]}, self.path.with_suffix(".part"))
            os.replace(self.path.with_suffix(".part"), self.path)


# The model that scores one photograph


def beside(linear):
    """`linear` with a small learned change next to it (LoRA). The matrix itself never moves."""
    import torch

    class Beside(torch.nn.Module):
        def __init__(self) -> None:
            super().__init__()
            self.base = linear
            self.a = torch.nn.Parameter(torch.empty(RANK, linear.in_features))
            self.b = torch.nn.Parameter(torch.zeros(linear.out_features, RANK))
            torch.nn.init.kaiming_uniform_(self.a, a=math.sqrt(5))

        def forward(self, value):
            return self.base(value) + (value.to(self.a.dtype) @ self.a.T @ self.b.T * STRENGTH).to(value.dtype)

    return Beside()


def seer(pretrained: bool = True):
    """SigLIP2, and what makes one number of all it sees: `taste.sight`, as it is taught."""
    import timm
    import torch

    class Seer(torch.nn.Module):
        def __init__(self) -> None:
            super().__init__()
            self.body = timm.create_model(SEER, pretrained=pretrained, num_classes=0).requires_grad_(False)
            wide = 2 * self.body.num_features
            self.norm = torch.nn.LayerNorm(wide)
            self.head = torch.nn.Sequential(
                torch.nn.Linear(wide, 256), torch.nn.GELU(), torch.nn.Dropout(0.2), torch.nn.Linear(256, 1))
            torch.nn.init.zeros_(self.head[-1].weight)
            for block in self.body.blocks[-TAUGHT:]:
                for part, name in ((block.attn, "qkv"), (block.attn, "proj"), (block.mlp, "fc1"), (block.mlp, "fc2")):
                    setattr(part, name, beside(getattr(part, name)))

        def forward(self, planes):
            seen = self.body.forward_features(planes.float() / 127.5 - 1)
            whole = self.body.forward_head(seen, pre_logits=True)
            return self.head(self.norm(torch.cat((whole.float(), seen.float().mean(1)), 1)))[:, 0]

    return Seer()


def packed(rows: list[Row], most: int, rng: random.Random) -> list[list[Row]]:
    """Whole stacks, as many as fit in the card together."""
    out: list[list[Row]] = []
    held = most
    for row in rng.sample(rows, len(rows)):
        if held + len(row.photos) > most:
            out.append([])
            held = 0
        out[-1].append(row)
        held += len(row.photos)
    return out


def image(work: Path) -> None:
    import torch
    from torchvision.io import ImageReadMode, decode_jpeg, read_file

    parts, first = judged(work), public(work)
    torch.manual_seed(0)
    torch.cuda.set_per_process_memory_fraction(CARD)
    rng, net = random.Random(0), seer()
    net.body.set_grad_checkpointing(True)
    net = net.cuda()
    for each in net.parameters():
        if not each.requires_grad:
            each.data = each.data.half()
    body = [each for name, each in net.named_parameters() if each.requires_grad and name.startswith("body")]
    head = [each for name, each in net.named_parameters() if each.requires_grad and not name.startswith("body")]
    pool, ahead = ThreadPoolExecutor(8), ThreadPoolExecutor(1)

    def read(name: str):
        frame = decode_jpeg(read_file(str(work / "pictures" / f"{name}.jpg")), mode=ImageReadMode.RGB)[None].float()
        frame = torch.nn.functional.interpolate(frame, (taste.SQUARE,) * 2, mode="bilinear", antialias=True)
        return frame[0].clamp(0, 255).round().byte()

    def planes(names: list[str], mirrored: bool):
        frames = torch.stack(list(pool.map(read, names)))
        return (frames.flip(3) if mirrored else frames).cuda(non_blocking=True)

    batches = [batch for batch in packed(first, TOGETHER, rng)] if first else []
    batches = batches[:len(batches) // STEP * STEP]
    batches += [batch for _ in range(EPOCHS) for batch in packed(parts["train"], TOGETHER, rng)]
    mirrored = [rng.random() < 0.5 for _ in batches]
    steps = len(batches) // STEP
    print(f"{len(parts['train']):,} stacks, and {len(first):,} public series before them: {steps:,} steps", flush=True)
    optimiser = torch.optim.AdamW([
        {"params": body, "lr": RATE, "weight_decay": 0.01}, {"params": head, "lr": HEAD_RATE, "weight_decay": 0.05}])
    pace = torch.optim.lr_scheduler.OneCycleLR(optimiser, [RATE, HEAD_RATE], total_steps=steps + 1, pct_start=0.1)
    scaler = torch.amp.GradScaler()
    place = Place(work / "image.place", body + head, optimiser, pace, scaler)

    def ready(at: int):
        return ahead.submit(planes, [name for row in batches[at] for name in row.photos], mirrored[at]) if at < len(batches) else None

    coming, losses = ready(place.step * STEP), []
    net.train()
    for step in range(place.step, steps):
        for at in range(step * STEP, (step + 1) * STEP):
            shown, coming = coming.result(), ready(at + 1)
            with torch.autocast("cuda", torch.float16):
                scores = net(shown)
            loss = loss_of(scores.float().split([len(row.photos) for row in batches[at]]), batches[at])
            scaler.scale(loss / STEP).backward()
            losses.append(loss.item())
        if not math.isfinite(losses[-1]):
            raise SystemExit("the loss is not a number; take away image.place and start again")
        scaler.unscale_(optimiser)
        torch.nn.utils.clip_grad_norm_(body + head, 1.0)
        scaler.step(optimiser)
        scaler.update()
        optimiser.zero_grad(set_to_none=True)
        pace.step()
        place.keep(step + 1, step + 1 == steps)
        if step % 40 == 39:
            print(f"  {step + 1:,}/{steps:,} loss {np.mean(losses[-40 * STEP:]):.3f} {time.time() - place.began:.0f}s", flush=True)
    net.eval()
    names, scores = sorted({name for rows in parts.values() for row in rows for name in row.photos}), {}
    with torch.inference_mode(), torch.autocast("cuda", torch.float16):
        for start in range(0, len(names), 16):
            some = names[start:start + 16]
            both = net(planes(some, False)).float() + net(planes(some, True)).float()
            scores.update(zip(some, (both / 2).cpu().tolist()))
    (work / "image.json").write_text(json.dumps(scores), encoding="utf-8")
    torch.save({name: each.detach().cpu() for name, each in net.named_parameters() if each.requires_grad}, work / "image.pt")
    for part in ("val", "test"):
        tell(f"image, {part}", parts[part], [[scores[name] for name in row.photos] for row in parts[part]])


# The model that is shown a whole stack


def asked(processor, count: int) -> str:
    """The question about `count` photographs. Without thinking, so that the letter is the next word."""
    content = [part for letter in LETTERS[:count] for part in ({"type": "text", "text": f"{letter}:"}, {"type": "image"})]
    return processor.apply_chat_template(
        [{"role": "user", "content": [*content, {"type": "text", "text": QUESTION.format(n=count)}]}],
        add_generation_prompt=True, tokenize=False, enable_thinking=False)


def slim(net, used: list[int], letters: list[int]) -> None:
    """Drop the words the question never uses from the two tables that have a row for each: 3.8 GB."""
    import torch

    class Words(torch.nn.Module):
        def __init__(self, table) -> None:
            super().__init__()
            keep = torch.tensor(used, device=table.device)
            self.weight = torch.nn.Parameter(table[keep].clone(), requires_grad=False)
            place = torch.full((len(table),), -1, device=table.device)
            place[keep] = torch.arange(len(keep), device=table.device)
            self.register_buffer("place", place, persistent=False)

        def forward(self, words):
            return torch.nn.functional.embedding(self.place[words], self.weight)

    net.set_input_embeddings(Words(net.get_input_embeddings().weight))
    table = net.lm_head.weight
    head = torch.nn.Linear(table.shape[1], len(letters), bias=False, device="meta")
    head.weight = torch.nn.Parameter(table[torch.tensor(letters, device=table.device)].clone(), requires_grad=False)
    net.lm_head = head


def fewer(row: Row, most: int, rng: random.Random) -> Row:
    """`most` photographs of a larger stack, with one of its best among them."""
    if len(row.photos) <= most:
        return row
    first = rng.choice(row.tiers[0])
    some = sorted([first, *rng.sample([at for at in range(len(row.photos)) if at != first], most - 1)])
    tiers = [group for tier in row.tiers if (group := [some.index(at) for at in tier if at in some])]
    return Row([row.photos[at] for at in some], {row.photos[some[at]] for at in tiers[0]}, tiers,
               row.sure if len(tiers) > 1 else 0, row.why)


def alike(rows: list[Row], most: int) -> list[list[Row]]:
    """Stacks of one size together, so that nothing is padding. `rows` are in order of size."""
    out: list[list[Row]] = []
    for row in rows:
        if out and len(out[-1][0].photos) == len(row.photos) and (len(out[-1]) + 1) * len(row.photos) <= most:
            out[-1].append(row)
        else:
            out.append([row])
    return out


class Reader:
    """Qwen3.5 as Hugging Face runs it, with the question and the reading of photographs."""

    def __init__(self, work: Path, model: Path) -> None:
        import torch

        os.environ["USE_HUB_KERNELS"] = "NO"  # or loading asks the hub for compiled layers
        from peft import LoraConfig, get_peft_model
        from transformers import (
            AutoModelForImageTextToText,
            AutoProcessor,
            BitsAndBytesConfig,
        )

        self.pictures, self.pool = work / "pictures", ThreadPoolExecutor(WORKERS)
        self.processor = AutoProcessor.from_pretrained(model)
        words = self.processor.tokenizer
        words.padding_side = "left"
        used = {word for count in range(1, len(LETTERS) + 1)
                for word in words.encode(asked(self.processor, count), add_special_tokens=False)} | {words.pad_token_id}
        # Both halves are in 4 bits, the one that sees as well, and `pack` keeps them so. To spare
        # that half, name it "model.visual": "visual" alone is not matched by this library.
        net = AutoModelForImageTextToText.from_pretrained(
            model, device_map={"": 0}, dtype=torch.bfloat16, attn_implementation="sdpa",
            quantization_config=BitsAndBytesConfig(
                load_in_4bit=True, bnb_4bit_quant_type="nf4", bnb_4bit_use_double_quant=True,
                bnb_4bit_compute_dtype=torch.bfloat16, llm_int8_skip_modules=["lm_head"]))
        net.requires_grad_(False)
        slim(net, sorted(used), [words.encode(letter, add_special_tokens=False)[0] for letter in LETTERS])
        torch.cuda.empty_cache()
        self.net = get_peft_model(net, LoraConfig(
            r=RANK, lora_alpha=STRENGTH * RANK, lora_dropout=0.05, target_modules=LEARNS))
        self.learns = [each for each in self.net.parameters() if each.requires_grad]
        for each in self.learns:
            each.data = each.data.float()
        self.net.gradient_checkpointing_enable(gradient_checkpointing_kwargs={"use_reentrant": False})
        self.net.enable_input_require_grads()

    def read(self, name: str, mirrored: bool):
        from PIL import Image

        frame = judge.prepare(self.pictures / f"{name}.jpg")  # as the site will show it them
        return Image.fromarray(np.ascontiguousarray(frame[:, ::-1] if mirrored else frame))

    def batch(self, rows: list[Row], orders: list[list[int]], mirrored: list[bool]):
        """Stacks of one size, each in the order it is to be shown in."""
        shown = [[self.pool.submit(self.read, row.photos[at], turned) for at in order]
                 for row, order, turned in zip(rows, orders, mirrored)]
        return self.processor(
            text=[asked(self.processor, len(order)) for order in orders], images=[[one.result() for one in some] for some in shown],
            padding=True, return_tensors="pt", do_resize=False)

    def scores(self, inputs, orders: list[list[int]]) -> list:
        """What each letter scored, put back in each stack's own order."""
        import torch

        with torch.autocast("cuda", torch.bfloat16):
            said = self.net(**inputs.to("cuda", torch.bfloat16), logits_to_keep=1).logits[:, -1].float()
        return [line[:len(order)][torch.tensor(np.argsort(order), device=line.device)] for line, order in zip(said, orders)]

    def ask(self, rows: list[Row], kept: Path) -> dict[str, dict[str, float]]:
        """Each stack twice, as the site asks: in the order of its sheet, which was drawn by lot, and
        then backwards and mirrored. Kept as it goes."""
        import torch

        said = json.loads(kept.read_text(encoding="utf-8")) if kept.is_file() else {}
        todo = sorted((row for row in rows if key_of(row.photos) not in said), key=lambda row: len(row.photos))
        ahead, saved = ThreadPoolExecutor(1), time.time()
        jobs = []
        for some in alike(todo, READER_TOGETHER):
            order = list(range(len(some[0].photos)))
            jobs += [(some, [order] * len(some), [False] * len(some)), (some, [order[::-1]] * len(some), [True] * len(some))]
        self.net.eval()
        coming, half = ahead.submit(self.batch, *jobs[0]) if jobs else None, []
        for at, (some, orders, turned) in enumerate(jobs):
            inputs = coming.result()
            coming = ahead.submit(self.batch, *jobs[at + 1]) if at + 1 < len(jobs) else None
            with torch.inference_mode():
                here = [(line - line.mean()).cpu().numpy() for line in self.scores(inputs, orders)]
            if turned[0]:
                for row, one, other in zip(some, half, here):
                    said[key_of(row.photos)] = dict(zip(row.photos, ((one + other) / 2).tolist()))
            half = here
            if turned[0] and (time.time() - saved > SAVED or at + 1 == len(jobs)):
                kept.write_text(json.dumps(said), encoding="utf-8")
                saved = time.time()
        return said


def reader(work: Path, model: Path) -> None:
    import torch

    parts, first = judged(work), []  # the public series did not help this one
    torch.manual_seed(0)
    torch.cuda.set_per_process_memory_fraction(CARD)
    rng, taught = random.Random(0), Reader(work, model)

    def batches(rows: list[Row]) -> list[tuple]:
        rows = [fewer(row, READER_TOGETHER, rng) for row in rng.sample(rows, len(rows))]
        rows = [row for start in range(0, len(rows), 240)
                for row in sorted(rows[start:start + 240], key=lambda row: len(row.photos))]
        some = alike(rows, READER_TOGETHER)
        return [(batch, [rng.sample(range(len(row.photos)), len(row.photos)) for row in batch],
                 [rng.random() < 0.5 for _ in batch]) for batch in rng.sample(some, len(some))]

    order = batches(first) + [batch for _ in range(READER_EPOCHS) for batch in batches(parts["train"])]
    steps = len(order) // READER_STEP
    print(f"{len(parts['train']):,} stacks, {steps:,} steps", flush=True)
    optimiser = torch.optim.AdamW(taught.learns, lr=RATE, weight_decay=0.01)
    pace = torch.optim.lr_scheduler.OneCycleLR(optimiser, RATE, total_steps=steps + 1, pct_start=0.08)
    place, ahead = Place(work / "reader.place", taught.learns, optimiser, pace), ThreadPoolExecutor(1)

    def ready(at: int):
        return ahead.submit(taught.batch, *order[at]) if at < steps * READER_STEP else None

    coming, losses = ready(place.step * READER_STEP), []
    for step in range(place.step, steps):
        taught.net.train()
        for at in range(step * READER_STEP, (step + 1) * READER_STEP):
            rows, orders, turned = order[at]
            inputs, coming = coming.result(), ready(at + 1)
            for most in (READER_TOGETHER, 5, 3, 2):  # what does not fit is shown with fewer photographs
                try:
                    if most < READER_TOGETHER:
                        rows, turned = [fewer(rows[0], most, rng)], turned[:1]
                        orders = [rng.sample(range(len(rows[0].photos)), len(rows[0].photos))]
                        inputs = taught.batch(rows, orders, turned)
                    loss = loss_of(taught.scores(inputs, orders), rows)
                    (loss / READER_STEP).backward()
                    losses.append(loss.item())
                    break
                except torch.OutOfMemoryError:
                    loss = inputs = None
                    torch.cuda.empty_cache()
        if torch.isfinite(torch.nn.utils.clip_grad_norm_(taught.learns, 1.0)):
            optimiser.step()
        optimiser.zero_grad(set_to_none=True)
        pace.step()
        place.keep(step + 1, step + 1 == steps)
        if step % 25 == 24:
            print(f"  {step + 1:,}/{steps:,} loss {np.mean(losses[-25 * READER_STEP:]):.3f} {time.time() - place.began:.0f}s", flush=True)
    torch.cuda.empty_cache()
    taught.net.save_pretrained(work / "reader")
    for part in ("val", "test"):
        said = taught.ask(parts[part], work / "reader.json")
        tell(f"reader, {part}", parts[part], [[said[key_of(row.photos)][name] for name in row.photos] for row in parts[part]])


# Both together


def spread(rows: list[list[float]]) -> float:
    """How far apart one model's scores in a stack usually are, which is what makes two models equals."""
    return float(np.sqrt(np.mean([np.var(row, ddof=1) for row in rows])))


def scored(work: Path, parts: dict[str, list[Row]]) -> dict[str, dict[str, list[list[float]]]]:
    alone = json.loads((work / "image.json").read_text(encoding="utf-8"))
    whole = json.loads((work / "reader.json").read_text(encoding="utf-8"))
    return {part: {"image": [[alone[name] for name in row.photos] for row in parts[part]],
                   "reader": [[whole[key_of(row.photos)][name] for name in row.photos] for row in parts[part]]}
            for part in ("val", "test")}


def spreads(scores: dict) -> dict[str, float]:
    return {name: spread(scores["val"][name] + scores["test"][name]) for name in ("image", "reader")}


def mix(work: Path) -> None:
    parts = judged(work)
    scores = scored(work, parts)
    by = spreads(scores)
    for part in scores:
        rows = parts[part]
        scores[part]["both"] = [
            np.array(one) / by["image"] + np.array(other) / by["reader"]
            for one, other in zip(scores[part]["image"], scores[part]["reader"])]
        for name in ("image", "reader", "both"):
            tell(f"{name}, {part}", rows, scores[part][name])
    print(f"for photolib/covers.py: SPREAD = {by['reader']:.1f}. `pack` divides the other's scores by {by['image']:.3f}")


def pack(work: Path, model: Path) -> None:
    parts = judged(work)
    pack_image(work, spreads(scored(work, parts))["image"])
    pack_reader(work, model)


def pack_image(work: Path, by: float, pretrained: bool = True) -> None:
    """SigLIP2 with what it learned folded in, in half precision, for `taste.sight`."""
    import torch

    learned = torch.load(work / "image.pt", map_location="cpu", weights_only=True)
    out = {}
    for name, value in seer(pretrained).body.state_dict().items():
        name = name.replace(".base.", ".")
        if not name.endswith((".a", ".b")):
            out[name] = value.float()
    for name in [name.removesuffix(".a") for name in learned if name.endswith(".a")]:
        out[f"{name.removeprefix('body.')}.weight"] += STRENGTH * (learned[f"{name}.b"] @ learned[f"{name}.a"])
    out = {name: value.half() for name, value in out.items()}
    for name in ("norm.weight", "norm.bias", "head.0.weight", "head.0.bias", "head.3.weight", "head.3.bias"):
        out[f"judge.{name}"] = learned[name].float() / (by if name.startswith("head.3") else 1)
    torch.save(out, work / taste.COVER_FILE)
    print(f"wrote {work / taste.COVER_FILE}", flush=True)


class Shards:
    """A model's files, one tensor at a time by plain reads. Mapping them sets aside memory for all of it."""

    def __init__(self, model: Path) -> None:
        self.where: dict[str, tuple[Path, int, dict]] = {}
        for path in sorted(model.glob("*.safetensors")):
            with path.open("rb") as file:
                length = int.from_bytes(file.read(8), "little")
                for name, about in json.loads(file.read(length)).items():
                    if name != "__metadata__":
                        self.where[name] = (path, 8 + length, about)

    def __getitem__(self, name: str):
        import torch

        path, start, about = self.where[name]
        first, last = about["data_offsets"]
        with path.open("rb") as file:
            file.seek(start + first)
            data = bytearray(file.read(last - first))
        kind = {"BF16": torch.bfloat16, "F16": torch.float16, "F32": torch.float32}[about["dtype"]]
        return torch.frombuffer(data, dtype=kind).view(about["shape"])


def four(weight):
    """A matrix in 4 bits, as bitsandbytes keeps it: which of sixteen numbers each is, and what those
    are multiplied by, for every 64. It rounds the second once more, which has to be the same here:
    what was learned was learned on top of that."""
    import torch
    from bitsandbytes import functional

    sixteen = covers._levels("cpu")[:16, 1]
    small, state = functional.quantize_4bit(weight.float().contiguous(), quant_type="nf4", compress_statistics=True)
    theirs = functional.dequantize_4bit(small, state).float().view(-1, 64)
    values = weight.float().reshape(-1, 64)
    most = values.abs().amax(1, keepdim=True).clamp(min=1e-12)
    which = torch.bucketize(values / most, (sixteen[1:] + sixteen[:-1]) / 2)
    largest = values.abs().argmax(1, keepdim=True)
    most = (theirs.gather(1, largest) / sixteen[which.gather(1, largest)]).half()
    assert (sixteen[which] * most.float() - theirs).abs().max() <= 0.01 * theirs.abs().max(), "not as bitsandbytes has it"
    which = which.to(torch.uint8).flatten()
    return (which[0::2] << 4 | which[1::2]).clone(), most[:, 0].clone()


def pack_reader(work: Path, model: Path) -> None:
    """Qwen3.5 and what it learned as one file for `covers.Chooser`. The question goes in as the
    numbers its words become, so nothing that runs it reads or writes words."""
    import torch
    from transformers import AutoProcessor

    processor, shards = AutoProcessor.from_pretrained(model), Shards(model)
    words = processor.tokenizer
    photograph = words.convert_tokens_to_ids("<|image_pad|>")
    questions = {count: words.encode(asked(processor, count), add_special_tokens=False) for count in range(2, covers.MOST + 1)}
    used = sorted({word for question in questions.values() for word in question} - {photograph})
    place = {word: at for at, word in enumerate(used)} | {photograph: -1}
    out = {f"question.{count}": torch.tensor([place[word] for word in question]) for count, question in questions.items()}
    out["words"] = shards["model.language_model.embed_tokens.weight"][torch.tensor(used)].clone()
    letters = [words.encode(letter, add_special_tokens=False)[0] for letter in LETTERS]
    out["letters"] = shards["lm_head.weight"][torch.tensor(letters)].clone()
    for name in sorted(shards.where):
        if name.startswith(("mtp.", "lm_head")) or "embed_tokens" in name:
            continue
        short, value = name.removeprefix("model."), shards[name]
        if short.startswith("visual.patch_embed"):
            out[short.replace(".proj", "")] = value
        elif re.fullmatch(FOUR, short):
            stem = short.removesuffix(".weight")
            out[f"{stem}.four"], out[f"{stem}.most"] = four(value)
            out[f"{stem}.shape"] = torch.tensor(value.shape)
        else:
            out[short] = value
    learned = {name.removeprefix("base_model.model.model."): value for name, value in (
        (name, shard[name]) for shard in [Shards(work / "reader")] for name in shard.where)}
    film = out.pop("visual.patch_embed.weight").float()
    for name, value in learned.items():
        stem = name.replace(".lora_A.weight", ".a").replace(".lora_B.weight", ".b")
        if "patch_embed" not in name:
            out[stem] = (value * (STRENGTH if stem.endswith(".b") else 1)).to(torch.bfloat16)
        elif stem.endswith(".a"):
            down = learned[name.replace("lora_A", "lora_B")]
            film = film + STRENGTH * (down.flatten(1) @ value.flatten(1)).view(film.shape)
    # The network takes two frames of a film at once, and a photograph is the same frame twice.
    out["visual.patch_embed.weight"] = film.sum(2)
    torch.save(out, work / covers.MODEL_FILE)
    print(f"wrote {work / covers.MODEL_FILE}: copy both beside the other weights", flush=True)


def check(work: Path, many: int = 100) -> None:
    """The packed files, run by the site's own code on the previews it will read."""
    parts = judged(work)
    scores, root = scored(work, parts), load().substrate_root
    by = spreads(scores)
    taste.model_file = lambda: work / taste.MODEL_FILE  # so that the new files are read, and not those in use
    some = [(row, one, other) for part in scores
            for row, one, other in zip(parts[part], scores[part]["image"], scores[part]["reader"])
            if len(row.photos) <= covers.MOST]
    some = random.Random(0).sample(some, min(many, len(some)))
    from photolib import looks

    score = taste.load_taster()
    ours = [score(np.stack([taste.squeeze(looks._read(substrate_path(root, name))) for name in row.photos])) for row, *_ in some]
    agreed(some, ours, [np.array(one) / by["image"] for _, one, _ in some], taste.COVER_FILE)
    del score
    import torch

    torch.cuda.empty_cache()
    net = covers.Chooser()
    ours = [net.choose([judge.prepare(substrate_path(root, name)) for name in row.photos]) for row, *_ in some]
    agreed(some, ours, [np.array(other) for *_, other in some], covers.MODEL_FILE)


def agreed(some: list, ours: list, theirs: list, name: str) -> None:
    same = np.mean([np.argmax(one) == np.argmax(other) for one, other in zip(ours, theirs)])
    off = np.mean([np.abs((one - np.mean(one)) - (other - np.mean(other))).mean() for one, other in zip(ours, theirs)])
    print(f"{name}: the same photograph on top in {same:.1%} of {len(some)} stacks,"
          f" scores off by {off:.3f} where they are {spread([list(one) for one in theirs]):.2f} apart", flush=True)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("do", choices=("series", "image", "reader", "mix", "pack", "check"))
    parser.add_argument("work", type=Path)
    parser.add_argument("other", type=Path, nargs="?", metavar="model or folder")
    args = parser.parse_args(argv)
    if args.do in ("series", "reader", "pack"):
        if args.other is None:
            parser.error("say where the series are" if args.do == "series" else "say where the model is")
        if not args.other.is_dir():
            parser.error(f"{args.other} is not a folder on this computer")
        {"series": series, "reader": reader, "pack": pack}[args.do](args.work, args.other)
    else:
        {"image": image, "mix": mix, "check": check}[args.do](args.work)
    return 0


if __name__ == "__main__":
    sys.exit(main())
