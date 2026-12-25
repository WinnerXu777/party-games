# Plan for the cellar and the well 台下地窖、古井

Proposal by Antigravity, 25 December 2026 (revised per `review-of-antigravity-round-one.md` and `antigravity-task-list-two.md`, A3). Plan for modelling the cellar under the Opera Stage, fitted to the empty family house back yard (`round-eleven-family-house`, `2021f88`). Checked against `new-rooms.md`, `living-quarters.md`, `connected-manor.md`, `objects.md`, `ROOMS.md`, `opera_stage/architecture.py`, and `family_house/outside.py`.

## Three best points

1. **Ceiling gaps placed strictly outside the stage carpet (`x -2.35..2.35, y 5.6..8.7`), widened to 30 mm + 4 broken holes (8–12 cm):** Verified viewing-angle geometry shows a stage lantern outside the carpet is visible across `±1.10 m` through 30 mm slits and `±3.67 m` through broken-board holes, driving cheap projected moving light strips on the cellar floor.
2. **Standing clearance (`>= 2.165 m`) everywhere, shut or open:** The joist at `y = 7.0` splits cleanly around the trapdoor shaft with header trimmers; flat yard bulkhead doors are removed in favor of an upright door in the north arch (`y = 10.94`, `2.165 m` tall) with 7 open-sky stone steps rising from `y = 11.10` to `13.62`.
3. **Fitted cleanly to `family_house/` (`2021f88`):** Builds nothing in the back yard (the well at `(-2.45, 17.25)`, `house.yard.winch`, and `house.yard.bucket` already exist there), aligns the cellar's sub-grade well grate on the west north wall (`x = -2.45`), and flags the `(0, 11.5)` ghost corner for `family_house/` to relocate.

## What the place was used for, and what it gives away

Under the Opera Stage sits a low timber-beamed undercroft keeping the wooden deck dry and resonant, storing old shadow puppets and spare stage props, and housing the iron sluice valve that drains the lotus pond beside the stage.

**What it gives away without explaining:**
- A backstage prop table holds an unwashed smear of white stage paint and two brushes beside a half-open puppet crate.
- Beneath the trapdoor, a stack of extra bamboo hats sits dusty except for one clean ring where one hat was lifted off.
- Near the iron pond valve, wet black pond footprints end abruptly at the foot of the wooden ladder up to the stage.
- Never names a killer, never explains bolts, nothing about the closing gong.

## Seeing friends above: gap layout & visibility math

On the stage above (`z = 1.02`, planks `0.055 m` thick, `x = -4.49..4.49`, `y = 4.76..10.74`), the stage carpet covers **`x = -2.35..+2.35, y = 5.60..8.70`**. Ceiling light gaps work only **outside that carpet**:

- **30 mm slits between boards** (running north–south along `y`):
  - West bay: `x = -3.80..-2.45`, `y = 5.45..10.10` (5 slits spaced `0.264 m`).
  - East bay: `x = +2.45..+3.80`, `y = 5.45..10.10` (5 slits spaced `0.264 m`).
  - North strip behind carpet: `x = -2.45..+2.45`, `y = 8.80..10.10` (slits along the back of the stage, right where players walk between the two ghost doors!).
- **Four broken-board holes (8–12 cm wide, all outside the carpet):**
  1. West-south: `(-3.10, 6.80)`, `10 × 28 cm`
  2. West-north: `(-2.70, 9.20)`, `12 × 30 cm`
  3. East-mid: `(3.10, 7.60)`, `11 × 28 cm`
  4. North-center: `(0.65, 9.45)`, `9 × 24 cm`

**Where in the cellar a stage lantern can be seen (exact math):**
- Cellar floor `z = -1.40`, player eye `z_eye = +0.25` (`h = 0.715 m` below plank underside `z = 0.965`). Plank thickness `t = 0.055 m`. Stage lantern sits at `z_lamp ≈ 1.02 + 1.25 = 2.27 m` (`H_up = 1.25 m` above deck).
- **Through a 30 mm slit (east–west across the board):** grazing half-angle `θ_x = atan(0.030 / 0.055) = 28.6°`. A player standing within `±0.715 × tan(28.6°) = ±0.39 m` laterally of a slit sees light through it, and catches a stage lantern up to `±(0.715 + 0.055 + 1.25) × tan(28.6°) = ±1.10 m` laterally — and along `y` (the board length) across the full `4.65 m` bay or `1.30 m` north strip!
- **Through a 10 cm (`0.10 × 0.28 m`) broken-board hole:** grazing half-angle `θ_x = atan(0.10 / 0.055) = 61.2°` (`±1.30 m` floor cone, `±3.67 m` stage lantern reach) and `θ_y = atan(0.28 / 0.055) = 78.9°` — visible from almost half the cellar floor!
- **Light rendering (settled):** Cheap moving projected warm light strips/patches on the cellar floor and joists (no real shadow map) whenever a stage lantern moves outside the carpet footprint, paired with overhead `step(at, true)` thuds.

