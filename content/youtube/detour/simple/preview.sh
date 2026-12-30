#!/bin/bash
# icons large, then as YouTube shows them: round, 176 / 88 / 40 px, on dark and light
cd "$(dirname "$0")"; O=${1:-preview.png}; C="format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(hypot(X-W/2,Y-H/2),W/2),255,0)'"
F="color=0x0f0f0f:s=1500x860[bg];color=white:s=1500x130[lt];[bg][lt]overlay=0:730[base]"; p=base; i=0
for k in a b c; do x=$((20+i*495)); F+=";[$i:v]split=6[a$i][b$i][c$i][d$i][e$i][f$i];[a$i]scale=470:-1[A$i];[b$i]$C,scale=176:-1[B$i];[c$i]$C,scale=88:-1[C$i];[d$i]$C,scale=40:-1[D$i];[e$i]$C,scale=88:-1[E$i];[f$i]$C,scale=40:-1[F$i];[$p][A$i]overlay=$x:20[p1$i];[p1$i][B$i]overlay=$x:520[p2$i];[p2$i][C$i]overlay=$((x+210)):565[p3$i];[p3$i][D$i]overlay=$((x+330)):590[p4$i];[p4$i][E$i]overlay=$((x+210)):750[p5$i];[p5$i][F$i]overlay=$((x+330)):775[p6$i]"; p=p6$i; i=$((i+1)); done
ffmpeg -nostdin -y -v error -i icon-dummy.png -i icon-peg.png -i icon-sign.png -filter_complex "$F" -map "[$p]" -frames:v 1 "$O"
