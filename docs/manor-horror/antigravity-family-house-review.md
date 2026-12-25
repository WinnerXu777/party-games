# Review of the empty family house 内宅初建核验

Review by Antigravity, 25 December 2026. Audited `experiments/manor-stage-3d/blender/family_house/` on `origin/round-eleven-family-house` (`d9fae8d`: `README.md`, `objects.json`, `live/walk.json`, `plan.py`, `furniture.py`, `outside.py`, `live/check.py`, and `phone/` file sizes) against `docs/manor-horror/living-quarters.md` (Part 1 & "The boxes") and `docs/manor-horror/objects.md`. **No files on that branch were touched, and no alternative design is proposed.**

## Three best points

1. **Nothing blocks Parts 2–6 from starting:** Every room box, door position and width, pillar spacing, bolt side (including all 8 outer bedroom bolts and Old Master Shen's 6 inner bolts), and all 9 shared furniture pieces with their states match `living-quarters.md`.
2. **Five concrete "should be fixed" findings caught by numbers:** `outside` exceeds its 1.2 MB phone cap (`1.44 MB` decimal / `1.37 MiB`); zero doors declare `needs` against their bolts; four perimeter doors omit `blocks`; `furniture.py` `candle()` uses invalid `sound="wax"`; and veranda `walk.json` clearance beside pillar colliders measures `0.98 m` (`0.02 m` short of `1.00 m`).
3. **All 13 room door swings and alley clearances pass mathematically:** Every back door swings inward (clearing the alley stairs and living-room pillar by `>= 0.56 m`), side doors clear the north wall by `0.17 m`, and the alley beside both stairs keeps `1.04 m` walkable (`1.05 m` physical).

## Problems found

| Severity | Part | What the plan says | What is there (`d9fae8d`) |
| --- | --- | --- | --- |
| **should be fixed** | `phone/outside/` (`outside`) | `living-quarters.md` L131: Yard, veranda, alley at most `80,000` tris and `~1.2 MB` | `71,904` tris (passes), **`1.44 MB`** decimal (`1,437,816` bytes / `1.371 MiB`, `+0.24 MB` over limit; README notes a third is yard moonlight) |
| **should be fixed** | All bolted doors (`objects.json`) | `objects.md` L86: `needs` declares blocking states; `living-quarters.md` L40, L161: bolts hold doors shut | Every bolt has `needs: {"move": {"<door>": "shut"}}`, but **no door has `needs` checking its bolt(s)** (`0` doors with `needs`), so `objects.json` does not tell the game that a bolted door cannot open |
| **should be fixed** | `house.alley.eastDoor`, `house.veranda.gate`, `house.yard.stageDoorW`, `house.yard.stageDoorE` | `objects.md` L75: `blocks` states whether you can walk through in each state | All four have `blocks: None` (all 13 room doors properly have `{"shut": true, "open": false}`) |
| **should be fixed** | `furniture.py` `candle()` (L263) | `objects.md` L76: `sound` is strictly one of `wood`, `metal`, `paper`, `cloth`, `stone`, `china` | Sets `sound="wax"`, which is invalid and will propagate into Parts 2–6 wherever `candle()` or `candle_stand()` is imported |
| **should be fixed** | Veranda walkway (`live/walk.json`) | `living-quarters.md` L219: `1.0 m` free to walk between pillars and wall | Physical gap is `1.035 m` (`-0.75 + 0.165` to `0.45`), but `walk.json` pillar colliders (`r = 0.19`, north edge `-0.56`) vs walkable `y_max = 0.42` leave **`0.98 m`** (`0.02 m` under `1.00 m`) |
| **small** | Peephole (`plan.py` `PEEPHOLE = (3.30, 0.84)`) | `living-quarters.md` L64: peephole in master/living wall | Wall hole exists in `plan.py`, but no peephole object appears in `objects.json` (unlike `house.living.niche`, which is registered); Part 3 must add it or Part 1 can register it |
| **small** | Living-room front pillars (`x = ±1.327`, `r = 0.19`) | `living-quarters.md` L210, L219: front door `x = -1.2..1.2`, every door between two pillars | Geometry clears door (`±1.162` vs `±1.20` -> slight `0.038 m` lip); collider edges sit at `±1.137`, narrowing the veranda projection by `0.063 m` per side (`2.274 m` clear, still wide) |
| **small** | `house.alley.stairDoorW` & `stairDoorE` | `living-quarters.md` L162, L221: `1 m` free way; doors `2.15 m` tall | Doors measure `0.658 m` wide × `1.873 m` tall (`size: [0.074, 0.658, 1.873]`) and sit at `x = ±9.98, y = 8.45` (fine while shut; Part 7 will need wider doors) |

*Blocking problems ("blocks the rooms"):* **None.**

## Numbers verified (passed)

| Check | Plan (`living-quarters.md` / `objects.md`) | Found on `d9fae8d` | Result |
| --- | --- | --- | --- |
| Room boxes (`x`, `y`, ceiling `3.30`, floor `0`, `PLACE = (0, 22.6, 0.2)`) | Servants `-14.5..-9.4`, Lady `-9.2..-4.1`, Living `-3.9..3.9`, Master `4.1..9.2`, Child `9.4..14.5`, `y 0.7..6.7` | Exact match in `plan.py` and `live/walk.json` | Pass |
| All 13 room doors (pos & width) | 5 front (`1.2 m`; living `2.4 m`), 5 back (`1.0 m`), 3 side (`y 5.3..6.3`, `1.0 m`) | Exact match in `plan.py` and `objects.json` | Pass |
| Pillars (downstairs & upstairs) | 12 at `y = -0.75` (`-14.6..14.6`, `2.65 m` pitch); 10 upstairs at `y = 0.15` (`-13..13`, `2.89 m` pitch) | Exact match in `plan.py`; every front door strictly between pillars | Pass |
| Veranda & alley | Veranda `-14.6..14.6, -1.0..0.45`; Alley `-14.5..14.5, 6.9..8.9`, east `7.4..8.6` | Exact match; alley beside stairs (`y 8.0..8.9`) leaves `1.04 m` walkable (`1.05 m` physical) | Pass |
| Bolts & sides | Outer bolt on all 8 bedroom exterior doors; 3 inner bolts on master's doors; separate parts | All 8 outer bolts at `y = 0.588` (front) / `6.777` (back); master inner bolts 1–3 at `y = 0.698` / `6.668` (`z = 0.80, 1.24, 1.64`); living room has none | Pass |
| Door swings | Must not swing into walls, pillars, stairs, or other doors | All 5 back doors swing inward (`y = 5.70..5.71`, clearing alley stairs and living pillar `(2.5, 5.0)` by `0.56 m`); all 3 side doors clear north wall (`y = 6.53` vs `6.70`); all front leaves swing inward cleanly | Pass |
| Part names & `objects.md` schema | `house.` prefix; valid `can`, `sound`, required fields (`id, name, at, reach, size, can`) | All 200 objects start with `house.`; `0` missing required fields; `0` invalid `can` or `sound` in `objects.json` itself (`sound="wax"` is in `furniture.py` only) | Pass (except `furniture.py`) |
| Shared furniture (`furniture.py`) | 9 pieces: canopy bed+curtains (tied/drawn), plain bed, quilt (`spread`/`back`/`rolled`), pillow (`full`/`hollow`), turning shoes, hollow wardrobe, chest, stool, candle stand | All 9 present in one file (`furniture.py`) with every required state; curtains tied to posts, nothing hanging like a person | Pass |
| Triangles & MB totals | Downstairs total `<= 600k / 8.5 MB`; upstairs `<= 230k / 3.3 MB`; rooms `<= 90k / 1.3 MB` (`living <= 160k / 2.3 MB`) | Living `33.7k / 0.60 MB`, bedrooms `20.3k–27.1k / 0.35–0.47 MB`, upper `41.2k / 1.02 MB`, total `242.3k / 4.73 MB` (`4.522 MiB` on disk); only `outside` exceeds its MB cap | Pass except `outside` MB |
| Back yard & Drive link | `x -4..4, y 11..22.6` courtyard (`-11.5..-1.0` house), stage steps open, well, washing poles, Drive link in README | Present; well at `(-2.45, -5.35)` house = `(-2.45, 17.25)` courtyard (already includes winch, lids, bucket); Drive link in README | Pass |

## What I could not check

- **Visual appearance, textures, and lighting:** I did not run Blender (`build.py` / `check.py`) or `shoot.js`, and did not open the rendered pictures or `.blend` file on Caleb's Google Drive.
- **Mesh geometry & triangle counts:** I did not decode the binary `phone/*/room.bin` meshes directly; triangle counts come from `README.md` (binary file byte sizes in `phone/` were verified directly via `git ls-tree -rl`).
- **In-game integration & real phone:** Did not test loading `family_house` alongside the Opera Stage (joining `walk.json` from `y = 10.89` to stage `y = 10.20`, hiding `far_hall`), nor frame rate or heat on a real phone.

## What I checked and what I am unsure of

**Checked:** Every box, door, pillar, bolt, swing endpoint, collider clearance, `furniture.py` state, `objects.json` schema field, and `phone/` file size on `origin/round-eleven-family-house` (`d9fae8d`) by Python script against `living-quarters.md` and `objects.md`. Under 3,000 words.

**Unsure of:**
1. **Whether doors should declare `needs` for bolts in `objects.json`:** `objects.md` shows `needs` on the bar (`shut doors before the bar`), which `family_house` follows on every bolt. If Caleb's game thread expects the door itself to also declare `needs` for its bolt(s) (or handles bolt-locking in engine code so a player can force a bolted door open after 10 s), that convention should be confirmed once before Parts 2–6 copy it.
2. **Decimal MB vs binary MiB:** `phone/outside/` is `1,437,816` bytes (`1.44 MB` decimal, `1.371 MiB` binary) — over `1.2 MB` either way, though gzip/Brotli transfer on the server may bring the over-the-wire download near `1.2 MB`.
