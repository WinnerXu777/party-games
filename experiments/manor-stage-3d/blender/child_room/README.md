# The youngest child's room 小少爷房

Part 4 of [living-quarters.md](../../../../docs/manor-horror/living-quarters.md): a boy of about six, his nanny, and somebody nobody else saw. The empty room comes from [family_house](../family_house/README.md), everything that stands in it is built here.

- **You only want to see it?** The pictures by lantern light are in Caleb's Drive: [family-house / child_room](https://drive.google.com/drive/folders/1LoBM8XxdYGNdwHBEwFRkOJyYw9DTdse5). It opens for the people Caleb has shared it with. The full Blender file, `child_room.blend`, lies there in 8 parts (`child_room.blend.001` to `.008`), because our connection to the Drive takes 7 MB a file. `HOW_TO_JOIN.txt` next to them has the one line that joins them. `build.py` makes the same room in 15 seconds.
- **You put it into the game?** Read "For the game".

| | |
| --- | --- |
| Triangles | 74,722 of 90,000, with the room itself and all shapes that are only seen later |
| Files for the phone | 1.04 MB of 1.3 MB, and 0.60 MB for the room's own two picture sheets |
| Things | 52 of its own with 69 parts that open, move, break or appear, in `phone/child/objects.json` |
| Free way | 1.4 m from the front door to the back door and to the old master's room |
| check.py | 0 to look at |

## Build and look

Set up P, NPM and TEX as [family_house/README.md](../family_house/README.md) says. Then, in this folder:

```
P paint.py                                                                                                     # 6 s, only after a change of a picture: sheets/*.png and sheets/places.json
P ../family_house/live/sheets.py --own sheets --tex TEX --node NPM --out OUT/tex                               # 40 s, once, and after every change of a picture
P live/walk.py && P build.py --tex OUT/tex --out OUT                                                           # 15 s: OUT/child_room.blend, textures packed into it
P ../family_house/live/phone.py --blend OUT/child_room.blend --tex OUT/tex --node NPM --out OUT/phone --here live --zones child,whole      # 100 s
P ../family_house/live/check.py --raw OUT/work/raw --objects OUT/phone/whole/objects.json --walk OUT/work/walk.json --own child
node ../family_house/live/shoot.js OUT/phone/whole PICTURES live/pictures.json all 1280 720 2 OUT/tex
```

`OUT/phone/child` is what lies in `phone/child/` here.

## What is where

House axes in metres, x east, y north. Look for the numbers at the top of [build.py](build.py).

| Thing | Where | What it can do |
| --- | --- | --- |
| `child.bed` with `.quilt`, `.pillow`, `.shoes` | west wall, (9.91, 3.88) | A small bed with a rail. **A person fits under it.** Its quilt is a quilt of a hundred families 百家被, sewn from the neighbours' scraps to protect a child: `spread`, `back`, `rolled`. The pillow is `full` or `hollow`. The tiger shoes point into the room, `1` turns their toes to the bed |
| `child.tiger_cap` | on the bed's front post | `lift`, `search` |
| `child.nanny_mat` with `.bundle`, `child.nanny_quilt`, `child.nanny_pillow` | across the front door, just clear of its leaves | The hollow of her side is pressed into the mat. Her quilt is rolled up and tied. The bundle is `shut` (knotted) or `open`; in it is `child.nanny_charm` |
| `child.sewing_basket` | beside the mat | thread, scissors, and the sole of a small shoe that was never finished |
| `child.stand` | foot of the bed | a candle, and it can be pushed aside |
| `child.toy_chest` with `.lid` | under the window, (13.00, 1.14) | Red, empty. **A head fits, a person does not.** Inside the lid: `child.chest_chalk` |
| `child.rattle_drum` | on the window sill above the chest | loud. `1` is half a turn: as if somebody had just let go of it |
| `child.low_stool` with `child.wooden_top` | south-east corner | Where one counts to ten. `1` moves it 95 cm towards the drawings |
| `child.drawing_wall` | east wall, above the painted part, as high as he could reach | `0` the family, and somebody with a big hat far away · `1` closer · `2` beside the smallest one, taller than any child can draw · `3` the family is rubbed out |
| `child.rocking_horse` | middle, (12.96, 3.52) | `0` level, `1` nose down, `2` nose up. Its runners are part of a circle, so it rolls and never sinks into the floor. Five bells on its breast strap |
| `child.screen`, `child.screen_candle`, `child.puppet_box`, `child.puppet_rack` | table at the north wall, (11.15, 6.40) | The play of the opening film: general, lady, old man on the rack, clown and scholar in the box. The cloth of the screen can tear. One hole of the rack is empty: it belongs to `child.lost_puppet` |
| `child.hat_puppet` | at the bottom of the box, face down | the only find that moves by itself: `1` upright behind the screen, `2` in front of it, turned to the stool in the corner. It can be torn |
| `child.kite` | north wall, left of the back door | It falls on its face and shows what is behind it: `child.hands`, and room for something small |
| `child.wardrobe` | east wall, (14.15, 5.02) | **A person fits in** |
| `child.cushion1`, `child.cushion2`, `child.cloth_tiger` | in front of the screen | Two seats. The cloth tiger sits on one and watches. The other has been sat much deeper, and nobody is there |
| `child.rabbit_lantern` | beside the wardrobe, under the drawings | a lantern festival rabbit on wheels, `1` is 60 cm further on. Nothing burns in it, but its paper can glow |
| `child.paper1` to `3`, `child.charcoal`, `child.ball`, `child.new_year_print` | floor, and the wall over the bed | his other drawings, what he drew with, a ball with a second place, an old print with a corner torn off |

