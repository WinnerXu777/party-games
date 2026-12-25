# The Ancestral Hall drawn live

Turns the Blender scene into the small files that the shared `experiments/manor-stage-3d/live/live.js` draws (branch `ag/round-eleven-manor-look`, c6e665f or later; the standard for all
rooms is `ROOMS.md` there). The scene itself keeps its full detail; only the copy made here is light: 328 parts, 3,479,803 triangles down to 481,000 (561,000 once large faces are divided for the baked light), 19.4 MB with textures.

```
# T: experiments/manor-stage-3d/live of the branch ag/round-eleven-manor-look, c6e665f or later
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

## For the game: next to the courtyard

`python game.py ...` (its first lines show the call, 3 minutes) makes the same room once more in the axes that all rooms of the manor share: x east, y north, zero in the middle of the courtyard. The hall stands at (36.4, 1.8, 0.45), turned
by -90 degrees. There is nothing left to turn in the page, and the moon is the courtyard's own. The set is 12 MB and holds `room.bin`, both lights, both skies, `walk.json`, `objects.json`, `doors.json` and `add/`, the texture layers that the courtyard does
not have. The finished files are in the project files under `ancestral-hall/game/v1/`.

| Way | Where | |
| --- | --- | --- |
| Moon gate, to the courtyard | x 30.2, y 0.58 to 3.02, ground 0 | A round opening without leaves. The hall brings its wall (y -5.97 to 9.57) and the path from x 26.0, where the slabs of the east bridge end. The courtyard's garden wall has to leave that stretch out |
| Front doors | x 38.2, y -0.11 to 3.71, floor 0.45 | Six leaves; the middle two start open, y 1.17 to 2.43 |
| Side door, to the lane | y 7.42, x 44.59 to 45.51 | One leaf, ajar |
| End of the lane, to the Rockery Grotto | x 48.0, y 7.64 to 9.36, ground 0.31 | Closed by the part `side_lane_end` until the grotto is loaded: `room.part('side_lane_end').show(false)` |

- Texture layers 0 to 16 of colour and relief are the courtyard's scans in the same order. A higher number in `room.bin` is that number minus 17 in `add/`. `art` is the hall's alone.
- The sky is a picture taken from one point: set `uSkyAt` to `sky_from` of `doors.json`, or the bamboo stands in the wrong place.
- The stand-in for the bridge (`bridge_end`) is left out here; the walk page above still has it.

## What is what

- `things.js` drives the room from `objects.json`: open, shut, move, light, take, break, mend, put back, and `missing` for what has to come first. It answers the same calls as the
  Counting House's `things.js`, whose `objects.json` describes states in another way (`broken`, `whole`, `to` there; `shown`, `poses`, `start` here).
- `page.js`: the Counting House's page with this room's doors and flames. Every shut leaf blocks its own width. Lit candles and lamps give light through `room.others` (the nearest four) and flicker.
- `layout.py`, `textures.py`: painted pictures on eight sheets, carvings on three, scans for the rest. `materials.json` lies over the shared table.

## Settings this room uses

All of them are in the shared tools since c6e665f and explained in `ROOMS.md`: `"cut"` (holes, for the cobwebs), `"loose"` (carvings whose depth is in their picture may be made much simpler), `"moonDir"` (the hall stands
turned a quarter against the courtyard), `"gain"` (stronger lamps), and `"turn": "groups"` in the mesh rules, written by `export.py`: here single pieces have faces that disagree, so each connected bit of surface is judged by itself.

## Checks

All 217 things that can change were put into every state they have (278 values) and back; 261 actions through `things.js`; every place in `walk.json` can be reached from the yard, and none
inside while the doors are shut. Not measured yet: speed on a real phone.

Not in the live version: the bamboo inside the yard (it stands in the sky picture instead) and the shadow it throws on the paper doors.
