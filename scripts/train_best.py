"""Fit `photolib.best` to what the owner has liked, and test it on what it was not shown.

    python scripts/train_best.py <work folder>            # test only
    python scripts/train_best.py <work folder> --write    # and write the weights

Reads the catalog and `labels.sqlite3` and changes neither. The work folder keeps what the network
sees in every photograph, which is the slow part (one to two minutes with the GPU free).

`photo_liked` holds what the owner put on Instagram: every file of each posted photograph, and of
each story. `photo_rating` holds agents' marks out of ten for how well a photograph fits the feed, and
may be empty. `scripts/liked_photos.py` fills both.
A photograph that was never posted is unknown, not bad: the fit only asks that a liked one rank
above others of its year and above others of its subject, and that marks given in one sitting keep
their order. Two things are held where `taste` had them: photographs of people against the rest,
because the feed is nearly all places, and edited files against their originals.
"""

from __future__ import annotations

import sqlite3
import sys
import zlib
from pathlib import Path

import numpy as np
import torch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from photolib import best, looks, taste, verdicts
from photolib.config import load

WEIGHT = {"post": 1.0, "story": 0.5, "story-unsaved": 0.05}  # unsaved while the owner still saved the good ones
RATED, SPREAD, HELD = 0.5, 0.0005, 1.0  # the marks, the size of the weights, people and edits
EDITED = ("lightroom", "snapseed", "edited", "-edit", "vsco", "\\pictures\\instagram\\")
FOLDS = 5
softplus = torch.nn.functional.softplus


def everything(work: Path) -> dict:
    config = load()
    catalog = sqlite3.connect(config.catalog_db.as_uri() + "?mode=ro", uri=True)
    vectors = dict(catalog.execute("SELECT sha256, vector FROM fingerprint WHERE model = ? AND version = ?", (looks.MODEL, looks.MODEL_VERSION)))
    tiles = {row[0] for row in catalog.execute("SELECT rep_sha256 FROM photo")}
    cache = work / f"seen-{best.VERSION}.npz"
    if not cache.is_file():
        parts = list(best.features(sorted(tiles & vectors.keys()), config.substrate_root, best.load_seer()))
        np.savez(cache, names=[n for names, _ in parts for n in names], seen=np.concatenate([s for _, s in parts]))
    stored = np.load(cache)
    names = [str(n) for n in stored["names"]]
    taken = dict(catalog.execute("SELECT sha256, taken_at FROM file"))
    people = dict(catalog.execute("SELECT sha256, subjects FROM people"))
    edited = {sha for sha, path in catalog.execute("SELECT sha256, path FROM origin") if any(w in path.lower() for w in EDITED)}
    said = verdicts.path(config)
    labels = sqlite3.connect(said.as_uri() + "?mode=ro" if said.is_file() else ":memory:", uri=True)
    at = {name: i for i, name in enumerate(names)}
    liked: dict[tuple, list[int]] = {}
    labels.execute("ATTACH ':memory:' AS none")  # for a library where nobody has said anything
    labels.execute("CREATE TABLE none.photo_liked (sha256, source, item)")
    labels.execute("CREATE TABLE none.photo_rating (sha256, score, sitting)")
    for sha, source, item in labels.execute("SELECT sha256, source, item FROM photo_liked ORDER BY source, item, sha256"):
        if sha in at:
            liked.setdefault((source, item), []).append(at[sha])
    sittings: dict[str, list] = {}
    for sha, score, sitting in labels.execute("SELECT sha256, score, sitting FROM photo_rating ORDER BY sitting, sha256"):
        if sha in at:
            sittings.setdefault(sitting, []).append((at[sha], score))
    return {
        "names": names, "seen": stored["seen"].astype("f4"), "liked": liked, "sittings": sittings,
        "vector": np.stack([np.frombuffer(vectors[n], "<f4") for n in names]),
        "day": np.array([(taken[n] or "")[:10] for n in names]),
        "people": np.array([(people.get(n) or 0) > 0 for n in names]),
        "edited": np.array([n in edited for n in names]),
    }