## Two ways out & boundary with `family_house/` (`2021f88`)

1. **South-center trapdoor (`cellar.trapdoor`):** Under the stage carpet at `(0.0, 7.20)`, opening `1.00 × 1.80 m` (`x = -0.50..+0.50`, `y = 6.30..8.10`), hinged north at `y = 8.10`. Steep backstage wooden stair/ladder sits wholly inside the opening (`y = 6.35..8.05`) so players land at `z = -1.40` with `2.165 m` clearance before stepping under the ceiling.
2. **North arch upright door (`cellar.arch_door`) + open-sky stone steps:** Upright timber door stands in the north foundation arch at `y = 10.94` (`x = -0.60..+0.60`, `z = -1.40..+0.765`, **`2.165 m` clear height even when shut**), swinging inward into the cellar (`y < 10.94`). Outside the stage foot (`y = 11.10`), **7 stone steps rise completely open to the sky** (`y = 11.10..13.62`, `z = -1.40..0.00`, outer curbs `x = ±0.85`) inside the free yard strip (`x = -2.05..2.05`, `y = 11.1..16.0`).
3. **Nothing built in the back yard yet:** `family_house/` (`2021f88`) owns the yard, the well at `(-2.45, 17.25)` (rim `1.26 m` wide, `0.50 m` high, shaft `0.86 m`), `house.yard.winch` (`x = -3.45..-1.28`), and `house.yard.bucket`. The cellar builds **nothing** above `y = 11.10` during Step A and never duplicates the well or winch; instead its sub-grade well grate (`cellar.sump_grate`) moves to the **west** side of the north wall (`x = -2.80..-2.10, y = 10.30`) directly aligned with the well's `x = -2.45`.
4. **Ghost dark corner relocation (ask for `family_house/`):** `family_house/` currently places a ghost dark corner at `(0, 11.5)`, directly inside our open cellar steps (`y = 11.10..13.62`). Recommended new spot for `family_house/` to move it to: `(3.55, 11.60)` (east of the east stage-door stair cheek) or `(-3.50, 19.80)` (beside the yard wood pile). The cellar does not touch `family_house/`.
5. **Separate region (settled):** The cellar is its own game region entered via `cellar.trapdoor` and `cellar.arch_door`, avoiding 2D distance collisions with players on the stage above while still receiving overhead stage lantern `(x, y)` positions.

## The boxes (metres, courtyard axes)

| Part | x (m) | y (m) | z (m) | How worked out |
| --- | --- | --- | --- | --- |
| Main cellar interior | -4.00 to 4.00 | 5.25 to 10.30 | -1.40 to 0.965 | 0.42 m walls inside `stage_base` (`±4.42, 4.83..10.67`); floor `-1.40` |
| Ceiling joists (south & north) | -4.00 to 4.00 | 5.60, 8.40, 9.80 | 0.765 to 0.965 | 0.20 m deep under 0.055 m planks; **clear headroom 2.165 m** |
| Split mid joist (`y = 7.0`) | -4.00 to -0.55 & 0.55 to 4.00 | 6.90 to 7.10 | 0.765 to 0.965 | **Ends on both sides of trapdoor** (`x = ±0.55`); never crosses shaft |
| Trapdoor trimmers (headers) | -0.55 to 0.55 | 6.20..6.30 & 8.10..8.20 | 0.765 to 0.965 | Frames trapdoor opening cleanly with N–S side trimmers at `x = ±0.55` |
| Stage deck planks & gaps | -4.49 to 4.49 | 4.76 to 10.74 | 0.965 to 1.02 | 30 mm slits + 4 holes (9–12 cm) strictly outside carpet (`±2.35, 5.6..8.7`) |
| Trapdoor opening & ladder | -0.50 to 0.50 | 6.30 to 8.10 | -1.40 to 1.02 | Centered `(0, 7.20)`; 10 steep treads inside shaft -> 2.165 m clear at foot |
| North arch & upright door | -0.60 to 0.60 | 10.30 to 11.10 | -1.40 to 0.765 | Upright `cellar.arch_door` at `y = 10.94` swings inward; **2.165 m clear shut or open** |
| North exit stone steps (open sky) | -0.60 to 0.60 | 11.10 to 13.62 | -1.40 to 0.00 | Starts at stage foot `y = 11.10`; 7 steps (0.20 rise × 0.36 tread), curbs `±0.85` inside `±2.05` free yard; built in Step B after yard sync |
| Pond sluice alcove (west) | -4.00 to -3.20 | 7.20 to 8.60 | -1.40 to 0.765 | Recessed iron wheel & stone culvert facing the west pond |
| Sub-grade well grate (north-west) | -2.80 to -2.10 | 10.25 to 10.35 | -1.10 to -0.10 | Aligned with `family_house` well at `x = -2.45` (`y = 17.25`) |

