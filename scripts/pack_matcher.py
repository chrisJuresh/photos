"""Make `photolib_match_1.pth`, which `photolib.matches` compares photographs with, from ELViS's files.

    python scripts/pack_matcher.py <dinov3_elvis_gld.pt> <dinov3_detector.pt>

Both are published by the authors of ELViS (github.com/pavelsuma/ELViS, Apache 2.0). Nothing is
trained here: the weights are renamed, and what is not used is left out. They are read without
running anything that is in them. Writes beside the other weights, and never over a file.
"""

from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import torch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from photolib import matches, taste

PARTS = {"remap_local": "remap", "matcher.f": "vote", "matcher.dust_bin_mlp": "bin"}


def read(path: Path) -> dict[str, torch.Tensor]:
    """The weights in one of their files, which also holds a few numbers from numpy."""
    numbers = [np._core.multiarray.scalar, np.dtype, *{type(np.dtype(kind)) for kind in ("f4", "f8", "i4", "i8")}]
    named = [(numbers[0], "numpy.core.multiarray.scalar"), *numbers]
    with torch.serialization.safe_globals(named):
        return torch.load(path, map_location="cpu", weights_only=True)["state"]


def pack(elvis: dict[str, torch.Tensor], detector: dict[str, torch.Tensor]) -> dict[str, torch.Tensor]:
    out = {
        new + name[len(old):]: value.clone()
        for old, new in PARTS.items() for name, value in elvis.items() if name.startswith(old + ".")}
    out["corner"], out["reach"] = elvis["matcher.dust_bin"].clone(), elvis["matcher.temp"].clone()
    for name, value in detector.items():
        if "num_batches" not in name:  # its convolutions look at one part at a time, so they are plain layers
            out[f"detector.{name}"] = (value.reshape(value.shape[:2]) if value.ndim == 4 else value).clone()
    return out


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print(__doc__)
        return 2
    target = taste.model_file().with_name(matches.HEAD_FILE)
    if target.exists():
        print(f"{target} is there already")
        return 1
    torch.save(pack(*(read(Path(name)) for name in argv)), target)
    print(f"wrote {target}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
