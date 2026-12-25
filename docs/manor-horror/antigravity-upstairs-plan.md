# Plan for the rooms upstairs 内宅二楼规划

Proposal by Antigravity, 25 December 2026. **Plan only — no modelling yet.** Built on the fixed boxes, doors, and "Must have" lists in `living-quarters.md` (rooms 6–8, "The boxes", "Part 7"), `objects.md`, and `connected-manor.md`. *Old paper has no punctuation:* spaces in `On the thing (Chinese)` mark vertical columns.

## Three best points

1. **Exact furniture coordinates with >= 1.3 m lanes:** Every "Must have" item in all three rooms has house-axis coordinates (`z = 4.15` floor), >= 1.3 m door-to-door clearance, and 8 wide `2.40 m` sheet rails at `1.90 m` height so large shadows hide figures cleanly, nobody gets lost, and nothing looks like a hanging person.
2. **Separate region at the stair doors:** Both top stair doors act as region portals (`connected-manor.md`), giving a clear stair transition while preventing 2D distance clashes with players downstairs.
3. **Full content inside 230k triangles / 3.3 MB:** 12 finds (Task 1 format, review rules applied), 6 scares (Task 2 format), and one 3-room **Hold the Bar** long task.

## Boxes, stairs portal, and phone budget

House axes (`living-quarters.md` L204–221): floor `z = 4.15`, beams `z = 7.05` (`2.90 m` ceiling), ten balcony pillars at `y = 0.15` (`x = -13..13`). All boxes and doors are kept unchanged.

| Room | Box (`x`, `y`) | Doors | Tris (max) | Download |
| --- | --- | --- | --- | --- |
| 6. Daughter 小姐房 | `-12.9..-7.3`, `1.6..6.7` | Front `-9.3..-8.1`, Back `-12.2..-11.2`, Side `y 4.9..5.9` | 85,000 | 1.20 MB |
| 7. Eldest son 大少爷房 | `7.3..12.9`, `1.6..6.7` | Front `8.1..9.3`, Back `11.2..12.2`, Side `y 4.9..5.9` | 95,000 | 1.35 MB |
| 8. Sheet loft 晾衣楼 | `-7.1..7.1`, `1.6..6.7` | Front `-0.8..0.8`, Back `-0.6..0.6`, Sides `y 4.9..5.9` | 35,000 | 0.50 MB |
| Balcony & stair tops | `-13..13`, `0.15..1.6` | West/east stairs to back doors | 15,000 | 0.25 MB |
| **Upstairs total** | | | **230,000** | **3.30 MB** |

Shared materials only (`web/tex/v1/`); custom art (5 embroidery steps, 6 masks, finds) fits two 512 px sheets (~0.25 MB).

**On the stairs and top door:** Both top doors (west behind daughter's back door; east behind eldest son's back door) swap the upstairs region in during a 1.8 s `creak` (`connected-manor.md`). Climbing plays dry timber treads (`step(at, true)`) and eaves `wind`, with a pale draft swaying the loft sheets ahead. Downstairs players knocking at the closed top door hear muffled overhead footsteps without triggering 2D proximity; upstairs help calls pin the stair doors on downstairs maps.

## 6. Daughter's room 小姐房 (`daughter.`)

| Object ID | x (m) | y (m) | Actions & states | Role |
| --- | --- | --- | --- | --- |
| `daughter.bed` | `-12.8..-10.7` | `1.7..3.1` | `open` curtain, `search`, `mark` | Hiding #1 (mattress) |
| `daughter.embroidery` | `-10.5..-9.5` | `1.8..2.3` | `search`, `read`, `break` | Swap plane (`pose 0..4`) by window |
| `daughter.window` | `-10.6..-9.5` | `1.55..1.65` | `open` (`leaf`), `break` | Overlooks stage doors |
| `daughter.thread_box` | `-9.9..-9.5` | `2.4..2.7` | `open`, `search`, `lift` | Hiding #2; spot #1 |
| `daughter.zither` | `-7.9..-7.4` | `2.4..3.8` | `break`, `mark`, strike | Loud #1; 1 string gone |
| `daughter.wardrobe` | `-10.5..-9.3` | `6.0..6.6` | `open`, `search`, `mark` | Hiding #3 (**`fits_a_person`**) |
| `daughter.candle` | `-9.4..-9.2` | `2.4..2.6` | `light` (`flame`) | Flame #1 |

