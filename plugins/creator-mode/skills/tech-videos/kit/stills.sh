#!/bin/bash
# test frames + one contact sheet: ./stills.sh v11 "1.5 4 9.2" [columns]  ->  stills/v11.jpg
set -e; cd "$(dirname "$0")"; mkdir -p stills
node render.js "$1" still "$(echo $2 | tr ' ' ',')" stills
python3 -I sheet.py "stills/$1" "${3:-7}" "stills/$1.jpg" $2; echo "$PWD/stills/$1.jpg"
