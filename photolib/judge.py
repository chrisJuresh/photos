"""Asks a vision model about two photographs of one day: is it the very same subject?

`matches` counts what two photographs share, which says little about two swans, or about one
flower from both sides. Qwen3-VL (2B, Apache 2.0), taught on what agents answered about the
owner's photographs, looks at both and gives one of three answers: the very same subject, the
same kind of thing but another one, or not alike. The question was put into its weights file
with it, so nothing here reads or writes words.

Asking about every two photographs of a day would take weeks. `stacks` asks about the few that
decide whether two groups join, and one answer goes for the rest of both groups. Answers are kept
in `judged`, so only new photographs take any time. Where the weights are missing or the graphics
card has no room, nobody is asked: the stacks go by what was measured, and the next run asks.

The network has a process of its own. When the graphics driver gives up, every later use of the
card in that process fails too, and it may never end, so it is ended and another one started.
"""

from __future__ import annotations

import multiprocessing
import os
import sqlite3
import threading
import time
from collections.abc import Callable
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path

import numpy as np

from photolib import taste
from photolib.config import substrate_path

VERSION = 1
MODEL_FILE = "photolib_judge_1.pth"
LONG = 512  # pixels along the longer side
PATCH = 16
MERGE = 2  # patches each way that become one token
GRID = 48  # places each way the network learned positions for
SEEING, READING = 24, 28  # layers that look, and that weigh up
DEEP = (5, 11, 17)  # what these layers saw also goes straight to the first layers that read
SEEING_HEADS = 16
READING_HEADS, SHARED_HEADS, HEAD = 16, 8, 128
THETA_SEEING, THETA_READING = 10_000.0, 5_000_000.0
DOWN, ACROSS = slice(1, 60, 3), slice(2, 60, 3)  # of the frequencies, which say where in a photograph
PHOTOS = 16  # in the network at once
PAIRS = 12  # and pairs
WORKERS = 6
ROOM = 7 << 30  # of the card's memory, free
PROGRESS_SECONDS = 30
PATIENCE = 900  # seconds for one day's pairs; the longest day takes a few minutes
TRIES = 3  # networks lost before a run goes on without one


def prepare(path: Path) -> np.ndarray | None:
    """A preview in its own proportions, as a whole number of tokens each way."""
    from PIL import Image

    step = PATCH * MERGE
    try:
        with Image.open(path) as image:
            scale = LONG / max(image.size)
            size = [max(2, round(side * scale / step)) * step for side in image.size]
            return np.asarray(image.convert("RGB").resize(size, Image.LANCZOS, reducing_gap=2.0))
    except (OSError, ValueError):
        return None


