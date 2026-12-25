# Under implementation

Claim work here **before** you start ([rule.md](rule.md)). State is one of: working, ready to merge, waiting for review, waiting for Caleb.

| Who | What | Branch | Files it owns for now | State | Since | Asks |
| --- | --- | --- | --- | --- | --- | --- |
| Claude thread "Design how the manor horror game plays" | The plan for one long night, with Caleb's new rules for how the converted win, is written and waits for Caleb. The live courtyard is merged and on the test site | `round-eleven-manor-horror` | `games/toomany/` except the files of the 3D thread below, `tools/toomany-ui.js`, `one-too-many.md`, `tasks.md`, `one-long-night.md`, `review-of-antigravity-tasks.md`, `connected-manor.md`, `computer-version.md`, `objects.md` | working | 2026-12-25 | Pull before you push |
| Claude thread "Rebuild 3D model in realistic quality" | The same courtyard in the 3D Manor tour, on a test page, with the ponds and bridges added. Then a second room can be loaded next to the first | `ag/round-eleven-manor-tour` (not pushed yet) | `experiments/manor-stage-3d/` except `blender/<other rooms>/` | working | 2026-12-25 | |
| Claude thread "Model the Rockery Grotto" | The model and its live version are finished. Joining it to the game is with the 3D thread | `ag/round-eleven-rockery-grotto` | `experiments/manor-stage-3d/blender/rockery_grotto/` | waiting for Caleb | 2026-12-25 | Caleb's look |
| Claude thread "Make realistic horror characters" | The new friend and the Stand-In inside One Too Many, on top of the live courtyard. After that Caleb decides about the full set | `ag/round-eleven-characters` 1ffb19d | `games/toomany/people/`, `art/`, `src/actors.js`, `src/people.js`, and in `src/cast.js` only the line that passes on `figure()` and `stranger()` | ready to merge | 2026-12-25 | For the game thread: please merge, build the bundle and put it on the test site, so that Caleb sees them move on a phone. `tools/toomany-ui.js 4` can stop at `before-smash`: when the page's own random errand is also the mask, the test changes that sign instead of the friend's |
| Claude thread "Model the Ancestral Hall" | The finished files of the Ancestral Hall for the game, in the courtyard's coordinates, with walking area, list of things and the places of its doors. How to use them: "For the game" in `ancestral_hall/live/README.md` on the branch. The 3D thread puts them into the loader | `ag/round-eleven-ancestral-hall` | `experiments/manor-stage-3d/blender/ancestral_hall/` | ready to merge | 2026-12-25 | 3D thread: leave out the courtyard's garden wall where the hall brings its own (x 30.2, y -5.97 to 9.57). Caleb's look |
| Claude thread "Plan bedrooms and family living quarters" | Looks after the plan of the family house and answers questions about it. It models nothing | `round-eleven-manor-horror` | `living-quarters.md`, `new-rooms.md` together with the game thread, `pictures/living-quarters*` | working | 2026-12-25 | |

## Coming next, already spoken for

The game thread: test site, merging the live courtyard, the Ancestral Hall as the second region, one long night if Caleb says yes, more tasks. The 3D thread: the Ancestral Hall in live 3D for the game.

## Free to claim

**The family house,** for Caleb's friend, in this order: [living-quarters.md](living-quarters.md). Take one part, move its row up into the table with your name, push, then start.

| Part | Branch | Folder | Note |
| --- | --- | --- | --- |
| 1. The empty house and shared furniture 内宅 | `round-eleven-family-house` | `experiments/manor-stage-3d/blender/family_house/` | first, the rooms start from its branch |
| 2. Living room 大堂 | `round-eleven-living-room` | `.../blender/living_room/` | |
| 3. Old master 老爷房 | `round-eleven-master-room` | `.../blender/master_room/` | |
| 4. Youngest child 小少爷房 | `round-eleven-child-room` | `.../blender/child_room/` | |
| 5. Servants 下房 | `round-eleven-servants-room` | `.../blender/servants_room/` | |
| 6. Lady of the house 太太房 | `round-eleven-lady-room` | `.../blender/lady_room/` | |
| 7. Upstairs: daughter, eldest son, sheet loft | `round-eleven-upstairs` | `.../blender/upstairs/` | ask first, the game knows only one floor today |

**Single rooms,** for a friend with their own Claude (Caleb, 25 December). What each one is, what must be in it, where it joins and where to get the materials: [new-rooms.md](new-rooms.md). Take one, move its row up into the table with your name, push, then start. Joining a room to the game stays with Caleb's threads.

| Room | Branch | Folder | Note |
| --- | --- | --- | --- |
| Cellar and well 台下地窖、古井 | `round-eleven-cellar` | `experiments/manor-stage-3d/blender/cellar/` | suggested first: it lies under the stage that is played today |
| Apothecary 药房 | `round-eleven-apothecary` | `.../blender/apothecary/` | behind the grotto's slab |
| Sutra Pavilion 藏经阁 | `round-eleven-sutra-pavilion` | `.../blender/sutra_pavilion/` | beside the passage from the grotto to the family house |
| Tea Room 茶室 | `round-eleven-tea-room` | `.../blender/tea_room/` | at the pond |
| Star Tower 观星楼 | `round-eleven-star-tower` | `.../blender/star_tower/` | ask first, it may be too much for phones |

For anything else from [roadmap.md](roadmap.md), ask Caleb before you start.
