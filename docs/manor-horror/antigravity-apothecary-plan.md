# Plan for the Apothecary 药房

Written by Antigravity, 25 December 2026 (repaired per Round Three A3). Plan only (no models yet), anchored to `rockery_grotto` (`ag/round-eleven-rockery-grotto`), `counting_house` (`ag/round-eleven-counting-house`), and `ancestral_hall` (`ag/round-eleven-ancestral-hall`). **Option A is settled:** the second door opens cleanly onto the grotto forecourt (`y = 10.65`, zero edits to the Ancestral Hall or Counting House), with the entire stair inside Apothecary ground.

## Three best points

1. **The carrying idea — open drawers as eye-level peepholes:** The hundred-drawer cabinet (`百子柜`) stands `0.70 m` off the west wall with no rear stop-boards on its 28 openable drawers. Pulling any drawer opens a slot straight into the dark upright service aisle behind it, where a knuckle, breath, or adjacent drawer sliding shut waits 40 cm from your face.
2. **Every neighbour wall & rock checked to the centimetre:** West outer wall starts at `x = 48.16` (clear of Counting House `<= 48.00` AND grotto west wall `47.85..48.15`); north outer wall ends at `y = 17.60` (clear of grotto `GATE_X` north wall `17.65..17.95` and Sutra strip `>= 18.30`); Option A door sill sits flush on the forecourt apex (`y = 10.65, z = +0.31`) with all 7 steps inside Apothecary ground and `>= 2.15 m` headroom at every `0.30 m`.
3. **Exact `rock.py` rock-cutout spec included:** Audited against `rockery_grotto/rock.py` (`court` hull, `tunnel` hull, `cleft`, `gallery`, and all 9 peaks) and listed the exact local-axis boxes the grotto leaves out when both rooms load together.

---

## 1. What it was used for, and what it gives away

A half-sunken late-Qing / early-Republic stone-and-timber medicine room (`药房`) tucked under the northwest skirt of the rockery to keep dried roots cool. Bitter herbs (`黄连`, `苦参`, `甘草`) fill a wall of a hundred drawers; an iron charcoal stove (`药炉`) behind a damp linen curtain still holds a clay pot giving off warm steam; a tarnished bronze acupuncture figure (`针灸铜人`) stands by the counter with silver needles in its brow and throat.

Quiet tells (naming no culprit, explaining no bolts, mentioning no closing gong):
- Seven tied herb packets rest on the counter; the seventh is untied and empty beside six mismatched medicine cups.
- One third-row drawer has its herb label scraped to bare pale cedar; a silver needle across the iron boat-mortar (`药碾`) is tarnished black along its lower half.
- Damp mud tracks rise from the east grotto tunnel and stop cleanly at the linen curtain.

---

## 2. Exact join coordinates (courtyard axes, metres)

- **Rockery Grotto (`rockery_grotto/build.py` L19):** `MANOR = (48.0, 8.5, 0.31)`, `rot_z = -90°` (`x_s = 48.0 + y_l`, `y_s = 8.5 - x_l`, `z_s = 0.31 + z_l`; inverse `x_l = 8.5 - y_s`, `y_l = x_s - 48.0`, `z_l = z_s - 0.31`).
  - `gateWest` `(0, 0, 0)` → **`(48.00, 8.50, +0.31)`**. West garden wall (`grounds.py` L66, `t = 0.30`): **`x_s = 47.85..48.15`**. North garden wall (`GATE_X = -9.30`, `t = 0.30`): **`y_s = 17.65..17.95`**.
  - **Forecourt (`ROOMS["court"]` = `(0.2, 1.7, 2.35, 1.85)`):** floor `z = +0.31`. Its flat northern apex reaches **`y_s = 10.65`** across `x_s = 49.20..50.20` (`court_walk_north = 10.56..10.65`).
  - **Gourd slab (`grotto.slab`, `rock.py` L40):** local `(-3.20, 5.93, 0)` → **`(53.93, 11.70, +0.31)`**, `0.96 × 1.96 m` opening, slides `0.86 m` into rock.
  - **Tunnel & 7 steps (`rock.py` L27, `grounds.py` L90–92):** 7 bluestone steps (`-0.165 m` each, `-1.155 m` drop) descending NW from `(54.45, 11.25, +0.31)` to local `(-5.60, 3.20)` → **`(51.20, 14.10, floor z = -0.84, ceil z = +1.31, width 1.32 m, headroom 2.15 m)`**.
