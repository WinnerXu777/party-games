# The Apothecary 药房: the west half, as a sample

Part B3 of round five, after the plan in `docs/manor-horror/antigravity-apothecary-plan.md`. Built is only what the review needs: the foot of the stair, the hundred-drawer cabinet, the passage behind it, the curtain, and the stove with its pot. **The rest waits for the review.**

Walls, floor, ceiling, wood and cloth come from the tools and materials of the [family house](../family_house/README.md) and the [servants' room](../servants_room/README.md).

## What one finds

- **The cabinet.** A hundred drawers with brushed names of real herbs. Ten of them open: they come out 30 cm and tip over the bar they rest on. They have no rear end and the cabinet has no back behind them, so one looks through into the passage. When the stub of candle there burns, one sees its flame through the drawer 肉桂.
- **One name is scraped off**, down to the pale wood. That drawer is empty.
- **The passage**, 70 cm wide, with ten holes in rough boards, a stool at its end, and lime that a back has rubbed off the wall. Nothing says who sat there.
- **The curtain**, three narrow widths of linen with a mended place. It is one thing in two shapes, shut and open, and one can stand behind it.
- **The stove**, clay over brick: a medicine pot with its lid, an iron cauldron, embers, and an ash box behind a loose tile. Round it a shelf with jars, packets and bowls, firewood, charcoal, a water jar, a palm-leaf fan.
- **Dry mud prints** from the tunnel's opening to the curtain, and none back.

No label can be read as a message. Names such as 当归 (should go home) or 独活 (alone alive) were left out on purpose; [labels.py](labels.py) lists all of them.

## Numbers

| | Sample | Limit for the whole room |
| --- | --- | --- |
| Triangles | 69,110 | 135,000 |
| Files for the phone | 1.50 MB, 1.23 MB with gzip | 1.9 MB |
| of it the sheet with the labels | 0.41 MB | |

`check.py` moves everything that opens and measures the hiding places, 36 movements and places in all: nothing to look at. Ways: 1.2 m on the stair, 1.3 m through the curtain, 0.8 m past the cabinet at both ends (the passage itself is 0.7 m between wall and cabinet; the measuring grid is 5 cm). 17 hiding places, one of them for a person.

## Not built, not tried

- Not built: the counter, the bronze figure, the two real doors, the lamp. Old boards (`apothecary.stop.lane`, `apothecary.stop.tunnel`) stand where the doors will go; `doors.json` says where that is.
- Not tried on a real phone, nor in the game itself. All pictures come from the game's renderer on a computer.
- live.js turns and moves a drawer at the same time, so on its way out its floor dips up to 12 mm into the bar below. At rest and pulled out it is right. If it shows, the game can pull first and tip after.
- The hand lantern hangs below the eye: the top of the shelf and of the cabinet stay dark unless the stove or the candle burns. It is the same in the servants' room.
- Behind the jars on the shelf and between a few ceiling boards a very faint blue edge can be seen in the dark.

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
| `apothecary.cabinet.drawer_01` to `_10` | `shut`, `open` | from the top; 05 is the one without a name. 02 looks at the candle |
| `apothecary.curtain` | `shut`, `open` | shut when the night begins |
| `apothecary.passage.candle`, `apothecary.stove.fire` | `out`, `lit` | both out when the night begins |
| `apothecary.stove.pot`, `.cauldron`, `.ash_box`, `apothecary.water_jar` | `shut`, `open` | their lids |

Materials: the CC0 scans of the family house. The labels are painted by labels.py with Ma Shan Zheng (SIL Open Font License).
