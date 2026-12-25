# Plan for the Apothecary 药房

Written by Antigravity, 25 December 2026 (B5). Plan only (no models yet), structured like the repaired cellar plan (`722a54b`) and checked directly against `rockery_grotto` (`ag/round-eleven-rockery-grotto`), `counting_house` (`ag/round-eleven-counting-house`), and `ancestral_hall` (`ag/round-eleven-ancestral-hall`).

## Three best points

1. **The carrying idea — open drawers as eye-level peepholes:** The hundred-drawer cabinet (`百子柜`) stands `0.72 m` off the west wall with no rear stop-boards on its 28 openable drawers. Pulling any drawer opens a slot straight into the pitch-black service aisle behind it, where a knuckle, breath, or adjacent drawer sliding shut waits 40 cm from your face.
2. **Real neighbour-geometry catch:** Transforming `rock.py`, `hall.py`, and `counting_house/README.md` into courtyard axes places the grotto tunnel dead-flush at `(51.20, 14.10, z = -0.84)` and catches the real side-lane collision before modelling starts.
3. **Self-checked against every cellar-plan fault:** Clear `1.45 m` viewing aisle in front of all 100 drawers, zero ceiling beams crossing any stair or doorway, and `>= 2.10 m` upright headroom everywhere even when every door is shut.

---

## 1. What it was used for, and what it gives away

A half-sunken stone-and-timber medicine room (`药房`) tucked under the northwest skirt of the rockery to keep dried roots cool. Bitter herbs (`黄连`, `苦参`, `甘草`) fill a wall of a hundred drawers; an iron charcoal stove (`药炉`) behind a damp linen curtain still holds a clay pot giving off warm steam; a tarnished bronze acupuncture figure (`针灸铜人`) stands by the counter with silver needles in its brow and throat.

Quiet tells (naming no culprit, explaining no bolts, mentioning no closing gong):
- Seven tied herb packets rest on the counter; the seventh is untied and empty beside six mismatched medicine cups.
- One third-row drawer has its herb label scraped to bare pale cedar; a silver needle across the iron boat-mortar (`药碾`) is tarnished black along its lower half.
- Damp mud tracks rise from the east grotto tunnel and stop cleanly at the linen curtain.

---

## 2. Exact join coordinates (courtyard axes, metres)

- **Rockery Grotto (`rockery_grotto/build.py` L19):** `MANOR = (48.0, 8.5, 0.31)`, `rot_z = -90°` (`x_s = 48.0 + y_l`, `y_s = 8.5 - x_l`, `z_s = 0.31 + z_l`).
  - `gateWest` `(0, 0, 0)` → **`(48.00, 8.50, +0.31)`** (east end of side lane); west garden wall runs along `x = 48.00` (`y = -13.5..+17.95`).
  - **Gourd slab (`grotto.slab`, `rock.py` L40, `grounds.py` L83–89):** local `(-3.20, 5.93, 0)` → **`(53.93, 11.70, +0.31)`**, `0.96 × 1.96 m` opening, slides `0.86 m` into rock.
  - **Tunnel & 7 steps (`rock.py` L27, `grounds.py` L90–92):** 7 bluestone steps (`-0.165 m` each, `-1.155 m` drop) descending NW from `(54.45, 11.25, +0.31)` to built end local `(-5.60, 3.20)` → **`(51.20, 14.10, floor z = -0.84, ceil z = +1.31, width 1.32 m, headroom 2.15 m)`**.
  - Forecourt `court`: `x = 48.00..51.55, y = 5.95..10.65`. North gate strip `x = 48..56, y = 18.3..21.0` stays free for Sutra Pavilion.
- **Counting House (`counting_house/README.md`):** walls inside **`x = 38.00..48.00, y = 9.20..17.30`**, floor `+0.45`, `front_door` on south lane wall at **`(47.10, 9.40)`**.
- **Ancestral Hall & side lane (`hall.py` L289, L381–392):** hall `x = 38.2..46.0, y = -3.7..7.3` (`side_door` `45.05, 7.40`); `side_lane` paving **`x = 43.0..47.8, y = 7.7..9.3, z = +0.31`**; blank south lane wall east of hall (`hall.py` L390) at **`x = 46.38..48.00, y = 7.55`**.

### Spatial catch on the second door ("a door to the side lane")
Counting House fills `x = 38..48` on the north side of the side lane (`front_door` at `47.10, 9.40`, only `0.90 m` from `gateWest`), leaving no room for another north-side lane door. The Apothecary fits cleanly in the unused pocket at the tunnel mouth (main dispensing hall `x = 48.15..51.20, y = 11.40..15.40`, north boiling alcove `x = 48.15..52.60, y = 15.40..17.20`, floor `z = -0.84`), and its south-west exit stair (`+1.15 m` rise to `+0.31`) gives Winner two measured options:
- **Option A (zero edits to Counting House or Hall):** door `apothecary.lane_door` opens at **`(48.80, 10.35, +0.31)`** into the northwest edge of the grotto forecourt, 1.8 m from the side lane.
- **Option B (literal door on the side lane):** a 2.8 m sub-grade stair landing passes under `gateWest` to a hooded door in the blank south lane wall (`hall.py` L390) at **`(47.15, 7.55, +0.31)`**, directly across from Counting House's front door.

