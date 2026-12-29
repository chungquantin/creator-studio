#!/bin/bash
# voice (with the added silence) + music (drops out for the press and for the long silence) + rain + effects
cd "$(dirname "$0")"
F="[0:a]asplit[v1][v2];[v1]atrim=0:54.2,afade=t=out:st=54.15:d=0.05[va];[v2]atrim=54.2,asetpts=PTS-STARTPTS,afade=t=in:d=0.03[vb];aevalsrc=0:s=44100:d=2.2[gap];
[va]aformat=sample_rates=48000:channel_layouts=stereo[a1];[gap]aformat=sample_rates=48000:channel_layouts=stereo[a2];[vb]aformat=sample_rates=48000:channel_layouts=stereo[a3];[a1][a2][a3]concat=n=3:v=0:a=1,highpass=f=70,acompressor=threshold=-22dB:ratio=2.2:attack=8:release=160,volume=5.5dB,adelay=700:all=1,apad,atrim=0:70,asplit[vo][key];
[1:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:70,volume='if(lt(t,19.1),1,if(lt(t,19.25),(19.25-t)/.15,if(lt(t,23.1),0,if(lt(t,24.1),t-23.1,if(lt(t,53.2),1,if(lt(t,53.9),(53.9-t)/.7,if(lt(t,57.5),0,if(lt(t,59),(t-57.5)/1.5,1))))))))':eval=frame,volume=-12dB,afade=t=in:d=0.6,afade=t=out:st=68.6:d=1.4[mu0];
[mu0][key]sidechaincompress=threshold=0.02:ratio=3:attack=60:release=500[mu];
[2:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=1:21,asetpts=PTS-STARTPTS,aloop=loop=4:size=960000,atrim=0:70,volume='if(lt(t,6.1),14,if(lt(t,6.5),14-(t-6.1)*24,if(between(t,13.6,18.7)+between(t,27.1,30.8)+between(t,32.75,40.32)+between(t,63.62,65.85),1.2,if(between(t,54,57.5),6.5,4.2))))':eval=frame,afade=t=in:d=0.5,afade=t=out:st=68.8:d=1.2[ra];
[3:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:4.6,afade=t=out:st=4:d=0.6,volume=10dB,adelay=1050:all=1,volume='if(lt(t,4.9),1,if(lt(t,5.2),(5.2-t)/.3,0))':eval=frame[st];
[4:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=3.9:5.2,asetpts=PTS-STARTPTS,volume=-5dB,lowpass=f=3000,adelay=6050:all=1[dr];
[5:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=-15dB,adelay=15250:all=1[cr];
[6:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=-3dB[fx];
[vo][mu][ra][st][dr][cr][fx]amix=inputs=7:normalize=0:duration=longest,atrim=0:70,alimiter=limit=0.9:level=0"
I=(-i voice.mp3 -i music.mp3 -i rain.mp3 -i steps.mp3 -i door.mp3 -i crash.mp3 -i fx.wav)
ffmpeg -nostdin -y -v error "${I[@]}" -filter_complex "$F[o]" -map "[o]" raw.wav || exit 1
M=$(ffmpeg -nostdin -i raw.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p'); g(){ echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -nostdin -y -v error -i raw.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" -ar 48000 mix.wav
