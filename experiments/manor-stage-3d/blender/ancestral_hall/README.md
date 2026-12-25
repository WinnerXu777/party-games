# Ancestral Hall (祠堂)

The room east of the Opera Stage on the Midnight Manor map, modelled for Blender 5.2 in the same style and with the same mesh kit
(`../opera_stage`).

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
| y -10.3 to -6.4 | The path from the bridge's last slabs to the moon gate |
| y -20 to -10.3 | Collection `Beyond the gate`: a stand-in for the bridge and garden. Hide it when the Opera Stage is loaded beside the hall |
| y 1.8 | Door wall: 14 lattice leaves; the middle pair stands open |
| y 1.8 to 7.8, x -5.5 to 5.5 | The hall. Four corners are free to stand in, with at least 1 m to walk along the walls between them (the back wall by way of the passage) |
| y 6.4 to 7.75 | Shrine with five steps of tablets, closed at the back by a board screen |
| y 7.8 to 9.6 | Passage behind the shrine: in on the left through the silk curtains, out by the side door (x -5.6, y 8.65) |
| x -7.6 to -5.9, y 6.5 to 11.6 | Walled lane outside the side door |

The 25 spots for 360-degree pictures are `PANO` in `build.py`. `corner_fl`, `corner_fr`, `corner_bl` and `corner_br` are the four corners.
From `censer` a player looks down into the censer and sees all seven blank tablets; `coffin_in` lies in the coffin looking up. `drawer` crouches in front of the hidden drawer. `passage_w` and `passage_e` face the two halves of the boards
behind the shrine, and `peephole` looks through the chipped joint in them, between two tablets, into the hall.

## Everything can be touched

Every thing a person would call by its own name is its own object, every moving piece turns on its own hinge, and there is something finished behind and inside
everything that opens (see `docs/manor-horror/objects.md` for the agreement with the game). Nodes are named `hall.<thing>.<part>`, for example `hall.coffin.lid`.

`objects.py` holds one table of all things. The build uses it to name the nodes, measures hinges, sizes and free space on the finished model, and writes
`objects.json` beside the blend; a copy of the latest one is in this folder. 222 things, 328 parts. To add a thing: build it, then add one line to the table.

| Action | Things |
|---|---|
| open, search | 14 front door leaves, 4 passage doors, side door, coffin, shrine drawer, 2 shrine cupboards, flap in the board screen with two pigeonholes, 2 register table drawers, 6 loose floor tiles, 2 loose wall panels, 2 loose bricks, both halves of the altar cloth, 2 passage curtains, 3 portraits that roll up (a niche is behind `portraitA`), red cloth, 7 name tablets whose front slides up |
| lift | 119 things: every bun, orange, cup, incense stick, tablet, candle, lamp, note, the bell, wooden fish, moon blocks, fortune sticks, tongs, brush, hats and banners |
| move | cushions (tile C lies under the middle one), chair, stool, door bar, 13 paper heaps, great board, 2 couplets, sash, the paper children's heads |
| break | door papers, 2 vases, bowl, 3 cups, 2 candles, 3 incense sticks, 7 name tablets, 3 portraits, 20 cobwebs |
| light | 2 candles, stub, 4 oil lamps, passage lamp, 2 lanterns, brazier, 3 incense sticks, 4 coils |
| strike | bell, wooden fish, doors, coffin, walls, screen, tables and more; `loud` marks the ones everybody hears |

What `objects.json` says beyond the agreement: `start` (the states when the night begins), `shown` (the node is there only in these states, so a vase is two nodes and
a rolled scroll is another node than a hanging one), `poses` (every position, when a movement is more than one hinge or slide), `on` (goes along with another node),
`needs` (a state that must come first, such as shut doors before the bar), `covers`, `home`, `values` (what each pose means in words) and `fits_a_person`.

States for rendering take the same names: `--state coffin=shut,vaseW=broken,paperGirl=3,portraitA=open,oilLamp2=out`. Short names for groups are in `GROUPS` in `build.py`
(`doors`, `side`, `drawer`, `passage`, `cloth=on/off`, `lamp=on/off`).

`check.py OUT/ancestral_hall.blend` puts everything in every state and lists parts that run into each other, hiding places that are too small, spots that are not
free, writing faces that are not flat and things nobody can stand at, then compares the room with the game's minimum. Contacts of about a centimetre and
overlapping paper are fine.

Helpers for other rooms: `touch.shards` (a turned vessel in pieces), `touch.snap` (anything broken across), `touch.slashed` and `hall.torn` (cuts and tears with clean edges),
`touch.gathered` (a curtain tied back), `drapery.heap` (cloth on the floor), `hall.hollow` (a lined hole), `hall.brick_patch` (bare bricks with one missing), `objects.Room.free_box` (measures a hiding place).

The family name 沈 and all names on the tablets are made up; change `FAMILY` in `artwork.py` to rename the house.

## Drawn live, for phones

`live/` makes a light copy for the browser: walk round with a lantern, touch everything. `live/game.py` makes the copy that stands next to the courtyard in the game. The model here keeps all its detail. See `live/README.md`.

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
- Give each thing a player can use its own object with its origin at the hinge or base, and store its states with `hall.poses` and `shown=`. `objects.py` and `check.py` need only a new table.
- `build.py` needs `PANO`, `pano_camera`, `join_seam` and `set_state` under those names: `games/toomany/art/even_light.py` and the commands above use them.
- Draft every spot at `--width 1024 --samples 8 --lamps even` first (10 seconds each). It shows gaps, light leaks and things too near the camera.
- In flat light, polished lacquer mirrors the bright floor and looks like glass. `light.even` takes the coat off and hides the flames.
- Two faces in the same plane turn black. Let one stand a few centimetres proud, and run stone footings along the foot of outside walls against light leaks.
- Show something behind every opening (gate, side door, window), or the picture ends in empty sky.
- On 4 CPU cores a 3072-wide picture takes about 2 minutes in flat light with 10 samples (8 and 20 samples look the same after denoising), and
  roughly 5 minutes or more lamp-lit with 16.

## Files

`artwork.py` paints the pictures and the carving height fields, `surfaces.py` the materials, `hall.py` the building, `furnishings.py` the props,
`drapery.py` settles the cloth with Blender's solver and caches it, `touch.py` second states and small things, `objects.py` the table of touchable things, `check.py` its test,
`light.py` the light and cameras, `build.py` the command line.
