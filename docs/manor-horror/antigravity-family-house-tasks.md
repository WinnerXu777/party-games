# Long tasks in the family house 内宅长差事

Proposal by Antigravity, 25 December 2026 (repaired per `review-of-antigravity-round-two.md`, Round Three A1). Six multi-room long tasks built for **Hold the Bar** (`替人开门`) from `picks-from-winners-side.md`. Every place, ID, and action is verified against `PLACES` in `games/toomany/tasks.js` and the finished `objects.json` files of `living_room` (`89b0c10`), `child_room` (`9b9d6ff`), and `master_room` (`f5b9079`).

## Three best points

1. **First watch stays strictly on the stage and courtyard:** Because `living-quarters.md` opens the two stage doors into the family house only at the second watch, all six "Find it" stages happen in existing stage/courtyard `PLACES` (`chestW/E`, `robesW/E`, `judge`, `zither`, `drum`, `table1..4`, `front1..5`) with a one-line reason why each house item lies there.
2. **Synced to the finished rooms' real `objects.json`:** Every action and node matches the actual built meshes (`living.armchair1` at 14° in view of `master.peephole`, `living.lantern2.candle` starting unlit so Step 5 lights it, `living.clock.pendulum` pinned while ticking keeps going, `servants.bell_board` ringing strictly in the second watch, `child.lost_puppet` + `child.puppet_rack` + `child.screen_candle.candle`).
3. **Six tight steps ending on the scare:** Every task has 2 Find-it steps (first watch, stage/courtyard), 2 Bring-it steps (second watch, into the house), and 2 Face-it steps (third watch, midnight), with the frightening hold-still moment strictly last and verified walk times.

## Room coverage, stage hiding pools, and walked routes

| Task | Stage hiding pool (First watch; 3 spots) | House rooms (2nd & 3rd watch) | Longest single leg (2.1 m/s) |
| --- | --- | --- | --- |
| 1. The Sixth Bowl 第六碗 | `table1` · `table2` · `table3` | Living (`living.`) | ~26 m (`table1` → `living.table`, ~12 s) |
| 2. The Master's Cap 老爷的瓜皮帽 | `chestW` · `robesW` · `judge` | Master (`master.`), Living (`living.`) | ~24 m (`chestW` → `master.bed`, ~11 s) |
| 3. The Missing Puppet 少了一个皮影 | `robesE` · `chestE` · `zither` | Child (`child.`) | ~29 m (`zither` → `child.puppet_box`, ~14 s) |
| 4. The Bell That Calls 响铃的房 | `front1` · `front3` · `front5` | Servants (`servants.`), calling bedroom | ~35 m (Servants ↔ Child via alley, ~17 s) |
| 5. The Stopped Clock 停钟 | `drum` · `chestE` · `judge` | Living (`living.`) | ~24 m (`drum` → `living.clock`, ~11 s) |
| 6. The Covered Glass 揭镜 | `front2` · `front4` · `table4` | Lady (`lady.`) | ~32 m (`table4` → `lady.dressing_table`, ~15 s) |

*Note on stage-to-house paths:* Courtyard tables (`y = -3.6`) and front benches (`y = -0.2`) lead past the stage doors (`doorOut` `-2.62, 10.2` / `doorIn` `2.62, 10.2`) into the family house veranda (`y = 21.8`, ~12–16 m from stage doors to the living room, ~18–26 m to bedrooms). Every single leg stays well under 25 s.

---

## 1. The Sixth Bowl 第六碗

**Watch 1 (Stage/Courtyard) → Watch 2–3 (Living room `living.`) · Steps: 6**
*Why it lies there:* A servant carried hot soup out to the courtyard guest tables before the show and left the porcelain lid under a cloth when the lights went out.

**Find it (First watch — Courtyard)**
1. Search the courtyard tables (hidden in one of three `PLACES`: `table1`, `table2`, or `table3`) for the porcelain bowl lid.
   - EN: Search the courtyard tables for the porcelain bowl lid. / ZH: 在院子茶桌底下找找那只白瓷碗盖。
