"""Score the library for the sliders behind Best photos, and fit what scores new photographs.

    python scripts/train_style.py <work folder>            # test only
    python scripts/train_style.py <work folder> --write    # and write the weights and the scores

Needs `open_clip_torch` and `transformers` 5.2 or later, which nothing else here does, about 10 GB
of models from Hugging Face, and a GPU. The photographs stay on this computer.

Each style is how much nearer a photograph is to photographers' descriptions of it than to `PLAIN`
ones, as two models see it, averaged. `quality` is what Q-ReAlign Mini makes of its aesthetics.
The work folder keeps what each model says, which is the slow part, and every part of it resumes.
Writes the weights and `styles.npz` to the work folder and changes neither database.
"""

from __future__ import annotations

import functools
import sqlite3
import sys
import zlib
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from photolib import best, looks, mix, style
from photolib.config import load, substrate_path

MODELS = {"pe": "hf-hub:timm/PE-Core-L-14-336", "sig": "hf-hub:timm/ViT-SO400M-14-SigLIP2-378"}
SIDES = {"pe": 336, "sig": 378}
JUDGE = "q-future/Q-ReAlign-Mini-0.8B"
QUESTION = "How would you rate the aesthetics of this image?"
ANSWER = "The aesthetics of the image is"
LEVELS = {"excellent": 1, "good": 0.75, "fair": 0.5, "poor": 0.25, "bad": 0}

STYLES = {
    "moody": [
        "moody low-key photography, dark shadows and a brooding atmosphere",
        "a dark, atmospheric, sombre photograph",
        "a photograph with deep blacks and subdued light"],
    "airy": [
        "bright and airy high-key photography",
        "a light, fresh, delicate photograph full of soft white light",
        "a high-key photograph with pale tones"],
    "dramatic": [
        "dramatic light, shafts of sunlight and strong shadows",
        "chiaroscuro photography with intense contrast between light and dark",
        "a photograph of spectacular, dramatic light"],
    "golden": [
        "golden hour photography, warm glowing sunlight",
        "a photograph bathed in warm golden light at sunset",
        "warm backlight and long shadows late in the day"],
    "cinematic": [
        "a cinematic film still from an arthouse movie",
        "cinematic photography, like a frame from a film, with atmosphere and narrative",
        "a movie scene shot by a master cinematographer"],
    "dreamy": [
        "dreamy ethereal photography with soft focus and haze",
        "a soft, romantic, misty, otherworldly photograph",
        "an ethereal photograph with glowing blurred light"],
    "serene": [
        "a calm, serene, tranquil photograph",
        "peaceful, meditative photography of stillness",
        "a quiet and contemplative scene"],
    "solitude": [
        "a lone figure, solitude and melancholy",
        "a lonely, wistful, melancholic photograph",
        "a photograph about isolation and emptiness"],
    "gritty": [
        "gritty urban photography, decay, rust and concrete",
        "a raw, rough, industrial photograph",
        "weathered, derelict, abandoned places in photography"],
    "minimal": [
        "minimalist photography, one small subject in a vast empty space",
        "a minimalist fine art photograph with a lot of negative space",
        "a simple, sparse, uncluttered composition"],
    "abstract": [
        "abstract photography of shapes, texture and colour",
        "an abstract fine art photograph where the subject cannot be recognised",
        "a photograph of pure pattern, form and texture"],
    "graphic": [
        "geometric photography with bold lines, symmetry and repetition",
        "a graphic composition of strong lines, shapes and patterns",
        "a precise symmetrical photograph with leading lines"],
    "street": [
        "candid street photography, a decisive moment",
        "classic street photography of strangers in the city",
        "an unposed moment of everyday life caught on the street"],
    "story": [
        "documentary photojournalism that tells a human story",
        "an award-winning press photograph full of narrative",
        "a photo essay picture of people at work and in their community"],
    "portrait": [
        "an expressive editorial portrait",
        "an intimate portrait photograph full of character",
        "a portrait by a master portrait photographer"],
    "epic": [
        "epic landscape photography, vast and majestic",
        "a sweeping, sublime view of nature on a grand scale",
        "an award-winning landscape photograph"],
    "intimate": [
        "an intimate close-up of a small detail with shallow depth of field",
        "fine art macro photography",
        "a delicate still life of a small, quiet detail"],
    "neon": [
        "neon-lit night photography, cyberpunk city lights",
        "glowing neon colours at night",
        "a night photograph with vivid coloured lights and reflections"],
    "energy": [
        "dynamic action photography full of motion and energy",
        "motion blur, speed and movement in a photograph",
        "an explosive, energetic moment frozen in time"],
    "surreal": [
        "surreal photography, strange and dreamlike",
        "a surreal, uncanny photograph that plays tricks on the eye",
        "a bizarre and unexpected visual illusion in a photograph"],
    "playful": [
        "a humorous, playful, witty photograph",
        "a quirky and whimsical picture that makes you smile",
        "a funny visual coincidence in a photograph"],
}
PLAIN = [
    "a photo", "a photograph", "an ordinary photograph", "a snapshot", "a casual phone photo",
    "a picture of something", "a typical holiday photo", "a random picture"]
