#!/usr/bin/env python3
"""Compares two snapshots from tools/regress.js. Random reference IDs are masked, and the counts that change on purpose when a
page stops carrying the other pages' sections are ignored. Prints what is left; no output (just IDENTICAL) means no behaviour changed."""
import json, re, sys
IGNORE = {"customDropdowns", "fareRowsInPage", "listingChips"}
def load(p):
    return json.loads(re.sub(r"FFC-[A-Z0-9]{8}", "FFC-XXXX", open(p).read()))
def walk(a, b, path, out):
    if isinstance(a, dict) and isinstance(b, dict):
        for k in sorted(set(a) | set(b)):
            if k in IGNORE: continue
            walk(a.get(k, "<absent>"), b.get(k, "<absent>"), path + [k], out)
    elif a != b:
        out.append((" > ".join(path), a, b))
out = []
walk(load(sys.argv[1]), load(sys.argv[2]), [], out)
for p, a, b in out: print(p, "\n   before:", json.dumps(a)[:160], "\n   now:   ", json.dumps(b)[:160])
print("IDENTICAL" if not out else "%d difference(s)" % len(out))
