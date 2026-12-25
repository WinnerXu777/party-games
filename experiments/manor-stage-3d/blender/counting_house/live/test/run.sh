#!/bin/sh
# usage: run.sh step...   my own test run
export NODE_PATH=/tmp/live/node/node_modules; set -e; H=/home/user/party-games/experiments/manor-stage-3d/blender/counting_house/live; cd /tmp/live; PY=/tmp/venv/bin/python; T=tools2
for s in "$@"; do case $s in
export) rm -rf raw; $PY $H/export.py --tools $T --blend /tmp/ch3/counting_house.blend --objects /tmp/ch3/objects.json --out raw | tail -2;;
mesh) nice $PY $T/mesh.py --raw raw --tex tex --rules raw/rules.json --node $PWD/node --walk $H/walk.json --parts raw/parts.json --materials $H/materials.json --out room.npz;;
ao) nice $PY $T/bake.py ao --room room.npz --far 0.8;;
moon) nice $PY $T/bake.py light --room room.npz --set moon --look $T/looks/moon.json --lights lights.json --tex tex --materials $H/materials.json;;
pack) cp tex/*.ktx2 data/; nice $PY $T/pack.py --room room.npz --tex tex --node $PWD/node --out data --sets ${SETS:-moon} --materials $H/materials.json --about $H/about.json;;
page) node/node_modules/.bin/esbuild $H/page.js --alias:live=$PWD/$T/live.js --bundle --minify --format=esm --outfile=site/page.bundle.js --legal-comments=eof --target=es2022 --log-level=warning --define:SIZE=$(cat data/*.* data/basis/* | wc -c); cp $H/page.html site/index.html; cp /tmp/ch3/objects.json data/; $PY - <<'P'
import json; H='/home/user/party-games/experiments/manor-stage-3d/blender/counting_house/live/'; w=json.load(open(H+'walk.json')); w['walkable']=[r[:4] for r in w['walkable'] if r[4]==0]; w['colliders']=[dict(x0=a,y0=b,x1=c,y1=d) for a,b,c,d in json.load(open('/tmp/live/raw/solid.json'))]; json.dump(w,open('/tmp/live/data/walk.json','w'))
P
;;
esac; echo "$s done"; done
