#!/bin/sh
# Pipeline helper. Usage:
#   video.sh prep   <folder> [--available N]  : voice_check -> align -> split_phrases (stops on error); then write shots.js/cues.js/thumb.js
#   video.sh sample <folder>                  : build + still of every scene + sheet + checks
#   video.sh render <folder>                  : full render in the background (frames -> sound -> finish); wait with: video.sh wait <folder>
#   video.sh wait   <folder>                  : wait up to ~100 s for the render, print progress
set -e
K="$(cd "$(dirname "$0")" && pwd)"
cmd=$1; d=$2; shift 2 || true
case "$cmd" in
  prep)
    python3 "$K/voice_check.py" "$@" "$d"
    [ -f "$d/voice.mp3" ] || { echo "Chưa có voice.mp3: dừng sau bước kiểm tra."; exit 0; }
    mkdir -p "$d/work"
    python3 "$K/align.py" "$d/voice.mp3" "$d/script.txt" "$d/work/phrases.json"
    python3 "$K/split_phrases.py" "$d"
    echo "Tiếp: viết work/shots.js, cues.js, thumb.js và video.json, rồi video.sh sample." ;;
  sample) sh "$K/sample.sh" "$d" ;;
  render)
    python3 "$K/build.py" "$d" | tail -1
    cd "$d"; N=$(python3 -c "import json;print(json.load(open('work/spec.json'))['total']-1)")
    rm -rf frames; mkdir -p frames
    (node render.mjs frames "0-$N" > work/render.log 2>&1 && node sound.mjs >> work/render.log 2>&1 && bash finish.sh >> work/render.log 2>&1) </dev/null >/dev/null 2>&1 &
    echo "Đang render $((N+1)) khung ở nền. Chạy: video.sh wait $d" ;;
  wait)
    cd "$d"; i=0
    while [ $i -lt 20 ]; do
      grep -q "freeze / black" work/render.log 2>/dev/null && { echo "XONG"; tail -12 work/render.log; ls -la out/*-sub.mp4; exit 0; }
      sleep 5; i=$((i+1))
    done
    echo "Chưa xong: $(ls frames | wc -l | tr -d ' ') khung đã render." ;;
  *) sed -n 2,7p "$0"; exit 1 ;;
esac
