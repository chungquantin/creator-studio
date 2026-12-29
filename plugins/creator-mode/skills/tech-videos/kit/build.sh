#!/bin/bash
# full render + voice + cover: ./build.sh v11 11-slug <seconds> <cover second>
set -e; cd "$(dirname "$0")"; TMP="${TMPDIR:-/tmp}/$1-silent.mp4"
node render.js "$1" video 0 "$3" "$TMP"
ffmpeg -nostdin -y -v error -i "$TMP" -i "../$2/voice.mp3" -filter_complex "[1:a]adelay=200:all=1,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,apad[a]" -map 0:v -map "[a]" -t "$3" -c:v copy -c:a aac -b:a 192k -movflags +faststart "../$2/video.mp4"
ffmpeg -nostdin -y -v error -ss "${4:-2.5}" -i "../$2/video.mp4" -frames:v 1 -q:v 2 "../$2/cover.jpg"; rm "$TMP"; echo "done $2"