*Aisles:* >= 1.15 m everywhere; minimum headroom anywhere players stand (shut or open doors): **2.165 m**.

## What is in it: things to touch (`objects.md` checklist)

Eighteen cellar-owned full objects (`cellar.*`; well, winch, and bucket belong to `family_house/` as `house.yard.well`, `house.yard.winch`, `house.yard.bucket`):

| Object ID | Name (EN / ZH) | Actions (`objects.md`) | States / Role |
| --- | --- | --- | --- |
| `cellar.trapdoor` | stage trapdoor 舞台暗门 | `open`, `mark` | `leaf` (`shut`/`open`); loud #1 (slam) |
| `cellar.arch_door` | cellar arch door 地窖拱门 | `open`, `mark` | `leaf` (`shut`/`open`), upright in arch; loud #2 (heavy latch) |
| `cellar.crate_puppets` | puppet prop box 旧皮影箱 | `open`, `search`, `mark` | `leaf`; hiding #1 (box); spot #1 on lid |
| `cellar.crate_hats` | bamboo-hat crate 斗笠箱 | `open`, `search`, `mark` | `leaf`; hiding #2 (box) |
| `cellar.trunk_tall` | upright costume trunk 立式大戏箱 | `open`, `search`, `mark` | `leaf`; hiding #3 (**`fits_a_person`**) |
| `cellar.backdrop_roll` | leaning painted flat 靠墙景片 | `move`, `search`, `mark` | `pose 0/1` slide; movable #1 + hiding #4 (behind) |
| `cellar.loose_brick` | damp foundation brick 墙脚松砖 | `move`, `search` | `pose 0/1` slide; movable #2 + hiding #5 (cavity) |
| `cellar.sump_grate` | well-side iron grate 井侧铁栅 | `open`, `search` | `leaf`; hiding #6 (west north wall, `x = -2.45`) |
| `cellar.pond_valve` | iron pond sluice valve 池塘水闸轮 | `move` | `pose 0/1` (360° turn); loud #3 (iron grind) |
| `cellar.old_puppet` | chipped shadow puppet 旧皮影 | `lift`, `break` | `place`, `whole`; liftable #1, breakable #1 |
| `cellar.paint_jar` | white greasepaint jar 油彩瓷罐 | `lift`, `break` | `place`, `whole`; liftable #2, breakable #2 |
| `cellar.valve_key` | iron sluice wrench 扳手铁杆 | `lift` | `place`; liftable #3 |
| `cellar.cracked_mirror` | backstage hand mirror 裂纹铜镜 | `lift`, `break`, `mark` | `place`, `whole`; liftable #4, breakable #3 |
| `cellar.sconce_w` | west wall oil sconce 西墙油灯 | `light` | `flame` (`out`/`lit`); flame #1 |
| `cellar.sconce_e` | east wall oil sconce 东墙油灯 | `light` | `flame` (`out`/`lit`); flame #2 |
| `cellar.floor_brazier` | damp clay brazier 瓦炭盆 | `light`, `search` | `flame` (`out`/`lit`); flame #3 |
| `cellar.work_table` | backstage prop table 后台条桌 | `search`, `mark` | Spots #2 & #3 on top; clear writing surface |
| `cellar.stair_ledge` | arch stone ledge 拱门石台 | `mark` | Spots #4 & #5 (ledge + crate top); clear writing surface |

