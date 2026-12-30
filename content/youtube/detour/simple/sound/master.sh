# gentle glue, then level, then a true-peak limiter
G="acompressor=threshold=-19dB:ratio=1.8:attack=18:release=220:knee=6"
IN="-f f32le -ar 48000 -ac 2"
I=$(ffmpeg -hide_banner $IN -i mix.f32 -af "$G,ebur128" -f null - 2>&1 | grep -E "^ +I:" | tail -1 | awk '{print $2}')
g=$(python3 -c "print(round(-15-($I)+0.5,2))"); echo "bus $I, gain $g"
ffmpeg -v error -y $IN -i mix.f32 -af "$G,volume=${g}dB,aresample=192000,alimiter=limit=0.80:attack=4:release=90:level=false,aresample=48000" -c:a pcm_s24le master.wav
ffmpeg -hide_banner -i master.wav -af ebur128=peak=true -f null - 2>&1 | tail -12 | grep -E "I:|LRA:|Peak:"; ffprobe -v error -show_entries format=duration -of csv=p=0 master.wav