- **Counting House (`counting_house/README.md`):** walls inside **`x_s = 38.00..48.00, y_s = 9.20..17.30`**. Apothecary west outer wall starts at **`x_s = 48.16`** — strictly clear of both Counting House (`<= 48.00`) and grotto west garden wall (`47.85..48.15`).
- **Sutra Pavilion strip (`rockery_grotto/README.md`):** `x_s = 48..56, y_s = 18.30..21.00`. Apothecary north outer wall ends at **`y_s = 17.60`** — strictly clear of both `GATE_X` (`17.65..17.95`) and Sutra strip (`>= 18.30`).

---

## 3. Exact box table and 0.30 m stair profile (courtyard axes, metres)

| Part | X (east) | Y (north) | Z (up) | Notes & clearance |
| --- | --- | --- | --- | --- |
| Forecourt exit door (`lane_door`) | 49.20 to 50.20 | 10.65 | +0.31 to +2.41 | **Option A settled:** sill `+0.31` flush with forecourt apex & top landing; **2.10 m upright**, zero forecourt dig |
| Stairwell top level landing | 49.10 to 50.30 | 10.65 to 11.45 | +0.31 to +2.46 | `1.20 × 0.80 m` flat landing inside Apothecary ground; **2.15 m clear** |
| Stair flight (7 steps down N) | 49.10 to 50.30 | 11.45 to 13.55 | +0.31→-0.84 (floor) | `1.20 m` wide, `2.10 m` run, stepped ceiling `>= 2.31 m` clear (see profile below) |
| Stairwell outer masonry | 48.80..49.10, 50.30..50.60 | 10.65 to 13.55 | -0.96 to +2.66 | Fully north of `y = 10.65` (never touches forecourt `< 10.65`) |
| Main dispensing hall | 48.46 to 51.20 | 13.55 to 16.15 | -0.84 to +1.36 | `2.74 × 2.60 m`; tunnel `(51.20, 14.10)` meets east wall flush; **2.20 m clear** |
| East counter bay (N of tunnel) | 51.20 to 51.60 | 14.85 to 16.15 | -0.84 to +1.36 | Recesses `apothecary.counter` so central aisle stays `>= 1.28 m` wide |
| North boiling alcove | 48.46 to 52.20 | 16.15 to 17.30 | -0.84 to +1.36 | `3.74 × 1.15 m` behind linen curtain; clears tunnel (`y = 14.10`) by `2.05 m` |
| Outer perimeter stone walls | **W: 48.16..48.46**; E: 51.20..51.50 / 52.20..52.50 | S: 13.25..13.55; **N: 17.30..17.60** | -0.96 to +1.66 | West `>= 48.16` clears Counting House (`<= 48.00`); North `<= 17.60` clears `GATE_X` (`17.65`) |
| Ceiling joists (3 in hall/alcove) | 48.46 to 51.20 / 52.20 | 14.00, 15.30, 16.70 | +1.36 to +1.56 | `0.16 × 0.20 m` timber; **none crosses stairwell (`y <= 13.55`) or tunnel (`z <= 1.31`)** |
| Behind-cabinet service aisle | 48.46 to 49.16 | 14.75 to 16.55 | -0.84 to +1.36 | `0.70 m` wide × **2.20 m tall** dark passage behind drawers; `1.20 m` south / `0.75 m` north end access |
| Hundred-drawer cabinet (`cabinet`) | 49.16 to 49.62 | 14.75 to 16.55 | -0.84 to +1.26 | `1.80 × 0.46 × 2.10 m` (`10 × 10` drawers; **28 openable**, no rear backs); clears stair foot `y = 13.55..14.75` (`1.20 m` full) |
| Central viewing aisle | 49.62 to 51.20 | 13.55 to 16.15 | -0.84 to +1.36 | **`1.28–1.58 m` clear width**; full `2.10 × 1.20 m` clear entry foyer (`y = 13.55..14.75`) uniting stair foot and tunnel door |
| East tunnel door (`tunnel_door`) | 51.20 to 51.50 | 13.55 to 14.75 | -0.84 to +1.31 | `1.20 m` wide × **2.15 m tall**, joins grotto tunnel flush; full `1.20 × 1.20 m` clear inside (`x = 50.00..51.20`) |
| Linen curtain (`curtain`) | 49.62 to 51.60 | 16.13 to 16.17 | -0.80 to +1.34 | Splits dispensing hall from steaming boiling alcove (`leaf` slide); meets cabinet east face cleanly |
| Dispensing counter (`counter`) | 50.90 to 51.58 | 14.95 to 16.10 | -0.84 to +0.02 | East bay counter (`0.68 × 1.15 × 0.86 m`); never blocks cabinet face or tunnel door |
| Bronze figure (`bronze_figure`) | 49.95 to 50.43 | 16.80 to 17.25 | -0.84 to +0.88 | North boiling alcove beside stove (`2.05 m` clear of tunnel door, `3.25 m` clear of stair foot); revealed behind linen curtain |
| Medicine stove (`stove`) | 51.30 to 52.15 | 16.25 to 17.20 | -0.84 to +0.06 | Brick charcoal stove + steaming clay pot in boiling alcove (`0.87 m` east of bronze figure) |

