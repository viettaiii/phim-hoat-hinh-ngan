#!/bin/sh
# Contact sheet from a folder of stills: sheet.sh <folder> <out.jpg> [columns]
set -e
n=$(ls "$1"/*.jpg | wc -l | tr -d ' ')
cols=${3:-4}
rows=$(( (n + cols - 1) / cols ))
first=$(ls "$1"/*.jpg | head -1)
fw=$(ffprobe -v error -show_entries stream=width -of csv=p=0 "$first")
if [ "$fw" -gt 1500 ]; then SZ=640:360; else SZ=360:640; fi
ffmpeg -v error -y -pattern_type glob -i "$1/*.jpg" -vf "scale=$SZ,tile=${cols}x${rows}:padding=8:color=white" -frames:v 1 -q:v 3 "$2"