class Fit:
    def __init__(self, d: dict) -> None:
        self.d = d
        self.year = np.array([day[:4] for day in d["day"]])
        self.known = np.array(sorted({i for files in d["liked"].values() for i in files}))
        near = (d["vector"] @ d["vector"][self.known].T).max(axis=1) > 0.9  # another shot of a liked one
        self.unknown = np.flatnonzero(~near & ~d["edited"])
        self.mean, self.scale, columns = {}, {}, []
        for part in ("seen", "vector"):
            values = d[part][self.unknown]
            self.mean[part] = values.mean(0)
            self.scale[part] = (values.std(0) + 1e-3) * np.sqrt(values.shape[1])
            columns.append((d[part] - self.mean[part]) / self.scale[part])
        last = taste.network().classifier[-1]
        cover, bias = last.weight[-1].detach().numpy(), last.bias[-1].item()
        raw = d["seen"] @ cover + bias
        self.cover, self.cover_mean, self.cover_scale = cover, raw[self.unknown].mean() - bias, raw[self.unknown].std()
        self.x = np.c_[tuple(columns)].astype("f4")
        self.start = ((raw - bias - self.cover_mean) / self.cover_scale).astype("f4")
        self.alike = {i: self.unknown[np.argsort(-(d["vector"][self.unknown] @ d["vector"][i]))[:300]] for i in self.known}
        # Held out by outing: a day's photographs are too alike to test on when others of it were shown.
        self.fold = np.array([zlib.crc32(day.encode()) % FOLDS for day in d["day"]])

    def peers(self, i: int) -> np.ndarray:
        same = self.unknown[self.year[self.unknown] == self.year[i]]
        return same if len(same) >= 100 else self.unknown

    def original(self, files: list[int]) -> int:
        return next((i for i in files if not self.d["edited"][i]), files[0])

    def fit(self, hold: int = -1) -> tuple[np.ndarray, np.ndarray, float]:
        """Scores, and what makes them: weights on `x`, and on the cover score."""
        rng, d = np.random.default_rng(0), self.d
        liked = [(i, WEIGHT[source] / len(files)) for (source, _), files in d["liked"].items()
                 for i in files if self.fold[i] != hold]
        above = np.array([i for i, _ in liked])
        weight = torch.tensor([w for _, w in liked], dtype=torch.float32)
        weight /= weight.sum()
        below = np.stack([np.r_[rng.choice(self.alike[i], 48), rng.choice(self.peers(i), 48)] for i in above])
        better, worse, by = [], [], []
        for marks in d["sittings"].values():
            index = np.array([i for i, _ in marks if self.fold[i] != hold])
            score = np.array([s for i, s in marks if self.fold[i] != hold])
            one, other = rng.integers(0, len(index), (2, 6000))
            keep = score[one] - score[other] >= 1
            better.append(index[one[keep]]), worse.append(index[other[keep]]), by.append((score[one] - score[other])[keep])
        better, worse = (np.concatenate([np.empty(0, int), *some]) for some in (better, worse))
        by = np.concatenate([np.empty(0), *by])  # nothing, where no agent marked anything
        by = torch.tensor(by / max(by.sum(), 1), dtype=torch.float32)
        pairs = [(i, self.original(files)) for files in d["liked"].values() for i in files
                 if d["edited"][i] and not d["edited"][self.original(files)]]
        people = self.unknown[d["people"][self.unknown]], self.unknown[~d["people"][self.unknown]]
        held = []
        if len(people[0]) and len(people[1]):
            held.append(tuple(of[people[0]].mean(0) - of[people[1]].mean(0) for of in (self.x, self.start)))
        if pairs:
            held.append(tuple(np.mean([of[a] - of[b] for a, b in pairs], 0) for of in (self.x, self.start)))
        held = [(torch.tensor(gap), float(was)) for gap, was in held]
        x, start = torch.tensor(self.x), torch.tensor(self.start)
        a, g = torch.zeros(x.shape[1], requires_grad=True), torch.ones(1, requires_grad=True)
        xa, xb, xc, xd = x[above], x[torch.tensor(below)], x[better], x[worse]
        optimiser = torch.optim.LBFGS([a, g], lr=1, max_iter=150, line_search_fn="strong_wolfe")

        def loss():
            optimiser.zero_grad()
            total = (weight * softplus((xb @ a + g * start[below]) - (xa @ a + g * start[above])[:, None]).mean(1)).sum()
            total = total + RATED * (by * softplus((xd @ a + g * start[worse]) - (xc @ a + g * start[better]))).sum()
            total = total + SPREAD * (a**2).sum() + sum(HELD * (gap @ a + (g[0] - 1) * was) ** 2 for gap, was in held)
            total.backward()
            return total

        optimiser.step(loss)
        a, g = a.detach().numpy(), float(g.detach())
        return self.x @ a + g * self.start, a, g

    def weights(self, a: np.ndarray, g: float) -> dict[str, torch.Tensor]:
        """The same score over the raw numbers, for `best.score`."""
        split = len(self.mean["seen"])
        seen, vector = a[:split] / self.scale["seen"], a[split:] / self.scale["vector"]
        bias = -(self.mean["seen"] @ seen) - (self.mean["vector"] @ vector) - g * self.cover_mean / self.cover_scale
        return {"seen": torch.tensor(seen + g * self.cover / self.cover_scale, dtype=torch.float32),
                "vector": torch.tensor(vector, dtype=torch.float32), "bias": torch.tensor(bias, dtype=torch.float32)}

    def report(self, name: str, scores: list[np.ndarray]) -> None:
        for source in WEIGHT:
            ranks = [(scores[self.fold[i]][self.peers(i)] < scores[self.fold[i]][i]).mean()
                     for (kind, _), files in self.d["liked"].items() if kind == source for i in [self.original(files)]]
            if ranks:
                ranks = np.array(ranks)
                print(f"{name:8} {source:14} n {len(ranks):4}  above {ranks.mean():.1%} of its year, "
                      f"in the top tenth {(ranks > .9).mean():.0%}, top quarter {(ranks > .75).mean():.0%}, bottom quarter {(ranks < .25).mean():.0%}")


def main() -> None:
    work = Path(sys.argv[1])
    work.mkdir(parents=True, exist_ok=True)
    torch.set_num_threads(6)
    d = everything(work)
    if not d["liked"]:
        raise SystemExit(f"nothing is liked yet: see scripts/liked_photos.py. {work} has what the styles need")
    fit = Fit(d)
    print(f"{len(fit.d['names']):,} photographs, {len(fit.known)} liked files, {len(fit.unknown):,} unknown")
    fit.report("covers", [fit.start] * FOLDS)
    fit.report("held out", [fit.fit(fold)[0] for fold in range(FOLDS)])
    if "--write" in sys.argv:
        scores, a, g = fit.fit()
        weights = fit.weights(a, g)
        again = best.score(fit.d["seen"], fit.d["vector"], {k: v.numpy() for k, v in weights.items()})
        assert np.abs(again - scores).max() < 0.01, "the weights do not say what the fit said"
        torch.save(weights, work / best.MODEL_FILE)
        cuts = np.quantile(again, [0.9, 0.75, 0.25])
        print(f"wrote {work / best.MODEL_FILE}; for browse.py: {' / '.join(f'{cut:.3f}' for cut in cuts)}")


if __name__ == "__main__":
    main()
