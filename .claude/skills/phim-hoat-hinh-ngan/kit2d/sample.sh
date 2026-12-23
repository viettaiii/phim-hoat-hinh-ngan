#!/bin/sh
# One command to preview every scene: sample.sh <project folder>
# Renders a still near the start of each scene (parsed from work/shots.js) into a fresh stills/run-<time>/,
# builds a contact sheet, runs check.mjs (text clipped/covered) and PAGE=web/thumb.html check.mjs. Look at the sheet yourself.
set -e
cd "$1"
python3 "$(dirname "$0")/build.py" . | tail -1
RUN=stills/run-$(date +%H%M%S)
FR=$(python3 - <<'P'
import re
s = open('work/shots.js', encoding='utf-8').read()
starts = re.findall(r'^\s*[A-Za-z_]\w*\(\s*(\d+)\s*,\s*\d+\s*,', s, re.M) + re.findall(r'\[\s*(\d+)\s*,\s*(?:f\\b|\(?\s*[a-z]+\s*\)?\s*=>|function)', s)
f = sorted({int(x) + 12 for x in starts})
print(','.join(map(str, f)) or '5,200,400')
P
)
echo "khung mẫu: $FR"
node render.mjs "$RUN" "$FR" >/dev/null
sh "$(dirname "$0")/sheet.sh" "$RUN" "$RUN/sheet.jpg" 6
echo "--- check.mjs"; node check.mjs 2>&1 | tail -8 || true
[ -f web/thumb.html ] && { echo "--- thumb"; PAGE=web/thumb.html node check.mjs 2>&1 | tail -4 || true; }
echo "Xem: $PWD/$RUN/sheet.jpg"
