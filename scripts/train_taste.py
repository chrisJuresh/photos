"""Make `photolib_taste_1.pth`: the small network Best photos and the styles see through, and what knows a screen.

    python scripts/train_taste.py screens <work>    # what looks like a screen or a paper
    python scripts/train_taste.py marks <work>      # what four published models say of every photograph
    python scripts/train_taste.py learn <work>      # one small network that says the same, and writes the file

Run `python -m photolib.stacks` first, for `looks`' vectors. Nobody has to judge anything: this comes
before any sheet is drawn, because no sheet is drawn without the part that knows a screen. If
`labels.sqlite3` has answers about covers by then, the network learns those as well.

Needs `pyiqa` and `scikit-learn`, best in an environment of their own, a card with 8 GB, and 10 GB of
disk for 23,500 photographs. `marks` resumes. Everything runs on this computer, and the weights and
the work folder stay on it. Changes no database.
"""

from __future__ import annotations

import argparse
import json
import random
import sys
import time
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from contextlib import closing
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from photolib import db, looks, taste, verdicts
from photolib.config import load, substrate_path

PRIVATE = (
    "a photo of a computer monitor showing source code", "a photo of a laptop screen with text on it",
    "a photo of a computer screen", "a screenshot", "a photo of a phone screen", "a photo of a printed document",
    "a photo of a letter", "a photo of a form with writing", "a page of text", "handwritten notes",
    "a photo of a passport or identity card", "a photo of a bank card", "a photo of a whiteboard with writing",
    "a presentation slide on a projector", "a photo of a receipt", "a photo of an office desk with monitors")
OTHER = (
    "a photo of a person", "a photo of a group of people", "a selfie", "a landscape", "a photo of a building",
    "a photo of a street", "a photo of food", "a photo of an animal", "a photo of flowers", "a photo of a tree",
    "a photo of the sky", "a photo of water", "a photo of a room", "a photo of a car", "a photo of a train station",
    "a street sign", "a photo of an object", "a photo at night", "a photo of a shop", "a museum exhibit",
    "a product label", "a blurry photo")
READER, READER_SIDE = "ViT-L/14", 224  # OpenAI's CLIP
READER_MEAN, READER_STD = (0.48145466, 0.4578275, 0.40821073), (0.26862954, 0.26130258, 0.27577711)
PROBABLY = 0.5  # what CLIP says from here on is a screen
AT_LEAST = 0.02  # of a library, the likeliest, where CLIP is sure of fewer
MARKERS = ("topiq_nr", "topiq_iaa", "laion_aes", "musiq-ava")  # as pyiqa calls them
LONG = 1024  # of what they are shown
COPYING, RANKING = 3, 5  # times over
BATCH, STACKED = 32, 36
HELD = 8  # one in this many judged stacks is held back
WORKERS = 6


def described() -> tuple[list[str], np.ndarray, list[str]]:
    """Every photograph, its vector, and its day."""
    config = load()
    with closing(db.connect(config.catalog_db, config.state_db, read_only=True)) as conn:
        day = dict(conn.execute("SELECT rep_sha256, substr(sort_key, 1, 10) FROM photo"))
        rows = conn.execute("SELECT sha256, vector FROM fingerprint WHERE model = ? AND version = ? ORDER BY 1",
                            (looks.MODEL, looks.MODEL_VERSION)).fetchall()
    rows = [(name, np.frombuffer(vector, "<f4")) for name, vector in rows
            if name in day and substrate_path(config.substrate_root, name).is_file()]
    return [name for name, _ in rows], np.stack([vector for _, vector in rows]), [day[name] for name, _ in rows]


