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
venv/bin/python build.py --open ... --out ... --render slab --state tunnel=open
venv/bin/python build.py --open ... --out ... --pano all --lamps even --width 3072 --samples 10 --resume       # 360-degree pictures
venv/bin/python build.py --open ... --out ... --depth all --width 3072 --resume                  # matching distances; pack with ../pack_depth.py
venv/bin/python check.py /tmp/grotto/rockery_grotto.blend                                        # measures every passage and viewpoint
```

`stones.npz` in the output folder keeps the places of the stones. They are worked out again only when `rock.py` or `stones.py` changes.

## Layout

Metres, floor at 0. The way in faces -Y, +X is the pond, -X the way out. In the Opera Stage's axes the grotto stands at (48.0, 8.5, 0.31) turned by
-90 degrees (`MANOR` in `build.py`). In the Ancestral Hall's axes that is (-6.7, 11.6, -0.14), not turned.

| Where | What |
|---|---|
| (0, 0) | `west_door` in the garden wall, at the end of the hall's side lane. The way in |
| y 0.3 to 3.4 | Forecourt under the open sky: bamboo, stone lantern, the name stone 留音 ("where sound stays") over the mouth of the cave |
| (0, 6.2) | Fork, with a blank black tablet facing whoever comes in. Right to the cave, left to the back passage |
| x -1.6 to 3, y 7.6 to 13 | The cave: a hole in the roof, a stone table with an unfinished game of go, six stools, a seventh apart by the water |
| x 3 to 9 | Landing, boat and river lamps, and the water gate to the open pond. Not walkable |
| x -3.6, y 7 to 12 | Back passage, behind a wall with three peepholes and one low hole into the cave. With the cave it makes a loop |
| (-3.6, 12.7) | Five stone chimes on a frame |
| (-1.95, 15) | A hidden dressing place, up a side passage from the back of the loop |
| (-3.2, 5.9) | Stone slab with a gourd on it. Behind it steps go down to a tunnel towards the Apothecary (the map's secret passage) |
| x -4.5 to -9, y 9 | Cleft open to the sky, steps, and the north gate to the Sutra Pavilion (sill 0.42 up). The way out |

Every passage is at least 1.15 m wide and 2.1 m high (`check.py`), the slab's doorway 0.96 m.

The 27 spots for 360-degree pictures are `PANO` in `build.py`.

## Things a game can use

Each has its own object, with its origin at the hinge or base. Open and shut places are stored as the custom properties `pose_open` and `pose_shut`.

| Object | States or use |
|---|---|
| `west_door` | `--state west=open/shut` |
| `north_gate_l`, `north_gate_r` | `gate=open/shut`, shut in the main pictures |
| `tunnel_slab` | `tunnel=open/shut`. Slides sideways into the rock |
| `makeup_lid` | `box=open/shut` |
| `blank_mask` | `mask=on/off`, on the seventh stool. Seen from the fork |
| `bamboo_hat` | `hat=on/off`, in the boat |
| `opera_robe`, `water_sleeve_left`, `water_sleeve_right` | `robe=on/off`, in the dressing place |
| `wet_footprints` | `prints=on/off`. From the water to the dressing place |
| `go_stone_next` | `next=on/off`, the stone somebody was about to play |
| `river_lamp_1` to `_7` | Six burn; the seventh is dark. Flames are `river_flame_1` to `_6` |
| `niche_lamp_1` to `_8`, `chime_lamp`, `nook_candle`, `court_lantern`, `boat_lantern` | Lamps. Flames and light are apart, in the collections `Candles` and `Lamps` |
| `chime_1` to `_5`, `chime_mallet` | Chimes from large to small, each hangs from its own cord |
| `stele_face` | Empty flat front, 66 x 106 cm, for words written in play |
| `stool_1` to `_7`, `go_bowl_black`, `go_bowl_white`, `paint_dish_1` to `_3`, `face_brush`, `script_page`, `bronze_mirror`, `boat_pole` | Loose props |

There is no blood or injury anywhere. For another night the collection `Only tonight` (footprints, dry leaves) and the objects above can be taken away or
replaced without touching the rock.

## Joining the neighbours

- The hall's lane ends in a wall at the hall's y = 11.6, part of its object `side_lane`. The grotto's west door stands in that place, so that wall has to be
  opened when both are loaded.
- `Beyond the west door` and `Beyond the north gate` are stand-ins for the neighbours. Hide each once the real room is loaded.
- In the Opera Stage's axes the strip x 48 to 56, y 18.3 to 21 stays free for the path from the north gate. The Counting House keeps to x < 48.
- `west=shut` closes the grotto off with no light behind the door, for scenes that end in the lane.

## Files

`rock.py` says where the caves run and what must stay free, `stones.py` loads the scans and stacks them, `wear.py` chips and wears cut stone, `scans.py` fetches
the scans, `surfaces.py` the materials, `grounds.py` walls, doors, floor, pond and plants, `furnishings.py` the props, `light.py` lamps and cameras,
`build.py` the command line, `check.py` the measurements.