*Free way:* >= 1.3 m between all three doors. Ghost corner: NW behind wardrobe.

#### daughter.stitch_note: The thread-box slip 针线盒小笺
- Kind: that night
- Where: inside the thread box by the embroidery frame; open and search.
- Looks like: folded silk scrap, 10 × 6 cm, small ink script, two columns.
- On the thing (Chinese): 台门开了 出来的人多一个
- Line, English: The stage doors opened. One person too many walked out.
- Line, Chinese: 戏台后门开了，走出来的人多了一个。
- Action: open, search, read
- What it tells: What she saw from her window looking down on the stage doors. Names no killer.

#### daughter.book_marker: The pressed lotus petal 干花书签
- Kind: ordinary life
- Where: inside hidden books under the mattress; search bed.
- Looks like: dried lotus petal on blue slip, 12 × 3 cm, two columns.
- On the thing (Chinese): 莫让娘见 看完还哥
- Line, English: Hide this from Mother. Return it to Elder Brother after.
- Line, Chinese: 别叫娘看见，看完还给哥哥。
- Action: search, lift, read
- What it tells: Sibling warmth sharing forbidden opera novels. No horror.

#### daughter.wet_skein: The damp black silk thread 湿黑丝线
- Kind: no writing
- Where: on the embroidery frame tray; lift.
- Looks like: coiled black silk skein, 7 cm, dark and wet at cut end.
- On the thing (Chinese): none
- Line, English: A skein of black silk thread, still wet at the cut end.
- Line, Chinese: 一小束黑丝线，剪口那头还是湿的。
- Action: lift
- What it tells: Echoes the wet thread on the last stitched figure without explaining who stitched it.

#### daughter.snapped_string: The coiled zither string 断弦
- Kind: free choice
- Where: inside the wardrobe drawer; open and search.
- Looks like: twisted silk string, 18 cm coiled, snapped clean near peg.
- On the thing (Chinese): none
- Line, English: One silk zither string, snapped cleanly near its peg.
- Line, Chinese: 一根崩断的丝弦，卷在衣柜抽屉里。
- Action: open, search, lift
- What it tells: Pairs with the missing zither string — broken while playing, or plucked too hard in the dark.

#### daughter.stitch_step (Quiet · Builds on `living-quarters.md`)
- **Room:** Daughter · **Loud:** no · **Phones:** all (`pose`) · **Freq:** up to 4 advances
- **Sees / hears:** Silent. After the room stays empty >= 30 s, `daughter.embroidery` advances one frame (`pose 0..4`), stitching one more figure stepping from the stage doors; final frame shows wet sheen.
- **Wrong belief:** A friend touched the frame for their task.

#### daughter.zither_twang (Different on each phone · New)
- **Room:** Daughter · **Loud:** no · **Phones:** one phone · **Freq:** twice/night
- **Sees / hears:** While two players stand by the window, **one phone** hears one low `pluck(0)` from `daughter.zither` behind them and sees its loose string vibrate (`pose 1`).
- **Wrong belief:** Player A thinks Player B brushed the zither behind their back.

## 7. Eldest son's room 大少爷房 (`son.`)

| Object ID | x (m) | y (m) | Actions & states | Role |
| --- | --- | --- | --- | --- |
| `son.bed` | `10.7..12.8` | `1.7..3.1` | `open` quilt, `search`, `mark` | Hiding #1 |
| `son.trunk` | `10.8..11.8` | `3.4..3.95` | `open`, `search`, `mark` | Hiding #2; spot #1 |
| `son.desk` | `12.15..12.8` | `3.6..5.0` | `open`, `search`, `mark` | Hiding #3; spot #2 |
| `son.mask_wall` | `7.35..7.50` | `2.4..4.2` | `lift`, `mark` | 7 hooks, 6 masks |
| `son.costume` | `8.2..9.1` | `6.0..6.6` | `search`, `move` | Stand (`pose 0..2`) |
| `son.mirror` | `9.5..10.2` | `6.1..6.6` | `break`, `light`, `mark` | Cracked glass + 2 candles |
| `son.loose_board` | `9.8..10.7` | `4.5..4.95` | `move` (`pose 0/1`), `search` | Movable #1 + hiding #4 (wine) |

