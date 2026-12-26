# The empty family house 内宅 and its shared furniture

Part 1 of [living-quarters.md](../../../../docs/manor-horror/living-quarters.md): five empty rooms, veranda, servants' alley with both stairs, back yard with the well, the front of the upper floor and the roofs, and in one file the beds, quilts, curtains, wardrobe, chest, stools, candles and shoes that the rooms share. Upstairs is only a front with nothing behind it.

- **You build a room?** Read "Set up", "Build and look", "A new room", "Shared furniture" and "What makes it look good". That is all you need, and nothing in this folder has to be changed.
- **You put the house into the game?** Read "For the game".
- **You only want to see it?** The pictures by lantern light are in Caleb's Drive: [family-house / family_house](https://drive.google.com/drive/folders/1oMRsbpmzxKFGUvn4NBg0Jz0NxMUXaft3), four PDFs. It opens for the people Caleb has shared it with. The full Blender file, `family_house.blend`, has 46 MB and lies there in eight parts; HOW_TO_JOIN.txt beside them has the one line that joins them. `build.py` makes the same file in 7 seconds.

## Set up

Blender runs as a Python module, so there is nothing to click. Do this in a folder outside the repo, and use full paths for P, NPM, SCANS, ART, TEX and OUT. Built with `bpy` 5.3.1; 5.2 should work too but was not tried for this house.

```
python3 -m venv venv && venv/bin/pip install bpy numpy scipy pillow scikit-image embreex OpenEXR          # P below is venv/bin/python
mkdir npm && cd npm && npm init -y && npm install meshoptimizer basis_universal                           # NPM below is this folder. 1.3.0 and 1.16.4-1 were used
```

The pictures need Playwright with Chromium (`npm install playwright && npx playwright install chromium`), nothing else does.

**The materials** come from the free scans of Poly Haven, not from the Drive. Once, about 5 minutes:

```
cd experiments/manor-stage-3d/blender/family_house
# 1. the scans: save the script from docs/manor-horror/new-rooms.md as fetch_scans.py, then
P fetch_scans.py SCANS brown_mud_leaves_01 concrete_floor_02 concrete_moss fine_grained_wood floral_jacquard hessian_230 peeling_painted_wall pine_bark \
                       rock_boulder_dry rock_surface rough_wood rust_coarse_01 stone_wall_03 velour_velvet wood_table_worn worn_mossy_plasterwall
# 2. the courtyard's own painted pictures
P -c "import sys; sys.path.insert(0, '..'); from opera_stage import build; build.artwork('ART')"
# 3. both together become TEX. "none" leaves out the packing for the phone: those files are in the repo already, in web/tex/v1
P ../../live/materials.py --scans SCANS --art ART --basisu none --only none --out TEX
```

## Build and look

Run these in this folder. OUT is any folder outside the repo.

```
P build.py --tex TEX --out OUT                                                      # 7 s: OUT/family_house.blend, textures packed into it
P live/phone.py --blend OUT/family_house.blend --tex TEX --node NPM --out OUT/phone  # 80 s on 4 cores, no graphics card: the phone's files, one folder for each room
P live/check.py --raw OUT/work/raw --objects OUT/phone/whole/objects.json --walk OUT/work/walk.json      # 10 s: does everything open, is there room, can people walk
node live/shoot.js OUT/phone/whole PICTURES live/pictures.json                       # pictures by lantern light, 2 s each. Add "all 1280 720 2" for sharp ones, or names,with,commas. "lit": ["living.lantern1.candle"] in a picture lights a lamp
```

- `P live/walk.py` writes `live/walk.json` again. Needed after a change of the layout only.
- `P build.py --tex TEX --out OUT --show` puts one of every piece of furniture into the lady's and the servants' room; `live/pictures_furniture.json` has the views. It is a show, not a part of the house.
- `P build.py --open OUT/family_house.blend --out OUT --render lady_front` renders in Blender itself. That takes minutes a picture without a graphics card. **Judge with shoot.js instead:** it uses the phone's own renderer, so it shows what players see.
- `phone.py --from pack` skips the slow steps after a change of `materials.json`; `--zones master,whole` packs only these.

## A new room

A room has a folder of its own beside this one and three small files. The example below was run word for word: a bed, a stool and a chest in the old master's room.

`master_room/build.py`: the things in it. The empty house comes along by itself.