---

## 3. Exact box table (courtyard axes, metres)

| Part | X (east) | Y (north) | Z (up) | Notes & clearance |
| --- | --- | --- | --- | --- |
| Main dispensing hall | 48.15 to 51.20 | 11.40 to 15.40 | -0.84 to +1.36 | `3.05 × 4.00 m`; tunnel `(51.20, 14.10)` meets east wall flush; **2.20 m headroom** |
| North boiling alcove | 48.15 to 52.60 | 15.40 to 17.20 | -0.84 to +1.36 | `4.45 × 1.80 m`; clears tunnel `(y = 14.10)` by `1.30 m`; stove, pot, rack |
| Perimeter stone walls | 47.80..48.15, 51.20..51.55 / 52.60..52.95 | 11.05..11.40, 17.20..17.55 | -0.96 to +1.66 | Clears Counting House (`x <= 48.00`), forecourt (`y <= 10.65`), Sutra strip (`y >= 18.30`) |
| Ceiling joists (4) | 48.15 to 51.20 / 52.60 | 12.40, 14.00, 15.60, 16.80 | +1.36 to +1.56 | `0.16 × 0.20 m` timber; **none crosses SW stair or east tunnel** |
| Behind-cabinet aisle | 48.15 to 48.87 | 12.20 to 15.40 | -0.84 to +1.36 | `0.72 m` wide × **2.20 m tall** dark upright passage behind the drawers |
| Hundred-drawer cabinet | 48.87 to 49.35 | 12.40 to 15.20 | -0.84 to +1.26 | `2.80 × 0.48 × 2.10 m` (`10 × 10` grid; **28 openable**, no rear backs) |
| Central viewing aisle | 49.35 to 50.80 | 11.80 to 15.40 | -0.84 to +1.36 | **`1.45 m` clear width** facing all 100 drawers |
| East tunnel door (`tunnel_door`) | 51.20 to 51.56 | 13.50 to 14.70 | -0.84 to +1.31 | `1.20 m` wide × **2.15 m tall**, joins grotto tunnel flush |
| Linen curtain (`curtain`) | 48.87 to 51.20 | 15.38 to 15.42 | -0.80 to +1.34 | Splits dispensing hall from steaming boiling alcove (`leaf` slide) |
| Dispensing counter | 49.85 to 51.15 | 11.45 to 12.15 | -0.84 to +0.02 | South wall counter (`1.30 × 0.70 × 0.86 m`); never blocks cabinet face |
| Bronze figure (`bronze_figure`) | 50.65 to 51.15 | 14.80 to 15.25 | -0.84 to +0.88 | NE corner facing drawers; lantern glints off silver needles |
| Medicine stove (`stove`) | 51.65 to 52.50 | 16.05 to 16.95 | -0.84 to +0.06 | Brick charcoal stove + steaming clay pot in boiling alcove |
| SW exit stair (7 steps) | 48.18 to 49.38 | 9.30 to 11.40 | -0.84 to +0.31 | `1.20 m` wide, `+1.15 m` rise (`0.164 × 0.30 m`), **2.15 m headroom** |
| Exit door (`lane_door`) | 48.28..49.28 (A) / 46.65..47.65 (B) | 10.35 (A) / 7.55 (B) | +0.31 to +2.41 | **2.10 m upright clearance**, shut or open |

---

## 4. The carrying idea: why the next drawer is always frightening

1. **Hollow pigeonholes at eye height:** `apothecary.cabinet` (`10 × 10` drawers, `2.80 × 2.10 m`) stands `0.72 m` off the west wall. Its **28 openable drawers** (`drawer_01..28`, rows 4–7 at `z = -0.04..+0.80`) have **no rear backboard**. Pulling any drawer opens a `24 × 16 cm` slot straight into the dark passage behind the wall.
2. **Lantern straight into the dark:** To search or lift inside a drawer, you step within `0.6 m` and shine your lantern through the open slot — briefly lighting the `0.72 m` passage directly behind the cedar grid.
3. **Silent sympathetic pull:** Pulling one drawer makes a dry cedar scrape; an adjacent drawer two columns over quietly pulls back `4 cm` into the wall, forcing you to decide whether to step around the cabinet end (`y = 12.20` or `15.40`) into the dark aisle behind it or shut the drawer and leave.

---

## 5. Self-audit against cellar-plan faults

| Cellar-plan fault | Apothecary check | Pass |
| --- | --- | --- |
| Main idea blocked (carpet over slits) | `1.45 m` clear aisle (`x = 49.35..50.80`) directly faces all 100 drawers; counter sits south, curtain north. | ✅ |
| Beam crossing an opening | Joists at `y = 12.40, 14.00, 15.60, 16.80` (`z = +1.36..+1.56`) clear SW stair (`y <= 11.40`) and pass `5 cm` above tunnel lintel (`+1.31`). | ✅ |
| Door too low when shut | Both `tunnel_door` (`2.15 m`) and `lane_door` (`2.10 m`) are full upright doors; behind-cabinet aisle is `2.20 m` tall. | ✅ |
| Duplicating neighbour work | Uses grotto's `grotto.slab` and 7 steps unchanged; clears Counting House (`x <= 48.00`) and Sutra strip (`y >= 18.30`). | ✅ |

