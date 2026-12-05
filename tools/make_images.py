#!/usr/bin/env python3
"""Makes the home page hero picture in the sizes and formats the page offers (AVIF and WebP at 800, 1200, 1600 and 2400 pixels wide).

The untouched original is tools/source-images/first-class-suite-2400.jpg. Run this only when that file changes:   python3 tools/make_images.py
The JPEG fallbacks (images/first-class-suite.jpg and first-class-suite-2400.jpg) are left as they are.
"""
import os
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "source-images", "first-class-suite-2400.jpg")
OUT = os.path.join(HERE, "..", "public_html", "images")
src = Image.open(SRC).convert("RGB")
for w in (800, 1200, 1600, 2400):
    im = src if w == src.size[0] else src.resize((w, round(w * src.size[1] / src.size[0])), Image.LANCZOS)
    im.save(os.path.join(OUT, "first-class-suite-%d.avif" % w), "AVIF", quality=55, speed=6)
    im.save(os.path.join(OUT, "first-class-suite-%d.webp" % w), "WEBP", quality=74, method=6)
    print(w, os.path.getsize(os.path.join(OUT, "first-class-suite-%d.avif" % w)), os.path.getsize(os.path.join(OUT, "first-class-suite-%d.webp" % w)))
