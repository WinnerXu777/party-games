# Ancestral Hall (祠堂)

The room east of the Opera Stage on the Midnight Manor map, modelled for Blender 5.2 in the same style and with the same mesh kit
(`../opera_stage`). First version: the model is complete enough to walk through, the look is still being tuned.

```
python3 -m venv venv && venv/bin/pip install "bpy==5.2.*" numpy scipy scikit-image pillow
venv/bin/python build.py --out /tmp/hall                                                   # a minute: ancestral_hall.blend, textures packed
venv/bin/python build.py --open /tmp/hall/ancestral_hall.blend --out /tmp/hall --render enter,altar_near
venv/bin/python build.py --open ... --out ... --render enter --lamps off                   # hand lantern and faint moon only
venv/bin/python build.py --open ... --out ... --render enter --lamps even                  # flat neutral light, no flames: for a game that lights the picture itself
venv/bin/python build.py --open ... --out ... --render coffin --state coffin=shut,doors=shut
venv/bin/python build.py --open ... --out ... --pano all --lamps even --width 3072 --samples 10 --resume     # 360-degree pictures for a game
venv/bin/python build.py --open ... --out ... --pano all --width 4096 --samples 16 --resume                  # the same, lamp-lit night
venv/bin/python build.py --open ... --out ... --depth all --width 3072 --resume                              # matching distances; pack with ../pack_depth.py
```

A second state needs only the part that changes: `--change coffin=open` looks from every spot, renders that part over the first pictures in the same
folder and saves complete pictures as `even_<spot>_coffin_open.png` (all six changes together cost about nine whole pictures).

```
venv/bin/python build.py --open ... --out ... --lamps even --width 3072 --samples 10 --resume --change coffin=open --depth all
```

`--lamps even` uses the settings of `games/toomany/art/even_light.py`, so these pictures match the Opera Stage's. `--tag` adds an ending
to the file names.

## Layout

Metres, floor at 0, front doors facing -Y, X = 0 through the middle. In the Opera Stage's axes the hall stands at (36.4, 1.8, 0.45) turned
by -90 degrees: over the east bridge, through the moon gate (which fills the garden wall at x = 30), doors facing west.

| Where | What |
|---|---|
| y -6.2 to -0.9 | Forecourt: moon gate, wet paving, bamboo that throws its shadow on the paper doors |
| y -16 to -6.4 | Collection `Beyond the gate`: a stand-in for the bridge and garden. Hide it when the Opera Stage is loaded beside the hall |
| y 1.8 | Door wall: 14 lattice leaves; the middle pair stands open |
| y 1.8 to 7.8, x -5.5 to 5.5 | The hall. Four corners are free to stand in, with at least 1 m to walk along the walls between them (the back wall by way of the passage) |
| y 6.4 to 7.75 | Shrine with five steps of tablets, closed at the back by a board screen |
| y 7.8 to 9.6 | Passage behind the shrine: in on the left through the silk curtains, out by the side door (x -5.6, y 8.65) |
| x -7.6 to -5.9, y 6.5 to 11.6 | Walled lane outside the side door |

The 25 spots for 360-degree pictures are `PANO` in `build.py`. `corner_fl`, `corner_fr`, `corner_bl` and `corner_br` are the four corners.
From `censer` a player looks down into the censer and sees all seven blank tablets; `coffin_in` lies in the coffin looking up. `drawer` crouches in front of the hidden drawer. `passage_w` and `passage_e` face the two halves of the boards
behind the shrine, and `peephole` looks through the chipped joint in them, between two tablets, into the hall.

## Things a game can use

Every object has its own name and turns or slides about its own hinge or base.

