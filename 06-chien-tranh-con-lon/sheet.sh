#!/bin/sh
# Contact sheet from a folder of stills: sheet.sh <folder> <out.jpg> [columns]
set -e
n=$(ls "$1"/*.jpg | wc -l | tr -d ' ')
cols=${3:-4}
rows=$(( (n + cols - 1) / cols ))
ffmpeg -v error -y -pattern_type glob -i "$1/*.jpg" -vf "scale=360:640,tile=${cols}x${rows}:padding=8:color=white" -frames:v 1 -q:v 3 "$2"
