"""The sliders behind Best photos: what each is called, and a mix of them as one number.

A mix is `name:value` pairs, a value being how much that style counts, from -100 (less of it) to
100 (more). A slider that is not in it stands where it starts, so an empty mix is Best photos as
`photolib.best` scores it. `photolib.style` works out the scores, each with a mean of 0 and a
spread of 1 across the library, so that a slider moves the order as far as any other.
"""

from __future__ import annotations

import re
from typing import NamedTuple

LIMIT = 100
_PAIR = re.compile(r"^([a-z]{1,16}):(-?[0-9]{1,3})\Z")


class Slider(NamedTuple):
    name: str  # its column in `style`; `insta` is `best`'s score
    label: str
    about: str
    style: bool = True  # one to pick by lot
    start: int = 0


GROUPS: tuple[tuple[str, tuple[Slider, ...]], ...] = (
    ("What makes it good", (
        Slider("insta", "Your Instagram", "Like what you have posted. To the left: unlike it.", False, start=100),
        Slider("quality", "Professional eye", "What photographers rate highly, whatever it is of.", False),
        Slider("unusual", "Unexpected", "Unlike most of the library.", False),
    )),
    ("Mood", (
        Slider("moody", "Moody", "Low-key: deep shadows and a brooding atmosphere."),
        Slider("airy", "Bright and airy", "High-key: light, fresh and delicate."),
        Slider("dramatic", "Dramatic light", "Shafts of light and strong shadow."),
        Slider("golden", "Golden hour", "Low, warm sun and long shadows."),
        Slider("cinematic", "Cinematic", "Like a frame from a film."),
        Slider("dreamy", "Dreamy", "Soft, hazy and glowing."),
        Slider("serene", "Serene", "Calm, quiet and still."),
        Slider("solitude", "Solitude", "Lonely, wistful, empty."),
        Slider("gritty", "Gritty", "Raw, weathered and industrial."),
    )),
    ("Genre", (
        Slider("minimal", "Minimalist", "One small thing in a lot of space."),
        Slider("abstract", "Abstract", "Shape, pattern and texture over subject."),
        Slider("graphic", "Geometric", "Bold lines, symmetry and repetition."),
        Slider("street", "Street", "Candid moments in the city."),
        Slider("story", "Documentary", "Tells a story about people and places."),
        Slider("portrait", "Portrait", "Expressive pictures of people."),
        Slider("epic", "Grand landscape", "Nature on a vast scale."),
        Slider("intimate", "Close detail", "Small things, close up, with a soft background."),
        Slider("neon", "Neon night", "Coloured light after dark."),
        Slider("energy", "Movement", "Speed, action and motion blur."),
        Slider("surreal", "Surreal", "Strange, uncanny, tricks of the eye."),
        Slider("playful", "Playful", "Quirky, witty and odd."),
    )),
    ("Light and colour", (
        Slider("light", "Brightness", "Dark to the left, bright to the right."),
        Slider("contrast", "Contrast", "Flat to the left, punchy to the right."),
        Slider("colour", "Colour", "Black and white to the left, vivid to the right."),
        Slider("warm", "Warmth", "Cool to the left, warm to the right."),
    )),
    ("Composition", (
        Slider("space", "Empty space", "Busy to the left, spare to the right."),
        Slider("symmetry", "Symmetry", "The halves mirror each other."),
    )),
)
SLIDERS = {slider.name: slider for _, group in GROUPS for slider in group}
COLUMNS = tuple(name for name in SLIDERS if name != "insta")  # `style`'s

# A style is as strong in a black or blurred frame as in a good photograph, so in any mix one that
# `quality` puts below the middle loses by how far below, unless it is what was asked for.
FLOOR = "min(s.quality, 0)"

# `best`'s scores have a spread of their own. This puts them on the others' scale.
INSTA_MEAN, INSTA_SPREAD = 0.135, 1.144


def parse(values: list[str]) -> tuple[tuple[str, int], ...] | None:
    """The sliders that have been moved, in a fixed order; None if it is not a mix."""
    moved: dict[str, int] = {}
    for part in (part for value in values for part in value.split(",") if part):
        found = _PAIR.match(part)
        slider = found and SLIDERS.get(found[1])
        if not slider or found[1] in moved or abs(int(found[2])) > LIMIT:
            return None
        moved[found[1]] = int(found[2])
    return tuple(sorted((name, value) for name, value in moved.items() if value != SLIDERS[name].start))


def score(moved: tuple[tuple[str, int], ...]) -> str:
    """The mix as SQL over the file `f`, NULL where a photograph has no scores. The numbers are
    `parse`'s whole ones and the names are this module's, so nothing in it is the client's text."""
    counts = {name: slider.start for name, slider in SLIDERS.items()} | dict(moved)
    insta = f"(b.score - {INSTA_MEAN}) / {INSTA_SPREAD}"
    terms = [f"{value / LIMIT} * {insta if name == 'insta' else 's.' + name}" for name, value in counts.items() if value]
    if counts["quality"] >= 0:
        terms.append(FLOOR)
    return (f"(SELECT round({' + '.join(terms) or '0'}, 6) FROM best AS b JOIN style AS s ON s.sha256 = b.sha256"
            " WHERE b.sha256 = f.sha256)")


def offered() -> list[dict]:
    """The sliders as `/api/facets` serves them."""
    return [{"title": title, "sliders": [
        {"name": s.name, "label": s.label, "about": s.about, "start": s.start, "style": s.style}
        for s in group]} for title, group in GROUPS]
