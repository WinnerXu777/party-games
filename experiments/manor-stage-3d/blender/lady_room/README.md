# The lady's bedroom 太太房

Part 6 of [living-quarters.md](../../../../docs/manor-horror/living-quarters.md): the lady of the house has every key and counts everybody, every evening. The empty room comes from [family_house](../family_house/README.md), everything that stands in it is built here.

- **You only want to see it?** The pictures by lantern light are in Caleb's Drive: [family-house / lady_room](https://drive.google.com/drive/folders/1gstRd3Hth27sUGLPfYIrFefFxuIOT9CJ). It opens for the people Caleb has shared it with. The full Blender file, `lady_room.blend`, lies there in 10 parts (`lady_room.blend.001` to `.010`), because our connection to the Drive takes 7 MB a file. `HOW_TO_JOIN.txt` next to them has the one line that joins them. `build.py` makes the same room in 15 seconds.
- **You put it into the game?** Read "For the game".

| | |
| --- | --- |
| Triangles | 82,763 of 90,000, with the room itself and all shapes that are only seen later |
| Files for the phone | 1.24 MB of 1.3 MB, and 0.45 MB for the room's own two picture sheets |
| Things | 70 of its own with 87 parts that open, move, break or appear, in `phone/lady/objects.json` |
| Free way | 1.7 m from the front door to the back door, and from there to the living room |
| check.py | 0 to look at |

## Build and look

Set up P, NPM and TEX as [family_house/README.md](../family_house/README.md) says. Then, in this folder:

```
P paint.py --fonts FONTS                                                                                       # 10 s, only after a change of a picture: sheets/lady_things.png
P drape.py                                                                                                     # 40 s, only after a change of a cloth or of what it hangs over: sheets/drapes.npz
P ../family_house/live/sheets.py --own sheets --tex TEX --node NPM --out OUT/tex                               # 40 s, once, and after every change of a picture
P live/walk.py && P build.py --tex OUT/tex --out OUT                                                           # 15 s: OUT/lady_room.blend, textures packed into it
P reflection.py --blend OUT/lady_room.blend --people PEOPLE --node NPM                                         # 5 min, only if the bed or the view of it changes: sheets/lady_mirror.png. Then sheets.py and build.py again
P ../family_house/live/phone.py --blend OUT/lady_room.blend --tex OUT/tex --node NPM --out OUT/phone --here live --zones lady             # 80 s
P live/glass.py --work OUT/work                                                                                # 2 s: the glass of the mirror stays clean
P ../family_house/live/phone.py --blend OUT/lady_room.blend --tex OUT/tex --node NPM --out OUT/phone --here live --zones lady,whole --from pack      # 30 s
P ../family_house/live/check.py --raw OUT/work/raw --objects OUT/phone/whole/objects.json --walk OUT/work/walk.json --own lady
node ../family_house/live/shoot.js OUT/phone/whole PICTURES live/pictures.json all 1280 720 2 OUT/tex
```

