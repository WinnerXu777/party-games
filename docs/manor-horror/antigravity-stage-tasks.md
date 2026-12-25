# First Five Tasks on the Stage, Ready to Build

## Three best points

1. **Zero new rooms, zero prop collisions:** Every step uses existing `PLACES` and verified `opera_stage/objects.json` coordinates inside `REGIONS.stage.box` (`[-10.3, -11.1, 10.3, 10.6]`), with disjoint items and hiding pools so four players can work simultaneously without conflict.
2. **Full `Find it -> Bring it -> Face it` arc on existing `VERBS`:** Tasks 1–4 are six-step long tasks with the frightening climax strictly last, using only `open`, `raise`, `still`, `back`, `stare`, and `strike`; Task 5 stays a short two-person task with a clean solo fallback.
3. **One consolidated engine-gap table:** Every missing capability (`carry/put down`, `walk-speed spill`, `scene-lantern toggle`, `3 s two-door window`, `disconnect drop`) is collected once at the bottom so it is built once.

---

## Shared rules & conflict-free summary

- **Speed & accessibility:** Normal walk `2.1 m/s` (`<= 1.2 m/s` slow carry for tea). Every loud cue pairs with a visual cue (flame drop, flicker, swaying silk, red ember) so no rule depends on sound or loud shocks.
- **4-player check:** Four players draw Tasks 1–4 (all four hiding pools and carried props are disjoint). Task 5 runs as an extra short task or break replacement. All five can be finished alone.

| Task | Carried prop | Three disjoint hiding places | Climax place | Alone? |
| --- | --- | --- | --- | --- |
| 1. The judge's case | `seal` | `stage.vaseW`, `stage.slabW`, `stage.chestW` | `judge` (`0.0, 8.35`) | Yes |
| 2. Tea for the dead | `teaCup` | `stage.vaseE`, `stage.slabE`, `stage.chestE` | `front3` (`0.0, -0.20`) | Yes |
| 3. The actor's costume | `actorMask` | `stage.boxW`, `stage.boxE`, `curtainW` | `robesE` (`7.20, 10.20`) | Yes |
| 4. The wrong lanterns | `snuffer` | `curtainE`, `stage.robeW2`, `judge` skirt | `stage.lantern2` (`-9.3, -5.0`) | Yes |
| 5. The ghost doors together | `doorWedge` (solo) | `stage.screen1`, `stage.screen6`, `stage.flagsW` | `doorOut` & `doorIn` | Yes |

---

## 1. The judge's case 公堂判案

*From `T3-S1`, `T2-S2`, `T1-S2`. Six steps; loud gavel climax last.*

**Hiding places:** `stage.vaseW` (`-9.52, 8.55`), `stage.slabW` (`-8.54, -2.18`), `PLACES.chestW` (`-9.30, 9.60`).

| # | Place (`PLACES` / m) | Verb | Sees & hears | Done when | Alone / Friend | EN / ZH line |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hidden spot (`vaseW` / `slabW` / `chestW`) | `open` | Lid/slab scrapes open; brass seal glints inside | Right spot opened | 18 s / 10 s | `Find the judge's seal in the west wing.` / `去西边找判官的大印。` |
| 2 | Same spot | `open` | Heavy metal clink as seal lifts into hand | Holding `seal` | 2 s / 2 s | `Take the brass seal.` / `拿起判官铜印。` |
| 3 | `judge` (`0.0, 8.35`; `stage.judge.paper` `-0.16, 8.58`) | `raise` | Lantern warms petition; seal leaves a red stamp | `raise` 2.0 s | 12 s / 10 s | `Bring the seal to the judge's table and stamp the paper.` / `把印带回公案，盖在状纸上。` |
| 4 | `judge` (`stage.judge.candleW` `-0.70, 8.85`) | `raise` | Wick hisses lit; amber glow washes the paper | Candle lit (1.5 s) | 3 s / 2 s | `Light the candle beside the stamped paper.` / `点亮状纸旁的蜡烛。` |
| 5 | `judge` (`0.0, 8.35`) | `still` | Flame stretches tall; thin smoke rises straight | `still` 4.0 s | 4 s / 4 s | `Stand still until the candle smoke rises straight.` / `站稳别动，等烛烟笔直升起。` |
| 6 | `judge` (`stage.judge.gavel` `0.10, 8.59`) | `strike` (`n: 3`, `loud`) | Three sharp wood cracks call the ghost; on strike 3 flame dips flat and paper darkens | 3 strikes + 2 s hold | 7 s / 7 s | `Strike the gavel three times to close the case.` / `拍响惊堂木三声，结了这桩案。` |

