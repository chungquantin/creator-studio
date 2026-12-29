#!/bin/bash
# checks a finished video: ./check.sh 11-slug  ->  facts on screen, contact sheet in stills/
set -e; cd "$(dirname "$0")"; mkdir -p stills; v="../$1/video.mp4"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$v")
echo "$1: $(du -m "$v" | cut -f1) MB, $D s, $(ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate -of csv=p=0 "$v" | tr '\n' ' ')"
ffmpeg -nostdin -hide_banner -i "$v" -vf "blackdetect=d=0.3,freezedetect=n=0.0005:d=1.2" -af ebur128=peak=true -f null - 2>&1 | grep -oE "black_start.*|freeze_(start|duration).*|^ +I: .*|Peak: .*" || true
ffmpeg -nostdin -v error -y -i "$v" -vf "fps=30/$D,scale=216:-1,tile=10x3" -frames:v 1 "stills/$1.jpg"; echo "$PWD/stills/$1.jpg"
