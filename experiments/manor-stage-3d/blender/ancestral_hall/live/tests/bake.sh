set -e
cd /home/user/work/liveout; PY=/home/user/work/venv/bin/python; T=/home/user/work/T; L=/home/user/party-games/experiments/manor-stage-3d/blender/ancestral_hall/live
$PY $T/bake.py ao --room room.npz --far 0.8
$PY $T/bake.py light --room room.npz --set moon --look $L/moon.json --lights lights.json --tex tex --materials $L/materials.json
$PY $T/bake.py light --room room.npz --set lamps --look $L/lamps.json --lights lights.json --tex tex --materials $L/materials.json
$PY $T/pack.py --room room.npz --tex tex --node /home/user/work/node --out data --sets moon,lamps --materials $L/materials.json --about $L/about.json
cp tex/*.ktx2 $L/walk.json data/; mkdir -p data/basis; cp /home/user/work/node/node_modules/three/examples/jsm/libs/basis/* data/basis/
echo PACK $(date)