*`objects.md` audit:* 6 hiding places of 4 kinds (>= 5 of 3), 4 liftables & 5 spots (>= 3 / 4), 3 breakables (>= 2), 3 flames (>= 2), 2 movables (>= 1), 6 writing surfaces >= 1.0 × 0.6 m (S/E/NW walls, tall trunk, work table, floor center), 3 loud objects (>= 2), 3 ghost spawn corners (SW `(-3.4, 5.8)`, SE `(3.3, 5.9)`, NE `(3.3, 9.7)`).

## Three scares

1. **Overhead footsteps on the outer boards (Quiet, all phones):** Warm light strips cross the west/east floor slits with heavy timber steps (`step(at, true)`) when nobody is on the stage above.
2. **Wet fingers at the broken hole (Different on each phone, quiet):** On **one** phone only, looking up at the `12 × 30 cm` broken-board hole `(-2.70, 9.20)` shows pale fingers gripping the board edge for 4 s while silent drops fall. Never proves conversion.
3. **The pond valve turns itself (Stronger, loud optional shock, suppressed during `Face it`):** Once per night (`LOUD_GAP = 45 s`), `cellar.pond_valve` grinds half a turn with a wet culvert rush and dims `cellar.sconce_w`. Silent fallback: wheel turns silently as floor water gleams.

## Three task steps

1. **Watch the boards above:** Stand beneath the north or side board holes until light crosses the slits (20 s alone, 10 s with a friend walking on stage).
   - EN: Watch the board gaps above until light crosses them. / ZH: 抬头盯着台板缝，等光从上面走过。
2. **Shut the pond sluice:** Fit `cellar.valve_key` and turn `cellar.pond_valve` shut (loud iron grind draws the ghost).
   - EN: Fit the wrench and turn the iron pond valve shut. / ZH: 插上铁杆，把西墙的池塘水闸拧死。
3. **Winch up the yard bucket:** Exit through `cellar.arch_door` to `house.yard.winch` (`family_house/`) and search `house.yard.bucket` (uses the yard winch as built; cellar builds nothing there).
   - EN: Crank the back-yard winch and search the wet bucket. / ZH: 摇起后院井口辘轳，翻看木桶。

## What a phone has to carry

| Metric | Target | Notes |
| --- | --- | --- |
| Triangles (full detail) | <= 130,000 | Timber joists, stone foundation walls, crates, iron valve |
| Download (room + moon look) | ~1.9 MB | 12–16 B/tri estimate; shared `web/tex/v1/` materials only |
| Custom art | <= 0.2 MB | One 512 px sheet for puppet, paint jar, flat artwork |
| Culling | Closed doors | `cellar.trapdoor` and `cellar.arch_door` act as portals |

## What Winner has to decide

1. **Relocating `(0, 11.5)` ghost corner in `family_house/`:** Confirm moving it to `(3.55, 11.60)` or `(-3.50, 19.80)` so it clears the open cellar exit steps (`y = 11.10..13.62`).
2. **Stage-side cut for Step B:** Step A builds the cellar interior only (nothing in the back yard or stage). Confirm whether Step B leaves the exterior open steps to `family_house/` or adds them inside `cellar/` after `family_house/` opens the paving cutout at `x = -0.85..0.85, y = 11.10..13.62`.

## What I checked and what I am unsure of

**Checked (A3):** Fixed all four review faults — moved all 30 mm slits and four 9–12 cm broken holes strictly outside the stage carpet (`±2.35, 5.6..8.7`) with viewing-angle math; split the `y = 7.0` beam around the trapdoor with trimmers; replaced flat yard bulkhead doors with upright `cellar.arch_door` (`2.165 m` clearance shut or open) + open-sky steps starting at `y = 11.10`; synced to `family_house/` (`2021f88`: well `(-2.45, 17.25)`, west grate `x = -2.45`, no duplicate winch/bucket, dark corner relocation noted). Under 3,000 words.

**Unsure of:**
1. **Carpet edge on the trapdoor:** The stage carpet covers `x = -2.35..2.35, y = 5.6..8.7`, which covers the entire trapdoor `(0, 7.20)` cleanly; confirm whether players fold back a corner of the carpet on stage (`open`/`move`) to expose `cellar.trapdoor`.
2. **Exact stage-foot stonework at `y = 10.67..11.10`:** Step A models the arch passage cleanly from `y = 10.30` to `11.10`; minor trim alignment against `family_house`'s `stage_back` stone plinth will be checked when the two join in Step B.
