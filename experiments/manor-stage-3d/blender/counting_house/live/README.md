# The Counting House drawn live

Turns the Blender scene into the small files that the shared `experiments/manor-stage-3d/live/live.js` draws (branch `ag/round-eleven-manor-look`, from c6e665f on; the standard
for all rooms is `ROOMS.md` there). The scene itself keeps its full detail; only the copy made here is light: 1,472 parts, 536,755 triangles, about 20 MB with textures.

```
T=../../../live                                                               # the shared tools of that branch, unchanged
python sky.py      data/sky_moon.webp                                         # the night sky
python export.py   --tools $T --blend counting_house.blend --objects objects.json --out raw   # 8 s
python textures.py --tools $T --scans SCANS --art ART --basisu basisu --out tex               # 3 min, only when a scan or picture changes
python $T/mesh.py  --raw raw --tex tex --rules raw/rules.json --node NODE --walk walk.json --parts raw/parts.json --materials materials.json --out room.npz
python $T/bake.py ao    --room room.npz --far 0.8                             # indoors: only what is really close darkens a corner
python $T/bake.py light --room room.npz --set moon --look $T/looks/moon.json --lights lights.json --tex tex --materials materials.json
python $T/pack.py  --room room.npz --tex tex --node NODE --out data --sets moon --materials materials.json --about about.json    # 5 s; enough after a change of colour or roughness
esbuild page.js --alias:live=$T/live.js --bundle --minify --format=esm --target=es2022 --define:SIZE=BYTES --outfile=page.bundle.js
```

The page needs `page.html` as `index.html`, `page.bundle.js`, and `data/` with `objects.json`, `basis/` (the KTX2 transcoder of three.js) and a `walk.json` that also holds the
furniture to walk round (`colliders`, from `raw/solid.json`). `SCANS` are the Poly Haven scans of `MATERIALS.md`; this room adds Grey Plaster 02, Old Wood Floor and Rough Linen
(CC0, saved in the project files under `counting-house/scans/`). Its own paper and the cut side of a stack of pages are drawn by `textures.py`.

## What is what

- `things.js` drives the room from `objects.json` alone: open, shut, move, light, take, break, mend, put back. `T.lights(eye)` gives the light of every candle and lantern that
  burns, nearest first, for `room.others()`. The game can use it as it is.
- `page.js`: walking, looking, tapping, and a lantern that does not go through furniture. Light and exposure are the numbers of `ROOMS.md`. The only light of its own is
  `room.pane`, a faint one for the row of paper windows. With the lantern out, the eyes slowly get used to the dark. `window.T` is for tests and pictures.

## For another room

- `export.py` needs no list of its own: every Blender object whose name is a node in `objects.json` becomes a part, with its hinge, turn and slide from there. `raw/parts.json`
  goes to `mesh.py --parts`; a part is found by the name of its object, so every vertex gets the right number without rules or guessing. Broken pieces are exported from their hidden
  collections and start out of sight, and so do flames. `on` says what a part rides on, and `live.js` moves it along: coins with their drawer, beads with their abacus.
  Everything is exported in its first position (`pose_shut` or `pose_0`), so the turns in `objects.json` fit.
- `materials.json` holds only this room's materials and is laid over the shared table (`--materials`). A name in both means the room's own version wins.
- `layout.py` puts many small pictures into a few big textures; the exporter moves the texture coordinates to match.
- `"through"` in a material is paper that shows the light behind it, in both directions. `bake.py` uses it for the windows.
- `walk.json`: a fifth number in `walkable` is the height of the floor there, for a loft or an upper storey. Neighbouring areas have to overlap a little, or nobody gets across.
- `about.json`: where the reflections are taken from, the box of the walls, and the ground the moon's shadows have to cover.

Not in the live version: the dust drifts. The cobwebs are the layer `ch_web`, drawn by `web()` in `textures.py`, with `"cut": true` in `materials.json`.

`test/` holds the scripts this room was built and checked with. They still have the paths of the machine they ran on (`/tmp/live`, `/tmp/ch3`), so change those first. `run.sh` does
all steps above in order, `shoot.js` takes pictures, `touchtest.js` runs all 841 actions and checks which ground can be reached, `tapshape.js` checks that a tap leaves the picture as it is.
