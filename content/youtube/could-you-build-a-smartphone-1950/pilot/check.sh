#!/bin/bash
S="${TMPDIR:-/tmp}/phone-1950"; mkdir -p "$S"; cd "$(dirname "$0")"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -show_entries format=size,duration -of compact pilot.mp4
ffmpeg -nostdin -i pilot.mp4 -vf "blackdetect=d=0.3:pix_th=0.05,freezedetect=n=-60dB:d=0.4" -an -f null - 2>&1 | grep -E "black_start|freeze_" &
ffmpeg -nostdin -i audio/mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E " I:| LRA:|Peak:" | tail -3 &
ffmpeg -nostdin -v error -i audio/mix.wav -ac 1 -ar 8000 -f s16le - | python3 -I -c "
import sys,array,math
a=array.array('h',sys.stdin.buffer.read())
print(' '.join(f'{i/8000:g}:'+str(round(20*math.log10(max(1,math.sqrt(sum(x*x for x in a[i:i+4000])/4000))/32768))) for i in range(0,len(a)-3999,4000)))" &
ffmpeg -nostdin -y -v error -i pilot.mp4 -vf "fps=1,scale=320:-1,tile=8x9" -frames:v 1 $S/all.png &
i=0; for q in "15.1 2" "44.9 1.8" "53.9 2"; do set -- $q; i=$((i+1)); ffmpeg -nostdin -y -v error -ss $1 -t $2 -i pilot.mp4 -vf "fps=6,scale=480:-1,tile=4x3" -frames:v 1 $S/m$i.png & done; wait
