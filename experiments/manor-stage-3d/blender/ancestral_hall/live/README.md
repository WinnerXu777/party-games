# The Ancestral Hall drawn live

Turns the Blender scene into the small files that the shared `experiments/manor-stage-3d/live/live.js` draws (branch `ag/round-eleven-manor-look`, 6c780cf; the standard for all
rooms is `ROOMS.md` there). The scene itself keeps its full detail; only the copy made here is light: 327 parts, 3,470,143 triangles down to 473,000, 18.7 MB with textures.

```
cp -r ../../../live T && patch -p1 -d T < shared_tools.patch                                  # T: the shared tools with what this room added
python ../carvings.py  --out LIVE                                                             # carvings photographed onto three sheets
python ../build.py     --live --out LIVE                                                      # the hall with its carvings kept coarse
python export.py   --tools T --blend LIVE/ancestral_hall.blend --objects LIVE/objects.json --out raw       # 20 s
python T/lights.py LIVE/ancestral_hall.blend lights.json
python textures.py --tools T --scans SCANS --art LIVE/textures --carved LIVE --blend LIVE/ancestral_hall.blend --basisu basisu --out tex     # 2 min
python T/mesh.py   --raw raw --tex tex --rules raw/rules.json --node NODE --walk walk.json --parts raw/parts.json --materials materials.json --out room.npz   # 40 s; NODE is a full path
python T/bake.py ao    --room room.npz --far 0.8
python T/bake.py light --room room.npz --set moon --look moon.json --lights lights.json --tex tex --materials materials.json
python T/pack.py   --room room.npz --tex tex --node NODE --out data --sets moon --materials materials.json --about about.json
python sky.py      LIVE/ancestral_hall.blend SKY_OF_THE_COURTYARD.webp 0.29 data/sky_moon.webp              # 3 min
python site.py     --data data --tex tex --raw raw --objects LIVE/objects.json --node NODE --tools T --out site     # the page, ready for any web server
```

NODE is a folder with the npm packages `three`, `meshoptimizer` and `esbuild`. The `basisu` of npm (1.15) works when `-tex_array` is taken out of its arguments. `lamps.json` is the
lamp-lit evening (`--set lamps`). The finished files are in the project files under `ancestral-hall/live/`.

## What is what

- `things.js` drives the room from `objects.json`: open, shut, move, light, take, break, mend, put back, and `missing` for what has to come first. It answers the same calls as the
  Counting House's `things.js`, whose `objects.json` describes states in another way (`broken`, `whole`, `to` there; `shown`, `poses`, `start` here).
- `page.js`: the Counting House's page with this room's doors and flames. Every shut leaf blocks its own width. Lit candles and lamps give light through `room.others` (the nearest four).
- `layout.py`, `textures.py`: painted pictures on eight sheets, carvings on three, scans for the rest. `materials.json` lies over the shared table.

## What was added to the shared tools (`shared_tools.patch`)

- `live.js`: `room.set(thing, value, ms)` and `room.states`; `part.pose(name, ms)` for positions that are more than one hinge or slide; `part.glow(v)`, one lit flame among many that are out;
  `h.moonDir` for a room that stands turned against the courtyard; the Counting House's `room.pick` with the picture's own aspect (without that, the view is stretched after the first tap);
  things start in the state of `start`.
- `"cut": true` in a material: the last channel of the picture's relief says where there is something, so cobwebs have holes. They throw no shadow and keep no light away.
- `"loose": 2.5`: carvings whose depth is in their picture may be made much simpler than the rest.
- `mesh.py`: finds faces that are inside out one group at a time; parts that start hidden keep no light away. `bake.py`: `"gain"` in a look makes the lamps stronger.

## Checks

All 217 things that can change were put into every state they have (278 values) and back; 261 actions through `things.js`; every place in `walk.json` can be reached from the yard, and none
inside while the doors are shut. Not measured yet: speed on a real phone. A picture from the door counts about 1.3 million triangles with all six sides of the lantern's shadow; a phone draws two sides at a time.

Not in the live version: the bamboo inside the yard (it stands in the sky picture instead) and the shadow it throws on the paper doors.