### Floor height and headroom every 0.30 m along the Option A stair

Measured from the forecourt door sill (`y = 10.65`, `z = +0.31`) north down to the dispensing hall floor (`y = 13.55`, `z = -0.84`):

| Station `y` (m) | Segment | Floor `z` (m) | Ceiling `z` (m) | Clear headroom (m) |
| --- | --- | --- | --- | --- |
| `10.65` | Forecourt & `lane_door` sill | `+0.310` | `+2.410` (lintel) | **2.10** |
| `10.95` | Top level landing | `+0.310` | `+2.460` | **2.15** |
| `11.25` | Top level landing | `+0.310` | `+2.460` | **2.15** |
| `11.45` | Top nosing (Step 1 edge) | `+0.310` | `+2.460` | **2.15** |
| `11.75` | Step 1 tread (`11.45..11.75`) | `+0.146` | `+2.460` | **2.31** |
| `12.05` | Step 2 tread (`11.75..12.05`) | `-0.019` | `+2.300` | **2.32** |
| `12.35` | Step 3 tread (`12.05..12.35`) | `-0.183` | `+2.140` | **2.32** |
| `12.65` | Step 4 tread (`12.35..12.65`) | `-0.347` | `+1.980` | **2.33** |
| `12.95` | Step 5 tread (`12.65..12.95`) | `-0.511` | `+1.820` | **2.33** |
| `13.25` | Step 6 tread (`12.95..13.25`) | `-0.676` | `+1.660` | **2.34** |
| `13.55` | Step 7 / main hall floor | `-0.840` | `+1.500` → `+1.360` | **2.20** |

---

## 4. Audit against the Rockery Grotto's rocks (`rock.py`)

Transformed our entire outer shell into Rockery Grotto local axes (`x_l = 8.5 - y_s`, `y_l = x_s - 48.0`, `z_l = z_s - 0.31`) and checked every SDF term in `rockery_grotto/rock.py`:

| Grotto feature (`rock.py` / `grounds.py`) | Reaches Apothecary? | What the grotto must leave out when joined |
| --- | --- | --- |
| `court` rock hull (`rock.py` L119: `(x_l-0.2)/3.5`, `(y_l-1.7)/3.0`, reaches `y_s = 11.80`) | **Yes** (`y_s = 10.65..11.80`, stairwell + Option A door) | Add `keep > 0` cutout across local `x_l = [-5.05..-2.15]`, `y_l = [0.80..2.60]`, `z_l = [-1.27..+2.35]` and omit scanned boulders (`stones.py`) whose centres fall in that box |
| `tunnel` outer rock sleeve & end plug (`rock.py` L113 around `(-5.60, 3.20)`) | **Yes** (`x_s = 49.6..51.2, y_s = 13.0..15.7`) | Add `keep > 0` cutout across local `x_l = [-9.10..-5.05]`, `y_l = [0.16..4.50]`, `z_l = [-1.27..+1.35]` and hide the dead-end tunnel plug at `(-5.60, 3.20)` |
| `ROOMS["court"]` walkable floor (`y_s <= 10.65`) | **No** (meets flush at `y_s = 10.65, z = +0.31`) | Nothing — forecourt paving stays untouched |
| `PATHS["cleft"]` (`y_l = 8.75..9.15`, `x_s >= 56.0`) & `gallery` (`x_s >= 54.0`) | **No** | Nothing |
| All 9 rockery peaks (`rock.py` L121; nearest `(-1.7, 4.2)` = stage `(52.20, 10.20), r = 0.75`) | **No** (stays south of `y = 11.0`) | Nothing |
| West garden wall (`x_s = 47.85..48.15`) & north `GATE_X` wall (`y_s = 17.65..17.95`) | **No** (Apothecary stays `x_s >= 48.16, y_s <= 17.60`) | Nothing |

