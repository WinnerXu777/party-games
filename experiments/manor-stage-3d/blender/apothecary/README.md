# The Apothecary 药房

Part B3 of round five, after the plan in `docs/manor-horror/antigravity-apothecary-plan.md`. The west half was shown first as a sample; after the yes to it the rest was built. The room is complete.

Walls, floor, ceiling, doors, wood and cloth come from the tools and materials of the [family house](../family_house/README.md) and the [servants' room](../servants_room/README.md).

## What one finds

- **The cabinet.** A hundred drawers with brushed names of real herbs. Twenty-four of them open: they come out 30 cm and tip over the bar they rest on. They have no rear end and the cabinet has no back behind them, so one looks through into the passage. When the stub of candle there burns, one sees its flame through the drawer 肉桂.
- **One name is scraped off**, down to the pale wood. That drawer is empty.
- **The passage** behind it, 70 cm wide, with a stool at its end and a loose tile in its floor. One can stand there and hide.
- **The counter**, two drawers, a cupboard, and an iron boat mortar under it. On it six cups that do not belong together, a silver needle on a cloth, seven packets of medicine of which the last is untied and empty, a small scale, a book of prescriptions, a bronze pestle and bowl, a porcelain jar and an oil lamp. Over it hangs a rack with herbs.
- **The curtain**, three narrow widths of linen with a mended place. It is one thing in two shapes, and one can stand behind it.
- **The bronze figure** 针灸铜人 behind the curtain, 1.7 m with its block, 232 points of inlaid brass, three needles in it. It can turn aside by 25 degrees.
- **The stove**: a medicine pot with its lid, an iron cauldron, embers, and an ash box behind a loose tile. Round it a shelf with jars, packets and bowls, firewood, a palm-leaf fan and a hanging lamp.
- **Two doors** of planks. The one to the tunnel has a bar that comes out of the wall, the one at the top of the stair has a bolt.
- **Dry mud prints** from the tunnel's door to the curtain, and none back.

No label can be read as a message. Names such as 当归 (should go home) or 独活 (alone alive) were left out on purpose; [labels.py](labels.py) lists all of them. The book has a recipe on its right page, and on its left seven times "upper house, one dose" and then a date. Nobody has to read it to play.

## Numbers

| | Room | Limit |
| --- | --- | --- |
| Triangles | 112,509 | 135,000 |
| Files for the phone, with gzip | 1.64 MB (2.06 MB without) | 1.9 MB |
| of it the sheet with the labels and the book | 0.41 MB | |

`check.py` moves everything that opens, all the way, and measures the hiding places, 94 movements and places in all: nothing to look at. Ways: 1.2 m on the stair, 1.1 m past the counter, 1.15 m through the curtain, 0.8 m past the cabinet at both ends (the passage itself is 0.7 m between wall and cabinet; the measuring grid is 5 cm).

89 things: 37 open, 33 can be lifted, 12 break, 4 give light, 39 hide something, two of them a person. 7 named places to put something down.

## Different from the plan

- 24 drawers open instead of 28. The two columns where the curtain hangs stay shut, because a drawer would push into it.
- The bronze figure stands 23 cm further east, on a smaller block, so that the way out of the passage stays 0.8 m wide.
- The tunnel's door opens to 80 degrees; between its open leaves about 0.9 m are free.
- The needle on the counter is bright when the night begins and can turn black (`1`).

## Not tried

- Not on a real phone, nor in the game itself. All pictures come from the game's renderer on a computer.
- 103 parts that can move are more than in the other rooms. How a phone copes has to be seen on one.
- The hand lantern hangs below the eye: the top of the shelf and of the cabinet stay dark unless another light burns.

## Build

P, NPM and TEX as in the [family house's README](../family_house/README.md#set-up), OUT outside the repo. All together about two minutes.

```
P labels.py sheets                                                                  # only after a change of the labels
P ../family_house/live/sheets.py --own sheets --tex TEX --node NPM --out OUT/tex
P build.py --tex OUT/tex --out OUT                                                  # OUT/apothecary.blend
P phone.py --blend OUT/apothecary.blend --tex OUT/tex --node NPM --out OUT/phone
P check.py --raw OUT/work/raw --objects OUT/phone/apothecary/objects.json --walk live/walk.json
node ../family_house/live/shoot.js OUT/phone/whole PICTURES live/pictures.json all 1280 720 2 OUT/tex
```

## For the game

[phone/apothecary](phone/apothecary) is what it loads. Axes: metres, x east, y north, z up, zero in the south-west corner of the hall; `place` in objects.json puts that point into the manor at (48.46, 13.55, -0.84), not turned.

| Thing | States | |
| --- | --- | --- |
| `apothecary.cabinet.drawer_01` to `_24` | `shut`, `open` | counted from the top left; 08 is the one without a name, 03 looks at the candle |
| `apothecary.lane_door`, `apothecary.tunnel_door` | `shut`, `open` | to the forecourt of the grotto, and to its tunnel |
| `apothecary.lane_door.innerBolt1`, `apothecary.tunnel_door.bar` | `0`, `1` | they move only while the door is shut; at `1` it stays shut |
| `apothecary.curtain` | `shut`, `open` | shut when the night begins |
| `apothecary.bronze_figure` | `0`, `1` | `1` is turned aside. Its needles go with it |
| `apothecary.silver_needle` | `0`, `1` | bright, black |
| `apothecary.cups.cup1` to `cup6`, `apothecary.herb_jar` | `whole`, `broken` | the pieces lie in front of the counter |
| `apothecary.prescription_book`, `apothecary.floor_tile`, `apothecary.counter.door`, `.drawer1`, `.drawer2` | `shut`, `open` | |
| `apothecary.passage.candle`, `apothecary.stove.fire`, `apothecary.oil_lamp`, `apothecary.hanging_lamp` | `out`, `lit` | all out when the night begins |
| `apothecary.stove.pot`, `.cauldron`, `.ash_box`, `apothecary.water_jar`, `apothecary.herb_jar` | `shut`, `open` | their lids |
| `apothecary.mortar.wheel`, `apothecary.drying_rack` | `0`, `1` | rolled, swung |

When the grotto is joined:

- Leave out `apothecary.stop.lane` and `apothecary.stop.tunnel`: dark panels behind the two doors. `apothecary.stop.backing` and `apothecary.stop.shade` stay; they keep light out of the joints.
- The grotto's rock reaches into this room's place. In the grotto's own axes these two boxes have to be free of rock and boulders: x -5.05 to -2.15, y 0.80 to 2.60, z -1.27 to 2.35 (the stair); x -9.10 to -5.05, y 0.16 to 4.50, z -1.27 to 1.35 (the room). The plug at the end of its tunnel, at (-5.60, 3.20), goes too.

Materials: the CC0 scans of the family house. The labels and the book are painted by labels.py with Ma Shan Zheng (SIL Open Font License). The bronze figure is made by [figure.py](figure.py) from a formula, with scikit-image and Blender.
