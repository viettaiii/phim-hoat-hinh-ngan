#!/bin/sh
# usage: sh _tmp/giong.sh 77 69 ...  -> voice.mp3 + work/phrases.json for each folder (one at a time)
cd /Users/reo/Desktop/workspace/phim-hoat-hinh-ngan
K=$HOME/.claude/skills/phim-hoat-hinh-ngan/kit2d
for n in "$@"; do
  d=$(ls -d $n-*)
  mkdir -p $d/work
  [ -f $d/voice.mp3 ] || python3 $K/tts_local.py $d --voice "Hải Đăng" 2>&1 | tail -1
  python3 $K/align.py $d/voice.mp3 $d/script.txt $d/work/phrases.json > $d/work/align.log && python3 $K/split_phrases.py $d | tail -1
done
