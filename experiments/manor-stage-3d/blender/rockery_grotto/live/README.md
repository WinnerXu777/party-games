# The Rockery Grotto drawn live

Turns the Blender scene into the small files that the shared `experiments/manor-stage-3d/live/live.js` draws (the standard for all rooms is `ROOMS.md` on `ag/round-eleven-manor-look`).
The scene keeps its full detail; only the copy made here is light: 260 parts that can move, 1,222,000 triangles after simplifying, 563,000 of them kept because somebody can see them, 22.2 MB with textures.

`T` is `experiments/manor-stage-3d/live`, `NODE` a folder with `npm i three@0.185.1 meshoptimizer@1.3.0 esbuild basisu` in it, `basisu.sh` a wrapper that leaves out `-tex_array`.

```
python live/textures.py --tools T --scans SHARED_SCANS --own GROTTO_SCANS --blend OUT/rockery_grotto.blend --basisu NODE/basisu.sh --out TEX       # 2 min
python live/export.py   --tools T --blend OUT/rockery_grotto.blend --stones OUT/stones.npz --objects OUT/objects.json --out RAW                      # half a minute
python live/make.py     --tools T --raw RAW --tex TEX --node NODE --work WORK --out DATA                                                             # 3 min: mesh.py, bake.py, pack.py
python live/sky.py      OUT/rockery_grotto.blend COURTYARD/sky_moon.webp 0.29 DATA/sky_moon.webp --samples 24                                        # half a minute
python live/site.py     --data DATA --tex TEX --raw RAW --node NODE --tools T --out SITE                                                             # a folder for any web server
```

| File | What it is for |
|---|---|
| `layout.py`, `materials.json`, `textures.py` | The room's own picture sheets (17 scans, 8 stone pictures, one sheet for ferns, weeds, mask and go board) and what every surface is made of |
| `export.py` | Pieces, parts (`parts.json`), the list of things (`objects.json`), the ground one can walk on (`walk.json`), and where eyes can be (`eyes.json`) |
| `make.py` | Runs the shared tools. Two things differ from the other rooms: what can be seen is searched from 2,400 places in every direction and then straight at each hidden triangle, because most of a cave is hidden from most places; and the hiding places in the rock are darkened with depth, otherwise a lantern lights them like the wall in front |
| `about.json`, `moon.json` | Where reflections are taken from (over the pond), which ground the moon reaches, and the moon (the hall's, because both stand turned a quarter against the courtyard) |
| `sky.py` | The courtyard's night sky, rolled a quarter, with the trees beyond the pond in front |
| `things.js` | What can be done with each thing. Same calls as in the hall and the Counting House, plus `T.shove(t, dx, dz)` for stools, river lamps and leaves, which have no second place of their own |
| `signs.js`, `sound.js`, `page.js`, `page.html` | The page to walk round in: paper charms in the hiding places, writing in blood, sounds. `?still` draws only when asked; then `T.stand(thing)`, `T.go(id, what)`, `T.shot(view)` help with tests |

## For the game

- The finished files are in `web/` beside this file (22 MB): `web/data/` is what the game loads, `web/index.html` the page to walk round in (serve the folder with any web server).
- `data/` is what `loadRoom` wants (`base` and `tex` the same folder). Set `room.uniforms.uSkyAt.value.set(3.4, 1.35, -10.4)`: the far trees were drawn from there.
- `walk.json` has no `colliders`: everything that stands on the ground is already cut out of `walkable`. The rectangles are 0.10 m wider on each side than the ground for a person's middle, as `inWalk` of the game expects. `heights` are the three
  steps to the north gate (0.42 m). The boat and the tunnel are not walkable.
- Gates block while `leaf` is `shut` (`T.blocked`). `gateNorth` starts shut and barred: the bar has to come off first. `gateWest` starts open. `needs` in `objects.json` lists such orders.
- The parts `beyond.west` (the hall's lane) and `beyond.north` (the path to the Sutra Pavilion) are stand-ins. Hide them with `room.part('beyond.west').show(false)` once the real neighbour is loaded.
- Only tonight's footprints are the thing `grotto.prints`; hide it for other nights.
- Hang the lantern inside the walkable ground (`inWalls` in `page.js`): in the narrow places it would otherwise touch the rock and burn it white.

## Checked, and not checked

Checked in a browser without a graphics card: every action of all 201 things and back again, all 16 hiding places, the whole walk with the north gate shut and open, 5 million sight lines for gaps in the rock, and touch control in a phone-sized window.
Drawn at once, shadows included: 160,000 to 540,000 triangles in 25 to 75 calls (the courtyard, measured the same way: 570,000 to 680,000). **Not tried on a real phone yet.**
