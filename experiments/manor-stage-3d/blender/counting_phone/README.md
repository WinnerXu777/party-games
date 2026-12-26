# The Counting House for phones

The room of [counting_house](../counting_house) in the form of the family rooms. The model there is Caleb's and was not touched: `export.py` reads the finished Blender file and makes a lighter version of it.

| | Full version | Phone version | Limit |
| --- | --- | --- | --- |
| Triangles | 530,100 | 121,174 | 150,000 |
| Size as files | 20 MB | 3.45 MB | |
| Size as the server sends it, with gzip | | 2.44 MB | 2.5 MB |
| Things that can be used | 836 | 836, and the floor and eight walls for writing | none lost |
| Parts that can move | 108 | 108 | |
| Hiding places | 83 | 83 | |

**The limit of 2.5 MB holds only with gzip,** as in the other family rooms. 0.62 MB of it are the room's own pictures (ledger pages, signs, the lanterns with the name): they are the reason why it is not smaller.

Files for the game: `phone/counting/` with `room.bin`, `light_moon.bin`, `objects.json`, `walk.json`, `doors.json` and `add/` (its own two texture layers, numbered as in ../family_house/live/sheets.py). All other surfaces come from the shared set in `web/tex/v1`.

## Place and doors

The room keeps its own axes. In the manor's axes (zero in the middle of the Opera Stage's courtyard) its zero is at (43.0, 9.4, 0.45), not turned.

| Door | In the manor's axes | Leads to |
| --- | --- | --- |
| `counting.front_door` | x 46.62 to 47.58, y 9.40, z 0.45 | the lane shared with the Ancestral Hall; open when the night begins |
| `counting.back_door` | x 46.42 to 47.42, y 17.20, z 0.45 | its own yard; shut |
| `counting.yard_gate` | x 48.00, y 19.00 to 20.00, z 0.31 | the strip of the Sutra Pavilion, not built yet; shut |

`counting.stop.yard` is a dark board behind the yard gate. Hide it when the strip is there. `Hall stand-in` and the copy of the lane are left out, because the Ancestral Hall brings both. The name board above the front door is this room's and stays.

## What is simpler, and what it looks like now

- **Bamboo:** every 28th spray, each three times as large, on stems with five sides and without twigs. From the house it is the same dark clump with a little more air in it; from close by the leaves are large.
- **Beads of the abacuses:** ten triangles instead of 54. They look the same on the table. The beads of one abacus are now one piece with the frame (`beads.fixed` in objects.json), so single beads cannot be pushed.
- **Roof:** the 4,371 bricks between the rafters are one brick-coloured surface. It can only be seen through the hatch.
- **Surfaces:** old wood, inside plaster, paper, linen and page edges use the shared scans. The plaster inside is more spotted than before, and the boards show a stronger grain.
- **Left out:** dust, floor nails, crumbs of plaster and the path beyond the yard gate.
- **Everywhere:** flatter curves on small things. At arm's length the shoes and the caps show it first.

## What was put right on the way

`check.py` and the pictures found some faults of the full model. The phone version corrects them in `plan.py`; the full version still has them.

- A patch of broken plaster hung in the air before the west window, seen from the yard. Left out.
- The open counter gate lies in front of cash drawers 1 and 2 and of cupboards 1 and 2 under the counter. They now have `needs`: the gate must be shut first, and the gate can only be opened again when they are shut.
- The hatch to the loft can only be shut when the ladder is taken away. That is in `needs` too.
- The counter gate, the yard gate and the door of cupboard 1 stop a little earlier, at the wall instead of in it.
- Three hiding places were a few centimetres larger than the space in them.

## Build it

```
python ../counting_house/build.py ...                       # the full model, as in its README
python ../family_house/live/sheets.py ...                   # the textures, with the sheets of this folder
python phone.py --blend OUT/counting_house.blend --tex TEX --node NPM --out PHONE                   # 50 seconds
python check.py --raw OUT/work/raw --objects PHONE/counting/objects.json --walk live/walk.json      # 0 to look at
node ../family_house/live/shoot.js PHONE/whole PICTURES live/pictures.json all 1280 720 2 TEX
```

`things.py` compares the ids with the list of the full version each time and prints what is lost: at the moment nothing. `counting.wall_niche` has no shape of its own in either version.

After a change look at the reflections: from some places the middle of the room sees one far too bright point, and then everything near the windows shines blue. Moving `probe` in `live/about.json` by a few centimetres cures it.

Ways: 1.4 m on the public side, 0.9 m through the counter gate, 1.0 m from there to the back door and through it, 1.7 m in the yard.

**Not tried:** a real phone, and the game itself with this room in it. The pictures come from the game's renderer on a computer without a graphics card.

The scripts of ../counting_house run as they are when they get their folders as arguments. Only `live/test/run.sh` and the scripts beside it still carry paths of an older machine (`/tmp/live`, `/tmp/ch3`); they are not needed here.
