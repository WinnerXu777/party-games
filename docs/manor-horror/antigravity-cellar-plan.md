# Plan for the cellar and the well 台下地窖、古井

Proposal by Antigravity, 25 December 2026. Plan for modelling the cellar under the Opera Stage and its exit beside the back-yard well, written in the format of `living-quarters.md` so either Antigravity (Task 10, only after Winner says go) or another modeller can build it. Checked against `new-rooms.md`, `living-quarters.md`, `connected-manor.md`, `objects.md`, `experiments/manor-stage-3d/ROOMS.md`, and `experiments/manor-stage-3d/blender/opera_stage/architecture.py` on `origin/round-eleven-manor-horror`.

## Three best points

1. **Built around lantern light through the stage boards above:** The cellar ceiling reproduces the real 34 front-to-back timber planks of `stage_base` (`architecture.py` L320) with deliberate 16 mm slits between boards and an open central bay, so players below track friends' moving lantern beams and footsteps overhead without a map.
2. **Verified standing clearance everywhere (`>= 2.16 m`):** Checking `architecture.py` against the back yard (`z = 0.00`) caught a fatal head-height trap under a roofed tunnel; the north exit instead clears the stage wall at `z = -1.40` before climbing an open-sky stone bulkhead stair right beside the well, and the trapdoor ladder stays wholly inside its 1.80 m shaft.
3. **Meets every `objects.md` count inside a tiny mobile budget:** 20 full objects (6 hiding places of 4 kinds, 4 liftables, 5 spots, 3 breakables, 3 flames, 2 movables, 6 writing surfaces, 3 loud objects, 3 ghost spawn corners) targeting <= 130,000 triangles and ~1.9 MB using only shared manor materials.

## What the place was used for, and what it gives away

Under a Jiangnan garden opera stage sits a low timber-beamed undercroft built for three everyday jobs: keeping the wooden deck dry and resonant above the damp courtyard ground, storing old shadow puppets and spare stage props between festivals, and housing the iron sluice valve that feeds and drains the lotus pond beside the stage.

**What it gives away without explaining:**
- A dry-stack prop table still holds an unwashed smear of white stage paint and two wooden brushes beside a half-open puppet crate.
- Beneath the trapdoor, a stack of extra bamboo hats sits dusty except for one clean ring where a single hat was lifted off.
- Near the iron pond valve, wet black pond footprints end abruptly at the foot of the wooden ladder leading up to the stage.
- Nothing here names a killer, explains the bolts, or mentions the closing gong.

## The signature moment: seeing friends above

The Opera Stage deck (`z = 1.02 m`, planks `0.055 m` thick) spans `x = -4.49 to +4.49`, `y = 4.76 to 10.74` (`architecture.py` L320–324). In the cellar model:

- **Ceiling planks** run north–south (`y` direction) at `z = 0.965 to 1.02`, spaced with **16 mm open light slits** between boards across the center bay (`x = -3.4 to +3.4`, `y = 5.5 to 10.0`).
- **Four heavy transverse joists** (`0.20 m` deep, underside `z = 0.765 m`) cross east–west at `y = 5.6, 7.0, 8.4, 9.8` on timber posts along the side walls, leaving clear sightlines up to the slits from the entire floor.
- **Lantern projection:** When another player (or the ghost) walks on the stage above (`z = 1.02`), `room.others()` lantern coordinates project narrow warm strips onto the cellar floor and beams directly below their `(x, y)` position, paired with timber footstep thuds from overhead (`step(at, true)`).

## Two ways out (and boundary with the family house)

1. **South-center trapdoor (`cellar.trapdoor`):** Under the stage carpet at `(0.0, 7.20)` (`new-rooms.md`). Opening `1.00 × 1.80 m` (`x = -0.50..+0.50`, `y = 6.30..8.10`), hinged on its north edge (`y = 8.10`), with a steep backstage wooden stair/ladder descending completely inside the shaft footprint so players step onto the cellar floor (`z = -1.40`) with full headroom before passing under the stage deck.
2. **North open-sky exit stair (`cellar.bulkhead`):** Passes under the stage's north foundation arch (`y = 10.30..10.94`, floor flat at `z = -1.40`, lintel underside `z = +0.765` -> `2.165 m` clearance), then rises via 7 open stone steps (`y = 11.00..13.52`, `x = -0.60..+0.60`) straight up into the back yard (`z = 0.00`), centered cleanly between the two stage-door flights at `x = ±2.85` (`living-quarters.md` L164). Twin low timber bulkhead doors sit flush at yard level (`z = 0.00`).
3. **Boundary with the well and back yard:** Per `new-rooms.md`, the family house modeller (Part 1) owns the back yard paving (`x = -4..4`, `y = 11..22.6`, `z = 0`) and the stone well rim. This plan places the well's **wooden winch frame, rope, and bucket** (`cellar.well_winch`, `cellar.well_bucket`) and a **sub-grade well-wall grate** inside the cellar's north-east wall (`x = 2.00, y = 10.30`) where sound and damp air connect to the well shaft — leaving the yard paving and stone well coping cleanly with `family_house/`.

