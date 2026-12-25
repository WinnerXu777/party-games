# The Counting House drawn live

Turns the Blender scene into the small files that `../../../live/live.js` draws (branch `ag/round-eleven-manor-look`). The scene itself keeps its full detail; only
the copy made here is light. `shared_tools.patch` holds what an indoor room needs from the shared tools and has to be applied to a copy of that folder until it is part of it.

```
cp -r ../../../live T && patch -p1 -d T < shared_tools.patch                                  # T: the shared tools with the patch
python export.py   --tools T --blend counting_house.blend --objects objects.json --out raw    # 8 s
python textures.py --tools T --scans SCANS --art /tmp/ch/textures --basisu basisu --out tex   # 3 min, only when a scan or picture changes
python T/mesh.py   --raw raw --tex tex --rules raw/rules.json --node NODE --walk walk.json --parts raw/parts.json --materials materials.json --out room.npz
python T/bake.py ao    --room room.npz
python T/bake.py light --room room.npz --set moon --look T/looks/moon.json --lights lights.json --tex tex --materials materials.json
python T/pack.py   --room room.npz --tex tex --node NODE --out data --sets moon --materials materials.json --about about.json
```

## For another room

- `export.py` needs no list of its own: every Blender object whose name is a node in `objects.json` becomes a part, with its hinge, turn and slide from there. `raw/parts.json`
  goes to `mesh.py --parts`; a part is found by the name of its object, so every vertex gets the right number without rules or guessing. Broken pieces are exported from their hidden
  collections and start out of sight. `on` says what a part rides on, and `live.js` moves it along: coins with their drawer, beads with their abacus.
  Everything is exported in its first position (`pose_shut` or `pose_0`), so the turns in `objects.json` fit.
- `materials.json` holds only this room's materials and is laid over the shared table (`--materials`). A name in both means the room's own version wins.
- `layout.py` puts many small pictures into a few big textures; the exporter moves the texture coordinates to match.
- `"through": 0.55` in a material is paper that shows the light behind it, in both directions. `bake.py` uses it for the windows.
- `walk.json`: a fifth number in `walkable` is the height of the floor there, for a loft or an upper storey.
- `about.json`: where the reflections are taken from, the box of the walls, and the ground the moon's shadows have to cover.