*Free way:* >= 1.4 m between all three doors. Ghost corner: NE beside desk/bed.

#### son.playbill_scrap: The torn stage cue 撕半张戏单
- Kind: that night
- Where: top drawer of desk beneath schoolbooks; open and search.
- Looks like: half-sheet red playbill, 13 × 8 cm, swift brush, two columns.
- On the thing (Chinese): 借走白面具 唱完即还
- Line, English: Borrowed the white mask. Will return it after the play.
- Line, Chinese: 借走白面具一用，唱完便还。
- Action: open, search, read
- What it tells: Links the empty seventh hook to the stage without naming who wrote it (son lending it vs actor taking it).

#### son.wine_label: The hidden wine tag 地板酒签
- Kind: ordinary life
- Where: tied to wine jug under the loose floor board; move and search.
- Looks like: brown jar tag, 8 × 5 cm, wine-ringed, two columns.
- On the thing (Chinese): 桂花酿 莫叫爹闻见
- Line, English: Osmanthus wine. Do not let Father smell it.
- Line, Chinese: 桂花酿，可别让爹闻见了。
- Action: move, search, read
- What it tells: Youth sneaking sweet wine under his floor; warm everyday contrast. No horror.

#### son.greasepaint_stick: The white paint stick 残余白粉条
- Kind: no writing
- Where: between the candle ends on the practice mirror shelf; lift.
- Looks like: chalk-white opera greasepaint stick in foil, 9 cm, worn flat at tip.
- On the thing (Chinese): none
- Line, English: A stub of white stage paint, worn flat at the tip.
- Line, Chinese: 半截戏台白油彩，笔头磨得平平的。
- Action: lift
- What it tells: Shows him secretly practising painted opera faces before his mirror at night.

#### son.sleeve_pattern: The chalked sleeve pattern 划粉水袖图
- Kind: free choice
- Where: bottom of trunk under scripts; open and search.
- Looks like: folded brown tailor's paper, 24 × 18 cm, white chalk water-sleeve outline.
- On the thing (Chinese): 留余长
- Line, English: Tailor's pattern for long sleeves marked "Leave extra length."
- Line, Chinese: 一张水袖纸样，边上写着「留余长」。
- Action: open, search, read
- What it tells: Echoes the long sleeves in the film — theatrical flair, or altered to fit longer arms.

#### son.costume_pose (Quiet · Builds on `living-quarters.md`)
- **Room:** Eldest son · **Loud:** no · **Phones:** all (`pose`) · **Freq:** twice/night
- **Sees / hears:** Silent. While backs turn, `son.costume` swaps between three poses: arms down (`0`), one sleeve pointing at the loft door (`1`), both sleeves out (`2`). Stand-mounted, never hanging from above.
- **Wrong belief:** A friend moved it or the ghost stands inside the robe.

#### son.mask_drop (Stronger · Loud optional shock 1/2)
- **Room:** Eldest son · **Loud:** **yes** (optional, never for a task; silent fallback: mask tilts silently) · **Phones:** all · **Freq:** once (`LOUD_GAP = 45 s`)
- **Sees / hears:** Passing the mask wall with back turned, `son.mask3` clacks hard (`knock`+`clap`) tilting 30° (`pose 1`) as both mirror candles snuff (`flame: out`).
- **Wrong belief:** A friend grabbed a mask or blew out the candles.

## 8. Sheet loft 晾衣楼 (`loft.`)