- **Converted spoiler:** Break `seal` once uncovered, snuff `stage.judge.candleW` during Step 5, or beat `drum` to draw the ghost onto the stage before Step 6.
- **Honest clumsy friend:** Double-taps `raise` and snuffs the candle by mistake, or calls the owner to an empty west hiding spot.
- **When broken:** Brass shards drop if `seal` breaks (`breaks: true`); the task cancels and the owner draws a fresh unowned task.
- **Reconnect:** Drops `seal` at last position (`place: "dropped"`) with a faint glint; Steps 1–5 stay saved on return.

---

## 2. Tea for the dead 敬亡人茶

*From `T1-S1`, `T2-S4`, `T3-X6`. Six steps; slow carry with spill risk and silent drinking climax last.*

**Hiding places:** `stage.vaseE` (`9.52, 8.55`), `stage.slabE` (`9.00, -6.32`), `PLACES.chestE` (`9.30, 9.60`).

| # | Place (`PLACES` / m) | Verb | Sees & hears | Done when | Alone / Friend | EN / ZH line |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hidden spot (`vaseE` / `slabE` / `chestE`) | `open` | Lid/slab opens; pale celadon cup lies inverted inside | Right spot opened | 18 s / 10 s | `Find the missing teacup on the east side.` / `去东边找那只少掉的茶杯。` |
| 2 | Same spot | `open` | Dry porcelain chinks softly as cup rights in hand | Holding `teaCup` | 2 s / 2 s | `Right the teacup and take it.` / `把茶杯扶正拿起来。` |
| 3 | `front2` (`-3.20, -0.20`; `stage.front2.teapot1`) | `raise` | Cold tea trickles loudly into porcelain to the brim | `raise` 2.5 s | 12 s / 10 s | `Fill the cup from the cold teapot in the front row.` / `去前排冷茶壶里斟满一杯茶。` |
| 4 | Walk `front2` to `front3` (`0.0, -0.20`, `3.2 m`) | `still` (`<= 1.2 m/s`) | Tea trembles at the rim; moving fast spills it (back to Step 3) | Reaches `front3` full | 5 s / 5 s | `Carry the full cup slowly to the middle seat.` / `端稳满杯，慢慢走到正中席位。` |
| 5 | `front3` (`stage.front3.tray` `-0.02, -0.24`) | `open` | Cup clicks onto tray beside `stage.front3.candle1` | Cup set on tray | 2 s / 2 s | `Set the tea down on the middle tray.` / `把茶杯放到正中茶盘上。` |
| 6 | `front3` (`0.0, -0.20`) | `still` | Tea drops in three slow sips; `stage.front3.stool3` creaks; cup settles dry with one clink | `still` 6.0 s | 6 s / 6 s | `Stand still while the empty seat drinks.` / `站稳别动，等空座把茶喝完。` |

- **Converted spoiler:** Break `teaCup` once uncovered or set down, sprint past the carrier to trigger a spill, or bump `stage.front3.stool3` during Step 6.
- **Honest clumsy friend:** Walks too fast and spills the cup (identical to deliberate stalling), or bumps a nearby cup.
- **When broken:** Celadon shards drop if `teaCup` shatters (`breaks: true`); the task ends and the owner draws another.
- **Reconnect:** Mid-carry disconnect spills tea and leaves the empty cup at the disconnect spot (resumes Step 2/3); after Step 5 the cup stays on the tray for Step 6.

---

## 3. The actor's costume 给戏服戴面

*From `T3-S3`. Six steps; dressing the empty robe and turning your back last.*

**Hiding places:** `stage.boxW` (`-9.40, 9.55`), `stage.boxE` (`9.40, 9.55`), `PLACES.curtainW` (`-2.85, 5.40`).

| # | Place (`PLACES` / m) | Verb | Sees & hears | Done when | Alone / Friend | EN / ZH line |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hidden spot (`boxW` / `boxE` / `curtainW`) | `open` | Box lifts or curtain parts; wooden opera mask faces up | Right spot opened | 16 s / 9 s | `Find the nameless actor's mask backstage.` / `去后台找无名戏子的面具。` |
| 2 | Same spot | `stare` | Painted eyes stay shut only while watched; wood ticks | `stare` 2.5 s | 3 s / 3 s | `Look straight at the mask before you lift it.` / `拿起来以前，直直盯着面具看。` |
| 3 | Same spot | `open` | Dry lacquer scrapes as mask lifts into hand | Holding `actorMask` | 2 s / 2 s | `Take the mask to the east costume rack.` / `把面具带去东边戏服架。` |
| 4 | `robesE` (`7.20, 10.20`; `stage.robeE3` `7.11, 10.02`) | `raise` | Lantern lights empty collar; mask hooks above robe | `raise` 2.0 s | 12 s / 10 s | `Hang the mask on the third empty robe.` / `把面具挂在第三件空戏服上。` |
| 5 | `robesE` (`7.11, 10.02`) | `raise` | Sleeves sway once and hang straight; light dims slightly | `raise` 2.0 s | 2 s / 2 s | `Straighten the sleeves so the robe hangs still.` / `理平袖口，让戏服垂稳。` |
| 6 | `robesE` (`7.20, 10.20`) | `back` | Silk shifts right behind your neck, pauses at 4 s, then falls dead still; flame steadies | `back` 6.0 s | 6 s / 6 s | `Turn your back on the robe until the silk is quiet.` / `背对戏服站稳，等衣袖彻底安静。` |

