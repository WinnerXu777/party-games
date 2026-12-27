#!/bin/sh
# heads.sh SITE OUT.jpg   four people from the front, the side and behind, close up at head and collar, in one small picture
H=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d); i=0
for t in 0.0 1.2 3.14; do node "$H/shoot.js" "$1" "$T/$i" 2000 520 "n=4&row=0.2&turn=$t&sun=-3,7,9${3:+&who=$3}" '0.3:[0,-5.6,1.6]:[0,0,1.42]:9.5' & i=$((i+1)); done; wait
ffmpeg -loglevel error -y -i "$T/0_0.jpg" -i "$T/1_0.jpg" -i "$T/2_0.jpg" -filter_complex vstack=3 "$2"; rm -r "$T"