Hiding places: 9 with the loose floor board, two of them for a person. Dark corner: (14.1, 6.05), between wardrobe and back wall. Flames: 2. Places to put things down: 6. The loose floor board at (12.60, 2.15) is the empty room's own and stays free.

**Every text comes from the reviewed finds.** Columns from right to left, without punctuation: the charm 门外老爷叫门 墙后也在喘, the top 赠小弟 莫哭, the lid 他躲在这里 不说话. The print has its own four characters, 连年有余.

**Nothing here shows a child hurt or dead.** Puppets stand on rods, none hangs.

## For the game

- `phone/child/` takes the place of the empty room's folder of the same name in `family_house/phone/`. It has `room.bin`, `light_moon.bin`, `objects.json` and `add/`, the two picture sheets; how their layers are numbered stands in [sheets.py](../family_house/live/sheets.py).
- `live/walk.json` has what people cannot walk through in this room, to be added to the house's.
- **What the game has to show itself,** because it hangs on something the model cannot know. All of it is there and hidden:

| When | Call |
| --- | --- |
| The bundle is opened, and the charm is still in it | `room.part("child.nanny_charm").show(true)` |
| The last drawing: as many figures as players, and one more | set `child.drawing_wall` to `3`, then `.show(true)` on `child.drawn_friend1` to `4` for the players. They carry lanterns. `child.drawn_stranger` stands in the middle and carries none |
| The errand "find the missing puppet" ends | `room.part("child.lost_puppet").show(true)`: the boy stands in the empty hole again |
| A light behind the screen | the candle to `lit`, `room.part("child.screen.cloth").glow(1)`, and for the shadow of the man with the hat `room.part("child.screen.shadow").show(true)` |
| The lid of the toy chest jolts by itself | `room.part("child.toy_chest.lid").turn(-0.13, 90)` and back to `0`: 6 cm |

- `child.hat_puppet` is moved while nobody looks: on its way it would go through the screen.
- The game can write on five places of the walls and two of the floor, and on 29 surfaces of things.
- Names follow `antigravity-room-sheets.md` (branch `ag/round-eleven-room-sheets`, not reviewed yet) where it has one. Two differ: `child.drawing_wall` has no `.panel`, its states sit on the thing itself, and the nanny's quilt and pillow are things of their own.

## Added beyond the plan

All of it can be taken out by deleting its call in `build.py`: the two chalk hands behind the kite (a child's, and a longer one with six fingers), the deep second cushion, the shadow on the screen, the cloth tiger, the rabbit lantern, the sewing basket, the New Year print, the wardrobe, the ball, the three loose drawings.

## The pictures

Everything painted is drawn by [paint.py](paint.py) from nothing but lines and noise, no picture from elsewhere. The puppets follow those of the opening film. The four drawings and the puppet in `docs/manor-horror/pictures/family-house-art/` were ready when this room was almost finished. They are not used: the people in them wear trousers and a western hat, while this family wears robes and the man's hat is the one of the shadow play.

The brush font is Ma Shan Zheng (SIL Open Font License), from `opera_stage/fonts`. All materials are the house's CC0 scans, some of them in another colour: [live/materials.json](live/materials.json).

## Not tried

A real phone, and so how fast it is: the pictures come from the phone's renderer in a simulated browser without a graphics card. The room inside the game. The moves with sound. The other furnished rooms next to this one.

## Files

`build.py` where things stand · `toys.py` everything that only this room has · `paint.py` the pictures · `sheets/` the pictures, and where each one lies · `live/walk.py` where people cannot walk · `live/rules.json` how exact each shape stays · `live/pictures.json` the views · `phone/child/` for the game · `objects.json` the same list as in `phone/child/`
