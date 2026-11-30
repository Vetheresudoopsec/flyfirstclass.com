#!/bin/sh
# usage: tools/cmp.sh baseline.json   -> runs the regression harness and diffs it against a saved snapshot
cd "$(dirname "$0")/.." || exit 1
NODE_PATH=$(npm root -g) node tools/regress.js > /tmp/now.json 2>/tmp/now.err || { cat /tmp/now.err; exit 1; }
diff <(python3 -c "import json,sys;print(json.dumps(json.load(open(sys.argv[1])),indent=1,sort_keys=True))" "$1") <(python3 -c "import json;print(json.dumps(json.load(open('/tmp/now.json')),indent=1,sort_keys=True))") && echo IDENTICAL
