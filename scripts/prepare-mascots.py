"""Extract the supplied flat expression sheet. Requires pillow, numpy and scipy."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "artwork" / "mascot-expression-sheet.png"
OUTPUT = ROOT / "public" / "mascots"
BOXES = {
    "joyful": (25, 62, 309, 386),
    "curious": (340, 78, 535, 388),
    "puzzled": (606, 78, 810, 389),
    "reader": (75, 458, 281, 744),
    "scientist": (330, 458, 541, 747),
    "artist": (603, 457, 811, 746),
    "celebrating": (60, 816, 282, 1106),
    "helper": (337, 816, 566, 1107),
    "waving": (603, 816, 814, 1107),
}

def extract(image, box):
    crop = image.crop(box).convert("RGB")
    rgb = np.asarray(crop).astype(np.int16)
    # Identify the light, low-saturation paper connected to each crop edge.
    paper = (rgb.min(axis=2) > 175) & (rgb.max(axis=2) > 210) & (np.ptp(rgb, axis=2) < 65)
    seeds = np.zeros_like(paper)
    seeds[0, :] = paper[0, :]
    seeds[-1, :] = paper[-1, :]
    seeds[:, 0] = paper[:, 0]
    seeds[:, -1] = paper[:, -1]
    background = ndimage.binary_propagation(seeds, mask=paper)
    foreground = ~background
    labels, count = ndimage.label(foreground)
    sizes = np.bincount(labels.ravel())
    sizes[0] = 0
    if count:
        foreground = labels == sizes.argmax()
    alpha = Image.fromarray((foreground * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(0.45))
    crop.putalpha(alpha)
    bounds = alpha.getbbox()
    if bounds:
        crop = crop.crop(bounds)
    return crop

if __name__ == "__main__":
    OUTPUT.mkdir(parents=True, exist_ok=True)
    image = Image.open(SOURCE)
    for name, box in BOXES.items():
        result = extract(image, box)
        result.save(OUTPUT / f"{name}.webp", "WEBP", quality=94, method=6)
        print(name, result.size)