- **Converted spoiler:** Break `actorMask` when exposed, or push `stage.robeE3` (`move`) during Step 6 so swaying silk restarts the 6 s hold.
- **Honest clumsy friend:** Stands too close keeping watch and brushes `stage.robeE3`, or turns early from nerves.
- **When broken:** Painted wood splinters drop (`breaks: true`); owner receives a replacement task.
- **Reconnect:** Drops `actorMask` at player's feet if mid-carry; after Step 4 the mask stays hung on `stage.robeE3` so Steps 5–6 resume directly.

---

## 4. The wrong lanterns 熄错灯

*From `T2-S8`. Six steps; you darken the yard yourself, ending alone in the dark.*

**Hiding places:** `PLACES.curtainE` (`2.85, 5.40`), `stage.robeW2` (`-8.07, 10.02`, at `PLACES.robesW`), `PLACES.judge` skirt (`0.0, 8.75`).

| # | Place (`PLACES` / m) | Verb | Sees & hears | Done when | Alone / Friend | EN / ZH line |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hidden spot (`curtainE` / `robeW2` / `judge` skirt) | `open` | Cloth parts; long-handled brass snuffer hangs inside | Right spot opened | 16 s / 9 s | `Find the brass snuffer hidden on the stage.` / `在戏台上找出藏起来的铜灭灯罩。` |
| 2 | Same spot | `open` | Hollow brass clinks softly as snuffer lifts | Holding `snuffer` | 2 s / 2 s | `Take the brass snuffer.` / `拿起铜灭灯罩。` |
| 3 | `stage.lantern4` (`-10.12, 4.10`; stand `treeNW` `-9.0, 4.0`) | `raise` | Pale flame hisses out; northwest corner drops dark | Snuffed (2.0 s) | 11 s / 9 s | `Put out the odd pale lantern by the northwest wall.` / `熄灭西北墙边那盏发白的错灯。` |
| 4 | `stage.lantern19` (`10.12, 0.20`; stand `9.3, 0.2`) | `raise` | Second pale flame pops dark; east walk falls in shadow | Snuffed (2.0 s) | 12 s / 10 s | `Put out the odd lantern along the east wall.` / `熄灭东墙边那盏错灯。` |
| 5 | `stage.lantern2` (`-10.12, -5.00`; stand `-9.3, -5.0`) | `raise` | Last pale flame dies; yard lit only by hand lanterns | Snuffed (2.0 s) | 13 s / 11 s | `Put out the last odd lantern by the west wall.` / `熄灭西墙边最后一盏错灯。` |
| 6 | West wall (`-9.3, -5.0`, facing `stage.lantern2`) | `stare` | Snuffed wick glows faint red, whispers once in pitch dark, then goes cold | `stare` 5.0 s | 5 s / 5 s | `Keep looking at the dark lantern until the ember dies.` / `盯着熄掉的灯笼，等余火彻底冷下来。` |

- **Converted spoiler:** Relight an already-snuffed odd lantern (`stage.lantern4`/`19`/`2`) behind the owner's back before Step 6, or snuff a normal lantern to muddy which three are wrong.
- **Honest clumsy friend:** Relights a snuffed lantern thinking dark corners should be lit, or inspects the wrong wall lantern.
- **When broken:** Solid brass `snuffer` does not shatter (`breaks: false`); sabotage works by relighting lanterns instead.
- **Reconnect:** Snuffed lanterns stay dark for everyone; `snuffer` drops where the player stood and the task resumes at whichever odd lantern remains lit.

---

## 5. The ghost doors together 同叩鬼门

*From `T2-S5`. Short two-person task (`3.0 s` window, both lanterns go out) with a solo fallback.*

**Places:** `PLACES.doorOut` (`-2.62, 10.20`, 出将) and `PLACES.doorIn` (`2.62, 10.20`, 入相), `5.24 m` apart.

**Solo hiding places (skipped with a friend):** `stage.screen1` (`-1.79, 10.30`), `stage.screen6` (`1.79, 10.30`), `stage.flagsW` (`-3.42, 9.45`) — holds `doorWedge`, a spring-cord knock-block (`5.0 s` delay) so one player can sprint `5.24 m` (`~2.5 s`) and strike the second door inside `3.0 s`.