def screens(work: Path) -> None:
    """CLIP says how like a screen or a paper each photograph is, and one weighted sum over `looks`'
    vector learns to say it, so that the site does not need CLIP."""
    import torch
    from PIL import Image
    from pyiqa.archs import clip_api
    from sklearn.linear_model import LogisticRegression
    from sklearn.metrics import roc_auc_score
    from sklearn.model_selection import GroupKFold, cross_val_predict

    names, vectors, days = described()
    root, kept = load().substrate_root, work / "screens.npz"
    if not kept.is_file():
        net = clip_api.load(READER, device="cuda")[0].eval()
        mean, std = (torch.tensor(value).view(3, 1, 1) for value in (READER_MEAN, READER_STD))

        def read(name: str):  # squeezed square: a crop would lose a screen at the edge
            image = Image.open(substrate_path(root, name)).convert("RGB")
            image = image.resize((READER_SIDE, READER_SIDE), Image.BICUBIC, reducing_gap=3.0)
            return (torch.from_numpy(np.asarray(image).copy()).permute(2, 0, 1).float() / 255 - mean) / std

        said = []
        with torch.inference_mode(), ThreadPoolExecutor(WORKERS) as pool:
            words = torch.nn.functional.normalize(net.encode_text(clip_api.tokenize([*PRIVATE, *OTHER]).cuda()).float(), dim=-1)
            for start in range(0, len(names), 128):
                seen = net.encode_image(torch.stack(list(pool.map(read, names[start:start + 128]))).cuda()).float()
                likely = (100 * torch.nn.functional.normalize(seen, dim=-1) @ words.T).softmax(-1)
                said.append(likely[:, :len(PRIVATE)].sum(-1).cpu().numpy())
        np.savez(kept, names=names, likely=np.concatenate(said))
    stored = np.load(kept)
    by_name = dict(zip(stored["names"].tolist(), stored["likely"].tolist()))
    use = [at for at, name in enumerate(names) if name in by_name]
    likely, vectors = np.array([by_name[names[at]] for at in use]), vectors[use]
    truth = likely > min(PROBABLY, np.quantile(likely, 1 - AT_LEAST))
    model = LogisticRegression(C=30, max_iter=2000, class_weight="balanced")
    guess = cross_val_predict(  # by day: photographs of one screen are too alike to test each other
        model, vectors, truth, groups=[days[at] for at in use], cv=GroupKFold(5), method="predict_proba")[:, 1]
    print(f"{truth.sum():,} of {len(truth):,} count as a screen or a paper. On days not learned from, AUC {roc_auc_score(truth, guess):.3f}")
    for cut in (0.3, verdicts.PRIVATE, 0.5):
        clear = guess[likely > 0.8]
        sure = f"{(clear > cut).mean():.1%} of the {len(clear):,} it is sure of" if len(clear) else "it is sure of none"
        print(f"  leaving out what is over {cut}: {(guess[truth] > cut).mean():.1%} of those, {sure}, {(guess > cut).mean():.1%} of everything")
    model.fit(vectors, truth)
    np.save(work / "screen.npy", np.r_[model.coef_[0], model.intercept_].astype("f4"))


def marks(work: Path) -> None:
    """Four published models' marks for each photograph, kept as it goes."""
    import pyiqa
    import torch
    from PIL import Image

    names, _, _ = described()
    root, kept = load().substrate_root, work / "marks.json"
    said: dict[str, list[float]] = json.loads(kept.read_text()) if kept.is_file() else {}
    nets = [pyiqa.create_metric(name, device="cuda") for name in MARKERS]

    def read(name: str):
        image = Image.open(substrate_path(root, name)).convert("RGB")
        image.thumbnail((LONG, LONG), Image.LANCZOS)
        return name, torch.from_numpy(np.asarray(image).copy()).permute(2, 0, 1)

    todo, saved = [name for name in names if name not in said], time.time()
    with ThreadPoolExecutor(WORKERS) as pool, torch.inference_mode(), torch.autocast("cuda", torch.float16):
        for start in range(0, len(todo), 64):
            shapes = defaultdict(list)
            for name, frame in pool.map(read, todo[start:start + 64]):
                shapes[frame.shape].append((name, frame))
            for some in (group[at:at + 8] for group in shapes.values() for at in range(0, len(group), 8)):
                planes = torch.stack([frame for _, frame in some]).cuda().float() / 255
                each = [net(planes).reshape(len(some), -1).float().mean(1).tolist() for net in nets]
                said.update((name, list(row)) for (name, _), row in zip(some, zip(*each)))
            if time.time() - saved > 60 or start + 64 >= len(todo):
                kept.write_text(json.dumps(said))
                saved = time.time()
                print(f"  marked {len(said):,}/{len(names):,}", flush=True)


def _square(job: tuple[str, int, list[str]]) -> None:
    file, start, paths = job
    frames = np.load(file, mmap_mode="r+")
    for at, path in enumerate(paths):
        frames[start + at] = taste.prepare(looks._read(Path(path)))
    frames.flush()


def squares(work: Path, names: list[str]) -> np.ndarray:
    """Every photograph as the network is shown it, in one array on disk."""
    listed, file, root = work / "squares.json", work / "squares.npy", load().substrate_root
    if not listed.is_file() or json.loads(listed.read_text()) != names:
        listed.unlink(missing_ok=True)
        np.lib.format.open_memmap(file, mode="w+", dtype=np.uint8, shape=(len(names), taste.SIDE, taste.SIDE, 3)).flush()
        paths = [str(substrate_path(root, name)) for name in names]
        with ProcessPoolExecutor(WORKERS) as pool:
            list(pool.map(_square, [(str(file), start, paths[start:start + 200]) for start in range(0, len(names), 200)]))
        listed.write_text(json.dumps(names))
    return np.load(file, mmap_mode="r")


def stacked(names: list[str]) -> list[tuple[list[int], list[bool], int]]:
    """The stacks somebody judged, for the network to rank: places in `names`, which were best, how surely."""
    at = {name: place for place, name in enumerate(names)}
    return [([at[name] for name in one.shown], [name in one.best for name in one.shown], one.sure)
            for one in verdicts.read(verdicts.path(load()))
            if one.sure and one.judge != verdicts.OWNER and all(name in at for name in one.shown)]


