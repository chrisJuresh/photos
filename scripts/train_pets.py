"""Fit what tells a pet from a pigeon, a leaf and a statue, for `photolib.pets`.

    python scripts/train_pets.py <work folder>

Needs `open_clip_torch` and `transformers`, which nothing else here does, 4.5 GB of model from
Hugging Face, and a GPU. The photographs stay on this computer.

Everything the detector takes for an animal is described by the network `photolib.pets` uses, and
is compared by a larger one that reads with the sentences of `WHAT`. A linear layer on the first
then learns what the second said, so only the first is needed afterwards. The work folder keeps
what both said, which is the slow part. Writes the weights there and changes neither database.
"""

from __future__ import annotations

import sqlite3
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from photolib import looks, pets
from photolib.config import load, substrate_path

TEACHER, SIDE = "hf-hub:timm/ViT-SO400M-14-SigLIP2-378", 378
BATCH = 16

WHAT = {
    "bird": ["a pet cockatiel", "a cockatiel with a yellow crest", "a blurry photo of a cockatiel", "a cockatiel seen from behind",
             "a grey and white cockatiel's feathers", "a pet parrot", "a budgie", "a lovebird", "a canary", "a pet bird in a cage"],
    "cat": ["a cat", "a pet cat", "a kitten", "a sleeping cat", "a cat's fur"],
    "dog": ["a dog", "a pet dog", "a puppy", "a dog on a lead", "a sleeping dog"],
    "small pet": ["a pet rabbit", "a hamster", "a guinea pig", "a gerbil", "a pet mouse"],
    "none": [
        "a pigeon", "a duck", "a duckling", "a goose", "a swan", "a seagull", "a crow", "a blackbird", "a robin", "a starling",
        "a small wild bird", "a bird flying in the sky", "a heron", "a penguin", "an owl", "a bird of prey", "a chicken", "a peacock",
        "a flamingo", "a squirrel", "a monkey", "a lemur", "a gorilla", "a meerkat", "a deer", "a horse", "a cow", "a sheep", "a goat",
        "a pig", "a camel", "a llama", "a lion", "a tiger", "a bear", "an elephant", "a kangaroo", "a hedgehog", "a fox", "a rat",
        "a seal", "a fish", "a turtle", "a lizard", "a frog", "a butterfly", "an insect", "a leaf", "a flower", "a plant", "a fruit",
        "a tree branch", "a person", "a person's hair", "a hand", "clothes", "a statue", "a toy", "a cartoon", "a painting", "a sign",
        "furniture", "a rock", "water", "food", "a building", "a machine", "a blurry background", "an object"],
}
assert (*pets.KINDS, "none") == tuple(WHAT)


def look(work: Path, finder=pets.load_finder) -> dict[str, np.ndarray]:
    """Everything taken for an animal: where, and what the two networks made of it."""
    kept = work / "animals.npz"
    if kept.is_file():
        return dict(np.load(kept))
    import open_clip
    import torch

    config = load()
    conn = sqlite3.connect(f"{config.catalog_db.as_uri()}?mode=ro", uri=True)
    todo = [row[0] for row in conn.execute(pets._WANTED.replace("?", "-1"))]
    conn.close()
    find, describe = finder(), pets.load_describer()
    teacher = open_clip.create_model_and_transforms(TEACHER, precision="fp16", device="cuda")[0].eval()
    read = open_clip.get_tokenizer(TEACHER)
    out: dict[str, list] = {"sha256": [], "box": [], "score": [], "vector": [], "what": []}
    started = said = time.perf_counter()
    with torch.inference_mode(), ThreadPoolExecutor(6) as pool:
        words = [word for words in WHAT.values() for word in words]
        text = teacher.encode_text(read([f"a photo of {word}" for word in words]).to("cuda"), normalize=True)
        for start in range(0, len(todo), BATCH):
            names = todo[start:start + BATCH]
            frames = pool.map(lambda name: looks._read(substrate_path(config.substrate_root, name)), names)
            found = [(name, one) for name, rgb in zip(names, frames) if rgb is not None for one in find(rgb)]
            if found:
                squares = np.stack([one.square for _, one in found])
                planes = torch.from_numpy(squares).cuda().permute(0, 3, 1, 2).half() / 127.5 - 1
                planes = torch.nn.functional.interpolate(planes, (SIDE, SIDE), mode="bilinear", antialias=True)
                seen = torch.cat([teacher.encode_image(part, normalize=True) for part in planes.split(16)])
                sums = (seen @ text.T).float() * teacher.logit_scale.exp().float()
                out["what"].append(sums.softmax(1).cpu().numpy())
                out["vector"].append(pets._unit(describe(squares) + describe(squares[:, :, ::-1])).astype(np.float16))
                out["sha256"] += [name for name, _ in found]
                out["box"] += [one.box for _, one in found]
                out["score"] += [one.score for _, one in found]
            if time.perf_counter() - said > 30:
                said = time.perf_counter()
                done = start + len(names)
                print(f"  {done:,}/{len(todo):,}, {(len(todo) - done) * (said - started) / done / 60:.0f} min left", flush=True)
    made = {name: np.concatenate(value) if name in ("what", "vector") else np.array(value) for name, value in out.items()}
    np.savez(kept, **made)
    return made


def fit(vectors: np.ndarray, wanted: np.ndarray):
    """The linear layer whose softmax is nearest what the teacher said."""
    import torch

    x, y = torch.tensor(vectors, dtype=torch.float32), torch.tensor(wanted, dtype=torch.float32)
    weight = torch.zeros(y.shape[1], x.shape[1], requires_grad=True)
    bias = torch.zeros(y.shape[1], requires_grad=True)
    steps = torch.optim.LBFGS([weight, bias], max_iter=300, line_search_fn="strong_wolfe")

    def loss():
        steps.zero_grad()
        off = -(y * torch.log_softmax(x @ weight.T + bias, 1)).sum(1).mean() + 1e-4 * (weight ** 2).sum()
        off.backward()
        return off

    steps.step(loss)
    return weight.detach(), bias.detach()


def main() -> None:
    import torch

    work = Path(sys.argv[1])
    work.mkdir(parents=True, exist_ok=True)
    seen = look(work)
    ends = np.cumsum([0, *map(len, WHAT.values())])
    wanted = np.stack([seen["what"][:, a:b].sum(1) for a, b in zip(ends, ends[1:])], axis=1)
    vectors = seen["vector"].astype(np.float32)
    # Neighbours in the library are often one moment, so a fifth of the photographs is held back by its name.
    held = np.array([int(name[:8], 16) % 5 == 0 for name in seen["sha256"]])
    weight, bias = fit(vectors[~held], wanted[~held])
    guess = torch.softmax(torch.tensor(vectors[held]) @ weight.T + bias, 1).numpy()
    pet, given = 1 - guess[:, -1] >= pets.PET, 1 - wanted[held][:, -1] >= 0.5
    print(f"{len(vectors):,} looked at; of {given.sum()} pets held back it keeps {pet[given].mean():.1%}, "
          f"and {given[pet].mean():.1%} of the {pet.sum()} it keeps are; "
          f"{(guess[given, :-1].argmax(1) == wanted[held][given, :-1].argmax(1)).mean():.1%} are the same kind")
    weight, bias = fit(vectors, wanted)
    torch.save({"weight": weight, "bias": bias}, work / pets.KINDS_FILE)
    print(f"wrote {work / pets.KINDS_FILE}")


if __name__ == "__main__":
    main()