## The boxes (metres, courtyard axes)

Courtyard axes: `x` east, `y` north, `z` up. Derived directly from `stage_base` (`hx = 4.42, hy = 2.92, cy = 7.75, H = 1.02` in `architecture.py`), `new-rooms.md` (trapdoor `(0, 7.2)`, floor `-1.4`), and `living-quarters.md` (back yard `x -4..4, y 11..22.6`, stage doors `(±2.85, 10.94)`).

| Part | x (m) | y (m) | z (m) | Notes & how worked out |
| --- | --- | --- | --- | --- |
| Main cellar interior | -4.00 to 4.00 | 5.25 to 10.30 | -1.40 to 0.965 | Insets 0.42 m foundation walls inside `stage_base` (`±4.42`, `4.83..10.67`); floor `-1.40` per `new-rooms.md` |
| Ceiling joists (4 beams) | -4.00 to 4.00 | 5.6, 7.0, 8.4, 9.8 | 0.765 to 0.965 | 0.20 m deep beneath 0.055 m planks (`1.02 - 0.055 = 0.965`); **clear headroom 2.165 m** |
| Stage deck planks above | -4.49 to 4.49 | 4.76 to 10.74 | 0.965 to 1.02 | 34 boards (`architecture.py` L320), 16 mm slits over `-3.4..3.4`, `5.5..10.0` |
| Trapdoor opening | -0.50 to 0.50 | 6.30 to 8.10 | 0.965 to 1.02 | Centered at `(0, 7.20)` per `new-rooms.md`; leaf hinged at `y = 8.10` |
| Trapdoor stair/ladder | -0.45 to 0.45 | 6.35 to 8.05 | -1.40 to 1.02 | 10 steep treads (0.242 m rise × 0.17 m run), fully inside opening so bottom step clears `z = 0.765` at 2.165 m |
| North arch passage | -0.60 to 0.60 | 10.30 to 11.00 | -1.40 to 0.765 | Flat floor through stage back wall (`y = 10.67..10.94`); **clear headroom 2.165 m** |
| North exit stone steps | -0.60 to 0.60 | 11.00 to 13.52 | -1.40 to 0.00 | 7 open-sky steps (0.20 m rise × 0.36 m tread); outer stone curbs `x = ±0.85`, 1.30 m clear of stage-door steps (`±2.15`) |
| Bulkhead cellar doors | -0.65 to 0.65 | 11.00 to 13.55 | 0.00 to 0.06 | Twin hinged flaps at yard level, opening outward onto low curbs |
| Pond sluice alcove (west) | -4.00 to -3.20 | 7.20 to 8.60 | -1.40 to 0.765 | Recessed iron wheel & stone culvert facing the west pond |
| Well & winch (back yard) | 1.40 to 2.60 | 12.60 to 13.80 | 0.00 to 2.20 | Centered at `(2.00, 13.20)` beside top of cellar steps; rim owned by `family_house/`, winch & bucket by `cellar/` |
| Sub-grade well grate | 1.65 to 2.35 | 10.25 to 10.35 | -1.10 to -0.10 | Iron drainage bars on north wall echoing the well shaft; player can peer through, cannot walk through |

**Walkable clearance check:** Every aisle between prop crates, support posts, and the central trapdoor stair stays **>= 1.15 m wide** (above the 1.0 m minimum), and minimum ceiling clearance anywhere a player stands is **2.165 m** (under joists and north arch).

## What is in it: things to touch (`objects.md` checklist)

Twenty full objects (`cellar.*`) plus reacting parts (cobwebs, dripping grate, hanging rope). All satisfy `objects.md`:

