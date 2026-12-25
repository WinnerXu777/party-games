# The living room 大堂

Part 2 of [living-quarters.md](../../../../docs/manor-horror/living-quarters.md): the furnished living room of the family house. The walls, doors and floor come from [family_house](../family_house/README.md); everything that stands, lies and hangs in the room is here.

A dinner for the family, left in a hurry. The round table is laid for five, and somebody has put down a sixth bowl with its chopsticks upright in the rice. One stool lies back from the table where a person jumped up, and one stands apart in the east, with scratches in the bricks between it and the table. Six portraits look down, and their eyes follow whoever walks past. One of them has no name on it. Any of them can begin to weep blood.

- **You only want to see it?** The pictures by lantern light, a clip of walking past the portraits, a clip of one that weeps and the full Blender file are in Caleb's Drive: [family-house / living_room](https://drive.google.com/drive/folders/1KugbeLGa9tM2GdY6pcbXxMS6_Y327ASX). It opens for the people Caleb has shared it with. The Blender file has 53 MB and lies there in nine parts; HOW_TO_JOIN.txt beside them has the one line that joins them.
- **You put it into the game?** Read "For the game" and take [phone/living](phone/living).
- **You change it?** Read "Build".

## Build

Set up P, NPM and TEX as in the [family house's README](../family_house/README.md#set-up). Then in this folder, with OUT outside the repo:

```
PORTRAITS=FOLDER P papers.py sheets                                                 # 3 s, only after a change of a painted picture. "sheets board clock" paints only these
P ../family_house/live/sheets.py --own sheets --tex TEX --node NPM --out OUT/tex    # half a minute, once and after every change of a sheet
P live/walk.py                                                                      # only after moving furniture
P build.py --tex OUT/tex --out OUT                                                  # 25 s: OUT/living_room.blend, the whole house with this room furnished
P ../family_house/live/phone.py --blend OUT/living_room.blend --tex OUT/tex --node NPM --out OUT/phone --here live --zones living,whole
P ../family_house/live/check.py --raw OUT/work/raw --objects OUT/phone/whole/objects.json --walk OUT/work/walk.json --own living
node ../family_house/live/shoot.js OUT/phone/whole PICTURES live/pictures.json all 1280 720 2 OUT/tex
```

FOLDER holds Antigravity's paintings `living_portrait_*.png`. They are on branch `ag/round-eleven-family-house-art` in `docs/manor-horror/pictures/family-house-art/`; once that branch is merged, PORTRAITS can be left out.

`--parts shell` at build.py leaves out the yard and the roofs and is enough while you work.

## For the game

| | Triangles | MB | MB with gzip | Limit |
| --- | --- | --- | --- | --- |
| Room and furniture | 147,340 | 2.17 | 1.61 | 160,000 / 2.3 |
| Its own painted pictures, `add/` | | 0.99 | 0.99 | on top of it |

`phone/living` takes the place of `family_house/phone/living`; it brings the same walls and doors. [objects.json](phone/living/objects.json) lists everything that can be done, in house axes and in the format of objects.md. [live/walk.json](live/walk.json) has the walking area and what stands in it. The free ways from door to door are 1.0 to 1.2 m wide.

Six things the game has to do itself:

- **The eyes of the portraits.** See below.
- **The tears of blood.** See below. They are hidden until the game switches them on.
- **Flames.** `living.lantern1.candle`, `living.lantern2.candle` and `living.brazier.coals` are out when the night begins. `light` says where their light comes from and how strong it is. shoot.js shows how the pictures light them.
- **The pendulum** hangs still. To let it swing, change `living.clock.pendulum` between pose 1 and pose 2.
- **The sixth stool** has three poses: apart, closer, at the table. The scratches on the floor lie on its way. It starts apart.
- **The torn slip** lies in the niche behind the first portrait, so nobody can take it before the portrait is swung aside (`living.portrait1`, `open`).

### The eyes that follow you

The painted eyes are cut out. Behind the lids lie the whites and, in front of them, two irises that are a part of their own: `living.portrait1.eyes` to `6`, and `living.portrait3.eyes.turned` for the head that has turned. Nothing in `live.js` has to change for them.

[live/eyes.js](live/eyes.js) does the aiming:

```js
import { stare } from '.../eyes.js';
const look = stare(room, objects);            // once: room from live.js, objects = objects.json
look([x, y, z], ms);                          // in every frame, before room.step(ms): the player's eye in house axes, and the ms since the last frame
```

- **Every phone turns the eyes towards its own player,** so everybody in the room feels looked at. The server need not know about it.
- They do not glide like a compass needle. An eye makes a short jump about 0.2 seconds after you have moved, and never two portraits in the same frame. That is how real eyes move, and it saves work: every movement of a part makes `live.js` draw the shadows of the lantern and the moon anew. Whether a phone notices that is untried. If it does, call `look` only for a player inside the living room, or let `live.js` leave parts with a `gaze` out of the shadows.
- They keep working when a portrait hangs crooked, when the third one has turned its head, and when somebody crouches.
- For another engine or a rule of your own, `gaze` in objects.json has the numbers: `at` the point between the eyes, `right` and `up` on the picture, `reach` how far the irises may slide to the left, right, up and down, `ball` the radius of the eyeball they seem to sit on, all in metres. With d the direction from `at` to the player, one metre long, they slide by `ball` times (d along `right`, d along `up`), but not further than `reach`.
- To let them all look at one certain person or thing, call `look` with that point instead of the player's.

### Tears of blood

A sign for the players: from now on somebody among them is no longer one of them. Blood rises behind the lower lids, brims over, and from each eye a drop runs down over the face, by fits and starts, and leaves its track. One track ends at the collar, the other runs on over the robe, on every portrait a little differently. The eyes follow the player all the while.

| Part | State | |
| --- | --- | --- |
| `living.portrait1.tears` to `living.portrait6.tears` | `"0"` | dry. So the night begins; nothing is there to see |
| | `"1"` | weeping. Stays until the game says otherwise |

```js
room.set('living.portrait2.tears', '1');      // the finished tears at once, for a phone that joins late, or without any script

import { weep, WEEPS } from '.../eyes.js';    // slowly:
const cry = weep(room, objects);              // once
cry('living.portrait2', ms);                  // in every frame: the ms since the game switched the tears on. After WEEPS (26 seconds) it returns false and need not be called again
```

- **All phones show the same** if they count from the same moment, which the server sends once. A phone that loads the room in the middle of it begins where the others are.
- **Any of the six, or several.** The tears hang crooked with their portrait and swing with the first one when it is opened. The third portrait weeps only while it looks straight ahead: when it has turned its head, the tears are gone. So leave `living.portrait3.canvas` alone in a night in which it weeps, or let it weep only in others.
- **From how far?** By a single hand lantern it is plain at 2 to 3 m.
- **What it costs:** 14 small parts for each portrait, about 500 triangles, which are not drawn while it is dry. While a portrait weeps, something moves in about every sixth frame, 250 times in all, and `live.js` then draws the shadows anew. The blood is so thin that it throws no shadow worth having: leaving parts with `runs` out of the shadows would make it free. That is a change in `live.js`, so it is not made here.
- For another engine, `runs` in objects.json says what each piece does, in house axes and metres: `.well` begins `rise` lower than it is built and comes up; `.dropW` and `.dropE` go along `path` and are built at its end; `.rim` and `.track1` to `.track10` are there as soon as the drops have done the share `from` of their way.

### What is in it

93 things. `living.` is left out below.

| | |
| --- | --- |
| Table | `table`, `bowl1` to `bowl6`, `bowl6.chopsticks`, `chopsticks1` to `5`, `cup1` to `6`, `fish`, `greens`, `meat`, `seeds`, `shells`, `tureen`, `wine_pot`, `stool1` to `6` |
| Back screen 太师壁 | `back_screen` (its western window opens), `name_board`, `scroll`, `couplet.right`, `couplet.left` |
| Long side table 条案 | `side_table` with a hidden drawer, `clock` (glass door, `clock.hands`, `clock.pendulum`), `vase`, `melon_tag`, `mirror_stand` |
| In front of it | `armchair1`, `armchair2` (the master's), `footwarmer`, `lantern1`, `lantern2`, `brazier`, `charred_key` |
| Walls | `portrait1` to `6`, their `eyes` and `tears`, `portrait3.canvas`, `stool_slip`, `armchair3` to `5`, `small_table1`, `small_table2`, `flower_stand`, `plum`, `tea_table`, `teapot`, `teacup1`, `teacup2`, `cat_dish` |
| Western pillar | `pillar_cuts`, `shavings`, `height_knife` on the sill behind the screen |
| Behind the screen | `cupboard`, `umbrella_jar`, `umbrella1` to `3` |

| Asked for in objects.md | Here |
| --- | --- |
| 5 hiding places of 3 kinds | 15: cupboard (a person fits), hidden drawer, clock case, vase, teapot, tureen, footwarmer, ash of the brazier, umbrella jar, flower pot, under the table, on the lower board of both small tables, and from the house the niche and the loose brick |
| 3 things to lift | 39 |
| 4 spots to put something | 25 |
| 2 breakables | clock, vase, teapot, flower pot, six bowls. Each has its own shards |
| 2 flames | two lanterns, brazier |
| Something that moves and shows what is behind it | first portrait and the niche, western window of the screen |
| 6 clear writing surfaces | 3 walls, 4 pieces of floor, 23 faces on things |
| 2 loud things | clock, vase, name board, brazier, footwarmer, tureen, wine pot, the sixth bowl |
| 3 dark corners | southwest, southeast, behind the screen |

What is written in the room, and nothing else is: 五福堂 on the name board, read from right to left; 入座皆亲眷 (right) and 开门是故人 (left) on the couplet; 祖考 and 祖妣 (grandfather, grandmother), 曾祖妣 (great-grandmother), 始祖 (the first ancestor) and 二世祖 (the second) on five portraits, nothing on the third; 外头六人争吵 堂里凳响 on the torn slip; 五香瓜子二斤 别给小少爷 on the seed merchant's slip under the vase.

**The portraits' dress.** Three of the sitters wear robes from before the Qing, among them the one without a name. An old family has such portraits of its founders, so two of them are named as the first ancestors, and the third stays nobody's.

Two pieces differ from the room sheet: the knife that cuts the pillar was not in it, and neither were the guests' chairs, the small tables and the plum. They fill the side walls, which looked empty from the front door. The wall around the peephole, x 3.9, y 3.30, stays free.

## Checked

check.py: 140 movements and hiding places against 93 things around them, 0 to look at. 35 pictures in the phone's own renderer: from each of the four doors, every hiding place open, the portraits from several places, and all six weeping. Two clips, walking past the portraits and one that weeps from dry to the end. The tears were switched on, off and on again, at once and slowly, and with the head of the third portrait turned.

**Not tried:** a real phone, and the room inside the game. The renderer ran without a graphics card, so the pictures say how it looks and nothing about speed. The peephole was not looked through from the master's side.

## Files

`dining.py` table, stools, dishes · `hall.py` everything else, and what stands in people's way · `portraits.py` cuts the six portraits and paints their eyes · `papers.py` paints the board, couplet, clock face and slips, and lays all of it on the three sheets in `sheets/` · `build.py` puts it together · `live/eyes.js` lets the portraits follow the player and weep · `live/` numbers for the phone: materials, dark corners, walking area, pictures to take, how far each small thing may be simplified.

The portraits are Antigravity's, made for this room with its own picture tool (see the README beside them); everything else painted is made by the scripts here. All materials are the CC0 scans of the family house.
