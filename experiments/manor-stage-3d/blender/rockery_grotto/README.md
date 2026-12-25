# Rockery Grotto (假山 · 留音)

The south-east corner room of the Midnight Manor map: a garden rockery with a winding cave, beside the pond. Modelled for Blender 5.2 with the
mesh kit of `../opera_stage` and the light, lamps and door code of `../ancestral_hall`. Neither of those folders is changed.

The rock is not sculpted. It is about 1,000 stones, placed one by one from 13 three-dimensional scans of real garden rocks, the way a real
rockery is stacked. Paving, garden walls, table, slab, soil, ferns and weeds use scans too. All scans come from Poly Haven and are CC0
(free to use, change and publish). `scans.py` fetches them once into `$GROTTO_SCANS` (default `/tmp/grotto_scans`).

```
python3 -m venv venv && venv/bin/pip install "bpy==5.2.*" numpy scipy scikit-image pillow
venv/bin/python build.py --out /tmp/grotto                                                       # 1.5 minutes: rockery_grotto.blend, everything packed
venv/bin/python build.py --open /tmp/grotto/rockery_grotto.blend --out /tmp/grotto --render cave,nook          # lamp-lit
venv/bin/python build.py --open ... --out ... --render cave --lamps even                         # flat neutral light, no flames: for a game that lights the picture itself
venv/bin/python build.py --open ... --out ... --render slab --state slab=open,brick=open,jar=broken,mask=off
venv/bin/python build.py --open ... --out ... --pano all --lamps even --width 3072 --samples 10 --resume       # 360-degree pictures
venv/bin/python build.py --open ... --out ... --depth all --width 3072 --resume                  # matching distances; pack with ../pack_depth.py
venv/bin/python check.py /tmp/grotto/rockery_grotto.blend                                        # measures every passage and viewpoint
venv/bin/python live.py --open /tmp/grotto/rockery_grotto.blend --stones /tmp/grotto/stones.npz --out /tmp/live      # a light GLB to draw live
```

`--state` takes any name from `objects.json` without its `grotto.`: `open`, `shut`, `broken`, `on` or `off`.

`stones.npz` in the output folder keeps the places of the stones. They are worked out again only when `rock.py` or `stones.py` changes.

## Layout

Metres, floor at 0. The way in faces -Y, +X is the pond, -X the way out. In the Opera Stage's axes the grotto stands at (48.0, 8.5, 0.31) turned by
-90 degrees (`MANOR` in `build.py`). In the Ancestral Hall's axes that is (-6.7, 11.6, -0.14), not turned.

