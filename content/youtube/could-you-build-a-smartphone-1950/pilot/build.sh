#!/bin/bash
# mix the sound, join the rendered parts, write pilot.mp4
cd "$(dirname "$0")" && ./audio/mix.sh && ffmpeg -nostdin -y -v error -f concat -i list.txt -i audio/mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 22 -maxrate 18M -bufsize 36M -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart pilot.mp4
