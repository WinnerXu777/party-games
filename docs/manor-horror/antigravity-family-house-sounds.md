# Sounds of the family house 内宅声景

Proposal by Antigravity, 25 December 2026. Fifty-two sounds across the five downstairs rooms, the servants' alley, the veranda, and the back yard. Checked against `living-quarters.md`, `one-too-many.md`, `games/toomany/src/sound.js`, and `games/toomany/src/score.js` on `origin/round-eleven-manor-horror`.

## Three best points

1. **90% pure Web Audio synthesis using `sound.js`:** Forty-seven of the 52 sounds run directly on existing `sound.js` generators (`step`, `creak`, `lid`, `scrape`, `rustle`, `bell`, `puff`, `flare`, `breath`, `knock`, `clap`, `shatter`, `wind`, `cric`, `drone`) or tiny 5-line additions — zero audio download bloat. Only 5 optional sounds suggest free CC0 recordings (none downloaded or added).
2. **Every sound has a matching sight for silent phones:** Many players play on silent, so every table pairs each sound with the exact simultaneous visual cue on screen (lantern dip, dust puff, moving bolt, trembling bell, shutter/curtain shift).
3. **Clean mix under "the ghost coming near":** Every room ambience connects to `sound.js`'s `thin(air)` and `mood()` bus so that when the ghost approaches within 7 m (`approach.js`), room beds duck to near-zero while racing clappers, climbing strings, and heartbeat take over.

## Ten sounds that matter most (`★`)