---

## 5. The carrying idea: why the next drawer is always frightening

1. **Hollow pigeonholes at eye height:** `apothecary.cabinet` (`10 × 10` drawers, `1.80 × 2.10 m`) stands `0.70 m` off the west wall (`y = 14.75..16.55`). Its **28 openable drawers** (`drawer_01..28`, rows 4–7 at `z = -0.04..+0.80`) have **no rear backboard**. Pulling any drawer opens a `16 × 16 cm` slot straight into the dark upright passage behind the wall.
2. **Lantern straight into the dark:** To search or lift inside a drawer, you step within `0.6 m` and shine your lantern through the open slot — briefly lighting whatever stands in the `0.70 m` aisle directly behind the cedar grid.
3. **Silent sympathetic pull:** Pulling one drawer makes a dry cedar scrape; an adjacent drawer two columns over quietly pulls back `4 cm` into the wall, forcing you to decide whether to step around the cabinet end into the dark aisle behind it or shut the drawer and leave.

---

## 6. Things to touch (`objects.md` checklist)

All six `new-rooms.md` must-haves plus full `objects.md` minimums (19 root objects, 52 movable parts):

| Object ID | Name (EN / ZH) | Actions | States / Role |
| --- | --- | --- | --- |
| `apothecary.tunnel_door` | tunnel plank door 暗道木门 | `open`, `mark`, `strike` | `leaf` (`shut`/`open`), wooden bar; loud #1 |
| `apothecary.lane_door` | forecourt plank door 院门 | `open`, `mark`, `strike` | `leaf` (`shut`/`open`), wooden bar; loud #2 |
| `apothecary.cabinet` | hundred-drawer cabinet 百子柜 | `open`, `search`, `mark` | `.drawer_01..28` `leaf` slide `26 cm` (**28 >= 24**); hiding #1 (drawers) & #2 (**behind aisle `fits_a_person`**) |
| `apothecary.bronze_figure` | bronze figure 针灸铜人 | `search`, `move`, `mark` | `pose 0/1` turns 25°; 3 removable `.needle1..3` (`lift`) |
| `apothecary.mortar` | iron boat-mortar 铁药碾 | `move`, `search`, `strike` | `.wheel` `pose 0/1` roll (`scrape`); hiding #3 |
| `apothecary.stove` | clay medicine stove 药炉 | `light`, `search`, `open` | `flame`, `.pot_lid` `leaf` (steaming pot); flame #1; hiding #4 (ash box) |
| `apothecary.cups` | six medicine cups 药盏六只 | `lift`, `break`, `search` | `.cup1..6` `place`, `whole` (china); lift #1, break #1; spots #1–2 |
| `apothecary.curtain` | damp linen curtain 白麻帘 | `open`, `search` | `leaf` slide (`rustle`); hiding #5 (behind curtain) |
| `apothecary.silver_needle` | silver test needle 试毒银针 | `lift`, `break` | `place`, `whole`; `pose 0` bright / `1` blackened tip; lift #2, break #2 |
| `apothecary.counter` | dispensing bench 抓药柜台 | `search`, `mark` | Hiding #6 (under bench); spots #3–4; writing surface |
| `apothecary.herb_packets` | seven herb wraps 药包七帖 | `open`, `lift`, `read` | `.wrap7` empty; lift #3 |
| `apothecary.scale` | brass steelyard 戥子 | `lift`, `move` | Lift #4 |
| `apothecary.oil_lamp` | counter oil lamp 柜台油灯 | `light`, `lift` | `flame`; flame #2 |
| `apothecary.hanging_lamp` | boiling-alcove lamp 熬药挂灯 | `light` | `flame`; flame #3 |
| `apothecary.herb_jar` | porcelain herb jar 青花药罐 | `open`, `lift`, `break` | `.lid` `leaf`, `whole` (china); break #3; hiding #7 |
| `apothecary.drying_rack` | hanging herb rack 晒药架 | `move`, `search` | `pose 0/1` swing (`creak`); movable #1 |
| `apothecary.prescription_book` | recipe ledger 药方簿 | `open`, `read` | 2-column vertical brush list, zero commas |
| `apothecary.floor_tile` | loose bluestone tile 松动青砖 | `move`, `search` | `pose 0/1` slide (`scrape`); movable #2; hiding #8 |
| `apothecary.bell_mortar` | brass pestle & bowl 铜药臼 | `strike`, `lift` | Loud #3 (bronze ring) |

