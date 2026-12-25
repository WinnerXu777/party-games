# The old master's room 老爷房

Part 3 of the family house: [living-quarters.md](../../../../docs/manor-horror/living-quarters.md), "Old Master Shen's bedroom". Furnished, with files for the phone. It stands in the empty house of [../family_house](../family_house/README.md) and uses its beds, curtains, quilts, wardrobe, stools and candles as they are.

- **You put the room into the game?** Read "What is in it" and "For the game".
- **You build it again or change it?** Read "Build and look".
- **You only want to see it?** Pictures by lantern light: [family-house / master_room](https://drive.google.com/drive/folders/1GKDKTbDnc5AtfxqHWsh3ZWJegHHbqBA5) in Caleb's Drive. It opens for the people Caleb has shared it with. "lantern pictures 4" shows the one in the bed as he is now; in 1 to 3 he is still an earlier, simpler one. The full Blender file, `master_room.blend` (57 MB), is there in 9 parts, because one upload may only be about 7 MB: `HOW_TO_JOIN.txt` beside them says how to put them together in one line. `build.py` makes the same room in 20 seconds.

## The room

He trusted nobody. Three bolts are on the inside of the front door. Bells on a string and a folding screen close the way behind the bed. The medicine was brought and never taken. His chair is turned to look at the door. Somebody lies in the bed with his face to the wall, in his robe, with his cap on and his grey braid over the pillow. It is not him: the sleeves are empty, and where a face should be there is linen, sewn on. He slept behind it, on a mat, with an eye at a hole in the wall.

| Where | x | y |
| --- | --- | --- |
| Canopy bed, 2.10 × 1.36 m, head to the north | 4.82 to 6.18 | 2.25 to 4.35 |
| Way behind the bed, 0.66 m wide, with the mat and the peephole at y 3.30, z 0.84 | 4.10 to 4.82 | 2.1 to 4.4 |
| Folding screen before its south end, bells before its north end | 4.2 to 5.2 | 1.98, and 4.4 |
| Lamp stand | 6.02 | 4.63 |
| Wardrobe | 5.26 to 6.42 | 5.98 to 6.6 |
| Medicine chest, scroll over it, walking stick beside it | 8.70 to 9.11 | 2.82 to 3.88 |
| Desk under the window, armchair, spittoon | 7.4 to 8.65 | 0.8 to 2.1 |

House axes in metres, as in the README of the house. The free ways from door to door are 1.2 m wide.

## What is in it

`master.` stands before every name. The states are those of [objects.md](../../../../docs/manor-horror/objects.md).

| Thing | States and movement |
| --- | --- |
| `bed` | one can lie under it. `bed.curtainW`, `E` in front, `S`, `N` at the ends, `bed.back.curtainW`, `E` on the side of the wall: `shut`, `open` (tied to the post). At the start only the front western one is open |
| `bed.quilt` | `spread` over the sleeper, `back`: drawn down to his feet. `bed.pillow` as in every bed, but dented by his head |
| `bed.step`, `shoes` | the step can be pushed away, the shoes turn and go with it |
| `bolster` | the one in the bed. Pose `0`, `1`: breathed in, the shoulder 1 cm higher under the quilt; any value between works. Breathing is slow: about 2 seconds in, 3 out. His `bolster.head` lies still. Search it: linen and a seam where a face should be |
| `cap` | on his head; can be lifted |
| `mat`, `blanket`, `mat_pillow`, `bottle` | behind the bed; a person fits on the mat |
| `peephole` | pose `0` the living room, empty · `1` somebody at its far end · `2` an eye. See below |
| `actor_receipt` | on the mat under the peephole. Pose `0` no name · `1` a wet blot where the name belongs · `2` the first stroke of a name |
| `trip_bells` | a string with four little bells between wall and bed post. Strike it, or lift it off its nail to pass quietly. Loud |
| `screen` | folding screen, pose `1` pushed aside; behind it the other way in |
| `wardrobe` | two doors; a person fits. On the shelf at the left his winter robe and `spectacle_case`, slipped out of its sleeve; its lid opens, `spectacle_case.note` lies inside. The shelf is at 1.64 m and a lantern in the hand hangs lower, so show the case close up when somebody searches there |
| `medicine_chest` | `drawer1` to `drawer16` from the upper left, each with a paper label, `drawer17` and `drawer18` below. All 18 open and can hide something |
| `herb_packet1` to `7` | the seven doses nobody opened: the first in `drawer1`, 2 to 4 in `drawer17`, 5 to 7 on the chest |
| `almanac_strip`, `tinder` | the torn margin under the packets in `drawer17`; a tinder tube in `drawer18` |
| `night_lamp`, `wax_plug` | brass oil lamp with a flame; two lumps of beeswax in its saucer |
| `desk`, `desk.drawer` | on it `almanac`, `spectacles`, `water_pipe`, `ink_dish`, `ink_brush`, `candlestick` |
| `medicine_bowl` | `whole`, `broken` |
| `chair` | pose `1` pushed back |
| `jar`, `spittoon`, `cane`, `scroll` | pill jar with a lid, spittoon that can be kicked over the boards (loud), walking stick, the character for long life |
| `talisman1` to `4` | over the side doors, the back door and the bed. Read only |
| `clock_pin` | the pin that stops the clock in the living room, for the task in Antigravity's list that is still under review. It starts as `away`, seen nowhere. States `chest`, `wardrobe`, `mat` put it in one of its three places |

**The numbers for a bedroom:**

| Asked for in objects.md | Here |
| --- | --- |
| 3 hiding places of 2 kinds | 28: behind the bed, under it and in the wardrobe (a person fits into each), 18 drawers of the chest and one of the desk, pill jar, spittoon, two pillows, under the bed step, and from the house the loose board |
| 2 things to lift | 30 |
| 2 places to put something down | 3: desk, chair, medicine chest |
| 1 thing that breaks | medicine bowl, with shards of its own; the paper of window and doors |
| 1 flame | night lamp, candle on the desk. Both are out at the start |
| 1 thing that moves and shows what is behind it | folding screen, curtains, quilt |
| 3 clear writing surfaces | 4 walls, 4 pieces of floor, 13 things |
| 1 loud thing | string of bells, spittoon |
| 1 dark corner | 2 |

**Finds and scares it was built for** (Antigravity's lists, reviewed by Winner's Claude): the torn margin, the spectacle case, the wax plugs and the hire slip are there with their words. `medicine_drawer`: `drawer1` at 0.3 of its way is the 8 cm ajar of the script, and `herb_packet1` can be put on the chest. `bolster_breath`: move `bolster` between 0 and 1. `peephole_eye`: the three poses of `peephole`, with the flame of `night_lamp`.

**Where a name differs from Antigravity's room sheet:** `master.bed_step` and its `.shoes` are `master.bed.step` and `master.shoes`, as the shared bed makes them. `master.peephole.view` is `master.peephole` with its three poses. The medicine chest has 18 drawers instead of 3 and is 106 × 40 × 118 cm; the "bottom drawer" is `drawer17`. The cloth in the plan's bed is one quilt with the shapes `spread` and `back`; there is none rolled up, because the sleeper lies under it.

**Added beyond the plan,** all small and easy to take out: folding screen, string of bells, talismans, scroll, walking stick, spittoon, pill jar, medicine bowl, tinder tube.

**What the traces say and what they do not.** The days are crossed out up to the twenty-fourth and the twenty-fifth is ringed. No page names a month, a year or a guilty person.

## The one in the bed

From the room he has to pass for an old man asleep, at arm's length and by lantern light. So he is made like one, in the order of the files in [sleeper/](sleeper):

1. `body.py`: a man of about seventy, 1.68 m tall, from the free MakeHuman body, on his right side with his knees drawn up.
2. `drape.py`: his robe, cut from flat pieces, sewn round him and let fall as he lies down, with the tools that make the characters' clothes (`robe.py` and `tailor.py` on `ag/round-eleven-characters`, read only). The quilt falls over that. Then a hand draws it down to his feet: that is `back`.
3. `head.py`: creased nape, age spots, stubble, ear, thin grey hair combed into a braid, painted on `sheets/master_sleeper.png` with its relief. The face is linen, gathered to a small knot where the mouth would be and sewn on with coarse thread.
4. `finish.py`: sash, thickness of the quilt, and away with everything nobody can see. It writes `sleeper/figure.npz`, and only this file is needed to build the room.

He keeps to the plan, "a bolster in his robe, with his cap on": there are no hands in the sleeves and no face under the linen. New are the braid, the ear and the nape.

The robe and the socks have holes where the quilt always lies on them. So show `bed.quilt` in one of its two shapes, never none.

## The peephole

The wall has a real hole there. On this side three round pictures sit in it, and `peephole` shows one of them. The first two show the finished living room of `round-eleven-living-room` (89b0c10) with its two lanterns lit, seen from the hole. They were rendered once and do not follow what the players do in there. When both rooms are loaded, the game can also hide the pictures and look through the hole itself. [views.py](views.py) paints them again if the living room changes.

The eye is a loud shock and has to follow the switch that turns such shocks off. Nothing in the files makes it appear by itself.

## Build and look

Set up P, NPM, TEX and OUT as in the [README of the house](../family_house/README.md). Then, in this folder:

```
P papers.py --fonts FONTS                       # only after a change of the papers: sheets/master_papers.png
P views.py --tex LIVING_TEX --living ../living_room      # only after a change of the views: sheets/master_views.png, 3 minutes. LIVING_TEX is what sheets.py makes from the living room's sheets
P live/sheets.py --own sheets --tex TEX --node NPM --out OUT/tex      # as in the house, and a sheet may bring its own relief: sheets/relief
P live/walk.py && P build.py --tex OUT/tex --out OUT
P ../family_house/live/phone.py --blend OUT/master_room.blend --tex OUT/tex --node NPM --out OUT/phone --here live --zones master,whole      # 3 minutes on 4 cores
P ../family_house/live/check.py --raw OUT/work/raw --objects OUT/phone/whole/objects.json --walk OUT/work/walk.json --own master
node ../family_house/live/shoot.js OUT/phone/whole PICTURES live/pictures.json all 1280 720 2 OUT/tex
```

Only after a change of the one in the bed, about 6 minutes, with numba, embreex and scikit-image. MPFB is the folder `data` of MPFB 2.0.18 from extensions.blender.org, PEOPLE is `games/toomany/art/people` of the branch `ag/round-eleven-characters`:

```
export MPFB=... PEOPLE=...
P sleeper/drape.py robe --out DIR && P sleeper/head.py --out DIR
P sleeper/drape.py quilt --out DIR && P sleeper/drape.py thrown --out DIR && P sleeper/finish.py --out DIR
```

FONTS holds three free fonts of github.com/google/fonts: Noto Serif SC, Long Cang and Zhi Mang Xing (Open Font License). The fourth, Ma Shan Zheng, is in `../opera_stage/fonts`.

## For the game

| | Triangles | MB | Limit |
| --- | --- | --- | --- |
| `phone/master`: this room with its walls, doors and window | 85,067 | 1.29 (0.98 with gzip) | 90,000 / 1.3 |
| `phone/master/add`: its three picture sheets | | 0.75 | on top of it |

- `phone/master/` takes the place of `../family_house/phone/master/`. Its `objects.json` is the list of this room.
- The sheets are layers behind those of `web/tex/v1`; `add/layers.json` says how many of each kind are shared, as in the Ancestral Hall.
- `linen` is woven finer in this room than in the rest of the house, because one sees it close up on the bed. It is a line in `live/materials.json` and touches no other room.
- `live/walk.json` is the floor of this room alone: walking area, colliders. The collider of the screen goes when it is pushed aside, and so does that of the spittoon.
- Dark corners, for the ghost to begin: behind the screen (4.42, 1.52) and behind the head of the bed (4.48, 4.05).

## Checked

check.py: 75 movements and hiding places against everything around them, 0 to look at. Every door, lid, drawer and curtain moves its whole way without cutting into anything, every hiding place is empty, and the way from door to door is 1.2 m wide everywhere. 26 pictures in the phone's own renderer, from each of the four doors and with every kind of hiding place open.

## Not tried

A real phone. The room inside the game. The living room and this room in one page, with the hole between them open. The pictures come from the phone's renderer in a simulated browser without a graphics card, so they say how it looks and nothing about the speed.

## Files

`build.py` where everything stands · `things.py` the things only this room has · `papers.py` almanac, labels, receipt, packets, talismans · `views.py` the pictures behind the peephole and the scroll · `sleeper/` the one in the bed · `sheets/` the three painted sheets · `live/` materials, rules for the phone files, walking area, list of pictures · `phone/master/` the finished files.

All materials are CC0 scans from Poly Haven, see [MATERIALS.md](../../MATERIALS.md). The body under the robe is the MakeHuman base mesh with its shapes and bones, CC0, as MPFB 2 ships them. Every picture was painted by the scripts here. Nothing was bought or made by a paid service.