**Eight sheet rows (large shadows, zero hanging-person look, zero disorientation):** Eight horizontal bamboo poles sit on tall wooden floor trestles at **`z = 1.90 m` above floor** (`y = 1.9..4.6`, length `2.7 m`), high enough that players cannot look over them and lantern shadows fill the cloth. Each pole carries one broad rectangular white sheet (**`2.40 m` wide** × `1.55 m` drop, bottom hem `0.35 m` off floor — a wide flat wall of cloth with square corners, never a narrow human shape).
- **West 4 rows:** `x = -5.8, -4.3, -2.8, -1.3` (`1.35 m` clear between sheets).
- **East 4 rows:** `x = 1.3, 2.8, 4.3, 5.8` (`1.35 m` clear between sheets).
- **Clear landmarks:** Wide `1.80 m` north spine (`y = 4.7..6.5`) connects both bedroom side doors straight across; wide `2.60 m` center cross-aisle (`x = -1.3..1.3`) links front balcony (`y = 1.6`) to back door (`y = 6.7`) in moonlight.
- **Touchable parts:** `loft.sheet_row1..8` (`move` `pose 0/1`, `mark`), `loft.basket_w` (`-6.6, 2.0`, `open`/`search`), `loft.basket_e` (`6.6, 2.0`, `open`/`search`), `loft.stool` (`0.9, 6.2`, `move`, spot #1), `loft.lantern_post` (`-0.9, 6.2`, `light` Flame #1), `loft.peg_board` (`0, 6.6`, `lift`).

#### loft.laundress_tally: The damp wash slip 晾衣签
- Kind: that night
- Where: inside west laundry basket; open and search.
- Looks like: damp bamboo tally, 16 × 3 cm, blurred charcoal, two columns.
- On the thing (Chinese): 楼上无人 床单却在动
- Line, English: Nobody was upstairs, yet the hanging sheets kept moving.
- Line, Chinese: 楼上明明没人，晒着的白床单却一直在动。
- Action: open, search, read
- What it tells: Laundress looking up from the yard — wind from an open door, or someone moving between rows while the family stayed locked below.

#### loft.pin_bag: The bamboo peg pouch 竹夹布袋
- Kind: ordinary life
- Where: inside east laundry basket; open and lift.
- Looks like: patched indigo pouch, 15 × 12 cm, full of bamboo clips, two columns stitched on flap.
- On the thing (Chinese): 晒干早收 莫沾夜露
- Line, English: Bring them in early before the night dew settles.
- Line, Chinese: 晒干了早点收，别沾上夜露。
- Action: open, lift, read
- What it tells: Everyday care showing sheets were abandoned only because the family fled in haste. No horror.

#### loft.wet_hem: The mud-hemmed sheet 沾泥的床单角
- Kind: no writing
- Where: south corner of row 4 (`x = -1.3, y = 2.2`); search.
- Looks like: white cotton hem smeared 28 × 20 cm with dry black pond mud.
- On the thing (Chinese): none
- Line, English: Dry black pond mud smeared along the white sheet's hem.
- Line, Chinese: 雪白的床单底角，蹭着一截干透的黑塘泥。
- Action: search
- What it tells: Someone walked straight up from the pond into the loft without wiping their boots.

#### loft.pole_mark: The numbered pole notch 竹竿刻号
- Kind: free choice
- Where: carved on trestle end of row 5 (`x = 1.3, y = 4.6`); search and read.
- Looks like: neat knife tally notches on bamboo, 10 cm, three carved characters.
- On the thing (Chinese): 缺一床单
- Line, English: Knife-cut laundry tally marked "One sheet missing."
- Line, Chinese: 竹竿头刻着记号，旁注「缺一床单」。
- Action: search, read
- What it tells: One sheet vanished — wrapped luggage when fleeing, or taken for a makeshift screen.

#### loft.extra_shadow (Different on each phone · Builds on `living-quarters.md`)
- **Room:** Sheet loft · **Loud:** no · **Phones:** one phone · **Freq:** twice/night
- **Sees / hears:** Silent. Two players crossing the north spine cast two large shadows on row 4 — plus a **third tall shadow** standing still between them on **one phone only**. Walk behind and nobody is there. Never tied to conversion.
- **Parts & states:** `loft.sheet_row4.shadow_card` (local visibility toggle).
- **Wrong belief:** Player A thinks a third figure hides behind row 4 while Player B finds nothing.

#### loft.wind_rip (Stronger · Loud optional shock 2/2)
- **Room:** Sheet loft · **Loud:** **yes** (optional, suppressed during `Face it`, never for a task; silent fallback: sheets ripple silently) · **Phones:** all · **Freq:** once (`LOUD_GAP = 45 s`)
- **Sees / hears:** Balcony doors blow 15 cm ajar (`puff`+`rustle`), all 8 sheet rows billow (`pose 1`), lantern post dips 1 s.
- **Wrong belief:** A friend opened the balcony door to sneak past or call the ghost.

## One long task across all three rooms: The Seventh Mask 第七张面具

For **Hold the Bar** (`替人开门`). **6 steps**, 3 randomized stage hiding places, climax last. *Why it lies there:* The eldest son hid his blank practice mask backstage in the costume wing so his father would not find it before the play.

**Find it (First watch — Stage)**
1. Search backstage (one of three `PLACES`: `robesW`, `chestW`, or `judge` — house picks one) for the blank practice mask wrapped in silk.
   - EN: Search backstage for the blank practice mask. / ZH: 在戏台后台找找那张素面具。
2. Lift the blank mask and carry it to the stage back door (`doorOut`/`doorIn`) ready for the second watch.
   - EN: Carry the blank mask to the stage back door. / ZH: 拿着素面具走到戏台后门，等开门。

**Bring it (Second watch — Stage → Upstairs Loft → Eldest son, ~34 m / 16 s)**
3. Enter the house, climb the alley stair to the sheet loft, and carry the blank mask through the tall sheet rows to the eldest son's door.
   - EN: Carry the blank mask up through the sheet loft to the east door. / ZH: 护着素面具上楼穿过晾衣楼，带去东边侧门。
4. Hang the blank mask on the empty seventh hook of `son.mask_wall`.
   - EN: Hang the mask on the empty seventh hook. / ZH: 把面具挂到面具墙第七个空钩上。

**Face it (Third watch, midnight — Eldest son)**
5. Light both candle ends beside the cracked practice mirror (`son.mirror`).
   - EN: Light both candle ends beside the practice mirror. / ZH: 点亮裂纹镜两旁的残烛。
6. Turn your back on the costume stand (`son.costume`) and keep still until its sleeves settle behind you (20 s alone, 10 s with a friend — **frightening climax last**).
   - EN: Turn your back on the costume stand and keep still. / ZH: 背对戏服架站稳，别动。

- **With a friend:** Halves the costume wait to 10 s, watches the tall loft shadows while you carry, and lets both check if flames shiver when the ghost climbs upstairs.
- **Converted spoils it:** Breaks the blank mask or mirror, shifts costume pose early, or snuffs the mirror candles.
- **Honest clumsy friend:** Walks through the sheet loft casting a giant shadow behind you, or bumps the wardrobe door while searching.
- **If broken:** A spare cloth mask appears in `daughter.thread_box`, adding an 18 m walk across the loft without blocking completion.

## What I checked and what I am unsure of

**Checked (A5 + Round Three A1):** Applied all Round Two A5 repairs plus Round Three A1 — moved the upstairs long task's First-watch "Find it" strictly onto stage `PLACES` (`robesW`, `chestW`, `judge`) with a one-line story reason so no step enters the house before the second watch. Boxes, doors, `4.15 m` floor, `>= 1.3 m` lanes, `<= 230k` tris / `3.30 MB`, 12 finds, 6 scares, and word count under 3,000 verified.

**Unsure of:**
1. **Stair top landings:** `family_house` (`2021f88`) places both alley stairs at `x = ±4.6..±9.2, y = 8.0..8.9` with top doors at `x = ±9.98, y = 8.45`; align Part 7 upstairs back landings to those exact door coordinates when Part 7 is built.
2. **Balcony ghost movement:** Confirm with Caleb's game thread whether the ghost enters upstairs only through the stair doors or can also appear on the front balcony.