1. **`alley.outer_bolt`** — Outer wooden bolt sliding shut (defines the house's bolt mechanic).
2. **`alley.bolt_force`** — 10-second forced push breaking open a bolted door (crucial gameplay feedback).
3. **`servants.bell_single`** — Single bedroom bell trembling (live house-wide movement cue).
4. **`servants.bell_burst`** — All bells ringing then stopping for the extra bell (signature servants' shock).
5. **`master.bolt_slide`** — Three inside bolts clacking home (defines the old master's paranoia).
6. **`master.bolster_breath`** — Faint wheeze from the bolster on one phone only (fuels per-phone doubt).
7. **`living.stool_slide`** — Heavy stool scraping across timber (core living-room dread).
8. **`living.clock_chime`** — Unwound clock chiming once (anchors living room, optional loud shock).
9. **`child.rattle_beat`** — Crisp rattle-drum double-beat (unmistakable child-room signature).
10. **`lady.shrine_exhale`** — Wet exhale snuffing the shrine candle (signature lady-room shock).

*Legend:* `Dist` = max audible distance via `hear(at)`. `Phones` = `all` (server-synced) or `one` (local phone). `Source` = existing `sound.js` call, `new synth` (Web Audio), or `CC0 rec` (free CC0 recording, licence noted, not downloaded; each also has a synth fallback). Loud shocks (`loud` + wrong) switch off cleanly when `soft` is enabled.

---

## 1. Living room 大堂 (7 sounds)

| ID / Makes it | Kind | Sec | Loud | Dist | Phones | Seen at the same moment | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `living.amb`: draft & cold embers | ambient | loop | quiet | room | all | Standing lantern flames sway gently | `sound.js`: `wind` + low `drone` |
| ★ `living.stool_slide`: wooden stool moved | use | 0.6 | normal | 10 m | all | Stool slides on floor (`pose`) | `sound.js`: `scrape` |
| `living.bowl_clink`: bowl or chopsticks set | use | 0.3 | quiet | 5 m | all | Chopsticks lay flat or bowl lifts | `new synth` (two high sines) |
| `living.clock_door`: clock glass opened/stopped | use | 0.9 | normal | 8 m | all | Clock glass swings; pendulum halts | `sound.js`: `lid` + `clap` |
| `living.screen_move`: back screen or portrait | use | 0.8 | normal | 9 m | all | Screen slides / portrait shifts out | `sound.js`: `scrape` + `rustle` |
| `living.lantern_flame`: standing lantern lit/out | use | 0.5 | quiet | 6 m | all | Room light warms up or dims half | `sound.js`: `flare` / `puff` |
| ★ `living.clock_chime`: unwound clock strikes | wrong | 2.6 | loud | 18 m | all | Door snaps open, hands jerk 12:00, lamps dip | `CC0 rec` brass clock chime (Freesound CC0; fallback high `gong`) |

## 2. Old Master Shen's bedroom 老爷房 (7 sounds)

| ID / Makes it | Kind | Sec | Loud | Dist | Phones | Seen at the same moment | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `master.amb`: tight closed bedroom hush | ambient | loop | quiet | room | all | Night lamp casts small warm ring | `sound.js`: muted `wind` + `drone` |
| ★ `master.bolt_slide`: three inside bolts | use | 0.5 | normal | 9 m | all | Wooden bolt bars slide in sockets | `new synth` (wood slide + low `knock`) |
| `master.curtain`: canopy bed curtains | use | 0.8 | quiet | 6 m | all | Curtains draw along bed rail | `sound.js`: `rustle` |
| `master.drawer`: medicine chest drawer | use | 0.5 | quiet | 6 m | all | Drawer slides open on front face | `sound.js`: `lid` (short) |
| `master.wardrobe`: wardrobe leaf opens | use | 1.8 | normal | 10 m | all | Wardrobe doors swing outward | `sound.js`: `creak` |
| `master.lamp`: night lamp lit/snuffed | use | 0.4 | quiet | 5 m | all | Small bedside pool lights or dies | `sound.js`: `flare` / `puff` |
| ★ `master.bolster_breath`: bolster wheezes | wrong | 3.5 | quiet | 3 m | one | Robed bolster rises and falls 3 cm | `sound.js`: soft `breath` |

## 3. Youngest child's bedroom 小少爷房 (7 sounds)

| ID / Makes it | Kind | Sec | Loud | Dist | Phones | Seen at the same moment | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `child.amb`: still plaster room & faint creak | ambient | loop | quiet | room | all | Small shadows from rocking horse | `sound.js`: low `wind` |
| `child.chest_lid`: toy chest lid opened | use | 0.9 | normal | 8 m | all | Toy chest lid lifts on rear hinge | `sound.js`: `lid` |
| `child.puppet_box`: puppet box & cloth screen | use | 0.6 | quiet | 5 m | all | Box lid opens; puppet rods shift | `sound.js`: `rustle` + soft `lid` |
| `child.horse_rock`: rocking horse tilts | use | 1.6 | quiet | 6 m | one/all | Wooden horse tilts forward and back | `sound.js`: short `creak` |
| ★ `child.rattle_beat`: rattle drum spun | use | 0.4 | normal | 11 m | all | Drum spins on handle; beads blur | `CC0 rec` wooden pellet drum (CC0; fallback rapid `clap`) |
| `child.stool_move`: corner low stool shifted | use | 0.5 | quiet | 5 m | all | Low stool slides toward drawing wall | `sound.js`: short `scrape` |
| `child.chest_rattle`: beats inside shut chest | wrong | 0.8 | loud | 12 m | all | Closed toy chest lid jolts 6 cm and clacks | `sound.js`: muffled `clap` + `knock` |

## 4. Servants' room 下房 (7 sounds)

| ID / Makes it | Kind | Sec | Loud | Dist | Phones | Seen at the same moment | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `servants.amb`: damp brick & slow vat drip | ambient | loop | quiet | room | all | Faint ripple sheen on water vat | `sound.js`: `drone` + `new synth` drip |
| ★ `servants.bell_single`: one bedroom bell | use | 1.1 | normal | 9 m | all | Named room's brass bell trembles | `sound.js`: `bell` (single ring) |
| `servants.quilt_curtain`: quilt or mid curtain | use | 0.7 | quiet | 5 m | all | Quilt rolls up or curtain slides | `sound.js`: `rustle` |
| `servants.brick`: loose brick pulled out | use | 0.7 | normal | 7 m | all | Brick slides out leaving dark cavity | `sound.js`: low `scrape` |
| `servants.vat`: searching/dipping water vat | use | 0.8 | quiet | 6 m | all | Water surface ripples in lantern beam | `CC0 rec` crock water splash (CC0; fallback bandpass `hiss`) |
| `servants.stove_cup`: stove ash or cupboard | use | 0.6 | quiet | 6 m | all | Cupboard leaf opens / ash stirs | `sound.js`: `lid` + short `hiss` |
| ★ `servants.bell_burst`: all bells then extra | wrong | 3.2 | loud | 16 m | all | All bells swing hard, stop; extra swings on | `sound.js`: layered `bell` |

## 5. Lady's bedroom 太太房 (7 sounds)

| ID / Makes it | Kind | Sec | Loud | Dist | Phones | Seen at the same moment | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `lady.amb`: hushed camphor room | ambient | loop | quiet | room | all | Mirror cloth hangs still in dim light | `sound.js`: very low `wind` |
| `lady.keys`: key cupboard & brass keys | use | 0.6 | quiet | 7 m | all | Cupboard door opens; tags sway | `CC0 rec` small brass keys (CC0; fallback high sines) |
| `lady.jewel`: jewel box tiny drawer | use | 0.4 | quiet | 4 m | all | Small drawer slides out 12 cm | `sound.js`: short high `lid` |
| `lady.mirror_cloth`: mirror cloth lifted/set | use | 0.6 | quiet | 5 m | all | Cloth lifts revealing painted glass | `sound.js`: `rustle` |
| `lady.chest`: clothes chest lid | use | 1.2 | normal | 8 m | all | Heavy camphor lid swings open | `sound.js`: short `creak` |
| `lady.candle`: shrine candle lit/put out | use | 0.4 | quiet | 5 m | all | Warm shrine flame lights or fades | `sound.js`: `flare` / `puff` |
| ★ `lady.shrine_exhale`: sharp breath snuffs it | wrong | 1.3 | loud | 10 m | all | Shrine flame dies, lantern dips 1 s, drawer slides | `sound.js`: `puff` + close `breath` |

## 6. Servants' alley 备弄 (6 sounds)

| ID / Makes it | Kind | Sec | Loud | Dist | Phones | Seen at the same moment | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alley.amb`: narrow windowless draft | ambient | loop | quiet | alley | all | Niche lamps flicker gently | `sound.js`: narrow bandpass `wind` (wet 0.65) |
| ★ `alley.outer_bolt`: outer bolt latched shut | use | 0.4 | normal | 12 m | all | Outer bolt slides across door leaf | `new synth` (wood clack + `knock`) |
| ★ `alley.bolt_force`: 10 s forced push open | use | 0.9 | loud | 16 m | all | Door bursts inward, bolt pops free | `sound.js`: `knock` + `creak` + `X.crack` |
| `alley.step`: footsteps on alley stone | use | 0.15 | quiet | 10 m | all | Friend's lantern bobs down corridor | `sound.js`: `step(at, false)` (wet 0.6) |
| `alley.cord`: bell cord brushed/pulled | use | 0.5 | quiet | 7 m | all | Cord twitches on alley wall | `sound.js`: `rustle` + distant `bell` |
| `alley.bolt_test`: soft bolt try in empty alley | wrong | 1.2 | quiet | 8 m | one | Door leaf shivers 1 cm with nobody outside | `new synth` (soft wood rattle) |

## 7. Veranda 游廊 (5 sounds)

| ID / Makes it | Kind | Sec | Loud | Dist | Phones | Seen at the same moment | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `veranda.amb`: eaves wind & distant crickets | ambient | loop | quiet | veranda | all | Moonlight & shadows between pillars | `sound.js`: `wind` + soft `cric` |
| `veranda.step`: footsteps on timber boards | use | 0.15 | quiet | 9 m | all | Lantern light glides across pillars | `sound.js`: `step(at, true)` |
| `veranda.door`: front bedroom door opens | use | 1.5 | normal | 12 m | all | Front door leaf swings inward | `sound.js`: `creak` |
| `veranda.paper`: paper window torn/broken | use | 0.4 | normal | 10 m | all | Paper lattice shows dark jagged rip | `sound.js`: sharp `hiss` + soft `X.crack` |
| `veranda.cough`: dry cough echoed on stage | wrong | 1.4 | quiet | 10 m | one | Empty veranda; brief lantern sway | `CC0 rec` dry old cough (CC0; fallback filtered `breath`) |

## 8. Back yard 后院 (6 sounds)

| ID / Makes it | Kind | Sec | Loud | Dist | Phones | Seen at the same moment | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `yard.amb`: open night wind & crickets | ambient | loop | quiet | yard | all | Washing poles sway against dark sky | `sound.js`: `wind` + `cric` |
| `yard.step`: footsteps on yard stone/steps | use | 0.15 | quiet | 10 m | all | Paving slabs lit by moving lantern | `sound.js`: `step(at, false)` |
| `yard.stage_door`: stage ghost doors open | use | 2.0 | normal | 16 m | all | Blue stage doors swing open to steps | `sound.js`: heavy `creak` + `knock` |
| `yard.well`: peering/dropping into well | use | 1.5 | quiet | 8 m | all | Dark ripple gleams at well bottom | `new synth` (pitched drop + long wet reverb) |
| `yard.poles`: bamboo washing poles creak | use | 1.1 | quiet | 7 m | all | Bare poles tilt slightly in wind | `sound.js`: high soft `creak` |
| `yard.well_steps`: wet steps from empty well | wrong | 1.8 | quiet | 9 m | one | Dark wet prints appear beside rim | `sound.js`: `step(at, false)` + water drip |

---

## Optional free recordings (none downloaded or added)

Only 5 sounds gain real texture from recordings; every one has a working `sound.js` synth fallback so the game ships with zero external files if preferred. All recordings, if added later, must come from Freesound.org or Wikimedia Commons under **CC0 1.0 Public Domain** (or **CC-BY 4.0** with attribution written in `docs/manor-horror/LICENCES.md`), compressed to mono OGG/MP3 under 30 KB each:

1. `living.clock_chime` — single antique mantle-clock brass chime (CC0).
2. `child.rattle_beat` — wooden pellet drum double-tap (CC0).
3. `servants.vat` — water dip in ceramic crock (CC0).
4. `lady.keys` — small bunch of brass keys clinking (CC0).
5. `veranda.cough` — distant dry single cough (CC0).

## What I checked and what I am unsure of

**Checked:**
- **Total count:** 52 sounds (7+7+7+7+7+6+5+6), well under the 60-sound limit. Exactly 10 marked `★`.
- **Every area covered:** All 5 downstairs rooms plus alley, veranda, and back yard each have a table with ambient, object-use, and 1 wrong sound.
- **Every column filled:** Source object, kind, length (s), loudness (`quiet`/`normal`/`loud`), distance, `one`/`all`, visual pairing for silent phones, and code vs CC0 recording.
- **Objects & code verified:** Every object exists in `living-quarters.md`; every `sound.js`/`score.js` function name (`wind`, `drone`, `cric`, `step`, `creak`, `lid`, `scrape`, `rustle`, `bell`, `puff`, `flare`, `breath`, `knock`, `clap`, `gong`, `hiss`, `X.crack`) was verified against the live source files. No killer named, no bolts explained, no closing gong, no recordings downloaded, under 3,000 words.

**Unsure of:**
1. **Wall occlusion in `sound.js`:** `hear(at)` currently attenuates only by straight-line distance `d` and yaw (`Math.cos(a) < 0`), not walls. Inside the family house, bedrooms sit 5 m apart — a `normal` sound at 10 m will bleed cleanly through walls unless `hear()` adds a simple room-wall lowpass/gain factor when listener and source are in different rooms.
2. **Alley reverb bus:** `sound.js` currently builds a single shared 2.4 s `hall` convolver (`wet`). Increasing `reverb` send to `0.65` in the alley and well gives a convincing enclosed feel without creating a second convolver on mobile CPUs, but needs judging by ear on a real phone.
