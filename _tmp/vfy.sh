#!/bin/bash
# dùng: vfy.sh <thư mục video>  (in khung, LUFS, đỉnh, freeze, srt, check)
cd /Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/$1 || exit 1
V=$(ls out/*-sub.mp4 | head -1)
echo "mp4=$V frames=$(ffprobe -v error -select_streams v -count_frames -show_entries stream=nb_read_frames -of csv=p=0 $V) dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V)"
ffmpeg -nostats -i $V -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|Peak:)" | tail -2
echo "freeze=$(ffmpeg -nostats -i $V -vf freezedetect=n=-60dB:d=0.3 -an -f null - 2>&1 | grep -c freeze_start) srt_bad=$(grep -cE 'mươi|trăm|nghìn|  ' out/*.srt)"
node check.mjs 15 2>&1 | tail -3
