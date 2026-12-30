"""Looks at a whole stack at once and says how good each photograph would be on top of it.

Two networks have a say, each as much as the other. `taste` scores every photograph by itself.
Here Qwen3.5 (9B, Apache 2.0), taught on what Opus said of 2,696 stacks of this library, is shown
the best few of a stack together, twice: in one order, then backwards and mirrored. On 923 stacks
neither had seen, the two together pick one of Opus's favourites 81% of the time, where either
alone does 78 or 79%, chance 40%, and Opus asked twice agrees with itself 88%.

Its large matrices are kept in 4 bits, as they were while it was taught, and the question was put
into its weights file with it, so nothing here reads or writes words. Answers are kept in `chosen`,
so only stacks that are new or changed take any time. Without the weights, or room on the graphics
card, stacks go by `taste` alone, and the next run asks. As in `judge`, the network has a process
of its own.
"""

from __future__ import annotations

import hashlib
import sqlite3
import time
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

from photolib import judge, taste
from photolib.config import substrate_path

VERSION = 1
MODEL_FILE = "photolib_covers_1.pth"
MOST = 8  # photographs of one stack it is shown
LAYERS, FULL = 32, 4  # that weigh up; every fourth looks at everything, the others keep a memory
HEADS, SHARED_HEADS, HEAD = 16, 4, 256
MEMORIES, KEYS, WIDE = 32, 16, 128  # of the memory: its heads, those of its keys, and how wide they are
CHUNK = 64  # words the memory takes at once
TURNED = 64  # of a head's numbers, that say where a word is
THETA = 10_000_000.0
DOWN, ACROSS = slice(1, 33, 3), slice(2, 30, 3)  # of the frequencies, which say where in a photograph
SPREAD = 1.0  # how far apart its answers in one stack usually are; `taste` stores its own so that it is 1
AT_ONCE = 16  # stacks between two commits
ROOM = 9 << 30  # of the card's memory, free


def _levels(device: str):
    """Both halves of a byte as two of the sixteen numbers four bits stand for."""
    import torch

    sixteen = torch.tensor([
        -1.0, -0.6961928, -0.5250731, -0.3949175, -0.2844414, -0.1847734, -0.0910500, 0.0,
        0.0795803, 0.1609302, 0.2461123, 0.3379152, 0.4407098, 0.5626170, 0.7229568, 1.0], device=device)
    byte = torch.arange(256, device=device)
    return torch.stack((sixteen[byte >> 4], sixteen[byte & 15]), 1)


