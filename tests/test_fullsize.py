"""Developing a RAW to look as the camera's preview of it does: `photolib.fullsize.fit`."""

import numpy as np
from import_media import picture

from photolib import fullsize


def bent(image: np.ndarray, by: float) -> np.ndarray:
    """What a lens does to `image`, which is `by` of the way out at a corner."""
    import cv2

    height, width = image.shape[:2]
    down, right = np.mgrid[0:height, 0:width].astype(np.float32)
    x, y = right - width / 2, down - height / 2
    turn = 1 + by * (x**2 + y**2) / (width**2 + height**2) * 4
    return cv2.remap(image, x * turn + width / 2, y * turn + height / 2, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)


def scene() -> np.ndarray:
    image = np.asarray(picture(3, size=(1600, 1200))).copy()
    rng = np.random.default_rng(1)
    for x, y, w, h in rng.integers((0, 0, 8, 8), (1560, 1160, 60, 60), (900, 4)):
        image[y : y + h, x : x + w] = rng.integers(0, 256, 3)
    return image


def test_a_raw_ends_with_the_shape_and_the_colours_of_the_preview():
    straight = scene()
    raw = (bent(straight, 0.02) * 0.7).astype(np.uint16) * 257  # and darker
    preview = straight[::2, ::2]
    before = np.abs(raw // 257 - straight.astype(int))[50:-50, 50:-50].mean()
    fitted = fullsize.fit(raw, preview)
    assert fitted.shape == straight.shape
    assert np.abs(fitted.astype(int) - straight)[50:-50, 50:-50].mean() < before / 3


def test_one_that_does_not_line_up_is_left_to_the_preview():
    flat = np.full((600, 800, 3), 90, np.uint8)
    assert fullsize.fit(flat * np.uint16(257), flat[::2, ::2]) is None
    noise = np.random.default_rng(2).integers(0, 256, (2, 600, 800, 3)).astype(np.uint8)
    assert fullsize.fit(noise[0] * np.uint16(257), noise[1]) is None


def test_the_colours_are_the_previews_where_no_curve_would_give_them():
    straight = scene()
    grey = np.repeat(straight.mean(2, keepdims=True), 3, 2)  # as another camera might see it
    fitted = fullsize.fit((straight * 0.4 + grey * 0.6).astype(np.uint16) * 257, straight[::2, ::2])
    colour = lambda image: image[..., 0].astype(int) - image[..., 2]
    assert np.abs(colour(fitted) - colour(straight))[50:-50, 50:-50].mean() < 8