```python
"""The old master's room (老爷房). python build.py --tex TEX --out OUT"""
import os, sys
from math import pi
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from family_house import build, furniture as F
from opera_stage.kit import Builder, T, Rz

BED = T(5.6, 4.6, 0) @ Rz(pi / 2)                        # the origin on the floor under the middle of the bed; its back, +Y, to the wall
def furnish(coll):
    b = Builder("master_furniture")                      # what cannot move ends up in this one object
    F.plain_bed(b, "master.bed", BED)
    F.stool(b, "master.stool", T(7.5, 3.0, 0))
    F.chest(b, "master.chest", T(8.0, 1.12, 0) @ Rz(pi))
    b.build(coll)

if __name__ == "__main__": build.main(sys.argv[1:], furnish, "master_room", dict(bed=((7.4, 3.4, 1.6), (5.6, 4.6, 0.5), 22)),
                                      os.path.dirname(os.path.abspath(__file__)))      # cameras for --render (from, to, lens in mm), and this folder, for its materials.json
```

`master_room/live/walk.py`: where people cannot walk because of it.

```python
import os, sys
from math import pi
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.join(HERE, "..", ".."), os.path.join(HERE, "..", "..", "family_house", "live")]
import bpy                                               # noqa: F401  (mathutils comes with it)
import walk as W
from master_room import build as B
from opera_stage.kit import T, Rz
W.save(dict(walkable=W.rooms(["master"])["master"], heights=[], colliders=W.posts("master") + [W.around(B.BED, 1.95, 0.95), W.around(T(7.5, 3.0), 0.42, 0.42), W.around(T(8.0, 1.12) @ Rz(pi), 0.92, 0.52)]),
       os.path.join(HERE, "walk.json"))
```

`master_room/live/about.json`: the dark corners where the ghost can begin, `{"master": {"dark_corners": [[8.8, 1.3]]}}`.

Then the same commands as above:

```
P live/walk.py && P build.py --tex TEX --out OUT
P ../family_house/live/phone.py --blend OUT/master_room.blend --tex TEX --node NPM --out OUT/phone --here live --zones master,whole
P ../family_house/live/check.py --raw OUT/work/raw --objects OUT/phone/whole/objects.json --walk OUT/work/walk.json --own master
node ../family_house/live/shoot.js OUT/phone/whole PICTURES live/pictures.json
```

- **What goes into the repo:** the scripts, `live/`, a README, and `OUT/phone/master` as `phone/master/`. Not `whole`: that is only for looking and for the pictures. The room's `objects.json` is the one in `phone/master/`.
- **Names decide where things go.** Everything called `master.*` lands in the old master's file, together with that room's floor, walls, windows and doors. So the finished file takes the place of the empty room's file, and the shadow under the bed is on the floor.
- `live/rules.json` and `live/materials.json` are needed only for what this folder does not have. A room's lines come first and are laid over those here. Copy the form from [live/rules.json](live/rules.json): name, largest error in metres, longest edge in metres.
- **A thing** is made with `b.part("master.box", name=["box", "盒子"], can=["open", "search"], sound="wood", ...)`; everything added after it belongs to it, until `b.part()`. Lids and drawers are further parts with `of="master.box"`. The fields are described at `Builder.part` in `opera_stage/kit.py`, and `furniture.py` shows each of them in use:

| Field | Means |
| --- | --- |
| `of`, `on` | belongs to that thing; stands on it and moves with it |
| `state` | what the part follows: `leaf` (shut, open), `pose` (0, 1, 2), `whole` (whole, broken), `flame` (out, lit), or a name of your own. Without it, it follows from `can` |
| `hinge=kit.turn_about(M, point, axis, angle)`, `slide=[x, y, z]` | how it moves. What a drawer `holds` is given with the drawer shut; it comes out with it. `by_hand=True`: it is lifted out, so only the end of the way has to be free |
| `gaze`, `runs` | go into objects.json as they are, for a script of the room itself: where eyes may look and how a drop runs, see [living_room/live/eyes.js](../living_room/live/eyes.js) |
| `poses={"0": F.pose(), "1": F.pose(M, axis, angle, move), "2": ...}` | instead of a hinge, for a thing with more than two positions, such as a rocking horse. It turns about its `pivot`. Build it in pose "0" and let the night begin there |
| `places={"mirror_stand": [x, y, z]}` | a spot for one certain thing, if `things.py` does not find it by itself because it is too small |
| `shown=["broken"]`, `hidden=True` | the states in which the part is there; not there when the night begins |
| `start` | the state in which the night begins |
| `holds=[kit.room_in(M, middle, size)]`, `fits_a_person=True` | a hiding place |
| `needs`, `locks`, `values` | what has to come first; the door it bolts (that door's `needs` follow by themselves); what the poses are called |
| `sound` | wood, metal, paper, cloth, stone or china, nothing else |

### Pictures of the room's own

Portraits, a scroll, the child's drawings, a page of the almanac: paint them on one or two square PNG files in `master_room/sheets/`, many small pictures on each. Every sheet of 1024 x 1024 costs a phone 0.1 to 0.2 MB, or 0.3 MB when it is full of painted detail such as portraits, which comes on top of the room's limit. The file name begins with the room. Tried with one sheet on a wall and on a stool.

```
P ../family_house/live/sheets.py --own sheets --tex TEX --node NPM --out OUT/tex       # half a minute, after every change of a sheet
```

In `live/materials.json` a line for each sheet: `{"master_papers": {"col": "master_papers", "art": true, "bump": 0.3, "rough": [1.3, 0]}}`. In the room: `F.picture(b, T(7.6, 6.66, 1.5), 0.4, 0.5, "master_papers", at=(0, 0.5, 0.25, 1), curl=0.03)`, where `at` is the piece of the sheet: left, bottom, right, top. Chalk or charcoal straight on the plaster: add `"cut": true`, then nothing is drawn where the PNG's alpha is 0. From then on give `OUT/tex` as `--tex` to build.py and phone.py, and as the last word to shoot.js: `node ../family_house/live/shoot.js OUT/phone/whole PICTURES live/pictures.json all 1280 720 2 OUT/tex`.

`phone.py` puts the new layers into `phone/master/add/`, for the game. A picture that changes during the night (the hat comes closer) is one part for each state, with `shown`, as the quilts are. `opera_stage/fonts` has a free brush font for Chinese. Old papers run in columns from right to left without punctuation, and what is written must be right: somebody will read it.

## Shared furniture

`from family_house import furniture as F`. Import, never copy. Each call takes the builder, the thing's name and a frame M: the origin on the floor under the middle of the thing (for bedding: on the mattress), +X along it. **It looks along -Y, its back belongs to a wall at +Y.** Wood, cloth, quilts and measures are arguments, hinges and hiding places follow them. The doc strings in [furniture.py](furniture.py) say the rest.

| Call | What it is | Parts that move |
| --- | --- | --- |
| `canopy_bed` | Bed with six posts, low railings, carved frieze, curtains on a rail, 2.10 × 1.36 × 2.24 m. A person fits under it | `.curtainW`, `.curtainE` (open, shut), `.quilt`, `.pillow`, `.step` |
| `plain_bed` | Bed of boards, 1.95 × 0.95 m. `rail=True` for a child's | `.quilt`, `.pillow` |
| `quilt`, `pillow`, `mattress`, `cushion` | Bedding on its own, for the servants' brick bed or a mat | quilt: spread, back, rolled. Pillow: full, hollow |
| `curtains` | Two halves of cloth on a rail, tied to the posts or drawn | both halves |
| `wardrobe` | 1.16 × 0.62 × 1.98 m, a shelf of clothes at the top, a person fits below | `.doorW`, `.doorE` |
| `chest` | Clothes chest with brass corners, 0.92 × 0.52 × 0.50 m. **Leave 14 cm behind it** for the open lid | `.lid` |
| `stool`, `candle_stand` | Round or square stool; standing light, 1.22 m | both can be pushed, the candle lit and lifted |
| `candle`, `candle_stick`, `bed_step` | For tables; the low step in front of a bed | |
| `shoes` | A pair that can turn round to the bed: cloth, or straw with `straw=True` | the pair |
| `picture` | A piece of one of the room's own sheets, flat, curled or with a back | |
| `panelled`, `plate_and_ring`, `bail`, `fence`, `apron`, `stack`, `pad` | Panelled door, lock plate, drop handle, low lattice, cusped board under a seat, folded clothes, any soft layer: for furniture of your own | |

Materials: everything in [live/materials.json](live/materials.json) and in `../../live/materials.json`. To have a new wood or cloth, add a line with another colour (`hex`) over the same scan (`col`): it costs a phone nothing. A new scan costs about 0.5 MB, so there is none in this house.

## What makes it look good

Things that went wrong on the way and are easy to repeat:

- **Nothing perfectly straight or new.** `wear.hewn` gives a beam or board that is a little bowed with worn edges, `wear.column` a post with drying cracks, `wear.slab` a stone with chipped corners, `wear.render` a plaster wall with cracks and holes down to the bricks. Use them instead of plain boxes for everything longer than a hand.
- **Round things need enough corners.** From 40 cm away a lid with 10 sides looks broken. About 24 for a bowl, 36 for a vat.
- **Nothing in the same plane.** Two faces at the same place flicker on the phone. Keep 1 mm between a paper and its lattice, a drawer and its front.
- **No sliver.** Paper, cloth and leaves of a book need 2 mm of thickness or a single sheet with both sides in view: `mesh.py` melts thinner things together.
- **Chips and cracks in the wood** (`chips=`) become dark wedges on small moving parts. Leave them out there.
- **Between the posts, not against them.** Round posts stick out of the front and the back wall at the middle of each bedroom (x -11.95, -6.65, 6.65, 11.95) by 13 cm, and in the corners. A wardrobe stands between two of them.
- **Every hiding place is really hollow,** with its inside finished, and `holds` stays clear of shelf and hinge. check.py looks.
- **Look with the lantern from where a player stands:** eye at 1.6 m, or 0.8 m when he bends down. Below that the lantern is under the floor and the picture is black.
- **A story in the traces:** worn floor in front of the door, soot over the lamp, the newest bolt next to the old ones. Never who did it. No paper bride, nothing that looks like hanging, no child hurt.

**check.py must end with "0 to look at".** It moves every door, lid, bolt and drawer through its whole way against everything around it, looks into every hiding place, and walks from door to door with 1 m of width. What the kinds of findings mean stands at the top of the file. Two pieces of the house are left out of it on purpose: `house.shade`, an unseen board that keeps moonlight out of the attic, and `house.stop.*`.

## Layout

House axes in metres: the middle of the front is (0, 0, 0), x east, y north, z up. That point is (0, 22.6, 0.2) in the courtyard's axes, not turned. All measures are in [plan.py](plan.py) and are the ones of living-quarters.md, as corrected with Caleb on 25 December 2026.

| Where | x | y | What is there already |
| --- | --- | --- | --- |
| Servants' room | -14.5 to -9.4 | 0.7 to 6.7 | brick floor, poor plaster, one loose brick at (-10.31, 3.45) |
| Lady's room | -9.2 to -4.1 | 0.7 to 6.7 | boards, wood panels, loose board at (-6.20, 4.44) |
| Living room | -3.9 to 3.9 | 0.7 to 6.7 | brick floor, two free pillars at (±2.5, 5.0), a niche in the west wall behind a portrait to come, loose brick at (3.17, 3.05) |
| Old master's room | 4.1 to 9.2 | 0.7 to 6.7 | boards, wood panels, three bolts inside each outer door, loose board at (6.93, 4.92), the peephole at y 3.30, 0.84 above the floor |
| Child's room | 9.4 to 14.5 | 0.7 to 6.7 | boards, green-blue painted lower wall, loose board at (12.60, 2.15) |
| Veranda | -14.6 to 14.6 | -1.0 to 0.45 | twelve pillars, two lanterns, a gate at the east end for the passage from the grotto |
| Alley | -14.5 to 14.5 | 6.9 to 8.9 | four lamp niches, both stairs (shut at the top) with a cupboard under each, a door at the east end |
| Yard | -4.0 to 4.0 | -11.5 to -1.0 | well with winch and two lids, washing pole on forks, tub, water vat, chopping block, wood pile, two flights of steps to the stage doors |

**The yard in the courtyard's axes,** for the cellar and for the stage. The well's middle is at (-2.45, 17.25). Its eight-sided stone rim is 1.26 m across and 0.50 m high, the shaft 0.86 m wide. **A winch is part of the model:** two posts, a roller with a crank that turns, rope; with it the well takes up x -3.45 to -1.28. The lid has two halves that open. The ground between the two flights of steps is free: nothing stands on x -2.05 to 2.05, y 11.1 to 16. Only the first dark corner of the yard, (0, 11.5), lies in it and moves when the cellar's steps come up there.

The free ways between the doors are 1.5 to 1.7 m wide while the rooms are empty. A bed or a table may take them down to 1.0 m, not further.

**Added beyond the plan,** all small and easy to take out: a strip of garden with walls on both sides of the yard, so that nobody sees the end of the world from the veranda; the gate at the end of the veranda; the back wall of the stage with its steps; the cupboards under the stairs. The cords of the servants' bells through the alley are left to that room.

## For the game

The finished files are in `phone/`, one folder for each: `room.bin` (shapes), `light_moon.bin` (moonlight) and `objects.json` (what can be done). They use the texture layers of `web/tex/v1` only, so there is no new picture to download. A furnished room can bring a few layers of its own in `add/`; how they are numbered stands in [live/sheets.py](live/sheets.py). It is the Ancestral Hall's way. `live/walk.json` holds the walking area, the heights and the colliders. Everything is in house axes: move it by `PLACE`, (0, 22.6, 0.2).

| Folder | Triangles | MB | MB with gzip | Limit |
| --- | --- | --- | --- | --- |
| `outside`: yard, veranda, alley, garden walls | 71,483 | 1.43 | 1.12 | 80,000 / 1.2 |
| `upper`: front of the upper floor, roofs | 41,130 | 1.02 | 0.73 | 230,000 / 3.3 for all of upstairs |
| `servants` | 27,260 | 0.47 | 0.39 | 90,000 / 1.3 with furniture |
| `lady` | 22,285 | 0.40 | 0.32 | 90,000 / 1.3 with furniture |
| `living` | 33,719 | 0.60 | 0.47 | 160,000 / 2.3 with furniture |
| `master` | 25,961 | 0.46 | 0.36 | 90,000 / 1.3 with furniture |
| `child` | 20,381 | 0.35 | 0.28 | 90,000 / 1.3 with furniture |
| together | 242,219 | 4.74 | 3.67 | 830,000 / 11.8 |

`outside` is a little over its size as a file and under it when the server sends it with gzip, as it should.

- **Load `outside` always,** a room when its door opens. A room's file brings its own doors, so a room that is not loaded leaves a hole in the wall. `upper` can wait until somebody is in the yard.
- [objects.json](objects.json) lists all of the house at once, the files in `phone/` each their own share: 200 things with 115 moving parts in the format of objects.md. 12 are hiding places, and a person fits into the two cupboards under the stairs. Dark corners: nine in `outside`; the rooms name theirs when they are furnished.
- A bolted door says so: `needs` has `open` with the pose its bolts must be in (`"0"`, drawn back), and each bolt names its door in `locks`. That a door gives way after ten seconds is up to the game.
- `house.stop.alley`, `.veranda`, `.stageW` and `.stageE` are dark boards behind the four doors that lead to places nobody has built or joined yet. Hide them when the way behind is there: `room.part("house.stop.stageW").show(false)`.
- Walking ends in front of the two stage doors, at y -11.71 (10.89 in the courtyard's axes). The game's own area ends at y 10.2, so the thresholds are still to be joined.
- The stairs cannot be walked: their door at the top is shut. The collider for the washing pole is for the pole on its forks; take it away when somebody lifts it down.
- The front takes the place of `far_hall` in `opera_stage/architecture.py` once people can come close.

## Not tried

A real phone. The house inside the game or next to the courtyard in one page. Blender 5.2. The pictures come from the phone's renderer in a simulated browser without a graphics card, so they say how it looks and nothing about the speed.

## Files

`plan.py` measures · `shell.py` rooms, doors, windows, floors · `outside.py` front, veranda, alley, roofs, garden, yard · `wear.py` age: worn wood, broken plaster, chipped stone · `surfaces.py` the phone's materials for Blender · `furniture.py` shared furniture · `light.py` moon, lantern, cameras · `build.py` puts it together · `live/phone.py` phone files · `live/things.py` objects.json · `live/walk.py` walking area · `live/check.py` checks · `live/shoot.js` pictures by lantern light · `live/sheets.py` painted pictures of a room's own. The tools in `../../live` and `../opera_stage` are used as they are.

All materials are CC0 scans from Poly Haven, see [MATERIALS.md](../../MATERIALS.md). Nothing here was bought or made by a paid service.
