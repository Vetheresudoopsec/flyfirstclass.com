#!/usr/bin/env python3
"""Compares two folders of screenshots from tools/shots.js, picture by picture. Prints the share of pixels that differ for each.
   python3 tools/shotcmp.py /tmp/shots_before /tmp/shots_after"""
import os, sys
from PIL import Image, ImageChops
a, b = sys.argv[1], sys.argv[2]
bad = 0
for n in sorted(f for f in os.listdir(a) if f.endswith(".png")):
    pa, pb = os.path.join(a, n), os.path.join(b, n)
    if not os.path.exists(pb):
        print("%-46s MISSING in %s" % (n, b)); bad += 1; continue
    x, y = Image.open(pa).convert("RGB"), Image.open(pb).convert("RGB")
    if x.size != y.size:
        print("%-46s SIZE %s -> %s" % (n, x.size, y.size)); bad += 1; continue
    d = ImageChops.difference(x, y).convert("L").point(lambda v: 255 if v > 8 else 0)
    share = sum(d.histogram()[255:]) / (x.size[0] * x.size[1])
    limit = 0.003 if n.startswith("home.") else 0.0005   # Home shows a random sample of destination cards, which moves about 0.1% of its pixels from run to run
    flag = "" if share < limit else "   <-- differs"
    if flag: bad += 1
    print("%-46s %.4f%% of pixels differ%s" % (n, share * 100, flag))
print("ALL SAME" if not bad else "%d picture(s) differ" % bad)