class Judge:
    """The network. `look` turns photographs of one shape into tokens, `ask` compares pairs."""

    seeing, deep = SEEING, DEEP

    def __init__(self, device: str = "cuda") -> None:
        import torch

        self.device = device
        self.w = torch.load(
            taste.model_file().with_name(MODEL_FILE), map_location=device, weights_only=True, mmap=True)
        self.kind = self.w["answers"].dtype

    def _linear(self, value, name: str):
        import torch

        return torch.nn.functional.linear(value, self.w[f"{name}.weight"], self.w.get(f"{name}.bias"))

    def _layer_norm(self, value, name: str):
        import torch

        weight = self.w[f"{name}.weight"]
        return torch.nn.functional.layer_norm(value, weight.shape, weight, self.w[f"{name}.bias"], 1e-6)

    def _rms(self, value, name: str):
        import torch

        wide = value.float()
        wide = wide * torch.rsqrt(wide.pow(2).mean(-1, keepdim=True) + 1e-6)
        return self.w[f"{name}.weight"] * wide.to(value.dtype)

    @staticmethod
    def _turn(value, cos, sin):
        """Rotary positions."""
        import torch

        one, other = value.chunk(2, -1)
        return value * cos + torch.cat((-other, one), -1) * sin

    def _merge(self, value, name: str, after: bool):
        """Every four patches as one token."""
        import torch

        batch, wide = len(value), value.shape[2] * MERGE**2
        if after:
            value = self._layer_norm(value.reshape(batch, -1, wide), f"{name}.norm")
        else:
            value = self._layer_norm(value, f"{name}.norm").reshape(batch, -1, wide)
        value = torch.nn.functional.gelu(self._linear(value, f"{name}.linear_fc1"))
        return self._linear(value, f"{name}.linear_fc2")

    def _places(self, down: int, across: int):
        """What the network learned about each place, between the four nearest, and its rotary
        position: both in the order the patches come in, four to a token."""
        import torch

        table = self.w["visual.pos_embed.weight"].float().view(GRID, GRID, -1)
        rows, columns = (torch.linspace(0, GRID - 1, n, device=self.device) for n in (down, across))
        top, left = rows.int(), columns.int()
        low, right = ((at + 1).clamp(max=GRID - 1) for at in (top, left))
        dy, dx = (rows - top)[:, None, None], (columns - left)[None, :, None]
        learned = (
            (1 - dy) * ((1 - dx) * table[top][:, left] + dx * table[top][:, right])
            + dy * ((1 - dx) * table[low][:, left] + dx * table[low][:, right]))
        width = self.w["visual.pos_embed.weight"].shape[1] // SEEING_HEADS // 2
        speed = 1 / THETA_SEEING ** (torch.arange(0, width, 2, device=self.device).float() / width)
        y, x = torch.meshgrid(*(torch.arange(n, device=self.device).float() for n in (down, across)), indexing="ij")
        angle = torch.cat((y[..., None] * speed, x[..., None] * speed), -1)
        learned, angle = (
            each.view(down // MERGE, MERGE, across // MERGE, MERGE, -1).transpose(1, 2).flatten(0, 3)
            for each in (learned, angle))
        angle = torch.cat((angle, angle), -1)
        return learned.to(self.kind), angle.cos(), angle.sin()

    def look(self, frames: np.ndarray):
        """The tokens of photographs of one shape: (photographs, 1 + deep layers, tokens, width)."""
        import torch

        functional = torch.nn.functional
        with torch.inference_mode():
            planes = torch.from_numpy(frames).to(self.device).permute(0, 3, 1, 2).float() / 127.5 - 1
            count, _, height, width = planes.shape
            down, across = height // PATCH, width // PATCH
            value = functional.conv2d(
                planes.to(self.kind), self.w["visual.patch_embed.weight"], self.w["visual.patch_embed.bias"], PATCH)
            value = value.view(count, -1, down // MERGE, MERGE, across // MERGE, MERGE)
            value = value.permute(0, 2, 4, 3, 5, 1).flatten(1, 4)
            learned, cos, sin = self._places(down, across)
            value = value + learned
            deep = []
            for layer in range(self.seeing):
                name = f"visual.blocks.{layer}"
                q, k, v = self._linear(self._layer_norm(value, f"{name}.norm1"), f"{name}.attn.qkv").view(
                    count, -1, 3, SEEING_HEADS, value.shape[2] // SEEING_HEADS).permute(2, 0, 3, 1, 4)
                q, k = (self._turn(each.float(), cos, sin).to(self.kind) for each in (q, k))
                each = functional.scaled_dot_product_attention(q, k, v).transpose(1, 2).flatten(2)
                value = value + self._linear(each, f"{name}.attn.proj")
                each = self._linear(self._layer_norm(value, f"{name}.norm2"), f"{name}.mlp.linear_fc1")
                value = value + self._linear(functional.gelu(each, approximate="tanh"), f"{name}.mlp.linear_fc2")
                if layer in self.deep:
                    deep.append(self._merge(value, f"visual.deepstack_merger_list.{len(deep)}", True))
            return torch.stack([self._merge(value, "visual.merger", False), *deep], 1).cpu()

    def _reading(self, shapes: list[tuple[int, int]]):
        """Rotary positions of the question with a photograph of each shape in it. Words count up;
        the tokens of a photograph all start from one count and go down and across from there."""
        import torch

        at, places = 0, []
        for index, words in enumerate(("before", "between", "after")):
            length = len(self.w[f"prompt.{words}"])
            places.append(torch.arange(at, at + length).expand(3, -1))
            at += length
            if index < len(shapes):
                down, across = shapes[index]
                y, x = torch.meshgrid(torch.arange(down), torch.arange(across), indexing="ij")
                places.append(at + torch.stack((torch.zeros_like(y), y, x)).flatten(1))
                at += max(down, across)
        time, y, x = torch.cat(places, 1).float().to(self.device)
        speed = 1 / THETA_READING ** (torch.arange(0, HEAD, 2, device=self.device).float() / HEAD)
        angle = time[:, None] * speed
        angle[:, DOWN], angle[:, ACROSS] = y[:, None] * speed[DOWN], x[:, None] * speed[ACROSS]
        angle = torch.cat((angle, angle), -1)
        return angle.cos().to(self.kind), angle.sin().to(self.kind)

    def ask(self, seen: list, shapes: list[tuple[int, int]], pairs: list[tuple[int, int]]) -> np.ndarray:
        """The three answers, as log-odds of each, for each pair of positions in `seen`. `shapes`
        is how many tokens down and across each of those is."""
        import torch

        functional = torch.nn.functional
        out = np.empty((len(pairs), 3), np.float32)
        alike: dict[tuple, list[int]] = {}  # of one length, so that nothing has to be filled up
        for at, (one, other) in enumerate(pairs):
            alike.setdefault((seen[one].shape[1], seen[other].shape[1]), []).append(at)
        with torch.inference_mode():
            words = [self.w[f"prompt.{name}"] for name in ("before", "between", "after")]
            for group in alike.values():
                for start in range(0, len(group), PAIRS):
                    here = group[start:start + PAIRS]
                    first, second = (
                        torch.stack([seen[pairs[at][side]] for at in here]).to(self.device) for side in (0, 1))
                    before, between, after = (each.expand(len(here), -1, -1) for each in words)
                    value = torch.cat((before, first[:, 0], between, second[:, 0], after), 1)
                    one = slice(before.shape[1], before.shape[1] + first.shape[2])
                    other = slice(one.stop + between.shape[1], one.stop + between.shape[1] + second.shape[2])
                    turns = [self._reading([shapes[index] for index in pairs[at]]) for at in here]
                    cos, sin = (torch.stack(each)[:, None] for each in zip(*turns))
                    for layer in range(READING):
                        name = f"language_model.layers.{layer}"
                        plain = self._rms(value, f"{name}.input_layernorm")
                        q, k, v = (
                            self._linear(plain, f"{name}.self_attn.{part}_proj").view(len(here), -1, heads, HEAD)
                            for part, heads in (("q", READING_HEADS), ("k", SHARED_HEADS), ("v", SHARED_HEADS)))
                        q, k = (self._rms(each, f"{name}.self_attn.{part}_norm") for each, part in ((q, "q"), (k, "k")))
                        q, k, v = (each.transpose(1, 2) for each in (q, k, v))
                        q, k = self._turn(q, cos, sin), self._turn(k, cos, sin)
                        k, v = (each.repeat_interleave(READING_HEADS // SHARED_HEADS, 1) for each in (k, v))
                        each = functional.scaled_dot_product_attention(q, k, v, is_causal=True)
                        value = value + self._linear(each.transpose(1, 2).flatten(2), f"{name}.self_attn.o_proj")
                        plain = self._rms(value, f"{name}.post_attention_layernorm")
                        each = functional.silu(self._linear(plain, f"{name}.mlp.gate_proj"))
                        each = each * self._linear(plain, f"{name}.mlp.up_proj")
                        value = value + self._linear(each, f"{name}.mlp.down_proj")
                        if layer < len(DEEP):
                            value[:, one] += first[:, layer + 1]
                            value[:, other] += second[:, layer + 1]
                    last = self._rms(value[:, -1], "language_model.norm")
                    answers = functional.linear(last, self.w["answers"]).float()
                    if not torch.isfinite(answers).all():
                        raise RuntimeError("the vision model answered with something that is not a number")
                    out[here] = answers.cpu().numpy()
        return out


def compare(net: Judge, paths: list[Path], pairs: list[tuple[int, int]]) -> np.ndarray:
    """The three answers for each pair of positions in `paths`, NaN where a preview is missing."""
    wanted = sorted({at for pair in pairs for at in pair})
    with ThreadPoolExecutor(WORKERS) as pool:
        frames = {at: frame for at, frame in zip(wanted, pool.map(lambda at: prepare(paths[at]), wanted))
                  if frame is not None}
    shapes: dict[tuple, list[int]] = {}
    for at, frame in frames.items():
        shapes.setdefault(frame.shape, []).append(at)
    seen: list = [None] * len(paths)
    for group in shapes.values():
        for start in range(0, len(group), PHOTOS):
            here = group[start:start + PHOTOS]
            for at, tokens in zip(here, net.look(np.stack([frames[at] for at in here]))):
                seen[at] = tokens
    step = PATCH * MERGE
    sizes = [(frames[at].shape[0] // step, frames[at].shape[1] // step) if at in frames else (0, 0)
             for at in range(len(paths))]
    out = np.full((len(pairs), 3), np.nan)
    whole = [at for at, pair in enumerate(pairs) if all(one in frames for one in pair)]
    if whole:
        out[whole] = net.ask(seen, sizes, [pairs[at] for at in whole])
    return out


_net: Judge | None = None  # in the process that has it


def _end_with_parent() -> None:
    """Stop ends an import at once, and this process would keep the card's memory."""
    def wait() -> None:
        multiprocessing.parent_process().join()
        os._exit(1)

    threading.Thread(target=wait, daemon=True).start()


def _compare(paths: list[Path], pairs: list[tuple[int, int]]) -> np.ndarray:
    global _net
    try:
        _net = _net or Judge()
        return compare(_net, paths, pairs)
    except Exception as problem:  # torch's own errors do not all survive the way back
        raise RuntimeError((str(problem).splitlines() or [type(problem).__name__])[0]) from None


class Apart:
    """The network, in a process of its own."""

    def __init__(self) -> None:
        self.pool = ProcessPoolExecutor(
            1, mp_context=multiprocessing.get_context("spawn"), initializer=_end_with_parent)

    def compare(self, paths: list[Path], pairs: list[tuple[int, int]]) -> np.ndarray:
        return self.pool.submit(_compare, paths, pairs).result(timeout=PATIENCE)

    def close(self) -> None:
        workers = list((self.pool._processes or {}).values())
        self.pool.kill_workers()
        for worker in workers:  # its memory on the card is free once it has ended
            worker.join(10)


def room(weights: str, free: int) -> bool:
    """Whether these weights are here, and this much of the card's memory for them."""
    if not taste.model_file().with_name(weights).is_file():
        return False
    import torch

    try:
        torch.cuda.empty_cache()  # what the networks before this one are done with
        return torch.cuda.is_available() and torch.cuda.mem_get_info()[0] >= free
    except RuntimeError:  # the card is lost to this process
        return False


def load_judge() -> Apart | None:
    """The network, or None where its weights or the room for it are missing."""
    return Apart() if room(MODEL_FILE, ROOM) else None


class Judged:
    """Every answer there is, and the network for those there are not, loaded when first needed."""

    def __init__(
        self, conn: sqlite3.Connection, substrate_root: Path, judge: Callable[[], Apart | None] = load_judge
    ) -> None:
        self.conn, self.root, self.load = conn, substrate_root, judge
        self.net: Apart | None = None
        self.lost = 0
        self.silent = False  # nobody can be asked any more in this run
        self.asked = self.missed = 0
        self.said_at = time.perf_counter()
        self.answers = {
            (one, other): (same, alike) for one, other, same, alike in
            conn.execute("SELECT one, other, same, alike FROM judged WHERE version = ?", (VERSION,))}

    def between(self, names: list[str], pairs: list[tuple[int, int]]) -> np.ndarray:
        """`(same, alike)` as log-odds for each pair of positions in `names`, NaN where nobody knows."""
        keys = [tuple(sorted((names[one], names[other]))) for one, other in pairs]
        new = [pair for pair, key in zip(pairs, keys) if key not in self.answers]
        if new and not self.silent:
            self._ask(names, new)
        unknown = (np.nan, np.nan)
        self.missed += sum(key not in self.answers for key in keys)
        return np.array([self.answers.get(key, unknown) for key in keys], float).reshape(-1, 2)

    def close(self) -> None:
        if self.net:
            self.net.close()
            self.net = None

    def _ask(self, names: list[str], pairs: list[tuple[int, int]]) -> None:
        paths = [substrate_path(self.root, name) for name in names]
        while True:
            self.net = self.net or self.load()
            if self.net is None:
                self.silent = True
                return
            try:
                answers = self.net.compare(paths, pairs)
                break
            except (RuntimeError, OSError) as problem:  # no memory, or the driver was restarted
                print(f"  the vision model stopped: {problem or 'it took too long'}", flush=True)
                self.close()
                self.lost += 1
                if self.lost == TRIES:
                    self.silent = True
                    return
        known = ~np.isnan(answers).any(1)
        pairs = [pair for pair, good in zip(pairs, known) if good]
        very, kind, neither = answers[known].astype(float).T
        same, alike = very - np.logaddexp(kind, neither), np.logaddexp(very, kind) - neither
        rows = [(*sorted((names[one], names[other])), VERSION, float(a), float(b))
                for (one, other), a, b in zip(pairs, same, alike)]
        self.conn.execute("BEGIN")
        self.conn.executemany(
            "INSERT OR REPLACE INTO judged (one, other, version, same, alike) VALUES (?, ?, ?, ?, ?)", rows)
        self.conn.execute("COMMIT")
        self.answers.update({(one, other): (a, b) for one, other, _, a, b in rows})
        self.asked += len(rows)
        if time.perf_counter() - self.said_at > PROGRESS_SECONDS:
            self.said_at = time.perf_counter()
            print(f"  asked about {self.asked:,} pairs", flush=True)