| Object | States or use |
|---|---|
| `door_centre_3`, `door_centre_4` | `--state doors=open/shut` |
| `side_door` | `side=open/shut` |
| `passage_door_3`, `passage_door_4` | `passage=open/shut`, the right-hand way behind the shrine |
| `coffin_lid` | `coffin=open/shut`. The coffin is hollow and empty |
| `shrine_drawer` | `drawer=open/shut`, hidden behind the middle carving under the shrine |
| `tablet_red_cloth` | `cloth=on/off`, over `name_tablet_2` |
| `name_tablet_1` to `_7` | Large tablets with empty flat fronts, for names written in play |
| `tablet_<step>_<n>`, `tablet_founder` | The other ancestors. Step 3 has a gap; `tablet_2_10` faces away; `tablet_4_09` has no name |
| `passage_lamp`, `passage_flame` | `lamp=on/off`: one lamp left burning on a wall shelf behind the shrine. Without it the passage is black at night |
| `passage_stool` | Stands under the peephole, which is 2.2 m up because the steps of tablets block every lower view |
| `back_screen` | Seven flat boards side by side, with rails at 1.3 m and 2.6 m |
| `bronze_censer`, `incense_sticks` | The opening is 25 cm across |
| `white_silk_sash`, `white_silk_swag` | The sash hangs over the right-hand beam |
| `family_register` | One name is blacked out |
| `candle_left`, `candle_right`, `oil_lamp_1` to `_4`, `lantern_left`, `lantern_right` | Flames and their lamps are apart, in the collections `Candles` and `Lamps` |
| `cushion_1` to `_3`, `chair`, `brazier`, `paper_boy`, `paper_girl`, `wine_cup_*`, `dish_*`, `rice_bowl` | Loose props |

Open and shut positions are stored on each object as the custom properties `pose_open` and `pose_shut`.

The family name 沈 and all names on the tablets are made up; change `FAMILY` in `artwork.py` to rename the house.

## Wear and age

Smooth noise makes everything look equally cloudy, so wear is painted where it has a reason to be (`wear.py`). The last step of a build, `surfaces.settle_dust`,
looks at what really stands where and paints from that:

- `floor_wear_*.png`: red is dust (along walls, round every foot, under furniture), green is polish along the walking lines in `wear.WALK`, blue is damp. `floor_marks_*.png` has soot, ash, wax, drag marks and footprints with alpha. Both cover `wear.FLOOR` in hall metres, so they can be laid over any floor material, also in a live 3D engine.
- `<table>_marks_*.png` and `<table>_data_*.png`: dust with a clean ring under each thing on the table, wax and ash beside the candles and censer, scratches, and wood worn bare along the front.
- `tile_color.png`, `tile_data.png`: eight floor tiles with chips, pits, scratches and hairline cracks. Each tile on the floor takes one at random and turns it.

Move a table and build again: the dust follows. File names carry a hash of the layout, so old ones can be deleted at any time.

`papercraft.py` makes the paper boy and girl (moulded heads, printed robes torn open over bamboo hoops, soul banners). `portraits.py` paints the three ancestor portraits.

## Making another room the same way

- `opera_stage/kit.py` builds the meshes, `opera_stage/materials.py` and `surfaces.py` the shaders. Import them; do not copy them. `artwork.reliefs()` holds
  the carvings, `drapery.py` the cloth. `surfaces.make_all` also makes a few materials that only the shared templates (bamboo, tiles) ask for.
- `MANOR` in `build.py` places the room on the Opera Stage's axes. Keep local coordinates simple and give the new room its own `MANOR`.
- Give each thing a player can use its own object with its origin at the hinge or base, and store its states with `hall.poses`.
- `build.py` needs `PANO`, `pano_camera`, `join_seam` and `set_state` under those names: `games/toomany/art/even_light.py` and the commands above use them.
- Draft every spot at `--width 1024 --samples 8 --lamps even` first (10 seconds each). It shows gaps, light leaks and things too near the camera.
- In flat light, polished lacquer mirrors the bright floor and looks like glass. `light.even` takes the coat off and hides the flames.
- Two faces in the same plane turn black. Let one stand a few centimetres proud, and run stone footings along the foot of outside walls against light leaks.
- Show something behind every opening (gate, side door, window), or the picture ends in empty sky.
- On 4 CPU cores a 3072-wide picture takes about 2 minutes in flat light with 10 samples (8 and 20 samples look the same after denoising), and
  roughly 5 minutes or more lamp-lit with 16.

## Files

`artwork.py` paints the pictures and the carving height fields, `surfaces.py` the materials, `hall.py` the building, `furnishings.py` the props,
`drapery.py` settles the cloth with Blender's solver and caches it, `light.py` the light and cameras, `build.py` the command line.