| # | Place (`PLACES` / m) | Verb | Sees & hears | Done when | Alone / Friend | EN / ZH line |
| --- | --- | --- | --- | --- | --- | --- |
| 1 (solo) | `screen1` / `screen6` / `flagsW` (skip with friend) | `open` | Small wooden knock-block on a tight cord lifts into hand | Holding `doorWedge` (or friend at opposite door) | 12 s / 0 s | `Alone? Find the wooden knock-block behind the screen.` / `独自一人？去屏风后找木敲栓。` |
| 2 | `doorOut` (`-2.62, 10.20`) & `doorIn` (`2.62, 10.20`) | `raise` | Two warm glows answer across the stage; solo, wedging `doorOut` (`open`) starts a 5 s ticking cord | Both doors ready | 5 s / 4 s | `Stand at both stage doors and show your light.` / `两人分站上下场门，各自举灯示意。` |
| 3 | `doorOut` & `doorIn` (climax) | `strike` (`n: 1`, `loud`) | Both doors thud within `3.0 s`; **both hand lanterns snuff black for `3.0 s`**; one heavy knock answers behind the wall, then lights return | Both struck `<= 3.0 s` + 3 s dark hold | 7 s / 6 s | `Knock on both stage doors within three seconds.` / `三秒之内，一起叩响上下场门。` |

- **Converted spoiler:** Shows ready at the second door then stalls past `3.0 s` so the owner's loud knock calls the ghost in vain, or breaks `doorWedge` when solo.
- **Honest clumsy friend:** Misreads the lantern nod across the dim stage and knocks 1 s early or late — visually identical to stalling.
- **When broken:** If `doorWedge` breaks (`breaks: true`), any friend can still finish Step 2–3 with the owner; if no friend remains, the server deals a replacement task.
- **Reconnect:** Dropping before Step 3 cancels the `3.0 s` window cleanly without blacking out lanterns; reconnect resumes at Step 2 (dropped `doorWedge` lies on the stage floor).

---

## Everything the game cannot do today (build once)

| Missing capability | Used by | Minimal spec (`engine.js` / `src/main.js`) |
| --- | --- | --- |
| **Carry & put down** | Tasks 1–4, 5 (solo) | One carry slot per player (`carrying: propId \| null`); `open` picks up revealed prop or places it on target spot; drops at `[x, y]` on disconnect. |
| **Walk-speed spill** | Task 2 (Step 4) | Moving `> 1.2 m/s` for `> 0.4 s` with `spill: true` empties prop and rewinds one step (`4 -> 3`). |
| **Scene-lantern toggle** | Task 1 (Step 4), Task 4 (Steps 3–5) | Synced `flame: "lit" \| "out"` on `objects.json` light IDs (`stage.judge.candleW`, `stage.lantern4/19/2`) mirrored via `room.part(id).glow()` and `room.others()`. |
| **Timed 2-door window + hand blackout** | Task 5 (Step 3) | Record first `strike` at `doorOut`/`doorIn`; opposite `strike` (friend or `5.0 s` `doorWedge`) within `3.0 s` snuffs participating hand lanterns for `3.0 s`, triggers back-wall knock, then relights. |
| **Multi-step state & break re-deal** | Tasks 1–4 | Persist `step: 0..5` per player across disconnects; shattering a `breaks: true` prop ends the task and deals an unowned task. |
| **Extra `PLACES` aliases** | Tasks 1–5 | Add `vaseW`, `vaseE`, `slabW`, `slabE`, `boxW`, `boxE`, `lantern4`, `lantern19`, `lantern2` (or resolve `objects.json` IDs directly with `r: 1.8`). |

---

## Checked & Unsure

**Checked (by script):**
- Word count strictly `< 3,000` words.
- All referenced `stage.*` object IDs verified in `opera_stage/objects.json` and inside `REGIONS.stage.box`.
- All 27 EN/ZH step lines verified against `games/toomany/test-words.js` (`<= 130` chars, no `—`/`→`, matching `{holes}`, no conflicting duplicates).
- Disjoint hiding pools & carried props across Tasks 1–5; every task finishable alone.

**Unsure:**
1. **`doorWedge` solo fuse (`5.0 s`):** Crossing `5.24 m` at `2.1 m/s` takes `2.5 s`, leaving `2.5 s` margin plus the `3.0 s` window — comfortable on a phone, or should the fuse be `4.0 s` for tighter tension?
2. **Task 4 wall lantern height:** `stage.lantern4/19/2` hang at `z = 2.42 m` (inside `REGIONS.stage.box`), explained by the long-handled snuffer; if the walkable box later widens past `x = ±11.9`, waist-high `stoneLantern` props are easier to inspect up close.
3. **Snuffer breakability:** Keeping `snuffer` unbreakable (`breaks: false`) makes Task 4's sabotage distinct (relighting lanterns in the dark), unless uniform breakability across all four long tasks is simpler in `engine.js`.