*`objects.md` audit:* 8 hiding places of 5 kinds (≥5/3 ✅, 1 `fits_a_person`), 4+ liftables & 4 spots (≥3/4 ✅), 3 breakables (≥2 ✅), 3 flames (≥2 ✅), 2 movables (≥1 ✅), 6 writing surfaces ≥1.0×0.6 m ✅, 3 loud objects (≥2 ✅), 3 dark corners (`(48.80,13.80)`, `(48.80,15.90)`, `(51.90,17.00)` ✅).

---

## 7. Three scares, three task steps, and mobile budget

**Three scares:**
1. **Drawer shuts from behind (Quiet, all phones):** Pulling any drawer causes an adjacent open drawer two slots away to slide `4 cm` back into the wall (`tock`).
2. **Fingers in the pigeonhole (Per-phone, quiet):** On **one** phone only, shining a lantern into an open middle-row drawer reveals pale fingertips on the divider for 3 s before slipping sideways. Never proves conversion.
3. **Steaming lid rattles and bronze needles chime (Loud optional shock, suppressed during `Face it`):** Once per night (`LOUD_GAP = 45 s`), `.pot_lid` rattles in steam while `bronze_figure` turns 25° with a needle-ting and dims `hanging_lamp`. Silent fallback: steam curls out silently as the figure turns.

**Three task steps:**
1. **Test the six cups:** Dip `silver_needle` into `apothecary.cups` until the blackened cup shows the sign. (EN: Dip the silver needle into the medicine cups to find the dark one. / ZH: 用银针挨个试药盏，找出变黑的那一只。)
2. **Pull the scraped drawer:** Search the 28 openable drawers of `cabinet` for the scraped cedar drawer (randomized across 3 slots) while a friend lights the dark aisle behind it. (EN: Find the scraped drawer in the herb cabinet and pull it open. / ZH: 在百子柜里找出刮去字的那一格，拉开。)
3. **Quench the steaming pot:** Pull back `curtain` and smother `stove` (loud hiss calls the ghost). (EN: Pull the linen curtain back and put out the steaming medicine pot. / ZH: 拉开白麻帘，把还在冒气的药罐盖灭。)

**Mobile budget:** `<= 135,000` tris (`<= 1.9 MB`), shared `MATERIALS.md` Poly Haven CC0 scans only + one `<= 0.15 MB` 512 px sheet for drawer tags and ledger pages. Both doors act as culling portals.

---

## What I checked and what I am unsure of

**Checked (Round Three A3 + Round Four A1):** Locked Option A; moved the entire stair (`y = 10.65..13.55`) inside Apothecary ground with `lane_door` sill at `y = 10.65, z = +0.31` flush with the forecourt apex and top landing, verified floor/ceiling heights every `0.30 m` (`>= 2.10 m` door, `>= 2.15 m` landing, `>= 2.31 m` steps); shifted west outer wall east to `x = 48.16` and kept north outer wall `<= 17.60`; audited `rockery_grotto/rock.py` SDF cutouts; moved `cabinet` north to `y = 14.75..16.55` and `bronze_figure` to the north boiling alcove (`x = 49.95..50.43, y = 16.80..17.25`) so both the stair foot (`x = 49.10..50.30, y = 13.55..14.75`) and east tunnel door (`x = 50.00..51.20, y = 13.55..14.75`) keep their full `1.20 × 1.20 m` clear; verified zero furniture overlaps and word count under 3,000 by script.

**Unsure of:**
1. **Exact `stones.py` boulder overhang along `y_s = 10.65..11.80`:** `rock.py` defines the analytical hull, while `stones.py` stacks scanned boulders along it (`stones.npz`); the exact list of individual boulder IDs to omit can only be read when running `rockery_grotto` in Blender with the two `keep` boxes above added.
2. **28 articulated drawer nodes on mobile:** All 28 share one wood material and one 512 px label sheet, but verify 28 separate movable nodes stay comfortably inside the live viewer's draw-call budget on a real phone.