`OUT/phone/lady` is what lies in `phone/lady/` here. FONTS holds LongCang-Regular.ttf and ZhiMangXing-Regular.ttf from [google/fonts](https://github.com/google/fonts) (SIL Open Font License). PEOPLE is explained in [reflection.py](reflection.py).

## What is where

House axes in metres, x east, y north. Look for the numbers at the top of [build.py](build.py).

| Thing | Where | What it can do |
| --- | --- | --- |
| `lady.bed` with `.curtainW/E`, `.quilt`, `.pillow`, `.step`, `.shoes` | west wall, (-8.47, 3.55) | Canopy bed. The curtains start **shut**, and it is closed at both ends, so nobody can see into it from any door. **A person fits under it.** The quilt is `spread`, `back`, `rolled`, the pillow `full` or `hollow`. The shoes point into the room, `1` turns their toes to the bed |
| `lady.dressing_table` with `.drawer1` to `3` | east wall, (-4.36, 3.55) | Three empty drawers with room to hide something. Place `silver_comb` on its top |
| `lady.dressing_table.mirror` | on it | `0`: the bed with its curtain shut · `1`: one half of the curtain open, somebody has lain on the pillow · `2`: the curtain shut, and somebody stands right behind you, their hand beside yours. `whole` or `broken`: half of the glass stays in the frame, the pieces on the table are too small to show anything |
| `lady.dressing_table.mirror_cloth` | over the mirror | `shut`: covers the glass · `open`: pulled off, it hangs over the left end of the table |
| `lady.jewel_box` with `.drawer1` to `3` | right end of the table | Black lacquer with mother-of-pearl. Top: `lady.earrings`, `lady.hair_string`. Middle: `lady.jade_bangle`. Bottom: `lady.hairpin`, its tip bent and scratched |
| `lady.silver_comb` | in the middle of the table | **hidden** until somebody brings it (the task "The Covered Glass") |
| `lady.powder_box`, `lady.hair_oil`, `lady.wooden_comb`, `lady.candlestick` | on the table | the lid of the box comes off, the bottle breaks, long black hairs are still in the comb, the candle burns |
| `lady.stool` | in front of the table | a drum stool, `1`: pushed back. It is hollow |
| `lady.key_cupboard` with `.door` | north wall, (-7.20, 6.70), lower edge at 1.10 | Eleven keys with a tag for each room (`lady.key_living`, `_master`, `_child`, `_servants`, `_daughter`, `_son`, `_hall`, `_counting_house`, `_apothecary`, `_sutra_pavilion`, `_tea_room`), every one can be taken. `lady.key_untagged` has no tag: `0` still, `1` and `2` swung to one side. Three hooks are empty, `lady.leave_slip` is stuck over them |
| `lady.count_book` | on `lady.book_table`, below the cupboard | A row for every evening, a red ring for everybody who is in the house. Six, six, six. On the last evening there are seven. `lady.brush` and `lady.cinnabar` lie beside it |
| `lady.shrine_shelf` | north wall, (-5.84, 6.52) | `lady.shrine_shelf.candle` with `lady.shrine_slip` under its stick, `lady.incense_burner` with three cold sticks (`lady.incense` can glow), `lady.offering`, `lady.tea_tray` with `lady.cup1` (empty) and `lady.cup2` (nobody touched it), `lady.vase` with a dead plum twig. Cups and vase break |
| `lady.shrine_statue` | on the shrine | A white china Guanyin. `0`: somebody has turned her to face the wall · `1`: she looks into the room |
| `lady.shrine_scroll` | on the wall above | `1`: rolled up. Behind it is `lady.shrine_tally`: rows of six scratches, the lowest has seven |
| `lady.chest` with `.lid` | east wall, (-4.52, 2.00) | Camphor chest with the winter clothes of the family and `lady.camphor_list` on them. Room for something, not for a person |
| `lady.folding_screen` with `lady.jacket` | from the wall by the front door, (-7.10, 0.98) | Three panels of painted silk with a plum tree and seven magpies: three pairs, and one alone. **A person fits behind it.** `1`: swung round to the window, as one piece. Her coat lies over the top |
| `lady.washstand` with `.basin`, `lady.towel` | south-west corner, behind the screen | the brass basin is the loud thing |
| `lady.door_scratches` | inside of the front door, at the crack, as high as the bolt outside | It goes with the door. The bent hairpin did this |

Hiding places: 18 with the loose floor board, two of them for a person. Dark corner: (-7.95, 1.35), behind the screen. Flames: 2. The loose floor board at (-6.20, 4.44) is the empty room's own and stays free.

**Every text comes from the reviewed finds,** in columns from right to left without punctuation. Two are new and only say what the plan says: the names and days in the counting book, and 南无观世音菩萨 on the scroll.

**Nobody is named as the killer, and nothing hangs from above.** The coat lies folded over the screen with one sleeve down.

## For the game

- `phone/lady/` takes the place of the empty room's folder of the same name in `family_house/phone/`. It has `room.bin`, `light_moon.bin`, `objects.json` and `add/`, the two picture sheets; how their layers are numbered stands in [sheets.py](../family_house/live/sheets.py).
- `live/walk.json` has what people cannot walk through in this room, to be added to the house's.
- **What the game has to do itself:**

| When | Call |
| --- | --- |
| The cloth comes off the mirror and the bed behind should be open (the plan's scare) | set `lady.dressing_table.mirror` to `1` while the cloth is still on. The real curtain stays `shut` |
| Somebody looks away and back | `lady.dressing_table.mirror` to `2`, or back to `0` |
| The curtain of the bed is opened for real | mirror to `1` or `0`: `0` then no longer fits the room |
| The comb is laid down | `room.part("lady.silver_comb").show(true)` |
| The key without a tag moves | pose `1`, then `2`, then `0`, 0.4 seconds each: as if somebody had just hung it back |
| The incense smokes again | `room.part("lady.incense").glow(1)` |

- **The mirror is a picture, not a reflection.** It was taken from where a player stands who looks into it, one step from the table. It shows no player, in no state. Things on the table are left out of it, because they can be taken away.
- **The lantern has to stay in the room.** The trial page holds it 78 cm in front of the eye. Closer than that to a wall it is inside the wall, and shelves and the key cupboard turn black. The pictures here are taken from at least 1.2 m.
- Names follow `antigravity-room-sheets.md` (branch `ag/round-eleven-room-sheets`, eeae1c5, not reviewed yet) where it has one. The places are other ones: the screen has three panels and stands at the front door, not across the north-west corner, where the back door swings; the mirror stands opposite the bed, because it has to show it. Pose `2` of the key without a tag swings it the other way; to take it away, lift it.

## Added beyond the plan

All of it can be taken out by deleting its call in `build.py`: the scratches behind the scroll, the scratches at the front door, the statue that faces the wall, the scroll, the vase, the folding screen with the coat (the plan's rules ask for something a person can hide behind), the washstand, the drum stool, the small table for the book, the names on the key tags for the rooms outside the house, and somebody in the mirror (`2`).

## The pictures

[paint.py](paint.py) draws everything on `lady_things.png` from nothing but lines, noise and two free brush fonts. [reflection.py](reflection.py) takes the three pictures for the mirror in this room, with Blender. The one who stands behind you there is the project's own Stand-In from `games/toomany/people/v2` (branch `ag/round-eleven-characters`, d978a96), so that it wears the same robe as in the house. Nothing in that folder was changed. If the Stand-In gets a new look, run `reflection.py` again.

The cloth over the mirror, the coat and the towel have been dropped over their furniture by Blender's cloth simulation ([drape.py](drape.py)). All materials are the house's CC0 scans, some of them in another colour: [live/materials.json](live/materials.json).

## Not tried

A real phone, and so how fast it is: the pictures come from the phone's renderer in a simulated browser without a graphics card. The room inside the game. The moves with sound. The other furnished rooms next to this one.

## Files

`build.py` where things stand · `things.py` everything that only this room has · `paint.py` the pictures · `reflection.py` what the mirror shows, with `plain_glb.mjs` · `drape.py` how the cloth fell · `sheets/` the pictures, the cloth, and where each one lies · `live/walk.py` where people cannot walk · `live/glass.py` keeps the mirror clear · `live/rules.json` how exact each shape stays · `live/pictures.json` the views · `phone/lady/` for the game · `objects.json` the same list as in `phone/lady/`