2. Lift the lid and carry it up to the stage back doors (`doorOut`/`doorIn`) ready for the second watch.
   - EN: Carry the bowl lid up to the stage doors. / ZH: 拿着碗盖走上戏台后门，等开门。

**Bring it (Second watch — Stage → Living, ~16 m / 8 s)**
3. Step through the open stage door into the living room and push `living.back_screen` (`open`) aside.
   - EN: Enter the living room and open the back screen. / ZH: 走进大堂，推开后屏风。
4. Cover `living.bowl6` (`lift`/`break`) on `living.table` and lay `living.bowl6.chopsticks` (`move`) flat.
   - EN: Cover the sixth bowl and lay its upright chopsticks flat. / ZH: 盖上插着筷子的第六只碗，把筷子放平。

**Face it (Third watch, midnight — Living)**
5. Light the unlit standing lantern beside the sixth stool (`living.lantern2.candle`, `light` — both standing lanterns begin out).
   - EN: Light the standing lantern beside the sixth stool. / ZH: 点亮第六条圆凳旁熄着的立灯。
6. Turn your back on `living.stool6` (`move`) and keep still while it scrapes closer behind you (20 s alone, 10 s with a friend).
   - EN: Turn your back on the sixth stool and keep still. / ZH: 背对第六条圆凳，站稳别动。

- **With a friend:** Halves the final wait, lights the courtyard search, and watches whether `living.stool6` slides while checking flames.
- **Converted spoils it:** Breaks the bowl lid, bolts a veranda door (10 s), or snuffs `living.lantern2.candle`.
- **Honest clumsy friend:** Snuffs the lantern thinking dark is safer, or bumps `living.stool6` while passing the table.
- **If broken:** A spare bowl lid appears on `living.side_table`, costing one short search.

---

## 2. The Master's Cap 老爷的瓜皮帽

