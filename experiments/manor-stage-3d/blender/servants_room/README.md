# The servants' room 下房

Part 5 of [living-quarters.md](../../../../docs/manor-horror/living-quarters.md): the furnished servants' room of the family house. The walls, doors and floor come from [family_house](../family_house/README.md); everything that stands, lies and hangs in the room is here.

Six people sleep here on one long brick bed, the men in the north, the women in the south, a blue curtain between them. Everything the six own is there six times: pegs, sandals on the floor, a quilt rolled up in the morning. But the bed has seven places. The seventh lies right behind the curtain, its quilt is spread out, its pillow has a hollow, and the wooden edge in front of it is worn deeper than anywhere else. Six bells hang by the back door, for five people of the family. The cord of the sixth goes nowhere.

- **You only want to see it?** The pictures by lantern light and the full Blender file are in Caleb's Drive: [family-house / servants_room](https://drive.google.com/drive/folders/1DHC2TsGr5VvCsbOhgxZTT3g1XpRzBzND). It opens for the people Caleb has shared it with. The Blender file has 51 MB and lies there in eight parts; HOW_TO_JOIN.txt beside them has the one line that joins them.
- **You put it into the game?** Read "For the game" and take [phone/servants](phone/servants).
- **You change it?** Read "Build".

## Build

