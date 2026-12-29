#!/bin/bash
# ./sheet.sh "t1 t2 ..." name [cols] : render stills in 4 parallel browsers, then tile them
S="${TMPDIR:-/tmp}/phone-1950"; mkdir -p "$S"; D=$(mktemp -d $S/st.XXXX); a=($1)
for p in 0 1 2 3; do l=""; for((i=p;i<${#a[@]};i+=4)); do l+="${a[i]},"; done; [ -n "$l" ] && node render.js still "${l%,}" "$D" & done; wait
c=${3:-3}; n=$(ls $D | wc -l); ls $D | tr '\n' ' '
ffmpeg -nostdin -y -v error -framerate 1 -pattern_type glob -i "$D/*.jpg" -vf "scale=$((1920/c)):-1,tile=${c}x$(( (n+c-1)/c ))" -frames:v 1 $S/$2.png