**Watch 1 (Stage) → Watch 2–3 (Old master's room `master.`, Living room `living.`) · Steps: 6**
*Why it lies there:* Old Master Shen's brass bed-curtain clasp dropped off his gown backstage while he showed the hired actor how to fasten his robe.

**Find it (First watch — Stage)**
1. Search backstage (hidden in one of three `PLACES`: `chestW`, `robesW`, or `judge`) for the brass bed-curtain clasp.
   - EN: Search backstage for the brass bed clasp. / ZH: 在戏台后台找找那枚铜帐钩。
2. Lift the clasp and carry it to the east stage door (`doorIn`) ready for the second watch.
   - EN: Carry the brass clasp to the stage back door. / ZH: 拿着铜帐钩走到后台门边。

**Bring it (Second watch — Stage → Master → Living, ~24 m / 11 s)**
3. Enter Old Master Shen's bedroom, open `master.bed` curtains, and lift `master.cap` (`lift`) off `master.bolster`.
   - EN: Part the canopy curtains and take the master's cap. / ZH: 拉开老爷床帐，取走枕上的瓜皮帽。
4. Carry `master.cap` through the side door into the living room and set it on the western chair, **`living.armchair1`** (`at=[-1.345, 4.655]`, 14° in view of `master.peephole`).
   - EN: Set the cap on the west armchair by the side table. / ZH: 把瓜皮帽放到条案西侧的太师椅上。

**Face it (Third watch, midnight — Master, ~12 m / 6 s)**
5. Return to Old Master Shen's bedroom and slip into the crawl space behind `master.bed` to `master.peephole` (`search`, `y=3.30`).
   - EN: Slip behind the old master's bed to the peephole. / ZH: 绕到老爷拔步床后，贴近墙洞。
6. Watch `living.armchair1` through `master.peephole` and keep still until the cap is gone (20 s alone, 10 s with a friend).
   - EN: Watch the west armchair through the hole. Do not move. / ZH: 透过墙洞盯住西侧太师椅，别动。

- **With a friend:** Stands in the living room lighting `living.armchair1`, halving the peephole wait to 10 s.
- **Converted spoils it:** Bolts the master's doors (10 s) while you are behind `master.bed`, or lifts `master.cap` off `living.armchair1` early.
- **Honest clumsy friend:** Picks up `master.cap` from `living.armchair1` thinking it is their own search prop.
- **If broken:** If the clasp breaks, a spare lies in `master.medicine_chest.drawer1`, costing one short search.

---

## 3. The Missing Puppet 少了一个皮影

**Watch 1 (Stage) → Watch 2–3 (Youngest child's room `child.`) · Steps: 6**
*Why it lies there:* The youngest boy crept backstage before dusk carrying his favourite shadow puppet and tucked it away when the opera drums started.

**Find it (First watch — Stage)**
1. Search the east wing of the stage (hidden in one of three `PLACES`: `robesE`, `chestE`, or under `zither`) for the missing shadow puppet (`child.lost_puppet`).
   - EN: Search the east side of the stage for the lost shadow puppet. / ZH: 在戏台东侧找找少掉的那个皮影。
2. Lift the fragile puppet and hold it by `doorIn` ready for the second watch.
   - EN: Hold the shadow puppet ready at the stage door. / ZH: 护着皮影走到后台门边，等开门。

**Bring it (Second watch — Stage → Child, ~29 m / 14 s)**
3. Carry the puppet into the youngest child's room and open `child.puppet_box` (`open`/`search`).
   - EN: Carry the puppet to the youngest boy's puppet box. / ZH: 把皮影带回小少爷房，打开皮影箱。
4. Set the puppet upright on `child.puppet_rack` (`search`) behind `child.screen` (`search`/`break`).
   - EN: Set the puppet upright behind the shadow screen. / ZH: 把皮影立到皮影小布幕后面。

**Face it (Third watch, midnight — Child)**
5. Light `child.screen_candle.candle` (`light`) behind the screen so the silhouette falls on `child.screen`.
   - EN: Light the candle behind the shadow screen. / ZH: 点亮布幕后面的蜡烛。
6. Stand beside `child.low_stool` facing the corner wall and keep still while `child.rocking_horse` (`move`) creaks behind you (20 s alone, 10 s with a friend).
   - EN: Face the corner wall and keep still behind the screen. / ZH: 面朝墙角站稳别动，听身后动静。

- **With a friend:** Halves the corner wait to 10 s, lights the veranda walk, and watches `child.screen.shadow` behind you.
- **Converted spoils it:** Tears the puppet or `child.screen`, snuffs `child.screen_candle.candle`, or strikes `child.rattle_drum` (`strike`).
- **Honest clumsy friend:** Bumps `child.rocking_horse` or opens `child.toy_chest` loudly while walking past.
- **If broken:** A spare puppet appears inside `child.nanny_mat.bundle` (`open`/`search`), forcing one local search without blocking completion.

---

## 4. The Bell That Calls 响铃的房

**Watch 1 (Courtyard) → Watch 2–3 (Servants' room `servants.` + calling bedroom) · Steps: 6**
*Why it lies there:* A servant ran out to clear teacups from the front row when the show stopped and dropped a wooden bedroom bell tag between the benches.

**Find it (First watch — Courtyard)**
1. Search the front row (hidden in one of three `PLACES`: `front1`, `front3`, or `front5`) for the fallen wooden room bell tag (`servants.bell_tag`).
   - EN: Search the front row benches for the wooden bell tag. / ZH: 在前排长凳间找找那块木铃牌。
2. Lift the tag and carry it to the stage back door (`doorOut`) ready for the second watch.
   - EN: Carry the wooden bell tag up to the stage door. / ZH: 拿着木铃牌走上戏台后门。

**Bring it (Second watch — Stage → Servants → Calling bedroom, ~14–35 m / 7–17 s)**
3. Enter the servants' room when the second watch opens the house and **watch `servants.bell_board` as one bedroom bell rings** (bell rings strictly in the second watch, never before).
   - EN: Go to the servants' room and see which bell rings. / ZH: 进下房盯着铃板，看哪间房的铜铃响了。
4. Carry `servants.bell_tag` down the alley to that calling bedroom (`master.`, `child.`, or `lady.`), set it on the bed step (`master.bed.step` / `child.bed` / `lady.bed`), and turn the shoes (`master.shoes` / `child.bed.shoes` / `lady.bed.shoes`, `move`) outward.
   - EN: Lay the tag at the calling room's bed and turn the shoes out. / ZH: 把铃牌放到响铃屋床前，把鞋尖转朝外。

**Face it (Third watch, midnight — Servants, ~14–35 m / 7–17 s)**
5. Return to the servants' room and search `servants.stove_opening` beneath the long brick bed.
   - EN: Return to the servants' room and search the stove opening. / ZH: 回到下房，查看通铺底下的冷灶口。
6. Stand before `servants.bell_board` and keep still while only the sixth extra bell rings alone (20 s alone, 10 s with a friend).
   - EN: Stand before the bells and keep still while the sixth rings. / ZH: 站到铃板前别动，听第六只铃自己响。

- **With a friend:** Watches `servants.bell_board` while you answer the bedroom, halves the final wait, and checks flames in the narrow alley.
- **Converted spoils it:** Turns the bedroom shoes back inward, snaps `servants.bell_tag`, or bolts the servants' room door (10 s trap).
- **Honest clumsy friend:** Enters another bedroom on their own task, making another bell tremble at the same time.
- **If broken:** A blank spare tag appears inside `servants.water_vat`, costing one short search.

---

## 5. The Stopped Clock 停钟

**Watch 1 (Stage) → Watch 2–3 (Living room `living.`) · Steps: 6**
*Why it lies there:* The steward carried the brass clock pin out to wedge a loose drum stand during rehearsal and left it backstage.

**Find it (First watch — Stage)**
1. Search the stage (hidden in one of three `PLACES`: `drum`, `chestE`, or `judge`) for the brass clock pin (`master.clock_pin`, `lift`).
   - EN: Search the stage for the brass clock pin. / ZH: 在戏台上找找停钟用的铜插销。
2. Lift the pin and bring it to the stage back door (`doorIn`) ready for the second watch.
   - EN: Carry the brass pin to the stage back door. / ZH: 拿着铜插销走到后台门边。

**Bring it (Second watch — Stage → Living, ~16 m / 8 s)**
3. Carry the brass pin into the living room to `living.side_table` (`search`/`open`).
   - EN: Bring the brass pin to the clock on the side table. / ZH: 把铜插销带到大堂条案的自鸣钟前。
4. Open `living.clock` (`open`) glass door before midnight strikes.
   - EN: Open the clock's glass door before midnight. / ZH: 趁子时未到，打开自鸣钟的玻璃门。

**Face it (Third watch, midnight — Living)**
5. Wedge the brass pin into `living.clock.pendulum` (`move`) — the pendulum locks dead still (loud metallic click), **yet the loud dry ticking goes right on behind the glass**.
   - EN: Wedge the brass pin into the pendulum. It keeps ticking. / ZH: 插进铜销卡死钟摆，滴答声却没有停。
6. Turn your back on `living.clock` and keep still while the pinned clock **keeps ticking loudly behind you** (20 s alone, 10 s with a friend; chimes stay silent).
   - EN: Turn your back on the pinned clock and keep still. / ZH: 背对卡死的自鸣钟站稳，听它继续走字。

- **With a friend:** Watches the living room after the loud click, halves the 20 s hold to 10 s, and verifies the pendulum is truly still while ticking.
- **Converted spoils it:** Breaks the brass pin or `living.clock` glass (`break`), or pulls the pin back out while your back is turned.
- **Honest clumsy friend:** Opens `living.clock` early thinking it holds a hiding spot.
- **If broken:** A spare iron pin appears in `living.brazier` (`search`), costing one short search.

---

## 6. The Covered Glass 揭镜

**Watch 1 (Courtyard) → Watch 2–3 (Lady's room `lady.`) · Steps: 6**
*Why it lies there:* The lady dropped her silver comb beside the courtyard benches when she hurried back inside before the opera ended.

**Find it (First watch — Courtyard)**
1. Search the courtyard (hidden in one of three `PLACES`: `front2`, `front4`, or `table4`) for the lady's silver comb (`lady.silver_comb`).
   - EN: Search the courtyard benches for the lady's silver comb. / ZH: 在院子凳桌边找找太太落下的银梳。
2. Lift the silver comb and carry it to the west stage door (`doorOut`) ready for the second watch.
   - EN: Carry the silver comb up to the west stage door. / ZH: 拿着银梳走到戏台西后门边。

**Bring it (Second watch — Stage → Lady, ~22 m / 10 s)**
3. Walk along the veranda into the lady's room (`lady.`).
   - EN: Carry the silver comb along the veranda to the lady's room. / ZH: 拿着银梳走过游廊，进太太房。
4. Lay the comb on `lady.dressing_table` in front of the covered mirror (`lady.dressing_table.mirror`).
   - EN: Lay the silver comb before the covered mirror. / ZH: 把银梳摆在蒙着布的镜子前。

**Face it (Third watch, midnight — Lady)**
5. Lift `lady.dressing_table.mirror_cloth` (`open`) off the dressing-table mirror.
   - EN: Lift the cloth off the dressing-table mirror. / ZH: 掀开梳妆台上的镜布。
6. Stare straight into `lady.dressing_table.mirror` and do not look round at `lady.bed` behind you (20 s alone, 10 s with a friend).
   - EN: Stare into the mirror. Do not look behind you. / ZH: 盯着镜子看，千万别回头。

- **With a friend:** Watches the real bed curtains behind you, halving the mirror stare from 20 s to 10 s.
- **Converted spoils it:** Shatters `lady.dressing_table.mirror`, hides behind you in the reflection, or bolts the lady's veranda door (10 s).
- **Honest clumsy friend:** Walks through the back of the lady's room into the mirror's view while passing between rooms.
- **If broken:** If `lady.dressing_table.mirror` breaks, the final stare shifts to the dark water of `servants.water_vat` (~14 m via alley), never blocking completion.

---

## What I checked and what I am unsure of

**Checked (Round Three A1):** Moved every task's First-watch "Find it" strictly onto existing stage/courtyard `PLACES` (`tasks.js`) with a one-line story reason; zero steps enter the family house before the second watch. Fixed all four specific faults: Sixth Bowl lights `living.lantern2.candle` (both standing lanterns start out); Master's Cap uses `living.armchair1` (14° in view of `master.peephole`); Stopped Clock pins `living.clock.pendulum` and **keeps ticking** during Step 6; Bell That Calls rings `servants.bell_board` strictly in the second watch. Checked every `living.*`, `child.*`, and `master.*` ID and action against the finished `objects.json` files (`89b0c10`, `9b9d6ff`, `f5b9079`). Verified all 36 lines (`<= 130` EN chars, no `—`/`→`) and word count under 3,000.

**Unsure of:**
1. **`master.clock_pin` and `child.lost_puppet` home spots:** Both props are already modelled in `master_room` and `child_room` (`objects.json`), so when Tasks 3 or 5 draw them on stage during the first watch, the engine should hide their house copy until the player brings the stage prop into the room.
2. **Servants' and Lady's `objects.json`:** Neither room is modelled yet; their IDs (`servants.bell_board`, `servants.bell_tag`, `servants.stove_opening`, `servants.water_vat`, `lady.dressing_table`, `lady.dressing_table.mirror`, `.mirror_cloth`, `lady.silver_comb`) are synced directly to our updated A4 room sheets.
