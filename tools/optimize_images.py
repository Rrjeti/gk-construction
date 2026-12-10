#!/usr/bin/env python3
"""
G.K Construction — image optimizer
----------------------------------
1. Generate each image in Gemini using IMAGE-PROMPTS.md
2. Save the downloads into  images/source/  using the exact names below
   (any of .png .jpg .jpeg .webp works), e.g.  images/source/hero.png
3. Run from the project folder:

       pip install pillow
       python3 tools/optimize_images.py

The script center-crops every image to the right shape, resizes it, and writes
fast-loading .webp files (a large + a small version) into images/.
The website picks them up automatically: no HTML changes needed.
"""
from pathlib import Path
import sys

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is missing. Run:  pip install pillow")

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "images" / "source"
OUT = ROOT / "images"

# name: (large width, large height, [extra smaller widths])
SPECS = {
    "hero":               (1400, 1050, [600, 800]),
    "about":              (1400, 1050, [600, 800]),
    "service-flooring":   (1920, 1080, [640, 960, 1280]),
    "service-painting":   (1920, 1080, [640, 960, 1280]),
    "service-bathroom":   (1920, 1080, [640, 960, 1280]),
    "service-tile":       (1920, 1080, [640, 960, 1280]),
    "service-roofing":    (1920, 1080, [640, 960, 1280]),
    "service-drywall":    (1920, 1080, [640, 960, 1280]),
    "cta-helmet":         (1400, 1050, [600, 800]),
    "team":               (1200, 1600, [600]),
}
QUALITY = 78


def save_variants(img: Image.Image, name: str) -> None:
    w, h, widths = SPECS[name]
    img = ImageOps.exif_transpose(img).convert("RGB")
    big = ImageOps.fit(img, (w, h), Image.LANCZOS, centering=(0.5, 0.45))
    big.save(OUT / f"{name}.webp", "WEBP", quality=QUALITY, method=6)
    made = [f"{name}.webp"]
    for sw in widths:
        small = big.resize((sw, round(h * sw / w)), Image.LANCZOS)
        small.save(OUT / f"{name}-{sw}.webp", "WEBP", quality=QUALITY, method=6)
        made.append(f"{name}-{sw}.webp")
    print("  ✓ " + "  ".join(made))


def main() -> None:
    if not SRC.exists():
        SRC.mkdir(parents=True)
        sys.exit(f"Put your Gemini images in {SRC} and run again.")
    done = 0
    for name in SPECS:
        matches = [p for ext in (".png", ".jpg", ".jpeg", ".webp")
                   for p in [SRC / f"{name}{ext}"] if p.exists()]
        if not matches:
            print(f"  – {name}: not found in images/source (skipped)")
            continue
        save_variants(Image.open(matches[0]), name)
        done += 1
    print(f"\nDone: {done}/{len(SPECS)} images optimized.")


if __name__ == "__main__":
    main()