class Chooser(judge.Judge):
    """The network. `look` is `judge`'s, for a deeper one; `choose` weighs up a stack."""

    seeing, deep = 27, ()

    def __init__(self, device: str = "cuda") -> None:
        import torch

        self.device = device
        self.w = torch.load(
            taste.model_file().with_name(MODEL_FILE), map_location=device, weights_only=True, mmap=True)
        self.kind = self.w["letters"].dtype
        self.w["visual.patch_embed.weight"] = self.w["visual.patch_embed.weight"].to(self.kind)
        self.levels = _levels(device)

    def _linear(self, value, name: str):
        """With what was taught added beside it: `a` and `b` are a small change to the matrix."""
        import torch

        functional = torch.nn.functional
        if f"{name}.four" in self.w:
            blocks = self.levels[self.w[f"{name}.four"].int()].view(-1, 64) * self.w[f"{name}.most"][:, None]
            weight = blocks.view(*self.w[f"{name}.shape"].tolist()).to(self.kind)
        else:
            weight = self.w[f"{name}.weight"]
        out = functional.linear(value, weight, self.w.get(f"{name}.bias"))
        if f"{name}.a" in self.w:
            out = out + functional.linear(functional.linear(value, self.w[f"{name}.a"]), self.w[f"{name}.b"])
        return out

    def _rms(self, value, name: str):
        """These weights count from one."""
        import torch

        wide = value.float()
        wide = wide * torch.rsqrt(wide.pow(2).mean(-1, keepdim=True) + 1e-6)
        return (wide * (1 + self.w[f"{name}.weight"].float())).to(value.dtype)

    def _remember(self, plain, name: str):
        """A gated delta memory (Gated DeltaNet): each word overwrites what the memory held for its
        key, and the memory fades. Solved a chunk at a time."""
        import torch

        functional = torch.nn.functional
        count, length, _ = plain.shape
        mixed = self._linear(plain, f"{name}.in_proj_qkv").transpose(1, 2)
        kernel = self.w[f"{name}.conv1d.weight"]
        mixed = functional.silu(
            functional.conv1d(mixed, kernel, padding=kernel.shape[-1] - 1, groups=len(kernel))[..., :length])
        q, k, v = (
            each.reshape(count, length, -1, WIDE).transpose(1, 2).float()
            for each in mixed.transpose(1, 2).split((KEYS * WIDE, KEYS * WIDE, MEMORIES * WIDE), -1))
        q, k = (
            (each * torch.rsqrt(each.pow(2).sum(-1, keepdim=True) + 1e-6)).repeat_interleave(MEMORIES // KEYS, 1)
            for each in (q, k))
        q = q * WIDE**-0.5
        write = self._linear(plain, f"{name}.in_proj_b").float().sigmoid().transpose(1, 2)
        fade = self._linear(plain, f"{name}.in_proj_a").float() + self.w[f"{name}.dt_bias"].float()
        fade = (-self.w[f"{name}.A_log"].float().exp() * functional.softplus(fade)).transpose(1, 2)

        short = -length % CHUNK
        q, k, v = (
            functional.pad(each, (0, 0, 0, short)).view(count, MEMORIES, -1, CHUNK, WIDE) for each in (q, k, v))
        write, fade = (functional.pad(each, (0, short)).view(count, MEMORIES, -1, CHUNK) for each in (write, fade))
        faded = fade.cumsum(-1)
        later = torch.ones(CHUNK, CHUNK, dtype=torch.bool, device=plain.device).triu(1)
        between = (faded[..., None] - faded[..., None, :]).masked_fill(later, -torch.inf).exp()
        written = k * write[..., None]
        system = written @ k.mT * between
        near = q @ k.mT * between
        new, old = (
            torch.linalg.solve_triangular(system, each, upper=False, unitriangular=True)
            for each in (v * write[..., None], written * faded.exp()[..., None]))
        q = q * faded.exp()[..., None]
        k = k * (faded[..., -1:] - faded).exp()[..., None]
        whole = faded[..., -1].exp()[..., None, None]
        memory = torch.zeros(count, MEMORIES, WIDE, WIDE, device=plain.device)
        out = torch.empty_like(new)
        for at in range(new.shape[2]):
            fresh = new[:, :, at] - old[:, :, at] @ memory
            out[:, :, at] = q[:, :, at] @ memory + near[:, :, at] @ fresh
            memory = memory * whole[:, :, at] + k[:, :, at].mT @ fresh
        out = out.flatten(2, 3)[:, :, :length].transpose(1, 2)
        out = out * torch.rsqrt(out.pow(2).mean(-1, keepdim=True) + 1e-6) * self.w[f"{name}.norm.weight"].float()
        gate = self._linear(plain, f"{name}.in_proj_z").float().view_as(out)
        return self._linear((out * functional.silu(gate)).to(plain.dtype).flatten(2), f"{name}.out_proj")

    def _attend(self, plain, name: str, cos, sin):
        """Every word to every one before it."""
        import torch

        count, length, _ = plain.shape
        q, gate = self._linear(plain, f"{name}.q_proj").view(count, length, HEADS, 2 * HEAD).chunk(2, -1)
        k, v = (self._linear(plain, f"{name}.{part}_proj").view(count, length, SHARED_HEADS, HEAD) for part in "kv")
        q, k = (self._rms(each, f"{name}.{part}_norm").transpose(1, 2) for each, part in ((q, "q"), (k, "k")))
        q, k = (
            torch.cat((self._turn(each[..., :TURNED], cos, sin), each[..., TURNED:]), -1) for each in (q, k))
        k, v = (each.repeat_interleave(HEADS // SHARED_HEADS, 1) for each in (k, v.transpose(1, 2)))
        out = torch.nn.functional.scaled_dot_product_attention(q, k, v, is_causal=True).transpose(1, 2)
        return self._linear((out * gate.sigmoid()).flatten(2), f"{name}.o_proj")

    def _question(self, tokens: list, shapes: list[tuple[int, int]]):
        """The question with each photograph's tokens in its place, and where every word of it is.
        Words count up; a photograph's tokens all start from one count and go down and across."""
        import torch

        words, places, at, start = [], [], 0, 0
        asked = self.w[f"question.{len(tokens)}"].tolist()
        slots = [index for index, word in enumerate(asked) if word < 0]
        for slot, seen, shape in zip([*slots, len(asked)], [*tokens, None], [*shapes, None]):
            words.append(self.w["words"][torch.tensor(asked[start:slot], device=self.device)])
            places.append(torch.arange(at, at + slot - start).expand(3, -1))
            at, start = at + slot - start, slot + 1
            if seen is not None:
                y, x = torch.meshgrid(*(torch.arange(n) for n in shape), indexing="ij")
                words.append(seen)
                places.append(at + torch.stack((torch.zeros_like(y), y, x)).flatten(1))
                at += max(shape)
        when, y, x = torch.cat(places, 1).float().to(self.device)
        speed = 1 / THETA ** (torch.arange(0, TURNED, 2, device=self.device).float() / TURNED)
        angle = when[:, None] * speed
        angle[:, DOWN], angle[:, ACROSS] = y[:, None] * speed[DOWN], x[:, None] * speed[ACROSS]
        angle = torch.cat((angle, angle), -1)
        return torch.cat(words), angle.cos().to(self.kind), angle.sin().to(self.kind)

    def choose(self, frames: list[np.ndarray]) -> np.ndarray:
        """How good each of a stack would be on top of it, from 2 to `MOST` of `judge.prepare`d."""
        import torch

        functional = torch.nn.functional
        count, step = len(frames), judge.PATCH * judge.MERGE
        shown = [(at, False) for at in range(count)] + [(at, True) for at in reversed(range(count))]
        tokens: list = [None] * len(shown)
        alike: dict[tuple, list[int]] = {}
        for index, (at, _) in enumerate(shown):
            alike.setdefault(frames[at].shape, []).append(index)
        with torch.inference_mode():
            for group in alike.values():
                seen = self.look(np.stack([
                    frames[at][:, ::-1] if mirrored else frames[at] for at, mirrored in (shown[i] for i in group)]))
                for index, one in zip(group, seen):
                    tokens[index] = one[0].to(self.device)
            shapes = [(frames[at].shape[0] // step, frames[at].shape[1] // step) for at, _ in shown]
            both = [self._question(tokens[start:start + count], shapes[start:start + count]) for start in (0, count)]
            value = torch.stack([words for words, *_ in both])
            cos, sin = (torch.stack([one[part] for one in both])[:, None] for part in (1, 2))
            for layer in range(LAYERS):
                name = f"language_model.layers.{layer}"
                plain = self._rms(value, f"{name}.input_layernorm")
                if layer % FULL == FULL - 1:
                    value = value + self._attend(plain, f"{name}.self_attn", cos, sin)
                else:
                    value = value + self._remember(plain, f"{name}.linear_attn")
                plain = self._rms(value, f"{name}.post_attention_layernorm")
                each = functional.silu(self._linear(plain, f"{name}.mlp.gate_proj"))
                value = value + self._linear(each * self._linear(plain, f"{name}.mlp.up_proj"), f"{name}.mlp.down_proj")
            last = self._rms(value[:, -1], "language_model.norm")
            letters = functional.linear(last, self.w["letters"][:count]).float()
            letters[1] = letters[1].flip(0)
            scores = (letters - letters.mean(1, keepdim=True)).mean(0)
            if not torch.isfinite(scores).all():
                raise RuntimeError("the cover model answered with something that is not a number")
        return scores.cpu().numpy()


_net: Chooser | None = None  # in the process that has it


def _choose(stacks: list[list[Path]]) -> list[np.ndarray | None]:
    global _net
    try:
        _net = _net or Chooser()
        with ThreadPoolExecutor(judge.WORKERS) as pool:
            frames = list(pool.map(judge.prepare, [path for stack in stacks for path in stack]))
        out: list[np.ndarray | None] = []
        for stack in stacks:
            mine, frames = frames[:len(stack)], frames[len(stack):]
            out.append(None if any(frame is None for frame in mine) else _net.choose(mine))
        return out
    except Exception as problem:  # torch's own errors do not all survive the way back
        raise RuntimeError((str(problem).splitlines() or [type(problem).__name__])[0]) from None


class Apart(judge.Apart):
    def choose(self, stacks: list[list[Path]]) -> list[np.ndarray | None]:
        return self.pool.submit(_choose, stacks).result(timeout=judge.PATIENCE)


def load_chooser() -> Apart | None:
    """The network, or None where its weights or the room for it are missing."""
    return Apart() if judge.room(MODEL_FILE, ROOM) else None


class Chosen:
    """Every answer there is, and the network for those there are not, loaded when first needed."""

    def __init__(
        self, conn: sqlite3.Connection, substrate_root: Path, chooser: Callable[[], Apart | None] = load_chooser
    ) -> None:
        self.conn, self.root, self.load = conn, substrate_root, chooser
        self.net: Apart | None = None
        self.lost = 0
        self.silent = False  # nobody can be asked any more in this run
        self.asked = self.missed = 0
        self.answers: dict[str, dict[str, float]] = {}
        for stack, sha256, score in conn.execute(
                "SELECT stack, sha256, score FROM chosen WHERE version = ?", (VERSION,)):
            self.answers.setdefault(stack, {})[sha256] = score

    def among(self, stacks: list[list[str]]) -> list[dict[str, float] | None]:
        """What each photograph of each stack scored beside the others, or None where nobody knows."""
        keys = [hashlib.sha256("".join(sorted(stack)).encode()).hexdigest() for stack in stacks]
        new = {key: sorted(stack) for key, stack in zip(keys, stacks) if key not in self.answers}
        todo = list(new.items())
        started = said = time.perf_counter()
        for start in range(0, len(todo), AT_ONCE):
            if self.silent:
                break
            self._ask(todo[start:start + AT_ONCE])
            now, done = time.perf_counter(), min(start + AT_ONCE, len(todo))
            if now - said > judge.PROGRESS_SECONDS:
                said = now
                left = (len(todo) - done) * (now - started) / done / 60
                print(f"  weighed up {done:,}/{len(todo):,} stacks, {left:.0f} min left", flush=True)
        self.missed += sum(key not in self.answers for key in new)
        return [{name: score / SPREAD for name, score in self.answers[key].items()} if key in self.answers else None
                for key in keys]

    def close(self) -> None:
        if self.net:
            self.net.close()
            self.net = None

    def _ask(self, stacks: list[tuple[str, list[str]]]) -> None:
        paths = [[substrate_path(self.root, name) for name in stack] for _, stack in stacks]
        while True:
            self.net = self.net or self.load()
            if self.net is None:
                self.silent = True
                return
            try:
                answers = self.net.choose(paths)
                break
            except (RuntimeError, OSError) as problem:  # no memory, or the driver was restarted
                print(f"  the cover model stopped: {problem or 'it took too long'}", flush=True)
                self.close()
                self.lost += 1
                if self.lost == judge.TRIES:
                    self.silent = True
                    return
        known = [(key, dict(zip(stack, answer.tolist())))
                 for (key, stack), answer in zip(stacks, answers) if answer is not None]
        self.conn.execute("BEGIN")
        self.conn.executemany(
            "INSERT OR REPLACE INTO chosen (stack, sha256, version, score) VALUES (?, ?, ?, ?)",
            [(key, name, VERSION, score) for key, scores in known for name, score in scores.items()])
        self.conn.execute("COMMIT")
        self.answers.update(known)
        self.asked += len(known)