PART, BATCH, WORKERS, FOLDS = 512, 32, 6, 5
RIDGE = 0.1  # the size of the weights, against each hundredth of the library


def picture(sha256: str):
    from PIL import Image

    image = Image.open(substrate_path(load().substrate_root, sha256)).convert("RGB")
    image = image.reduce(2) if min(image.size) > 900 else image
    return Image.fromarray(np.ascontiguousarray(best.unframed(np.asarray(image))))


def squares(names: list[str]) -> list[np.ndarray]:
    pictures = [picture(name) for name in names]
    return [np.stack([np.asarray(image.resize((side, side), 3 if key == "sig" else 2)) for image in pictures])
            for key, side in SIDES.items()]


def measured(names: list[str]) -> np.ndarray:
    root = load().substrate_root
    return np.array([style.measure(looks._read(substrate_path(root, name))) for name in names], "f4")


@functools.cache
def asker():
    """What puts photographs to Q-ReAlign, the question it is asked, and its words for each level."""
    from transformers import AutoProcessor
    processor = AutoProcessor.from_pretrained(JUDGE)
    processor.tokenizer.padding_side = "left"
    asked = [{"role": "user", "content": [{"type": "image"}, {"type": "text", "text": QUESTION}]}]
    return (processor, processor.apply_chat_template(asked, add_generation_prompt=True) + ANSWER,
            [processor.tokenizer(" " + word, add_special_tokens=False).input_ids[0] for word in LEVELS])


def questions(names: list[str]) -> dict[str, np.ndarray]:
    processor, text, _ = asker()
    shown = []
    for image in map(picture, names):
        shrink = (448 * 448 / (image.width * image.height)) ** 0.5
        shown.append(image.resize([max(32, round(side * shrink / 32) * 32) for side in image.size], 3))
    return dict(processor(text=[text] * len(shown), images=shown, return_tensors="np", padding=True))


def alone() -> None:
    """One thread to a process, or they spend their time waiting for each other."""
    import cv2
    import torch
    cv2.setNumThreads(1)
    torch.set_num_threads(1)


def by_parts(folder: Path, names: list[str], read, answer) -> dict[str, np.ndarray]:
    """`answer(read(some names))` for all of them, each `PART` kept as a file. Only `read` runs
    in other processes."""
    folder.mkdir(parents=True, exist_ok=True)
    parts = {folder / f"{start:05d}.npz": names[start:start + PART] for start in range(0, len(names), PART)}
    todo = [file for file in parts if not file.is_file()]
    if todo:
        with ProcessPoolExecutor(WORKERS, initializer=alone) as pool:
            for file in todo:
                batches = [parts[file][at:at + BATCH] for at in range(0, len(parts[file]), BATCH)]
                said = [answer(got) for got in pool.map(read, batches)]
                np.savez(file, **{key: np.concatenate([part[key] for part in said]) for key in said[0]})
                print(f"{file.parent.name}/{file.name} of {len(names):,}", flush=True)
    done = [np.load(file) for file in parts]
    return {key: np.concatenate([part[key] for part in done]).astype("f4") for key in done[0].files}


@functools.cache
def seers():
    import open_clip
    import torch
    out = {}
    for key, name in MODELS.items():
        model, _, prepare = open_clip.create_model_and_transforms(name, precision="fp16", device="cuda")
        norm = next(step for step in prepare.transforms if type(step).__name__ == "Normalize")
        out[key] = (model.visual.eval(), *(torch.tensor(v).view(1, 3, 1, 1).cuda() for v in (norm.mean, norm.std)))
    return out


def match(batch: list[np.ndarray]) -> dict[str, np.ndarray]:
    """What both models see in a batch of photographs."""
    import torch
    said = {}
    with torch.inference_mode():
        for shown, (key, (see, mean, std)) in zip(batch, seers().items()):
            pixels = torch.from_numpy(shown).cuda().permute(0, 3, 1, 2).float() / 255
            out = see(((pixels - mean) / std).half())
            out = out[0] if isinstance(out, tuple) else out
            said[key] = torch.nn.functional.normalize(out.float(), dim=-1).cpu().numpy().astype("f2")
    return said


@functools.cache
def judge():
    import torch
    from transformers import AutoModelForImageTextToText
    return AutoModelForImageTextToText.from_pretrained(JUDGE, dtype=torch.bfloat16).cuda().eval()


def mark(asked: dict[str, np.ndarray]) -> dict[str, np.ndarray]:
    """Q-ReAlign's mark out of 1: how likely each level is to be its next word."""
    import torch
    with torch.inference_mode():
        said = judge()(**{key: torch.from_numpy(value).cuda() for key, value in asked.items()}, logits_to_keep=1)
        likely = said.logits[:, -1, asker()[2]].float().softmax(-1).cpu().numpy()
    return {"mark": likely @ np.array(list(LEVELS.values()), "f4")}