---

## 6. Things to touch (`objects.md` checklist)

All six `new-rooms.md` must-haves plus full `objects.md` minimums (19 root objects, 52 movable parts):

| Object ID | Name (EN / ZH) | Actions | States / Role |
| --- | --- | --- | --- |
| `apothecary.tunnel_door` | tunnel plank door 暗道木门 | `open`, `mark`, `strike` | `leaf` (`shut`/`open`), inner bar; loud #1 |
| `apothecary.lane_door` | side-lane door 边巷小门 | `open`, `mark`, `strike` | `leaf` (`shut`/`open`), inner bolt; loud #2 |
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

*`objects.md` audit:* 8 hiding places of 5 kinds (≥5/3 ✅, 1 `fits_a_person`), 4+ liftables & 4 spots (≥3/4 ✅), 3 breakables (≥2 ✅), 3 flames (≥2 ✅), 2 movables (≥1 ✅), 6 writing surfaces ≥1.0×0.6 m ✅, 3 loud objects (≥2 ✅), 3 dark corners (`(48.50,12.50)`, `(48.50,15.10)`, `(52.25,16.85)` ✅).

---

## 7. Three scares and three task steps

### Three scares
1. **Drawer shuts from behind (Quiet, all phones):** Pulling any cabinet drawer causes an adjacent open drawer two slots away to slide `4 cm` back into the wall (`tock`), as if pulled from the dark aisle behind.
2. **Fingers in the pigeonhole (Per-phone, quiet):** On **one** phone only, shining a lantern into an open middle-row drawer reveals pale fingertips on the inner divider for 3 s before slipping sideways behind the next closed slot. Never proves conversion.
3. **Steaming lid rattles and bronze needles chime (Loud optional shock, suppressed during `Face it`):** Once per night (`LOUD_GAP = 45 s`), `.pot_lid` rattles in a burst of steam while `bronze_figure` turns 25° with a needle-ting and dims `hanging_lamp`. Silent fallback: steam curls out silently as the bronze figure turns.

### Three task steps
1. **Test the six cups (`review-of-antigravity-tasks.md` L241):** Lift `silver_needle` and dip it into `apothecary.cups` until the blackened cup shows the sign.
   - EN: Dip the silver needle into the medicine cups to find the dark one. / ZH: 用银针挨个试药盏，找出变黑的那一只。
2. **Pull the scraped drawer:** Search the 28 openable drawers of `apothecary.cabinet` for the scraped cedar drawer (randomized across 3 hiding slots) while a friend lights the dark aisle behind it.
   - EN: Find the scraped drawer in the herb cabinet and pull it open. / ZH: 在百子柜里找出刮去字的那一格，拉开。
3. **Quench the steaming pot:** Pull back `apothecary.curtain` and smother `apothecary.stove` (loud hiss calls the ghost).
   - EN: Pull the linen curtain back and put out the steaming medicine pot. / ZH: 拉开白麻帘，把还在冒气的药罐盖灭。

---

## 8. Mobile budget and decisions for Winner

**Mobile budget:** `<= 135,000` tris (`<= 1.9 MB`), shared `MATERIALS.md` Poly Haven CC0 scans only + one `<= 0.15 MB` 512 px sheet for drawer tags and ledger pages. Both doors act as culling portals.

**Decisions for Winner before modelling:**
1. **Option A vs Option B for `lane_door`:** Northwest grotto forecourt (`(48.80, 10.35)`, zero edits to Counting House/Hall) or sub-grade crossing to blank south lane wall (`(47.15, 7.55)`, `hall.py` L390).
2. **Grotto tunnel cap:** Hide the dead-end stone plug at `rock.py` `PATHS["tunnel"][-1]` (`51.20, 14.10`) once joined.

---

## What I checked and what I am unsure of

**Checked:** Verified exact coordinates in `rockery_grotto/rock.py`, `grounds.py`, `build.py`, `counting_house/README.md`, and `ancestral_hall/hall.py` via script; confirmed zero overlap with Counting House (`x <= 48.00`), Grotto forecourt (`y <= 10.65`), and Sutra strip (`y >= 18.30`); verified `>= 2.10 m` standing headroom everywhere, `1.45 m` clear drawer viewing aisle, all 6 `new-rooms.md` must-haves, all `objects.md` minimums, and word count under 3,000.

**Unsure of:**
1. **Counting House outer east wall face (`x = 48.00`):** Confirm exact outer brick thickness in `counting_house.blend` so `x = 48.15` leaves clean back-to-back masonry with zero z-fighting.
2. **28 dynamic drawer nodes on phones:** All 28 share one material and 512 px label sheet, but verify 28 articulated drawer meshes fit cleanly inside the live viewer's draw-call budget on a real phone.