def learn(work: Path) -> None:
    import torch
    from torchvision.models import ConvNeXt_Tiny_Weights, convnext_tiny

    said = json.loads((work / "marks.json").read_text())
    screen = torch.from_numpy(np.load(work / "screen.npy"))
    names = sorted(name for name, row in said.items() if np.isfinite(row).all())
    frames = squares(work, names)
    truth = np.array([said[name] for name in names], "f4")
    truth = torch.tensor((truth - truth.mean(0)) / truth.std(0))
    torch.manual_seed(0)
    rng = random.Random(0)
    mean, std = (torch.from_numpy(value).view(1, 3, 1, 1).cuda() for value in (looks.MEAN, looks.STD))

    def planes(some: list[int], mirrored: bool = False):
        shown = torch.from_numpy(frames[np.asarray(some)]).cuda(non_blocking=True).permute(0, 3, 1, 2).float() / 255
        return ((shown.flip(3) if mirrored else shown) - mean) / std

    net = convnext_tiny(weights=ConvNeXt_Tiny_Weights.DEFAULT)
    last = net.classifier[-1] = torch.nn.Linear(net.classifier[-1].in_features, taste.OUTPUTS)
    net = net.cuda().to(memory_format=torch.channels_last)

    def taught(batches: list, rate: float, loss_of) -> None:
        scaler, began = torch.amp.GradScaler(), time.time()
        optimiser = torch.optim.AdamW([
            {"params": [each for each in net.parameters() if each.ndim > 1]},
            {"params": [each for each in net.parameters() if each.ndim < 2], "weight_decay": 0}], lr=rate, weight_decay=0.05)
        pace = torch.optim.lr_scheduler.OneCycleLR(optimiser, rate, total_steps=len(batches), pct_start=0.15)
        net.train()
        for step, batch in enumerate(batches):
            with torch.autocast("cuda"):
                loss = loss_of(batch)
            optimiser.zero_grad(set_to_none=True)
            scaler.scale(loss).backward()
            scaler.unscale_(optimiser)
            torch.nn.utils.clip_grad_norm_(net.parameters(), 1.0)
            scaler.step(optimiser)
            scaler.update()
            pace.step()
            if step % 200 == 199:
                print(f"  {step + 1:,}/{len(batches):,} loss {loss.item():.3f} {time.time() - began:.0f}s", flush=True)

    def copying(some: list[int]):
        return torch.nn.functional.smooth_l1_loss(net(planes(some, rng.random() < 0.5))[:, :-1], truth[some].cuda())

    def ranking(rows: list[tuple]):
        some = [at for shown, *_ in rows for at in shown]
        out = net(planes(some, rng.random() < 0.5))
        total = 0
        for score, (_, best, sure) in zip(out[:, -1].float().split([len(row[0]) for row in rows]), rows):
            total = total + sure * (torch.logsumexp(score, 0) - torch.logsumexp(score[torch.tensor(best).cuda()], 0))
        return (total / sum(row[2] for row in rows)
                + 0.1 * torch.nn.functional.smooth_l1_loss(out[:, :-1], truth[some].cuda()))

    def score(some: list[int]) -> np.ndarray:
        net.eval()
        with torch.inference_mode(), torch.autocast("cuda"):
            return torch.cat([
                (net(planes(part))[:, -1] + net(planes(part, True))[:, -1]).float() / 2
                for part in (some[at:at + 64] for at in range(0, len(some), 64))]).cpu().numpy()

    def right(rows: list[tuple]) -> str:
        return f"{np.mean([best[int(np.argmax(score(shown)))] for shown, best, _ in rows]):.1%} of {len(rows)}"

    order = [at for _ in range(COPYING) for at in rng.sample(range(len(names)), len(names))]
    taught([sorted(order[at:at + BATCH]) for at in range(0, len(order) - BATCH + 1, BATCH)] or [order], 2e-4, copying)
    with torch.no_grad():  # the taste starts as the plain average of what the four say
        last.weight[-1], last.bias[-1] = last.weight[:-1].mean(0), last.bias[:-1].mean()
    rows = stacked(names)
    rng.shuffle(rows)
    held = rows[:len(rows) // HELD]
    shown = {at for row in held for at in row[0]}
    rows = [row for row in rows if not shown & set(row[0])]
    if held:
        print(f"before learning to rank, right on {right(held)} stacks held back", flush=True)
        batches: list[list] = []
        for _ in range(RANKING):
            batches.append([])
            for row in rng.sample(rows, len(rows)):
                if batches[-1] and sum(len(one[0]) for one in batches[-1]) + len(row[0]) > STACKED:
                    batches.append([])
                batches[-1].append(row)
        taught(batches, 1e-4, ranking)
        print(f"after it, on {right(held)}", flush=True)
    else:
        print("nobody has judged a cover yet, so it is only what the four models say")
    out = {name: value.detach().cpu().half() for name, value in net.state_dict().items()}
    torch.save({"net": out, "screen": screen}, work / taste.MODEL_FILE)
    print(f"wrote {work / taste.MODEL_FILE}: copy it into torch hub's checkpoints")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("do", choices=("screens", "marks", "learn"))
    parser.add_argument("work", type=Path)
    args = parser.parse_args(argv)
    args.work.mkdir(parents=True, exist_ok=True)
    {"screens": screens, "marks": marks, "learn": learn}[args.do](args.work)
    return 0


if __name__ == "__main__":
    sys.exit(main())