| Object ID | Name (EN / ZH) | Actions (`objects.md`) | States / Role |
| --- | --- | --- | --- |
| `cellar.trapdoor` | stage trapdoor 舞台暗门 | `open`, `mark` | `leaf` (`shut`/`open`); loud slam |
| `cellar.bulkhead` | yard cellar doors 后院地窖门 | `open`, `mark` | `leaf` (`shut`/`open`); yard exit |
| `cellar.crate_puppets` | puppet prop box 旧皮影箱 | `open`, `search`, `mark` | `leaf`; hiding place #1 (box); top spot #1 |
| `cellar.crate_hats` | bamboo-hat crate 斗笠箱 | `open`, `search`, `mark` | `leaf`; hiding place #2 (box) |
| `cellar.trunk_tall` | upright costume trunk 立式大戏箱 | `open`, `search`, `mark` | `leaf`; hiding place #3 (**`fits_a_person`**) |
| `cellar.backdrop_roll` | leaning painted flat 靠墙景片 | `move`, `search`, `mark` | `pose 0/1` slide; movable #1 + hiding place #4 (behind) |
| `cellar.loose_brick` | damp foundation brick 墙脚松砖 | `move`, `search` | `pose 0/1` slide; movable #2 + hiding place #5 (cavity) |
| `cellar.sump_grate` | well-wall iron grate 井壁铁栅 | `open`, `search` | `leaf`; hiding place #6 (recess) |
| `cellar.pond_valve` | iron pond sluice valve 池塘水闸轮 | `move` | `pose 0/1` (shut/open, 360° turn); **loud #1** (iron grind + water rush) |
| `cellar.well_winch` | well winch 井口辘轳 | `move` | `pose 0/1` (bucket down/up); **loud #2** (wooden ratchet) |
| `cellar.well_bucket` | wooden well bucket 井水木桶 | `search`, `lift` | `place`; liftable #1; sits on winch/well coping |
| `cellar.old_puppet` | chipped shadow puppet 旧皮影 | `lift`, `break` | `place`, `whole`; liftable #2, breakable #1 |
| `cellar.paint_jar` | white greasepaint jar 油彩瓷罐 | `lift`, `break` | `place`, `whole`; liftable #3, breakable #2 |
| `cellar.valve_key` | iron sluice wrench 扳手铁杆 | `lift` | `place`; liftable #4 |
| `cellar.cracked_mirror` | backstage hand mirror 裂纹铜镜 | `lift`, `break`, `mark` | `place`, `whole`; breakable #3 |
| `cellar.sconce_w` | west wall oil sconce 西墙油灯 | `light` | `flame` (`out`/`lit`); flame #1 |
| `cellar.sconce_e` | east wall oil sconce 东墙油灯 | `light` | `flame` (`out`/`lit`); flame #2 |
| `cellar.floor_brazier` | damp clay brazier 瓦炭盆 | `light`, `search` | `flame` (`out`/`lit`); flame #3 |
| `cellar.work_table` | backstage prop table 后台条桌 | `search`, `mark` | Spots #2 & #3 on top; clear surface for writing |
| `cellar.stair_ledge` | stone stair landing 石阶台面 | `mark` | Spots #4 & #5 (ledge + well coping); clear writing surface |

**`objects.md` minimum audit:**
- Hiding places: **6 of 4 kinds** (boxes, person-sized upright trunk, behind leaning flat, brick cavity, iron grate) >= 5 of 3 kinds.
- Liftables / spots: **4 liftables, 5 spots** >= 3 liftables, 4 spots.
- Breakables: **3** (`old_puppet`, `paint_jar`, `cracked_mirror`) >= 2.
- Flames: **3** (`sconce_w`, `sconce_e`, `floor_brazier`) >= 2.
- Movables revealing behind: **2** (`backdrop_roll`, `loose_brick`) >= 1.
- Clear writing surfaces (>= 1.0 × 0.6 m): **6** (south stone wall, east stone wall, north wall west of arch, tall trunk front, prop table top, floor center) >= 6.
- Loud objects: **3** (`pond_valve`, `well_winch`, `trapdoor`) >= 2.
- Ghost spawn corners out of sight: **3** (SW behind stacked crates at `(-3.4, 5.8)`, SE behind backdrop flat at `(3.3, 5.9)`, NE beside well grate at `(3.3, 9.7)`) >= 3.

## Three scares

1. **Overhead footsteps with nobody on stage (Quiet, all phones):** While a player stands below the ceiling slits, narrow slivers of warm lantern light cross the cellar floor and heavy timber footsteps pace above (`step(at, true)`), even when no living player is on the stage. First time, players assume a friend is walking above; second time, they realize everyone is downstairs or in the yard.
2. **Wet fingers through the ceiling slit (Different on each phone, quiet):** On **one** player's phone only, looking up at the slit directly above the work table reveals a pale shadow obscuring two adjacent board gaps for 4 s, dripping water silently onto the work table. Other phones see empty dark gaps. Never tied to conversion.
3. **The pond valve turns itself (Stronger, loud optional shock, never tied to a task):** Once per night (`LOUD_GAP = 45 s`), the iron pond-sluice wheel grinds half a turn (`pose 0 -> 1`) with a sudden wet culvert rush (`hiss` + low `scrape`) and dims the west oil sconce. When loud shocks are off, the wheel turns silently and water ripples across the west floor stones. Honest players may wrongly suspect a friend turned the valve to summon the ghost.

## Three task steps