Set up P, NPM and TEX as in the [family house's README](../family_house/README.md#set-up). Then in this folder, with OUT outside the repo:

```
P papers.py sheets                                                                  # 3 s, only after a change of a painted picture. "sheets calico reed papers" paints only these
P ../family_house/live/sheets.py --own sheets --tex TEX --node NPM --out OUT/tex    # half a minute, once and after every change of a sheet
P live/walk.py                                                                      # only after moving furniture
P build.py --tex OUT/tex --out OUT                                                  # 10 s: OUT/servants_room.blend, the whole house with this room furnished
P ../family_house/live/phone.py --blend OUT/servants_room.blend --tex OUT/tex --node NPM --out OUT/phone --here live --zones servants,whole
P ../family_house/live/check.py --raw OUT/work/raw --objects OUT/phone/whole/objects.json --walk OUT/work/walk.json --own servants
node ../family_house/live/shoot.js OUT/phone/whole PICTURES live/pictures.json all 1280 720 2 OUT/tex
```

`--parts shell` at build.py leaves out the yard and the roofs and is enough while you work.

## For the game

| | Triangles | MB | MB with gzip | Limit |
| --- | --- | --- | --- | --- |
| Room and furniture | 89,221 | 1.28 | 0.95 | 90,000 / 1.3 |
| Its own painted pictures, `add/` | | 0.98 | 0.98 | on top of it |

`phone/servants` takes the place of `family_house/phone/servants`; it brings the same walls and doors. [objects.json](phone/servants/objects.json) lists everything that can be done, in house axes and in the format of objects.md. [live/walk.json](live/walk.json) has the walking area and what stands in it. The free way from the front door to the alley door is 1.1 m wide.

What the game has to do itself. `servants.` is left out:

| Part | States | What for |
| --- | --- | --- |
| `bell_board.bell1` to `bell6` | `0` still, `1` and `2` trembles, `3` and `4` rings | Swing it between two states of a pair, and end on `0`. Bells 1 to 5 belong to the old master, the lady, the child, the young lady and the eldest son. The sixth has no tag, and its cord is knotted to a nail |
| `bed.quilt7` | `spread`, `back`, `rolled` | Lies spread out when the night begins. The scare: somebody rolls it up neatly, the room is empty for a while, and it is spread again |
| `bed.pillow7` | `hollow`, `full` | Begins hollow. The other six begin `full` and can become hollow too |
| `bed.shoes` | `0` toes away from the bed, `1` towards it | The shoes of the seventh, cloth among straw |
| `curtain_feet` | `0` nothing, `1` there | Toes of two boots under the shut curtain, for one phone only. Set it back to `0` when somebody opens the curtain |
| `bell_tag` | `0` on the bottom of the vat, `1` floats | The missing tag, 空房, "empty room". It is seen as soon as the lid is off and it floats; on the bottom the water hides it |
| `stove_god.plaster` | `shut`, `open` | The Kitchen God tells heaven what the house has done. Somebody has pasted a black plaster over his mouth. It can be turned up |
| `lamp.candle`, `oil_lamp`, `paper_lantern`, `incense` | `out`, `lit` | All dark when the night begins. `light` says where their light comes from and how strong it is |

- **Two things need a second light.** The hand lantern hangs below the eye and does not reach into the laundry basket nor onto the high shelf. With the steward's lamp or the oil lamp lit one sees both. That is meant: in the dark one has to feel inside.
- **The dice** lie under the porter's mat (`straw_mat3` covers `dice`). On the table he has one coin left.
- **The loose brick** in the chimney is not the loose brick in the floor of the empty house (`house.servants.floorBrick`). Both are there, both hide something.

### What is in it

96 things. `servants.` is left out below.

| Where | Things |
| --- | --- |
| Long bed | `bed`, `bed.quilt1` to `7`, `bed.pillow1` to `7`, `bed.shoes`, `middle_curtain`, `curtain_feet`, `stove_opening`, `stage_shoe` (the boot in it), `sandals1`, `sandals2` |
| Chimney | `loose_brick`, `alley_slat`, `stove_god`, `stove_god.plaster`, `incense`, `sugar_dish`, `firewood`, `tongs` |
| Window | `washing1` to `3`, `socks`, `sole`, `comb` |
| By the alley door | `bell_board` with `bell1` to `6` and `tag1` to `5`, `clapper`, `garlic`, `stool` |
| East wall | `pegs`, `lamp`, `knife_roll`, `lantern_pole`, `paper_lantern`, `apron1`, `apron2`, `bat`, `shelf`, `bundle1`, `bundle2`, `small_box`, `bench`, `wash_tub`, `washboard`, `sandals3`, `low_cupboard`, `teapot`, `dice_note`, `bowl_lid`, `pickle_jar`, `oil_lamp`, `chopstick_tube`, `bowl1`, `bowl2`, `broom`, `straw_hat` |
| Back corner | `laundry_basket`, `water_vat`, `ladle`, `bell_tag`, `low_table`, `straw_mat1` to `3`, `dice`, `cup1` to `3`, `coins1` to `3`, `nut_dish` |

| Asked for a bedroom | Here |
| --- | --- |
| 3 hiding places of 2 kinds | 24: stove opening, water vat, laundry basket, low cupboard, loose brick, behind the firewood, behind the curtain (a person fits), under the seventh quilt, seven pillows, two bundles, small box, two aprons, wash tub, pickle jar, straw hat, and from the house the loose brick in the floor |
| 2 things to lift | 60 |
| 2 spots to put something | 4: two on the bench, basket, stool |
| 1 breakable | teapot, bowl lid, bell tag, paper lantern, print of the Kitchen God |
| 1 flame | steward's lamp, oil lamp, paper lantern, incense |
| Something that moves and shows what is behind it | firewood, third straw mat, curtain |
| 3 clear writing surfaces | 4 pieces of wall, 2 of floor, 30 faces on things |
| 1 loud thing | six bells, clapper, iron stove door, washing bat |
| 1 dark corner | southeast, northwest behind the chimney, northeast by the vat |

What is written in the room, and nothing else is: 老爷, 太太, 小少爷, 小姐, 大少爷 on five tags and 空房 on the sixth; the six trades over the pegs, 管家 steward, 厨子 cook, 门房 porter, 丫头 maid twice, 洗衣 laundress; 沈府 on the porter's lantern; 灶君, 上天言好事 and 回宫降吉祥 on the print; 备弄有人挨门试闩 极轻 on the slat behind the brick; 门房输三局 明早劈柴 on the greasy paper in the cupboard. Over the pegs one reads from right to left. The old ledger leaves behind the bed carry strokes that look like writing and say nothing. Seven of them have a dark mark where a head leans at night.

**What differs from the room sheet.** The teapot stands in the cupboard and not on it, so that it is found and not only seen. The washing line, the dice corner, the shelf and the laundry basket were not on the sheet; without them the east half was empty. The basket is 80 cm high, and by the rule of check.py no person fits into it.

## Checked

check.py: 67 movements and hiding places against 96 things around them, 0 to look at. 28 pictures in the phone's own renderer: from both doors, the hiding places open, the scares.

**Not tried:** a real phone, and the room inside the game. The renderer ran without a graphics card, so the pictures say how it looks and nothing about speed. The room is 779 triangles below its limit: whoever adds something has to take something away.

## Files

`bed.py` the long bed, stove, chimney and washing line · `walls.py` bell board, pegs, shelf and what leans on the walls · `floor.py` cupboard, bench, basket, vat and dice corner · `common.py` places and measures · `papers.py` paints calico, reed mat and papers on the three sheets in `sheets/` · `build.py` puts it together · `live/` numbers for the phone: materials, dark corners, walking area, pictures to take, how far each small thing may be simplified.

Everything painted is made by the scripts here. All materials are the CC0 scans of the family house.
