#!/bin/sh
# One linear gain to about -14 LUFS plus a -1 dBFS peak limiter, encode, then QA.
set -e
cd "$(dirname "$0")"
OUT=out/lop-23-nguoi-hai-nguoi-trung-sub.mp4
I=$(ffmpeg -hide_banner -nostats -i work/mix.wav -af ebur128 -f null - 2>&1 | awk '/^ +I:/ {v=$2} END {print v}')
GAIN=$(awk -v i="$I" 'BEGIN {printf "%.2f", -14 - i}')
echo "mix loudness $I LUFS, applying $GAIN dB"
ffmpeg -v error -y -framerate 30 -i frames/f%04d.jpg -i work/mix.wav \
  -af "volume=${GAIN}dB,alimiter=limit=0.71:level=disabled" \
  -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT"
echo "--- file"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames:format=duration,size -of compact "$OUT"
echo "--- loudness"
ffmpeg -hide_banner -nostats -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E '^ +(I|Peak):' | tail -2
echo "--- freeze / black (nothing below = none found)"
ffmpeg -hide_banner -nostats -i "$OUT" -vf "freezedetect=n=-55dB:d=0.4,blackdetect=d=0.03" -an -f null - 2>&1 | grep -E 'freeze_|black_' || true
VW=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$OUT")
if [ "$VW" -gt 1500 ]; then TILE="scale=480:270,tile=5x8"; else TILE="scale=270:480,tile=8x5"; fi
ffmpeg -v error -y -i "$OUT" -vf "fps=1,$TILE:padding=6:color=white" -frames:v 1 -q:v 3 out/qa_sheet.jpg
