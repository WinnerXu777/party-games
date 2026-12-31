#!/bin/sh
# The whole way: geometry out, light worked out (some minutes), light packed into light/*.webp. Needs g++, node with esbuild, python3 with Pillow.
set -e; cd "$(dirname "$0")"; W=${WORK:-/tmp/qin-bake}; mkdir -p $W ../light; ${ESBUILD:-npx esbuild} bake.js --bundle --platform=node --format=esm --outfile=$W/bake.mjs --log-level=warning; [ -n "$KEEP" ] && [ -x $W/bake ] || g++ -O3 -march=native -ffast-math -pthread bake.cpp -o $W/bake
node $W/bake.mjs dump $W/in.bin; $W/bake $W/in.bin $W/out.bin ${RAYS:-96}; rm -f ../light/*; node $W/bake.mjs pack $W/out.bin $W; python3 - $W <<'P'
import sys, json, numpy as np; from PIL import Image
w = sys.argv[1]; j = json.load(open(w + '/index.json'))
for i, (a, b) in enumerate(j['sizes']): Image.fromarray(np.fromfile(f'{w}/{i}.raw', 'u1').reshape(b, a, 3)).save(f'../light/{i}.webp', lossless=True, quality=60, method=3)
del j['sizes']; json.dump(j, open('../light/index.json', 'w'), separators=(',', ':'))
P
ls -la ../light