| Where | What |
|---|---|
| (0, 0) | `gateWest`, a double door in the garden wall at the end of the hall's side lane, 1.40 m clear and 2.1 m high, barred from inside. The way in |
| y 0.3 to 3.4 | Forecourt under the open sky: bamboo, stone lantern, the name stone 留音 ("where sound stays") over the mouth of the cave |
| (0, 6.2) | Fork, with a blank black tablet facing whoever comes in. Right to the cave, left to the back passage |
| x -1.6 to 3, y 7.6 to 13 | The cave: a hole in the roof, a stone table with an unfinished game of go, six stools, a seventh apart by the water |
| x 3 to 9 | Landing, boat and river lamps, and the water gate to the open pond. Not walkable |
| x -3.6, y 7 to 12 | Back passage, behind a wall with three peepholes and one low hole into the cave. With the cave it makes a loop |
| (-3.6, 12.7) | Five stone chimes on a frame |
| (-1.95, 15) | A hidden dressing place, up a side passage from the back of the loop |
| (-3.2, 5.9) | Stone slab with a gourd on it. Behind it steps go down to a tunnel towards the Apothecary (the map's secret passage) |
| x -4.5 to -9, y 9 | Cleft open to the sky, steps, and the north gate to the Sutra Pavilion (sill 0.42 up). The way out |

Every passage is at least 1.13 m wide and 2.1 m high (`check.py`), the slab's doorway 0.96 m wide and 1.96 m high.

The 27 spots for 360-degree pictures are `PANO` in `build.py`.

## Things a game can use

`objects.json` lists every thing that can be touched, in the format of `docs/manor-horror/objects.md` (branch `round-eleven-manor-horror`). The build writes it
new each time, so do not edit it by hand. There are 201 things in 256 parts; 85 are full things, the rest simple ones such as single go stones.

- **Names.** `grotto.<thing>` or `grotto.<thing>.<part>`, the same in Blender, in the GLB and in the list. Every part has its origin at its hinge or base.
- **States.** A part that moves carries `pose_shut` and `pose_open` (place and turn, six numbers, in its parent's axes). `now` says which one the file shows. Pieces of
  broken things carry `state = "broken"`, are hidden at first, and take the place of the node named in `breaks`.
- **What moves along.** `on` names what a thing lies on: go stones go with the table top, trays with the makeup box, the hat with the boat.
- **Surfaces.** Behind and inside everything that opens there is a finished surface.

| Action | Things |
|---|---|
| open | 13: the two gates, ivy, four paving stones, jar lid, lantern roof, boat seat, makeup box, robe |
| search | 22: the hiding places below, leaf piles, bowls of go stones and the hat |
| lift | 143: lamps, chimes and mallet, bowls, mask, hand stones, hat, pole, mirror, makeup box and its trays, dishes, brush, script, candle and every go stone |
| move | 26: gate bars, the slab, three rocks before hollows, plaster, brick, tablet, table top, stools, boat, river lamps, mirror |
| break | 3: mirror (7 pieces), mask (5), rain jar (8) |
| light | 19: lantern, wall lamps, chime lamp, boat lantern, river lamps, candle; flame and light are parts of their own |
| read | 3: the name stone, the tablet, the script |
| mark | 27: flat faces to write on, with place, direction and size, first of all the blank tablet (66 x 106 cm) |
| strike | 19: chimes and mallet, the gates (knock), jar, hand stones |

**16 hiding places** (`holds` gives the middle of the space's floor and its size): `stoneMouth`, `stoneGallery`, `stoneCave`, `ivyCourt`, `ivyCleft`, `paving1`, `paving2`, `paving3`, `paving4`, `brick`, `jar`, `lantern`, `table`, `boatSeat`, `makeupBox`, `robe`. The six in the rock are about 0.45 m wide,
0.4 m high and deep; the broken mirror and the broken mask still fit into them.

`writing` lists 16 more plain places for words on walls and floor, `corners` the dark corners where somebody can stand.

For another night the collection `Only tonight` (footprints, dry leaves) and the things above can be taken away or replaced without touching the rock. The room itself has no blood in
it; the game puts it there.

## The live version

`live.py` cuts the scene from 23.6 million triangles to about 458,000 in 276 nodes and writes `grotto.glb` with the same names, hierarchy and custom properties, a report, and a copy of
`objects.json`. Then press it to about 15 MB:

```
npx @gltf-transform/cli webp grotto.glb a.glb --quality 82 && npx @gltf-transform/cli meshopt a.glb grotto.glb --level high
```

- `COLOR_0` is a tint; its alpha says how open a place is to the sky (baked shading, not transparency). `_WET` says how damp it is.
- Hiding places in the rock are darkened with their depth, so that they can be seen as holes by lantern light.
- Things in plain colours share one small palette picture. The far bank is one painted card.
- The packer changes node transforms. Set a pose as a difference: `pose(open) * inverse(pose(shut)) * the node's own matrix`, after turning Blender's axes to y up.

## Joining the neighbours

- The hall's lane ends in a wall at the hall's y = 11.6, part of its object `side_lane`. The grotto's west gate stands in that place. The hall has an opening there now, 1.70 m wide; its stand-in
  wall is `side_lane_end` in the hall's collection `Beyond the gate`. Hide that collection when both rooms are loaded. The door leaves reach 1.96 m in the hall's axes.
- `Beyond the west door` and `Beyond the north gate` are stand-ins for the neighbours. Hide each once the real room is loaded.
- In the Opera Stage's axes the strip x 48 to 56, y 18.3 to 21 stays free for the path from the north gate. The Counting House keeps to x < 48.
- `gateWest=shut` closes the grotto off with no light behind the door, for scenes that end in the lane.

## Scans

Also used, from the manor's shared list (`MATERIALS.md` on `ag/round-eleven-manor-look`): Rock Boulder Dry, Concrete Moss, Worn Mossy Plasterwall. Only this room uses these:

| Material | Source and licence | Room | Saved in |
| --- | --- | --- | --- |
| [Rock Moss Set 01](https://polyhaven.com/a/rock_moss_set_01) | Poly Haven, CC0 | Rockery Grotto: the rockery's stones (models with their own picture sheet) | `/mnt/project-files/rockery-grotto/scans/rock_moss_set_01.zip` (3 MB) |
| [Rock Moss Set 02](https://polyhaven.com/a/rock_moss_set_02) | Poly Haven, CC0 | Rockery Grotto: the rockery's stones (models with their own picture sheet) | `/mnt/project-files/rockery-grotto/scans/rock_moss_set_02.zip` (4 MB) |
| [Brown Mud Rocks 01](https://polyhaven.com/a/brown_mud_rocks_01) | Poly Haven, CC0 | Rockery Grotto: rubble between and behind the stones | `/mnt/project-files/rockery-grotto/scans/brown_mud_rocks_01.zip` (3 MB) |
| [Rock 08](https://polyhaven.com/a/rock_08) | Poly Haven, CC0 | Rockery Grotto: paving, cut stone | `/mnt/project-files/rockery-grotto/scans/rock_08.zip` (7 MB) |
| [Rock 01](https://polyhaven.com/a/rock_01) | Poly Haven, CC0 | Rockery Grotto: table, stools, granite | `/mnt/project-files/rockery-grotto/scans/rock_01.zip` (2 MB) |
| [Mud Forest](https://polyhaven.com/a/mud_forest) | Poly Haven, CC0 | Rockery Grotto: soil in joints and beds | `/mnt/project-files/rockery-grotto/scans/mud_forest.zip` (11 MB) |
| [Fern 02](https://polyhaven.com/a/fern_02) | Poly Haven, CC0 | Rockery Grotto: ferns (model) | `/mnt/project-files/rockery-grotto/scans/fern_02.zip` (1 MB) |
| [Weed Plant 02](https://polyhaven.com/a/weed_plant_02) | Poly Haven, CC0 | Rockery Grotto: weeds (model) | `/mnt/project-files/rockery-grotto/scans/weed_plant_02.zip` (2 MB) |
| [Grass Medium 02](https://polyhaven.com/a/grass_medium_02) | Poly Haven, CC0 | Rockery Grotto: grass (model) | `/mnt/project-files/rockery-grotto/scans/grass_medium_02.zip` (1 MB) |

## Files

`rock.py` says where the caves run and what must stay free, `stones.py` loads the scans and stacks them, `wear.py` chips and wears cut stone, `scans.py` fetches
the scans, `surfaces.py` the materials, `grounds.py` walls, doors, floor, pond and plants, `furnishings.py` the props, `things.py` the hiding places, the loose parts and the list
of things, `light.py` lamps and cameras, `build.py` the command line, `check.py` the measurements, `live.py` the light version.