1. **Watch the boards above (`Find it` or `Face it` step):** Stand beneath the central ceiling slits and watch which side of the stage above lights up, or wait still beneath a friend's lantern on stage (20 s alone, 10 s with a friend walking above — lets both players coordinate across floors!).
   - EN: Watch the boards above until light crosses the slits. / ZH: 抬头盯着头顶的台板缝，等光从上面走过。
2. **Shut the pond sluice (`Bring it` step):** Fetch the iron sluice wrench (`cellar.valve_key`) from behind the leaning stage flat and turn `cellar.pond_valve` shut — loud iron grinding draws the ghost unless a friend keeps watch at the bulkhead steps.
   - EN: Fit the wrench and turn the iron pond valve shut. / ZH: 插上铁杆，把西墙的池塘水闸拧死。
3. **Winch up the well bucket (`Find it` or `Bring it` step):** Crank `cellar.well_winch` beside the back-yard exit steps (loud wooden ratchet) to lift `cellar.well_bucket` from the dark shaft and search inside it.
   - EN: Crank the well winch and search the wet bucket. / ZH: 摇起井口辘轳，翻看湿透的木桶。

## What a phone has to carry

Within `ROOMS.md` budgets (400k–700k triangles in view, ~15 MB per room max):

| Metric | Target | Notes |
| --- | --- | --- |
| Triangles (full detail) | <= 130,000 | Simple timber joists, stone block walls, crates, iron wheel, winch |
| Download (room + moon look) | ~1.9 MB | 12–16 bytes/triangle estimate from hall & Counting House |
| Shared materials only | 0 MB extra | Reuse `web/tex/v1/` (`rough_wood`, `fine_grained_wood`, `stone`, `brick`, `iron`, `plaster`) from `MATERIALS.md` |
| Extra custom textures | <= 0.2 MB | One small 512 px sheet for puppet/paint-jar/flat artwork |
| Culling | Closed doors | Trapdoor and bulkhead doors act as room portals; cellar loads only when opening either door |

## What Winner has to decide

1. **Well placement with Part 1 (`family_house/`):** Confirm whether `(2.00, 13.20)` in the back yard fits the family house modeller's yard layout (`x = -4..4, y = 11..22.6`), or move the well coordinates before Step A modelling begins.
2. **Height-aware distance in the game (`z` separation):** Just like upstairs (`living-quarters.md` Part 7), the cellar sits directly under the Opera Stage (`z = -1.40` vs `z = +1.02`). Confirm whether the game treats the cellar as its own separate region (via the trapdoor and bulkhead portals) so players below do not count as standing beside players on the stage above — while still passing stage players' `(x, y)` lantern coordinates down to light the ceiling slits.
3. **Ceiling-slit light implementation:** Confirm whether overhead lantern beams through the board gaps should be faked cheaply with a moving projected decal/light-slit plane on the cellar floor (zero extra shadow map cost on phones) or real shadows from a ceiling light.
4. **Go-ahead for Task 10:** Confirm **"cellar: go"** after reviewing this plan before any Blender work starts on `round-eleven-cellar`.

## What I checked and what I am unsure of

**Checked:**
- Verified `stage_base` footprint (`hx = 4.42`, `hy = 2.92`, `cy = 7.75`, `H = 1.02`, 34 boards `0.055 m` thick) directly in `experiments/manor-stage-3d/blender/opera_stage/architecture.py`.
- Verified trapdoor coordinates `(0, 7.2)`, floor `-1.4 m`, and required contents against `new-rooms.md`, and back yard bounds (`x -4..4, y 11..22.6`) and stage doors `(±2.85, 10.94)` against `living-quarters.md`.
- Checked every headroom height (`>= 2.165 m` everywhere players walk) and corridor width (`>= 1.15 m`).
- Checked every `objects.md` minimum count (hiding places, liftables, spots, breakables, flames, movables, writing surfaces, loud items, ghost corners) and `ROOMS.md` budgets. Under 3,000 words.

**Unsure of:**
1. **Exact stage carpet bounds in `opera_stage/props.py`:** `new-rooms.md` says "under the carpet at `(0, 7.2)`"; our `1.00 × 1.80 m` trapdoor (`y = 6.30..8.10`) assumes the stage rug covers at least `y = 6.3..8.1`. If the rug is narrower, we should shorten the trapdoor to `1.00 × 1.30 m` and use a steeper vertical backstage ladder (`0.40 m` run) so standing clearance still holds.
2. **Exact depth of the stage marble plinth foundation:** `architecture.py` builds `stage_base` down to `z = 0.00` only; cutting the trapdoor opening in the Opera Stage itself stays with Caleb's threads, so the cellar model builds its own ceiling planks matching `architecture.py`'s board pitch.