def words(work: Path, key: str) -> dict[str, np.ndarray]:
    """The descriptions, as the model that will be shown the photographs reads them."""
    file = work / f"words-{key}.npz"
    if not file.is_file():
        import open_clip
        import torch
        model = open_clip.create_model_and_transforms(MODELS[key])[0].eval()
        read = open_clip.get_tokenizer(MODELS[key])
        with torch.inference_mode():
            np.savez(file, **{name: torch.nn.functional.normalize(model.encode_text(read(said)), dim=-1).numpy()
                              for name, said in {**STYLES, "plain": PLAIN}.items()})
    return dict(np.load(file))


def even(values: np.ndarray) -> np.ndarray:
    return (values - values.mean(0)) / values.std(0)


def everything(work: Path) -> dict:
    """Every photograph, what the two views of it are, and what each slider should say of it."""
    config = load()
    seen = np.load(work / f"seen-{best.VERSION}.npz")  # `train_best.py` makes it
    names = [str(name) for name in seen["names"]]
    catalog = sqlite3.connect(config.catalog_db.as_uri() + "?mode=ro", uri=True)
    vectors = dict(catalog.execute("SELECT sha256, vector FROM fingerprint WHERE model = ? AND version = ?",
                                   (looks.MODEL, looks.MODEL_VERSION)))
    taken = dict(catalog.execute("SELECT sha256, substr(taken_at, 1, 10) FROM file"))
    vector = np.stack([np.frombuffer(vectors[name], "<f4") for name in names])
    days = [taken[name] for name in names]

    sees = by_parts(work / "pictures", names, squares, match)
    said = {name: 0 for name in STYLES}
    for key in MODELS:
        read = words(work, key)
        plain = even(sees[key] @ read["plain"].mean(0))
        for name in STYLES:
            said[name] = said[name] + even(even(sees[key] @ read[name].mean(0)) - plain / 2)
    said["quality"] = by_parts(work / "judged", names, questions, mark)["mark"]
    return {"names": names, "days": days, "vector": vector, "seen": seen["seen"].astype("f4"),
            "teacher": np.stack([even(said[name]) for name in style.LEARNED], axis=1),
            "measured": by_parts(work / "measured", names, measured, lambda rows: {"m": rows})["m"],
            "alone": style.unlike(vector, days, vector, np.array(days, dtype=object))}


def fit(d: dict, use: np.ndarray) -> dict[str, np.ndarray]:
    """A weighted sum of the two views for each style, by ridge regression."""
    parts = {}
    for key in ("seen", "vector"):
        parts[key] = d[key][use].mean(0), (d[key][use].std(0) + 1e-3) * np.sqrt(d[key].shape[1])
    x = np.concatenate([(d[key][use] - mean) / scale for key, (mean, scale) in parts.items()], axis=1).astype("f8")
    middle = d["teacher"][use].mean(0)
    weights = np.linalg.solve(x.T @ x + RIDGE * len(x) / 100 * np.eye(x.shape[1]), x.T @ (d["teacher"][use] - middle))
    seen, vector = np.split(weights, [d["seen"].shape[1]])
    seen, vector = seen / parts["seen"][1][:, None], vector / parts["vector"][1][:, None]
    return {"seen": seen, "vector": vector, "bias": middle - parts["seen"][0] @ seen - parts["vector"][0] @ vector}


def main() -> None:
    import torch

    work = Path(sys.argv[1])
    torch.set_num_threads(WORKERS)
    d = everything(work)
    names, teacher = d["names"], d["teacher"]
    # Held out by day: a day's photographs are too alike to test on when others of it were shown.
    fold = np.array([zlib.crc32((day or name).encode()) % FOLDS for day, name in zip(d["days"], names)])
    guess = np.zeros_like(teacher)
    for hold in range(FOLDS):
        w = fit(d, fold != hold)
        guess[fold == hold] = d["seen"][fold == hold] @ w["seen"] + d["vector"][fold == hold] @ w["vector"] + w["bias"]
    agree = [np.corrcoef(guess[:, i], teacher[:, i])[0, 1] for i in range(teacher.shape[1])]
    print(f"{len(names):,} photographs. How closely new ones will follow the models, 1 being exactly:")
    print("  " + ", ".join(f"{name} {value:.2f}" for name, value in sorted(zip(style.LEARNED, agree), key=lambda a: -a[1])))
    if "--write" in sys.argv:
        weights = fit(d, np.ones(len(names), bool))
        # The sum plays safe, so its scores bunch up. This spreads them as the models' own are.
        spread = 1 / (d["seen"] @ weights["seen"] + d["vector"] @ weights["vector"]).std(0)
        weights = {key: value * spread for key, value in weights.items()}
        plain = np.c_[d["measured"], d["alone"]]
        weights |= {"mean": plain.mean(0), "spread": plain.std(0)}
        torch.save({key: torch.tensor(value, dtype=torch.float32) for key, value in weights.items()}, work / style.MODEL_FILE)
        table = dict(zip((*style.LEARNED, *style.MEASURED, "unusual"), np.c_[teacher, even(plain)].T))
        np.savez(work / "styles.npz", names=names, scores=style.squash(np.stack([table[c] for c in mix.COLUMNS], axis=1)))
        print(f"wrote {work / style.MODEL_FILE} and {work / 'styles.npz'}")


if __name__ == "__main__":
    main()
