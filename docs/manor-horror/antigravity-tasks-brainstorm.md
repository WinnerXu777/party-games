# One Too Many (多一个人) — Atomic Task System & Master Brainstorm Pool

> **Author:** Antigravity (for Claude & Caleb to review)
> **Target branch context:** `round-eleven-manor-horror` + 3D room branches (`ag/round-eleven-manor-look`, `ag/round-eleven-ancestral-hall`, `ag/round-eleven-counting-house`, `ag/round-eleven-rockery-grotto`, `ag/round-eleven-characters`)
> **Scope:** Pure design brainstorm — no code or engine changes. Assumes the full `docs/manor-horror/objects.md` interaction contract across all four connected manor regions (`stage`, `hall`, `counting`, `grotto`).

---

## 0. Design Philosophy & Guardrails

A horror party/escape game dies in two ways:
1. **Hand-crafted one-off puzzles only** → thrilling once, solved by memory on Night 2.
2. **Generic randomized fetch chores** → replayable on paper, but emotionally flat ("go click box B, then box D").

To make **One Too Many (多一个人)** both **deeply replayable** and **genuinely frightening like a real escape room**, every task should be built by **recombining atomic building blocks** across three pillars:

1. **Tactile World-State Hook** — grounded in real modelled objects and discrete states (`objects.md`: `leaf`, `whole`, `flame`, `place`, `pose`, `marks`, `on`, `needs`/`blocked_while`, `covers`/`hides`, `holds`, `spots`, `fits_a_person`, `blocks`).
2. **Horror Vulnerability** — performing the task forces you to give up safety: turning your back, holding still, staring without blinking, lowering your lantern (hands full), going into the dark, climbing into a coffin/wardrobe/loft, making loud noise that draws the ghost, or trusting a friend who might already be haunted.
3. **Haunted Counterplay & Forensic Trace** — every task gives a haunted player an interesting, *non-game-breaking* way to tamper with it, and every tamper leaves a physical, audible, or logical trace so attentive players can catch the traitor **without talking**.

### Hard Guardrails Respected Throughout
- **Silent-phone playable:** No voice chat or microphone required (talking in the same room enhances it, never gates it).
- **Discrete states only:** No free physics (throwing, rolling, falling). Everything runs through `use {id, action, to?}` and the server's compact state diff table (`objects.md`).
- **No fast-twitch reactions (< 1 s):** Synchronized windows stay generous (3–8 s) for phone latency.
- **Soft-scare compatible (`scares: "soft"`):** No puzzle depends on a loud jumpscare to communicate a clue.
- **Lore integrity (`setting.md` & `connected-manor.md`):**
  - Never name one fixed culprit for the midnight murder (all six suspects lied about different rooms).
  - No paper bride / ghost wedding (`冥婚` / `纸新娘`).
  - Do not spoil the core twist or ending of *Two Houses (`阴阳宅`)* (borrowing light mechanics is fine; never borrow its plot reveal).
  - Lean hard into the **Shen Manor (`沈府`)** motifs: the Nameless Stand-In (`无名替角`), the missing closing gong (`补锣`), the impossible seventh guest (`客七位` — 7th stool, 7th dark river lamp, 7th blank ledger, 7th left-fastened `左衽` gown, all six abacuses showing `7`).
- **Zero-softlock invariant (`test-tasks.js`):** If a haunted player breaks a prop, either a sibling prop/alternate path exists, a friend can rescue/unblock it, or the owner immediately receives a fresh replacement errand.

---

## 1. The Atomic Task Algebra (How Recombination Works)

Instead of hard-coding every task as a monolithic script, a task is a **composition of 5 orthogonal atomic layers** plus **modifiers**. Mixing and matching atoms from these layers turns ~20 small engine primitives into **hundreds of distinct nights**.

### Layer A — Discovery Atoms (How you find the target or clue)

| Code | Atom | Mechanic | Model Support Across the 4 Rooms |
| --- | --- | --- | --- |
| `D1` | **Direct Anchor** | Fixed iconic landmark shown on prompt/icon | `stage.drum`, `hall.coffin`, `counting.balance`, `grotto.goBoard`, etc. |
| `D2` | **Randomized Container (`holds`)** | Hidden inside any valid container big enough for the item; server withholds contents until opened | **130+ hiding places** across 4 rooms (`stage`: 31, `hall`: 20+, `counting`: 83, `grotto`: 16) |
| `D3` | **Layered Uncover (`on` / `needs` / `covers` / `blocked_while`)** | Must move/clear/shut Layer 1 before Layer 2 can be opened or searched | `stage.boxW` on `chestW`; `hall.cushion2 -> tileC`; `hall.redCloth -> name2`; `hall.portraitA -> niche`; `counting.counter_gate -> cash_drawer_1/2`; `counting.tally_board_4 -> wall_niche`; `counting.strongbox -> strongbox_floor`; `counting.loft_ladder -> loft_hatch`; `counting.cupboard -> cupboard_floor` |
| `D4` | **Odd-One-Out Anomaly** | Inspect a set of N identical-looking items to spot the 1 that differs tonight (wrong count, missing tag, burnt edge, won't stay lit, facing wrong way, hollow sound) | 6 `clerk_abacus_*`, 7 `gown_*`, 7 `hall.name#`, 46 `hall.tablet#_#`, 7 `grotto.riverLamp#`, 7 `grotto.stool#`, 5 `stage.front#`, 9 `cash_drawer_*`, 5 `loft_trunk_*` |
| `D5` | **Split-Information (Asymmetric Phones)** | Phone A sees the rule/pattern/coordinate; Phone B holds or stands near the physical object. Solved via friend-light, lantern pointing, marking, or meeting | Native to `One Too Many` (every phone already receives its own view) |
| `D6` | **Sensory Breadcrumb** | Follow an audible sound (knocking, chime echo, creak), visual trail (wet footprints, soot, clean dust ring), or flickering flame from Room A to Room B | `sound`, `marks`, `light`, `grotto.prints`, `wear` dust rings |

### Layer B — Physical Execution Atoms (World-state changes from `objects.md`)

| Code | Atom | State / Field Used | Notes |
| --- | --- | --- | --- |
| `E1` | **OPEN / SHUT** | `leaf: shut ↔ open` | Doors, lids, drawers, curtains, floor tiles, sliding tablet fronts, hatches |
| `E2` | **SEARCH** | `holds` | Close-up inspection inside/behind/under; reveals server-secret contents |
| `E3` | **LIFT / CARRY** | `place: home → seat 0..3` | Occupies hand — **cannot raise lantern** while carrying! |
| `E4` | **PLACE** | `place: seat → spot` | Put carried item onto a named `spot` (tables, altar, censer, balance, mirror stand, hooks) |
| `E5` | **MOVE / POSE** | `pose: 0 ↔ 1 ↔ 2...` | Slide screens, rotate mirrors/statues, move stools/benches, raise/lay `loft_ladder`, pull `boat`, shift abacus beads / balance / steelyard |
| `E6` | **LIGHT** | `flame: out → lit` | Candles, oil lamps, lanterns, incense sticks/coils, braziers, river lamps |
| `E7` | **EXTINGUISH** | `flame: lit → out` | Snuffing a cursed/extra flame, or darkening a lamp before opening its housing |
| `E8` | **STRIKE** | no state change + `loud` | Drums, gong, zither, wooden fish, bronze bell, stone chimes, gavel, door bell, knocking doors/coffin — **ghost hears it** |
| `E9` | **READ** | close-up text/pattern | Ledgers, tablets, slips, couplets, plaques, play script, fortune stick, visitors' book, blank tablet reflection |
| `E10` | **MARK** | `marks` on `faces_for_marks` | Paint, seal stamp, chalk/ink symbol, blood/handprint on walls, floors, screens, blank boards, masks, tablets |
| `E11` | **BREAK (Deliberate)** | `whole: whole → broken` | Clear cobwebs (`web#`), tear sealed paper windows, smash a cursed jar/vessel to retrieve what's inside |
| `E12` | **BAR / UNBAR** | `pose` + `blocks` + `needs` | `hall.doorBar`, `counting.front_door.bolt`, `counting.back_door.bolt`, `grotto.barWest/barNorth` — changes manor navigation & drafts! |

### Layer C — Vulnerability / Horror Posture Atoms (Body constraints)

| Code | Atom | Why It's Frightening |
| --- | --- | --- |
| `V1` | **RAISE** | Hold lantern high for N s — makes you a glowing beacon visible across rooms |
| `V2` | **STILL** | Stand completely motionless for N s while sounds/footsteps approach |
| `V3` | **BACK** | Turn your back on the target (or doorway) and refuse to look round |
| `V4` | **STARE** | Lock camera onto an eerie object (mask, portrait, screen, hatch, water) without looking away |
| `V5` | **DARK** | Extinguish your own lantern (or all nearby lanterns) to see/complete the step |
| `V6` | **HIDE_INSIDE** | Step into a `fits_a_person` space (`hall.coffin`, `hall.altarTable`, `counting.cupboard`, `stage.judge`, `stage.curtainW/E`, `stage.doorOut/In`) — restricted slit view, can be shut in! |
| `V7` | **SLOW_CARRY** | Walk slowly without sprinting while carrying a live flame, brimming water bowl, or fragile porcelain — running extinguishes/spills/cracks it |

### Layer D — Escape-Room Logic Atoms (Deduction & Puzzle Structures)

| Code | Atom | Mental Challenge |
| --- | --- | --- |
| `L1` | **MATCH_PAIR** | Reunite two complementary objects (`tally_half_1 + tally_half_2`, key + lock, mallet + chime/bell, seal + paste + paper, missing book + shelf gap) |
| `L2` | **SEQUENCE** | Perform N actions in a deduced order (low-to-high chimes, chronological tablets, east-to-west candles, instrument call-and-response) |
| `L3` | **COUNT_BALANCE** | Adjust numbers/weights/counts (`abacus` beads, `balance` brass weights + ingots, `steelyard`, offering counts, removing the "7th" excess object) |
| `L4` | **SYMMETRY_MIRROR** | Make left match right, restore a disturbed layout, or angle a mirror + lantern to read an inverted reflection |
| `L5` | **RULE_FILTER** | Read a 1-line house rule (couplet, ledger margin, play script, fortune stick) that eliminates decoys and identifies the 1 safe target |
| `L6` | **CIRCUIT_ISOLATION** | Configure doors, bolts, counter gate, or loft ladder across space to stop a draft, redirect light, or block/funnel the ghost |

### Layer E — Social Coupling Atoms (Multiplayer Dependency Without Voice)

| Code | Atom | How Players Need Each Other |
| --- | --- | --- |
| `S1` | **Friend-Light Reveal** | Only a *friend's* lantern reveals the hidden sign, glowing chime, wet writing, or true tablet slip |
| `S2` | **Guard & Doer** | Doer is blind, immobilized (`V2/V3/V4/V6`), hands-full (`E3/V7`), or upstairs (`loft_ladder`); Guard watches the ghost, keeps the door/ladder clear, or holds light |
| `S3` | **Relay / Handoff** | Player A extracts/lights/reads in Room 1 and hands off (or places at a `spot` near a gate) for Player B in Room 2 |
| `S4` | **Synchronized Window** | Two actions within a 3–8 s window across opposite sides of a room or across a wall (`出将`/`入相`, `drum` ↔ `chimes`, twin candles/bolts) |
| `S5` | **Asymmetric Split-Clue** | Player A's phone sees *what* (pattern/code/safe tile); Player B stands where it must be acted on; communicated non-verbally via peepholes, window light, knocks, marks, or lantern-pointing |
| `S6` | **Group Roll Call** | All 2–4 players occupy simultaneous stations (kneeling cushions, back-row seats, four corners + censer, four-room acoustic ring) — directly exposes the Stand-In or a sneaking haunted player |

### Layer F — Replay Modifiers (The "Spice" Multiplier)

| Code | Modifier | Effect on Gameplay |
| --- | --- | --- |
| `M1` | **Draft / Darkness** | Room lamps die or draft forces lantern-off during the step |
| `M2` | **Ghost-Magnet** | Loud step pulls the ghost toward this room (creaking gate cue) |
| `M3` | **Fragile / Breakable** | Prop can be silently shattered by the haunted player (`whole → broken`) |
| `M4` | **Time-Decay** | Wax melts, wet ink dries, chime echo fades, or door bolt slips after N s |
| `M5` | **Blocked Prerequisite** | Randomizes an extra `on`/`needs`/`covers` layer (e.g., a box sits on the chest, a cushion covers the tile, the counter gate blocks the drawer) |
| `M6` | **7-vs-6 Paranoia Twist** | Looks ordinary until completion reveals an impossible extra (a 7th stool/lamp/name/handprint inside the lid) |
| `M7` | **Cross-Room Stretch** | Splits Discovery and Execution across two different rooms of the manor ring |

---

## 2. Tier 1 — Quick Errands & Micro-Rituals (Easy · 10–25 s · 1–2 Atoms)

> **Role in pacing:** Fast, punchy, immediately readable from one icon + one line. Ideal for Night 1, solo-with-friend-light runs, warming up tension, and instant replacement errands when a haunted player breaks something.
> **Count:** **32 concrete tasks** (8 per room).

### Opera Stage & Courtyard (`stage`)

| ID | Task (EN / ZH) | Objects (`stage.*`) | Atomic Formula | How It Plays & Horror Beat | Replay Variation & Haunted Hook |
| --- | --- | --- | --- | --- | --- |
| **T1-S1** | **Tea for the Empty Row** (`死席敬茶`) | `front1–5`, `front#.cup#`, `front#.teapot#` | `D1 + E4/V2 + S1` | Find the front-row table whose cup is turned upside down under a friend's lantern; right the cup (`pose`) and stand motionless (`V2`) for 5 s while the dead row faces you. | Table (1–5) & cup randomize. **Haunted:** shatter the cup (`M3`, loud china crack, shards on table). |
| **T1-S2** | **The Judge's Gavel** (`惊堂木`) | `judge.gavel`, `judge` | `D1 + E8(×3) + V4 + M2` | Stand behind the judge's table, stare at the empty courtyard (`V4`), and strike `judge.gavel` 3 times. Every strike draws the ghost closer. | Strike count (2–4) varies. **Haunted:** lift & hide `judge.gavel` in a nearby chest (`D2` reloc — clean dust rectangle left on table). |
| **T1-S3** | **Back to the Empty Robes** (`背对戏服`) | `robeW1–6`, `robeE1–6` | `D4 + V3 + S1` | Spot the one hanging opera robe whose sleeve is swaying (or marked in friend-light); turn your back on the rack (`V3`) for 6 s without looking round as cloth rustles behind you. | Wing (W/E) & robe (1–6) vary. **Haunted:** paint a false sign on another robe (`wet paint`). |
| **T1-S4** | **Under the Loose Slab** (`掀石板`) | `slabW`, `slabE` | `D2 + E1 + E2 + V5` | Lift one of the two loose courtyard stone slabs (`open`) and search the hollow (`search`) with your lantern dimmed (`V5`) so the mark inside glows faintly. | Slab W/E & hidden item randomize. **Haunted:** break hidden item inside before opening (`dull thud`, blood on lantern). |
| **T1-S5** | **Sound the Night Watch** (`打更报时`) | `drum`, `smallDrum`, `cymbal1–2` | `D1 + E8 + M2` | Beat the assigned percussion instrument (`drum` ×3, `smallDrum` ×5, or `cymbal` ×2) at steady tempo while a friend lights the sign on the frame. | Instrument & beat count vary. **Haunted:** call the ghost simultaneously to ambush the drummer. |
| **T1-S6** | **Light the Dead Row's Candle** (`点前排烛`) | `front3.candle1`, `judge.candleW/E`, `stoneLantern1–6` | `D4 + E6 + V1` | Find the one unlit candle or stone lantern whose wick smokes under friend-light; light it (`E6`) and hold your lantern high (`V1`) until the flame steadies. | Random target among 34 light sources. **Haunted:** extinguish it right after (`smoke drifts toward culprit`). |
| **T1-S7** | **Inspect the Blue Vase** (`探青花瓶`) | `vaseW`, `vaseE` | `D2 + E2 + V2 + M3` | Peer into the mouth of `vaseW` or `vaseE` (`search`) and stay completely still (`V2`) while listening to breathing inside the porcelain. | Vase W/E randomizes. **Haunted:** shatter the vase (`M3`, china shards + loud sound). |
| **T1-S8** | **Read the Couplet in the Dark** (`暗读楹联`) | `coupletW`, `coupletE`, `plaque` | `D1 + V5 + E9 + S1` | Stand before the target couplet or stage plaque; extinguish your own lantern (`V5`) while a friend lights it from an angle (`S1`) so the faded character can be read (`E9`). | Left/right couplet or plaque; character changes nightly. **Haunted:** blow out the friend's lantern mid-read. |

### Ancestral Hall (`hall`)

| ID | Task (EN / ZH) | Objects (`hall.*`) | Atomic Formula | How It Plays & Horror Beat | Replay Variation & Haunted Hook |
| --- | --- | --- | --- | --- | --- |
| **T1-H1** | **Kneel With Your Back to the Door** (`蒲团跪拜`) | `cushion1–3` | `D1 + V3 + V2` | Stand/kneel on the designated cushion (`cushion1–3`) facing the 46 ancestor tablets with your back to the open hall doors (`V3`) and hold still (`V2`) for 6 s. | Cushion (1–3) varies. **Haunted:** move the cushion aside or bar `doorBar` behind them. |
| **T1-H2** | **The Stubborn White Candle** (`不亮的白烛`) | `candleW`, `candleE`, `candleStub` | `D4 + E6 + V2 + M3` | Light the white candle that keeps sputtering out, then stay beside it (`V2`) shielding it for 5 s until the flame stops shivering. | Which candle (W/E/stub) varies. **Haunted:** snap the candle (`M3` — fallback: use `candleStub`). |
| **T1-H3** | **Three Knocks on the Wooden Fish** (`敲木鱼`) | `woodenFish`, `fishMallet` | `D1 + E8(×3) + M2` | Strike `hall.woodenFish` 3 times cleanly. The dull hollow *tok-tok-tok* echoes into the side lane and summons the ghost. | Count (3–5) varies. **Haunted:** lift `fishMallet` and stash it in a drawer (`L1` mini-search triggered). |
| **T1-H4** | **Turn Away From the Paper Child** (`莫看纸童`) | `paperBoy`, `paperGirl` | `D4 + V3 + M6` | Spot which paper servant's head is turned the wrong way (`pose`). Turn your back (`V3`) and wait without moving until you hear crisp paper turn back behind you. | Boy vs. Girl randomizes. **Haunted:** rotate the *other* paper child to confuse which one was haunted. |
| **T1-H5** | **Clear the Cobwebs** (`拂蛛网`) | `web1–20` | `D2 + E11 + E2` | Break (`E11`) the specific cluster of cobwebs veiling a hidden wall mark or niche (revealed by friend-light), then inspect behind it (`E2`). | Any 1–3 of 20 cobwebs chosen nightly. **Haunted:** wipe the revealed mark (`wet footprints`). |
| **T1-H6** | **Strike the Bronze Bowl Bell** (`撞铜磬`) | `bell`, `bellStriker` | `D1 + E8 + V2 + M2` | Strike `hall.bell` once and stand utterly motionless (`V2`) until its long bronze ring dies completely (7 s) — moving early resets it. | Duration varies (5–8 s). **Haunted:** hide `bellStriker` inside `censer` or `coffin`. |
| **T1-H7** | **Open the Empty Coffin** (`开空寿材`) | `coffin`, `coffinPillow` | `D1 + E1 + V4 + M6` | Push open `hall.coffin` lid (`E1`) and stare straight down (`V4`) at the empty interior and `coffinPillow` — it is empty, though it shouldn't be, and something scratches under the wood. | Hidden mark under `coffinPillow` changes nightly. **Haunted:** slam the lid shut while a player peeks in. |
| **T1-H8** | **Check the Dead's Rice Bowl** (`探倒头饭`) | `riceBowl`, `dishBuns`, `dishOranges` | `D4 + E2 + V4 + M3` | Inspect the offering bowl (`riceBowl` or buns/oranges) under friend-light to count the vertical incense/mark hidden in the rice without blinking away (`V4`). | Which offering dish varies. **Haunted:** shatter `riceBowl` (`M3`, ceramic shards). |

### Counting House (`counting`)

| ID | Task (EN / ZH) | Objects (`counting.*`) | Atomic Formula | How It Plays & Horror Beat | Replay Variation & Haunted Hook |
| --- | --- | --- | --- | --- | --- |
| **T1-C1** | **Check the Seventh Gown** (`探第七件长衫`) | `gown_7`, `gown_tag_7` | `D4 + E2 + E9 + M6` | Inspect `gown_7` (the one fastened left-over-right `左衽` with a blank tag); search its sleeve (`E2`) and read the faint tag under friend-light (`S1`). | Which of `gown_1–7` hides the slip randomizes (`gown_7` is often the decoy!). **Haunted:** lift & swap `gown_tag_7` with another gown's tag. |
| **T1-C2** | **Rake the Smoking Brazier** (`翻火盆残页`) | `brazier`, burnt pages | `D1 + E2 + E9` | Search the ash of `counting.brazier` (`E2`) to pull out the one unburnt ledger page (`page the fire did not reach`) and read its line (`E9`). | Which line is unburnt changes nightly. **Haunted:** light `brazier` (`E6`) to char it or leave ash on their own lantern. |
| **T1-C3** | **Pull the Loose Counter Bar** (`抽松动栅栏`) | `loose_bar_1`, `loose_bar_2` | `D4 + E5 + E2` | Test the counter rails to find the loose wooden bar (`loose_bar_1/2`), pull it out (`E5`), and search the hollow mortise behind it. | Bar 1 vs. 2 varies. **Haunted:** strike the bar loudly (`M2`) to call the ghost into the Counting House. |
| **T1-C4** | **Look Up Through the Hatch** (`窥阁楼活门`) | `loft_hatch`, `loft_ladder` | `D1 + E1 + V4` | Open `counting.loft_hatch` from the top of the ladder (or beneath) and stare into the pitch-black loft (`V4`) for 5 s while footprints shift above you. | Mark on hatch underside changes nightly. **Haunted:** lay `loft_ladder` flat along the wall (`E5`) while friend is looking! |
| **T1-C5** | **Ring the Shop Bell** (`摇门铃`) | `door_bell` | `D1 + E8 + V3 + M2` | Strike `counting.door_bell` over the doorway, then turn your back on the open door (`V3`) for 5 s as if welcoming a customer who isn't there. | Strike count (1–3) varies. **Haunted:** lift `door_bell` off its hook and stash it in a cash drawer. |
| **T1-C6** | **Search the Shoes at the Hatch** (`查梯口布鞋`) | `shoe_*` (14 shoes) | `D2 + E2` | Search the mismatched pair of cloth shoes sitting by the loft hatch (or under the gowns) to find the folded slip stuffed into the toe. | Any of the 14 shoes chosen nightly. **Haunted:** move one shoe to a different gown (`footprints` clue). |
| **T1-C7** | **Tear the Sealed Paper Window** (`捅破纸窗`) | `paper_window_*` (7 windows) | `D4 + E11 + V4` | Find the one paper window with a shadow pressed against it from outside (`D4`), tear its paper (`E11`), and stare out into the empty lane (`V4`) — nobody is there. | Window 1–7 randomizes. **Haunted:** tear a decoy window loudly (`paper tear` heard 10 m away). |
| **T1-C8** | **Lift the Water Vat Lid** (`揭后院水缸`) | `water_vat` | `D1 + E1 + V4 + S1` | In the dark back yard, swing off the wooden lid of `counting.water_vat` (`E1`) and stare into the black water (`V4`) under a friend's lantern (`S1`) to read the submerged character. | Character & water reflection vary. **Haunted:** bolt `back_door` behind the player in the yard! |

### Rockery Grotto (`grotto`)

| ID | Task (EN / ZH) | Objects (`grotto.*`) | Atomic Formula | How It Plays & Horror Beat | Replay Variation & Haunted Hook |
| --- | --- | --- | --- | --- | --- |
| **T1-G1** | **Listen at the Rain Jar** (`俯听水缸`) | `jar` | `D1 + E1 + V2 + M3` | Lift the lid of `grotto.jar` by the path and hold utterly still (`V2`) listening to water drip inside — sounds like whispers. | Inside clue/mark varies. **Haunted:** shatter `grotto.jar` (`M3`, 8 pieces, loud crash across grotto). |
| **T1-G2** | **Light the Dark River Lamp** (`点第七盏河灯`) | `riverLamp7`, `riverLamp1–6` | `D4 + E6 + V1` | Among the seven river lamps at the landing, find the one that refuses to stay lit (`riverLamp7`), ignite it (`E6`), and raise your lantern (`V1`) as the pond ripples. | Which lamp #1–7 is dark randomizes nightly. **Haunted:** snuff a lit river lamp to create two dark lamps. |
| **T1-G3** | **Lift the Loose Paving Stone** (`撬青石板`) | `paving1–4` | `D2 + E1 + E2` | Test the four loose paving stones along the damp path, pry open the right one (`E1`), and search the muddy hollow underneath (`E2`). | Paving 1–4 randomizes. **Haunted:** break the hidden prop inside (`M3`). |
| **T1-G4** | **Part the Hanging Ivy** (`拨藤帘`) | `ivyCourt`, `ivyCleft` | `D2 + E1 + E2 + V2` | Pull open the thick hanging ivy curtain (`ivyCourt` or `ivyCleft`) and search the dark rock pocket behind it while standing still (`V2`). | Forecourt vs. Cleft randomizes. **Haunted:** paint a false sign on the rock behind the other ivy. |
| **T1-G5** | **Roll Aside the Hollow Stone** (`移松石`) | `stoneMouth`, `stoneGallery`, `stoneCave` | `D2 + E5 + E2` | Shift one of the three loose boulders covering deep rock hollows (`E5`) and reach inside (`E2`) — the hollow is deep enough for a head. | Which of the 3 hollows randomizes. **Haunted:** secretly break hidden mirror/mask inside (`M3`). |
| **T1-G6** | **Check Under the Boat Seat** (`掀船板`) | `boatSeat`, `hat`, `boat` | `D2 + E1 + E2 + S1` | Step to the landing, lift the bamboo hat (`hat`) or open `boatSeat` (`E1`), and search the bilge under a friend's lantern (`S1`). | Item under seat vs. under hat randomizes. **Haunted:** push `grotto.boat` pose further out (`E5`, requires `grotto.pole` to pull back!). |
| **T1-G7** | **Read the Name Stone** (`读留音石`) | `name`, `tablet` | `D1 + E9 + V5 + S1` | Stand under `留音石` at the cave mouth (or before `无字碑` at the fork); dim your own lantern (`V5`) while a friend lights the inscription from the side (`S1`). | Which character glows changes nightly. **Haunted:** extinguish friend's lantern from behind. |
| **T1-G8** | **Stand by the Seventh Stool** (`守第七石凳`) | `stool7`, `water` | `D1 + V3 + V2 + M6` | Stand beside the solitary seventh stone stool set apart at the pond's edge (`stool7`), turn your back on the black water (`V3`), and hold still (`V2`) for 6 s while ripples lap behind you. | Stool orientation changes; footsteps appear on the water edge. **Haunted:** move `stool7` out of place (`E5`). |

---

## 3. Tier 2 — Layered, Carry & Light Co-op Tasks (Medium · 25–50 s · 2–3 Atoms)

> **Role in pacing:** Introduces real escape-room texture — uncovering `needs`/`covers`/`blocked_while` layers, carrying props with lowered lanterns (`E3/V7`), reading a clue before acting (`E9 + L5`), and tight 2-player coordination (`S1/S2/S4`).
> **Count:** **32 concrete tasks** (8 per room).

### Opera Stage & Courtyard (`stage`)

| ID | Task (EN / ZH) | Objects (`stage.*`) | Atomic Formula | How It Plays & Horror Beat | Replay Variation & Haunted Hook |
| --- | --- | --- | --- | --- | --- |
| **T2-S1** | **Unstack the Costume Chest** (`移箱开匣`) | `boxW/E`, `chestW/E`, `spots` | `D3 + E3 + E4 + E1 + E2 + M3` | A small costume box sits `on` the chest lid (`needs`). Lift `boxW/E` onto a nearby stool/table spot first, then open `chestW/E`, search for the hidden mirror/mask, and hold your lantern up (`V1`) or stare (`V4`). | Chest W/E & target prop randomize. **Haunted:** break the hidden prop inside before the lid is cleared (`dull thud`, blood on lantern). |
| **T2-S2** | **Seal the Midnight Petition** (`签押状纸`) | `judge.seal`, `judge.paper`, `judge.brushes`, `judge.gavel` | `D1 + E1 + E9 + E10 + E8` | Open `judge.seal` box (`E1`), read the missing name on `judge.paper` under friend-light (`S1`), stamp/mark the petition (`E10`), then strike `judge.gavel` once (`E8`) to close the case. | Petition text & required seal spot vary. **Haunted:** lift `judge.seal` and hide it behind a screen (`clean dust spot` on judge's desk). |
| **T2-S3** | **Swap the Command Flags** (`换令旗`) | `flagsW.flag1–4`, `flagsE.flag1–4` | `D4 + E3 + E4 + V7` | Friend-light reveals one command flag on the West rack whose tassel is singed/bloodied; lift it (`E3`, hands full!), cross the dark stage deck slowly, and swap it into the matching slot on the East rack (`E4`). | Wing & flag #1–4 randomize. **Haunted:** pull a second flag out of the East rack to scramble slot alignment. |
| **T2-S4** | **Reset the Dead's Tea Service** (`归位茶盏`) | `front1–5`, `table1–4`, `cup#`, `plate#`, `teapot#`, `cake#` | `D4 + L4 + E3 + E4 + M3` | One back-row tea table has an extra cup/plate that belongs to a gap on the front dead-row table (`L4`). Carry the fragile china across (`V7`) and place it on the exact `spot` without waking the front row. | Source/destination tables & dish type vary. **Haunted:** shatter the cup in hand or on the table (`M3`, loud china crack). |
| **T2-S5** | **The Ghost Doors Together** (`同过鬼门道`) | `doorOut` (`出将`), `doorIn` (`入相`) | `D1 + S4 + E1 + V5` | Two players stand at `doorOut` and `doorIn` and open/step through within 3 seconds (`S4`). As both doors swing open, **both lanterns snuff out (`V5`)** — they must find each other in the dark backstage to relight! | Door order (simultaneous vs. 2-second stagger) varies. **Haunted:** delay opening on purpose so only the friend's lantern dies. |
| **T2-S6** | **String & Drum Answer** (`丝竹应鼓`) | `zither`, `lute`, `fiddle`, `drum` | `D5 + S4 + L2 + E8 + M2` | Player A reads a 3-note sequence on `coupletW` and plays `drum`/`smallDrum`; within 4 s of each beat, Player B answers on the matching string instrument (`zither`, `lute`, or `fiddle`) across the stage deck while the ghost stalks the center. | Sequence & instrument pair randomize. **Haunted:** break a string on `zither` (`M3` — fallback: switch to `lute`/`fiddle`). |
| **T2-S7** | **Shift the Painted Screen** (`移屏见字`) | `screen1–6`, `judge` | `D3 + E5 + E2 + V4 + S1` | Slide aside the designated painted screen (`pose`), peer into the narrow dark behind it (`E2`), and lock your gaze (`V4`) on the painted face/character revealed only by a friend's raised lantern (`S1`). | Screen #1–6 randomizes; one screen hides a corner the ghost can spawn in! **Haunted:** push the screen shut while a friend searches behind it. |
| **T2-S8** | **Extinguish the Odd Lanterns** (`灭单数灯`) | `lantern1–20`, `palaceLantern1–4` | `D4 + L3 + E7 + M1` | Four courtyard lanterns glow a sickly pale tint (or burn when they should be out); extinguish only the marked ones (`E7`) in east-to-west order (`L2`), plunging the yard deeper into darkness (`M1`) with each snuff. | Subset of 3–4 lanterns & order vary. **Haunted:** relight one extinguished lantern quietly behind the team. |

### Ancestral Hall (`hall`)

| ID | Task (EN / ZH) | Objects (`hall.*`) | Atomic Formula | How It Plays & Horror Beat | Replay Variation & Haunted Hook |
| --- | --- | --- | --- | --- | --- |
| **T2-H1** | **The Name Under the Red Cloth** (`揭红布看内函`) | `redCloth`, `name2` (or `name1–7`) | `D3 + E1(×2) + E9 + S1 + M3` | Pull off `hall.redCloth` (`covers`), then slide up the front cover of the tablet (`E1`). Only a friend's raised lantern (`S1`) makes the hidden true name inside legible (`E9`). | Which of 7 sliding tablets holds the red cloth / target slip randomizes. **Haunted:** burn the slip (`M3`, soot smell + ash on lantern). |
| **T2-H2** | **Under the Kneeling Cushion** (`掀蒲团撬砖`) | `cushion2`, `tileC` (or `tileA–F`) | `D3 + E5 + E1 + E2 + S2` | Move `hall.cushion2` aside (`covers`) to expose `hall.tileC`, pry open the loose floor tile (`E1`), and search the sub-floor hollow (`E2`) while a friend watches the open main doors (`S2`). | Cushion + tile pair randomizes. **Haunted:** slide the cushion back over after tampering, or break the hidden object inside (`M3`). |
| **T2-H3** | **Cast the Moon Blocks** (`掷筊问祖`) | `moonBlock1`, `moonBlock2`, `offeringTable` | `D1 + E3 + E8/E5 + L1 + M2` | Lift both `moonBlock1–2` and cast them (`pose` randomized by server seed) until they land one flat + one curved (`圣杯`). Each failed cast clacks loudly (`M2`) and draws the ghost closer! | Max safe attempts before ghost arrives varies. **Haunted:** hide one moon block under `altarClothW/E` (`L1` search needed first). |
| **T2-H4** | **Carry the Lit Incense** (`敬香入炉`) | `brazier`, `incense1–3`, `censer` | `D1 + E3 + E6 + V7 + E4 + M3` | Lift an unlit `incense#`, ignite it at `hall.brazier` (`E6`), walk slowly (`V7` — running snaps or snuffs it!) to the altar, and plant it in the designated empty `spot` of `hall.censer` (`E4`). | Which of 3 `censer` spots & incense count vary. **Haunted:** snap the incense stick (`M3` — 3 sticks exist as fallback). |
| **T2-H5** | **Behind the Ancestor's Eyes** (`移画像探龛`) | `portraitA`, `portraitB`, `portraitC` | `D3/D4 + E1 + E2 + S2 + M3` | Identify which ancestor portrait's eyes follow your lantern (`D4`), swing it open (`E1`) to uncover the wall niche (`holds`), and search it while a friend watches your back (`S2`). | Portrait A/B/C & niche contents vary. **Haunted:** slash the portrait (`M3`, torn canvas state). |
| **T2-H6** | **Draw & Match the Fortune Stick** (`摇签寻牌`) | `fortuneCup`, `fortuneStick`, `tablet#_#` | `D1 + E8 + E9 + L5 + D4` | Shake `hall.fortuneCup` (`E8`, loud rattle!), read the cryptic generation/direction clue on `hall.fortuneStick` (`E9`), then locate the matching ancestor tablet among the 46 `tablet#_#` and touch/mark it (`L5`). | Stick text & target tablet randomize across all 46 tablets! **Haunted:** swap the target tablet with its neighbor (`dust mark` on shrine). |
| **T2-H7** | **Take the Paper Child's Banner** (`夺引魂幡`) | `paperBoy`, `paperGirl`, `paperBoyBanner`, `paperGirlBanner`, `offeringTable` | `D3 + E3 + V3 + E4 + M6` | Lift the `spiritBanner` (`on` `paperBoy.body` or `paperGirl.body`) or `paperBoyHat` (`on` head) **without letting its face enter the center of your view** (`V3/V4` inverted!), read it (`E9`), and lay it on `offeringTable` (`E4`). | Boy vs. Girl, banner vs. cap randomizes. **Haunted:** rotate the paper child to face the player mid-reach! |
| **T2-H8** | **Through the Board-Screen Flap** (`探暗门白绫`) | `screenFlap`, `sash`, `stool`, `curtainW/E` | `D3 + E5 + E1 + E2` | Pull `hall.stool` into place (`E5`) or part `curtainW/E`, open the hidden `screenFlap` (`E1`), and inspect the rear passage alcove (`E2`) beneath the hanging white silk `hall.sash`. | Flap vs. `panelW/E` vs. `brickE/N` randomizes. **Haunted:** hide behind `curtainW/E` and blow out the searcher's lantern. |

### Counting House (`counting`)

| ID | Task (EN / ZH) | Objects (`counting.*`) | Atomic Formula | How It Plays & Horror Beat | Replay Variation & Haunted Hook |
| --- | --- | --- | --- | --- | --- |
| **T2-C1** | **Shut the Gate to Open the Drawer** (`关栅开屉`) | `counter_gate`, `cash_drawer_1–2`, `counter_cupboard_1–2` | `D3 + E1(shut) + E1(open) + E2` | The two west cash drawers and cupboards are `blocked_while` `counter_gate` stands open! Shut `counter_gate` first (trapping yourself behind the counter!), then pull open the drawer and search it. | Drawer 1–9 / cupboard 1–8 randomizes. **Haunted:** swing `counter_gate` back open or bolt `front_door` while friend is behind the counter. |
| **T2-C2** | **Reunite the Wooden Tally** (`合对牌`) | `tally_half_1`, `tally_half_2`, `head_desk`, `key_board` | `D2 + L1 + E3 + S5` | `tally_half_1` lies in a desk drawer while `tally_half_2` hangs on `key_board` (or hides in a trunk). Two players each lift one half (`E3`) and stand face-to-face (or lay both on `head_desk`) to read the unified character. | Hiding places of both halves randomize across 83 containers. **Haunted:** carry one half off and hide it in a shoe/jar (`dust ring`). |
| **T2-C3** | **Behind the Fourth Tally Board** (`移水牌探壁龛`) | `tally_board_1–7`, `wall_niche` | `D3/D4 + E5 + E2 + E9` | Inspect the 7 blank tally boards on the wall; move the middle one (`tally_board_4`, which `hides` `wall_niche`) aside (`E5`) and search the brick cavity (`E2`) for the hidden slip. | Which board hides the clue or bears wet ink varies. **Haunted:** paint a false mark on board #3 or #5 (`wet paint`). |
| **T2-C4** | **Unlock the Strongbox & False Bottom** (`开银柜夹层`) | `key_1–6`, `key_board`, `strongbox_lock`, `strongbox`, `strongbox_floor`, `strongbox_note` | `D3 + L1 + E3 + E1(×3) + E2` | Pick the matching brass key (`key_1–6`) from `key_board` (identified via `head_ledger` or friend-light), unlock `strongbox_lock`, lift `strongbox` lid, then pry up the hidden `strongbox_floor` false bottom to read `strongbox_note` (`欠条`). | Which key #1–6 matches & whether note is on top or false bottom vary. **Haunted:** hide the matching key inside `brazier` or `water_vat`. |
| **T2-C5** | **Weigh the Ghost's Silver** (`天平称银`) | `balance`, `brass_weight_1–5`, `strongbox_silver_*`, `head_ledger` | `D1 + E9 + L3 + E3 + E4 + E5` | Read the recorded silver amount on `head_ledger` (`E9`), lift the right combination of 5 `brass_weight_*` and `silver_ingot` onto `counting.balance` (`E4`) until the beam settles level (`pose`). | Target weight (sum of 2–3 weights) randomizes every night. **Haunted:** swap one weight off the pan (`metal clink`). |
| **T2-C6** | **Correct the Seven-Bead Abacuses** (`拨六算盘`) | `clerk_abacus_1–6` | `D4 + L3 + E5 + M3` | All six clerk abacuses stubbornly read `7`. Slide one bead on the designated abacus (`E5`) — and all other un-broken abacuses must be corrected to match the true count (e.g., `6` or player count `N`) before the bell chimes. | Target digit & starting abacus vary. **Haunted:** shatter one abacus (`M3`, beads scatter on desk) or flip a bead back to `7`. |
| **T2-C7** | **Inside the Tallied Cupboard** (`入柜掀底板`) | `cupboard`, `cupboard_floor` | `D3 + V6 + E1(×2) + E2 + S2` | Step inside the tall clothes cupboard (`fits_a_person`, scratched with `正` tallies inside!), crouch/open `cupboard_floor` (`E1`), and search underneath while a friend keeps the outer cupboard doors from closing (`S2`). | Tally count inside hints at another room's code! **Haunted:** shut the cupboard doors on the player inside (`frantic knocking` clues everyone!). |
| **T2-C8** | **Set the Grain Steelyard** (`定大秤秤砣`) | `steelyard`, `coin_string_*`, `warning_board` | `D1 + E9 + L3 + E5` | Read the conversion line on `warning_board` or `visitor_book`, hang the right number of `coin_string_*` (strings of 100 coins), and slide `steelyard.weight` (`pose`) to the matching notch. | Notch target (pose 0–3) varies nightly. **Haunted:** knock a coin string to the floor (`loud metallic rattle`, calls ghost). |

### Rockery Grotto (`grotto`)

| ID | Task (EN / ZH) | Objects (`grotto.*`) | Atomic Formula | How It Plays & Horror Beat | Replay Variation & Haunted Hook |
| --- | --- | --- | --- | --- | --- |
| **T2-G1** | **The Lit Stone Chimes** (`击编磬`) | `chime1–5`, `mallet`, `lampChimes` | `D1 + S1 + L2 + E8 + M2` | Stand at the chime frame with a friend's lantern (`S1`) revealing which 3 of the 5 `grotto.chime1–5` glow; lift `grotto.mallet` and strike only those chimes from low pitch to high (`L2`, loud resonance `M2`). | Subset of 3–4 chimes & low→high vs. high→low vary. **Haunted:** hide `grotto.mallet` under a leaf pile (`leaves1–3`) or extinguish `lampChimes`. |
| **T2-G2** | **Paint the Unpainted Mask** (`画素面`) | `makeupBox`, `brush`, `trayRouge`, `trayPowder`, `trayInk`, `mask`, `script` | `D3 + E1 + E9 + E3 + E10 + M3` | Read the colour cue on `grotto.script` (`E9`), open `makeupBox` (`E1`), lift `brush` + the named paint tray (`trayRouge`/`Powder`/`Ink`), and paint/mark `grotto.mask` (`E10`) at the hidden dressing table. | Required pigment & pattern change nightly. **Haunted:** shatter `grotto.mask` (`M3`, 5 shards) or hide `grotto.brush`. |
| **T2-G3** | **Peephole Spotter** (`暗廊窥穴`) | `back passage peepholes`, `lamp1–8`, `stool1–7`, `stoneCave` | `D5 + S5 + V4 + E5/E6` | 2-player task: Player A walks into the narrow back passage (`x -3.6`) and peers through the 3 peepholes (`V4`), where **only from the peepholes** one cave object glows/moves. Player A knocks or flashes lantern to guide Player B in the cave to touch it. | Which of 3 peepholes & target object vary. **Haunted:** stand behind Player A in the narrow back passage and blow out their lantern! |
| **T2-G4** | **Play the Next Go Stone** (`落未落之子`) | `goBoard`, `stoneNext`, `bowlBlack`, `bowlWhite`, `script` | `D2 + E9 + E3 + E4 + L5` | Find `grotto.stoneNext` (`未落之子`) hidden in `bowlBlack`, `bowlWhite`, or a leaf pile, read the board cue on `grotto.script` (or wall mark), and place the stone on `grotto.goBoard` (`E4`) to break the stalemate. | Black vs. White & quadrant vary. **Haunted:** lift an existing stone (`goBlack#`/`goWhite#`) off the board to corrupt the shape. |
| **T2-G5** | **Pole the Punt & Hang the Lamp** (`撑船挂灯`) | `pole`, `boat`, `boatSeat`, `lanternBoat` | `D3 + E3 + E5 + E1 + E4 + E6` | Lift `grotto.pole` (`E3`), pull `grotto.boat` closer to the landing (`pose`), open `boatSeat` (`E1`), lift `lanternBoat` (`E3`), hang it on its hook (`E4`), and ignite it (`E6`) over the black pond. | Lamp starts unlit or hidden under `hat` / `boatSeat`. **Haunted:** push `boat` back out (`pose 0`) or snuff `lanternBoat`. |
| **T2-G6** | **Light the Dry Niches Only** (`点干灯龛`) | `lamp1–8` | `D4 + L5 + E6 + M1` | Eight oil lamps sit in rock niches (`lamp1–8`), some dripping wet (`_WET` dampness / wet sound). Light only the 3 dry niches (`E6`) — lighting a wet niche hisses loudly (`M2`) and snuffs nearby flames (`M1`). | Which 3 niches are dry randomizes nightly. **Haunted:** snuff a lit dry niche (`smoke trail`). |
| **T2-G7** | **Shift the Gourd Slab** (`推葫芦石板`) | `slab`, `brick`, `plaster` | `D3 + E5 + E2 + V2 + M2` | Push aside the heavy stone slab carved with a gourd (`grotto.slab`, loud stone scrape `M2`) to reveal the secret steps toward the Apothecary; search behind `grotto.brick` or `grotto.plaster` while holding still (`V2`). | Clue behind slab vs. brick vs. plaster varies. **Haunted:** push `grotto.slab` closed behind a friend on the steps! |
| **T2-G8** | **Cool the Stone Lantern** (`灭石灯开顶`) | `lantern` | `D3 + E7 + E1 + E2 + E6` | `grotto.lantern` burns too hot to open while lit (`needs: flame=out`). Extinguish it (`E7` — darkening the forecourt!), lift the stone lantern roof (`E1`), retrieve/read what is inside (`E2`), then relight it (`E6`). | Contents inside stone lantern randomize. **Haunted:** relight it before the lid closes or break the hidden item inside (`M3`). |

---

## 4. Tier 3 — Escape-Room Multi-Step & Cross-Room Chains (Hard · 50–100 s · 3–5 Atoms)

> **Role in pacing:** Real escape-room puzzles. Players must chain clues across multiple interactables or rooms, coordinate non-verbally (`S2/S3/S4/S5`), manage dark carries (`V7`), or navigate the manor ring (`connected-manor.md`). Recommended as 1–2 centerpiece tasks per night on Night 2+, or core puzzles in an Escape Room Mode.
> **Count:** **24 concrete tasks** (12 deep single-room puzzles + 12 cross-room ring chains).

---

### Part A — Deep Single-Room Escape Puzzles (12 Tasks · 3 per Room)

#### Opera Stage & Courtyard (`stage`)

##### T3-S1 · The Judge's Midnight Trial (`子夜升堂`)
- **Objects:** `stage.judge`, `judge.paper`, `judge.seal`, `judge.brushes`, `judge.inkstone`, `judge.candleW/E`, `judge.gavel`, `chairW/E`, `front1–5` stools
- **Atomic Formula:** `D3 + E9 + L5 + E6(×2) + E1 + E10 + E8(×3) + S2`
- **How It Plays:**
  1. Read `judge.paper` under a friend's lantern (`S1`) to learn the trial setup: which `chair` (`W` or `E`) must face forward, which `front#` table represents the absent witness (a friend must stand there raising their lantern `V1`), and what case number (2–4 strikes) applies.
  2. Light both `judge.candleW` and `judge.candleE` (`E6`).
  3. Find the misplaced `judge.seal` (hidden in `chestW/E` or `boxW/E`, requiring `needs` lid clearing if stacked), return it to `judge`, open the seal box (`E1`), and stamp `judge.paper` (`E10`).
  4. Strike `judge.gavel` the exact number of times (`E8`, `M2`) while the friend remains motionless at the witness table (`S2`).
- **Why It's Scary:** The courtyard lamps dim as the judge's candles blaze; between gavel strikes, the front row's heads slowly angle toward the witness friend.
- **Replay Variation:** Witness table (`front1–5`), chair orientation, seal hiding container, and gavel count all randomize.
- **Haunted Sabotage & Trace:** Extinguish one judge candle right before the gavel (`smoke trail`), or re-hide `judge.seal` (`clean dust ring` on judge's desk).

##### T3-S2 · The Orchestra of Four Winds (`四方起乐`)
- **Objects:** `stage.drum`, `smallDrum`, `gong`, `cymbal1–2`, `zither`, `lute`, `fiddle`, `coupletW/E`, `screen1–6`
- **Atomic Formula:** `D5 + E9 + L2 + L5 + S4 + E8(×4) + M2`
- **How It Plays:**
  1. Split clues: `coupletW` names the *opening* and *closing* instruments; a hidden slip behind one of `screen1–6` names the *taboo* instrument (never touch it — usually `gong`, echoing the lore!) and the middle pair.
  2. Players split across the Drum Wing (west) and String Wing (east), executing a 4-beat cross-stage sequence (`S4`, 5 s per beat).
  3. Every strike rings loud across the courtyard (`M2`), pulling the ghost straight up the center steps between the two players.
- **Why It's Scary:** Players can see the ghost stalking the stage deck between wings while committed to finishing the final note.
- **Replay Variation:** Instrument order, which screen hides the second clue, and whether 2, 3, or 4 beats are required.
- **Haunted Sabotage & Trace:** Break `zither` (`M3` — fallback switches string slot to `lute` or `fiddle`), or deliberately strike the taboo instrument (`gong` booms across the whole manor — instantly draws the ghost!).

##### T3-S3 · The Backstage Dress Rehearsal (`后台换装`)
- **Objects:** `stage.robeW1–6`, `robeE1–6`, `boxW/E`, `chestW/E`, `curtainW/E`, `front#.fan`, `flagsW/E.flag#`, `front1–5`
- **Atomic Formula:** `D4 + D3 + L1 + E3 + E4 + V3 + S1`
- **How It Plays:**
  1. Friend-light behind `curtainW` or `curtainE` reveals a shadow wearing **3 specific props** (e.g., a folding fan, a command flag, and a mask/mirror) standing in front of one numbered `robeW#/E#`.
  2. Locate all 3 props (the fan sits on a `front#`/`table#`, the flag on `flagsW/E`, the mask inside `chestW/E` or `boxW/E` with `needs`).
  3. Carry (`E3`, hands full!) and place all 3 onto the spots at the corresponding front-row table (`E4`), then turn your back on the stage (`V3`) for 5 s while the curtain sways.
- **Why It's Scary:** Carrying props one by one across the dark courtyard with lowered lantern forces repeated lonely crossings past the dead row.
- **Replay Variation:** Which 3 props, which rack, and which front-row table.
- **Haunted Sabotage & Trace:** Swap a placed prop onto the wrong table (`dust mark`), or secretly break the hidden mask (`dull thud`, blood on lantern).

---

#### Ancestral Hall (`hall`)

##### T3-H1 · The Slipped Genealogy (`移主归宗`)
- **Objects:** `hall.register`, `registerDrawerN/S`, `founder`, `name1–7`, `redCloth`, `tablet#_#`, `incense1–3`, `censer`
- **Atomic Formula:** `D3 + E9 + L2 + L5 + E1 + E3 + E4 + E6 + S1`
- **How It Plays:**
  1. Open `registerDrawerN/S` to find the torn genealogy slip; compare it with `hall.register` and `hall.founder` (`E9`) to discover that **3 of the 7 hidden-name tablets (`name1–7`)** have been swapped out of generation order.
  2. Remove `hall.redCloth` (`covers` `name2`), slide up the tablet fronts (`E1`) while a friend raises their lantern (`S1`) to read the true inner names.
  3. Lift (`E3`) and swap the 3 tablets into their rightful positions (`E4`), then plant and light 3 `incense#` sticks in `hall.censer` (`E6`) to seal the altar.
- **Why It's Scary:** Standing closely lined up along the shrine wall means your back is exposed to the entire hall — and sliding up a tablet sometimes reveals a player's *own* name for half a second.
- **Replay Variation:** Which 3 of the 7 sliding tablets are swapped and which drawer hides the slip.
- **Haunted Sabotage & Trace:** Burn one inner slip (`M3` — fallback: deduce its position by elimination from the remaining 2 + `register`!) or swap a tablet back after the friends walk away (`clean dust rectangle` on the shrine shelf).

##### T3-H2 · The Coffin Cipher (`棺中传信`)
- **Objects:** `hall.coffin`, `coffinPillow`, `tileA–F`, `cushion2`, `brickE/N`, `panelW/E`, `bell`
- **Atomic Formula:** `D5 + V6 + V5 + S5 + E1 + E8 + E2`
- **How It Plays:**
  1. 2-player claustrophobia puzzle: Player A climbs inside `hall.coffin` (`fits_a_person`, `V6`) and shuts the lid (`E1`, lantern forced out `V5`, only a narrow wood slit remains).
  2. Carved faintly on the *underside of the closed lid* (invisible when open!) is a spatial diagram pointing to **1 of the 10 hall hiding cavities** (`tileA–F`, `brickE/N`, `panelW/E`) — or a direction + count of knocks.
  3. Player A knocks a non-verbal code on the inside of the coffin (`E8`, 1–6 knocks) or points out through the slit; Player B unearths the matching cavity (remembering to move `cushion2` if `tileC`!), retrieves the token, and rings `hall.bell` once so Player A knows it's safe to push the lid open.
- **Why It's Scary:** Being sealed inside a dark coffin hearing footsteps pass right outside — and not knowing if the footsteps belong to your friend, the ghost, or a haunted teammate about to hold the lid shut.
- **Replay Variation:** Which of 10 cavities is marked on the lid underside, and what token/sign lies inside.
- **Haunted Sabotage & Trace:** Shut the lid early and walk away without opening the tile, or knock *from outside* to scramble the count (`wood knock` comes from wrong side in stereo audio!).

##### T3-H3 · The Paper Servants' Vigil (`童男女守灵`)
- **Objects:** `hall.paperBoy`, `paperGirl`, `paperBoyBanner`, `paperGirlBanner`, `paperBoyHat`, `dishBuns`, `bun1–10`, `dishOranges`, `orange1–9`, `cup1–3`, `note1–3`, `brazier`, `fireTongs`
- **Atomic Formula:** `D4 + E9 + L3 + E3 + E4 + E6 + V3 + M6`
- **How It Plays:**
  1. Read both `paperBoyBanner` and `paperGirlBanner` under friend-light (`S1`): each lists half of tonight's vigil requirement (e.g., *"6 buns, 3 wine cups, burn 2 notes — never 7"*).
  2. Adjust the altar offerings (`bun#`, `orange#`, `cup#`) to the exact count (`L3` — removing the eerie extra 7th piece!).
  3. Use `hall.fireTongs` to feed the exact number of `hall.note#` spirit-money sheets into lit `hall.brazier`.
  4. **Rule twist:** Whenever either paper child's head turns toward the offering table (`pose`), you must immediately face away (`V3`) until it turns back.
- **Why It's Scary:** Counting buns and burning paper while two life-size paper children quietly click their bamboo-hoop heads behind your shoulder.
- **Replay Variation:** Required counts of buns/oranges/cups/notes and which paper servant is active.
- **Haunted Sabotage & Trace:** Secretly put a 7th bun back on `dishBuns` (`M6`), snuff `brazier` (`ash on lantern`), or hide `paperBoyHat`/`fireTongs`.

---

#### Counting House (`counting`)

##### T3-C1 · The Loft Lock-In Audit (`阁楼查旧账`)
- **Objects:** `counting.ledger_shelves`, `shelf numbers`, `loft_ladder`, `loft_hatch`, `loft_trunk_1–5`, `pillow_box`, `sleeping_mat`, `folded_robe`, `bamboo_hat`, `house_seal`, `seal_paste_box`, `front_door`
- **Atomic Formula:** `D3 + D4 + S2 + E5 + E1 + E2 + E3 + E4 + E10`
- **How It Plays:**
  1. Inspect `ledger_shelves` to find the **1 missing account gap** (reading its `shelf number` + `label` to know which year/colour book is missing).
  2. Raise `counting.loft_ladder` upright (`pose 0`), open `loft_hatch` (`E1`), and Player A climbs up into the cramped loft to search 5 `loft_trunk_*`, `pillow_box`, under `sleeping_mat`/`folded_robe`/`bamboo_hat`, and the stacks of 92 old books.
  3. Player B stays downstairs guarding `loft_ladder` (`S2`) and watching `front_door` / `back_door`.
  4. Carry the found ledger down (`E3`, hands full!), slot it into the gap on `ledger_shelves` (`E4`), open `seal_paste_box`, and stamp it with `house_seal` (`E10`).
- **Why It's Scary:** The loft is a single-exit trap (`connected-manor.md`'s dead-end dread!) — if someone lays `loft_ladder` flat along the wall (`pose 1`) or shuts `loft_hatch`, Player A is marooned upstairs in the dark and can only pound on the hatch!
- **Replay Variation:** Missing ledger year, which loft hiding spot holds it, and whether `house_seal` starts on `head_desk` or inside a drawer.
- **Haunted Sabotage & Trace:** Lay `loft_ladder` flat along the wall (`loud timber thump` + anyone downstairs could have done it!), or break `house_seal` (`M3` — fallback: use `head_brush` + `head_ink` to sign instead!).

##### T3-C2 · The Seven-Clerk Reconciliation (`七房核数`)
- **Objects:** `counting.clerk_abacus_1–6`, `iron_abacus`, `clerk_ledger_7`, `head_ledger`, `visitor_book`, `balance`, `brass_weight_1–5`, `strongbox_silver_*`, `steelyard`
- **Atomic Formula:** `D4 + E9 + L3 + E3 + E4 + E5 + M3`
- **How It Plays:**
  1. Read `head_ledger` (`雇替角一名`) and `visitor_book` (`客七位`) under friend-light to learn tonight's 3-part checksum:
     - **Scale:** Balance `counting.balance` with exact `brass_weight_*` + `silver_ingot` matching the Stand-In's wage.
     - **Steelyard:** Slide `steelyard.weight` (`pose`) to the matching grain notch.
     - **Abacuses:** All 6 `clerk_abacus_1–6` read `7`; adjust them (and `iron_abacus` on `head_desk`) to subtract the phantom 7th guest so the desks show the real player count.
  2. When all three reconcile, an invisible line appears in the blank `clerk_ledger_7` — read it (`E9`) to complete the sign!
- **Why It's Scary:** Six abacus beads clacking rhythmically across an empty counting room while the 7th clerk's empty stool creaks beside you.
- **Replay Variation:** Target silver weight, steelyard notch, and target abacus digit change every night.
- **Haunted Sabotage & Trace:** Shatter one `clerk_abacus_*` (`M3` — remaining 5 still solve it, or use `iron_abacus` as backup), flip one abacus back to `7`, or remove a brass weight (`metal clink`).

##### T3-C3 · The Dead Man's Wardrobe (`左衽衣柜`)
- **Objects:** `counting.gown_1–7`, `cap_1–7`, `gown_tag_1–7`, `shoe_*` (14), `tally_board_4`, `wall_niche`, `cupboard`, `cupboard_floor`
- **Atomic Formula:** `D4 + D3 + L1 + E2 + E3 + E4 + V6 + M6`
- **How It Plays:**
  1. Examine the row of 7 hanging gowns (`gown_1–7`): `gown_7` fastens on the left (`左衽`, as only the dead are dressed), has a blank tag, and is missing its shoes (they stand ominously by the loft hatch).
  2. Two other gowns have swapped `cap_*`, `gown_tag_*`, or `shoe_*` (discoverable via `visitor_book` / friend-light). Restore the swapped pieces to their true owners (`E3 + E4`).
  3. Move `tally_board_4` (`hides` `wall_niche`) and enter `counting.cupboard` (`V6`) to lift `cupboard_floor`, discovering who scratched the `正` tallies inside and retrieving the 7th name tag to hang on `gown_7`.
- **Why It's Scary:** Reaching into hanging dark sleeves and stepping inside a cupboard scored with desperate fingernail tallies (`正正正…`).
- **Replay Variation:** Which two gowns are swapped and whether the true 7th tag lies in `wall_niche`, `cupboard_floor`, or `pillow_box`.
- **Haunted Sabotage & Trace:** Shut `cupboard` on the player inside (`knocking` cue), or swap another `gown_tag_*` (`dust mark`).

---

#### Rockery Grotto (`grotto`)

##### T3-G1 · The Mirror on the Blank Tablet (`无字碑照影`)
- **Objects:** `grotto.tablet` (`无字碑`), `tabletFoot`, `mirror`, `mirrorStand`, `dressingTable`, `makeupBox`, `mask`, `goBoard`, `back passage peepholes`
- **Atomic Formula:** `D2 + D3 + L4 + E3 + E4 + E5 + S1 + E10 + M3`
- **How It Plays:**
  1. `grotto.tablet` at the cave fork appears completely blank when viewed head-on.
  2. Locate `grotto.mirror` (hidden at the dressing table or inside one of `stoneMouth/Gallery/Cave` / `paving1–4`), carry it (`E3`, lowered lantern) to `grotto.tabletFoot` (`spot`), and rotate its `pose` (`E5`) to catch light.
  3. A friend shines their lantern from the exact angled spot (or through the back-passage peephole!) (`S1 + L4`): the reflection on the wet black stone reveals an **inverted character**.
  4. Return to `dressingTable`, dip `grotto.brush` in `trayInk`/`trayRouge`, and paint that character onto `grotto.mask` or `grotto.tablet` (`E10`).
- **Why It's Scary:** While angling the bronze mirror in the dark fork, the reflection briefly shows a pale figure standing behind your shoulder — gone the instant you spin around.
- **Replay Variation:** Mirror hiding spot, reflection angle (left/right/peephole), and target character/surface.
- **Haunted Sabotage & Trace:** Shatter `grotto.mirror` (`M3`, 7 pieces — fallback: carry the bronze mirror from Opera Stage or use a shard at close range!), or paint the wrong stroke (`wet paint`).

##### T3-G2 · The Seven River Lamps & The Water's Edge (`七灯引渡`)
- **Objects:** `grotto.riverLamp1–7`, `boat`, `pole`, `stool1–7`, `name` (`留音石`), `script`, `prints`
- **Atomic Formula:** `D4 + E9 + L2 + L5 + E3 + E5 + E6 + E7 + S2`
- **How It Plays:**
  1. Read `grotto.name` (`留音石`) + `grotto.script` to decode which river lamps represent the *living* (must be lit) and which one represents the *seventh* (must be extinguished or moved apart).
  2. Use `grotto.pole` to shift `grotto.boat` (`pose`) so you can reach the outer floating lamps; adjust `riverLamp1–7` flames (`E6`/`E7`) in order while a friend stands by `stool7` watching the cave roof hole (`S2`) where the ghost can peer down.
  3. Align `stool7` (`pose`) to face the cave table (or away from the pond) to finish the rite.
- **Why It's Scary:** Working inches from pitch-black pond water with glowing paper lanterns bobbing in the reflection — and seeing wet footprints (`prints`) appear fresh on the landing.
- **Replay Variation:** Which lamps stay lit vs. out, sequence order, and stool orientation.
- **Haunted Sabotage & Trace:** Extinguish a required river lamp (`smoke drift`) or shove `grotto.boat` out of reach (`water splash` heard across grotto).

##### T3-G3 · The Go Game of the Seventh Hand (`残局七手`)
- **Objects:** `grotto.goBoard`, `goBlack1–47`, `goWhite1–46`, `stoneNext`, `bowlBlack`, `bowlWhite`, `leaves1–3`, `handStone1–10`, `stool1–6`, `jar`
- **Atomic Formula:** `D2 + D5 + L4 + L5 + E3 + E4 + V2`
- **How It Plays:**
  1. The stone table holds an unfinished Go game (47 black, 46 white). Three clues — one visible through the **back-passage peepholes**, one hidden under `leaves1–3` / `bowlBlack` / `bowlWhite`, and one scratched under `grotto.table` (`holds`) — specify a **3-move endgame**: which stone (`stoneNext`) to place, which 1 extra stone to lift off the board, and which of `stool1–6` receives a `handStone#` weight.
  2. Players must NOT disturb `grotto.jar` nearby — if anyone bumps/breaks it, the noise brings the ghost straight through the west gate.
- **Why It's Scary:** Bending over a stone Go board beneath an open shaft to the midnight sky, knowing the table holds 6 stools… and a 7th watching from the pond.
- **Replay Variation:** Which stones are added/removed, which stool gets weighted, and where `stoneNext` hides.
- **Haunted Sabotage & Trace:** Lift a wrong Go stone off `goBoard` (`stone click` + mismatched count) or smash `grotto.jar` (`M3`, huge crash).

---

### Part B — Cross-Room Ring Chains (12 Tasks · 2 to 3 Rooms Each)

> **Why these matter (`connected-manor.md`):** Cross-room chains make the four rooms feel like **one living haunted house**, turning hallways, gates, and the manor ring into the puzzle itself. At most 1–2 active at a time per night so players never feel overwhelmed.

##### T3-X1 · Carry the Living Flame (`传灯不灭`) — `hall → lane → stage` or `grotto`
- **Objects:** `hall.brazier`, `hall.candleW/E` or `hall.oilLamp#`, lane gates, `stage.judge.candleW` or `grotto.riverLamp7`
- **Atomic Formula:** `D1 + E3 + E6 + V7 + S2/S3 + M4 + M7`
- **How It Plays:** Light a candle/oil lamp at `hall.brazier`, then carry it slowly (`V7` — sprinting blows it out; hands full so your own lantern cannot be raised!) across the side lane and through the gate to ignite the target wick in `stage` or `grotto`. A partner scouts ahead, opens barred doors, and watches for the ghost (or receives the candle in a handoff `S3`).
- **Haunted Hook:** Bar `grotto.gateWest` or `hall.doorBar` to force a long detour around the ring, or blow out the carried flame from behind (`smoke direction` exposes them!).

##### T3-X2 · Echoes Through the Garden Wall (`隔墙和声`) — `stage ↔ grotto`
- **Objects:** `stage.drum` / `stage.zither`, `stage.coupletW`, `grotto.chime1–5`, `grotto.mallet`, `grotto.script`
- **Atomic Formula:** `D5 + S4 + L2 + E8 + M2 + M7`
- **How It Plays:** `stage` and `grotto` sit separated by the garden wall, yet loud instruments carry through! Player A beats `stage.drum` (or plucks `zither`), and Player B at `grotto.chime1–5` must answer on the matching pitch within **3.5 seconds** (`S4`). Each player only sees *their* half of the 4-beat score (`coupletW` vs. `grotto.script`).
- **Haunted Hook:** Intentionally answer off-beat or hide `grotto.mallet` (`M2` acoustic chaos pulls the ghost to whichever room rang last).

##### T3-X3 · Return the Bronze Mirror Home (`归镜入祠`) — `Any Room → hall` or `grotto`
- **Objects:** `grotto.mirror` (or hidden stage mirror), any `holds` container across 4 rooms, `hall.offeringTable` / empty hook / `grotto.mirrorStand`
- **Atomic Formula:** `D2 + E3 + V7 + E4 + M3 + M6 + M7`
- **How It Plays:** The bronze mirror starts hidden in a random room's container (`holds`). Find it, carry it across two regions (both hands occupied — lantern hangs at waist, casting trembling shadows!), and hang/place it on the designated stand in `hall` or `grotto`. While carrying it, glancing at the mirror shows the hallway behind you… sometimes with one extra lantern.
- **Haunted Hook:** Break it silently inside its original container before discovery (`dull thud` within 10 m, blood on lantern — triggers fallback errand).

##### T3-X4 · The Two Halves of the Tally (`千里合符`) — `counting ↔ hall / grotto`
- **Objects:** `counting.tally_half_1`, `counting.tally_half_2`, `stage.judge` or `hall.offeringTable`
- **Atomic Formula:** `D2 + L1 + E3 + S3 + S5 + M7`
- **How It Plays:** Tonight, `tally_half_1` is hidden in a Counting House drawer/trunk, while `tally_half_2` was stashed across the lane in an Ancestral Hall floor tile or Grotto rock hollow. Two players find one half each and converge on a neutral third landmark (`stage.judge` or `hall.offeringTable`), holding both halves together under crossed lanterns to reveal the true glyph.
- **Haunted Hook:** Carry one half to a remote container and re-hide it (`clean dust spot` + others may see you carrying wood!).

##### T3-X5 · Seal the Unwritten Name (`印定真名`) — `hall → counting → hall`
- **Objects:** `hall.name1–7`, `counting.clerk_ledger_7`, `counting.house_seal`, `counting.seal_paste_box`, `hall.brazier`
- **Atomic Formula:** `D3 + E9 + E3 + E10 + M4 + E6 + M7`
- **How It Plays:** Uncover the true hidden name behind a sliding `hall.name#` tablet (moving `redCloth` if needed); cross the lane to the Counting House, tear/take a blank page from `clerk_ledger_7`, stamp it with `house_seal` + `seal_paste_box` (`E10`), and rush it back to burn in `hall.brazier` before the red seal paste dries (`M4`, 45 s timer!).
- **Haunted Hook:** Shatter `house_seal` (`M3` — fallback: write the name using `head_brush` + `head_ink`) or extinguish `hall.brazier` (`ash on lantern`).

##### T3-X6 · The Missing Cup From the Dead Row (`缺盏归席`) — `counting / hall → stage`
- **Objects:** `stage.front1–5`, `counting.visitor_book`, `counting.tea_cup` or `hall.cup1–3`
- **Atomic Formula:** `D4 + E9 + L1 + E3 + V7 + E4 + M3 + M7`
- **How It Plays:** One of the five dead-row tea tables on the Courtyard (`stage.front1–5`) is conspicuously missing a cup. `counting.visitor_book` reveals whose cup was taken (`counting.tea_cup` or `hall.cup#`). Carry that fragile ceramic cup slowly (`V7`) across the bridge into the Courtyard and place it onto the exact bare ring (`spot`) without running or letting it shatter.
- **Haunted Hook:** Shatter the cup (`M3`, loud porcelain crash — forces fetching a spare cup from `hall.cup#` or back row).

##### T3-X7 · Seal the Midnight Draft (`闭门护火`) — `hall + counting + grotto`
- **Objects:** `hall.doorBar`, `hall.door1–2`, `counting.front_door.bolt`, `grotto.gateWest`, `grotto.barWest`, `hall.candleW/E`, `hall.coil1–4`
- **Atomic Formula:** `D1 + L6 + E12(×3) + S4 + E6 + M1 + M7`
- **How It Plays:** A cold wind blows down the side lane, instantly snuffing `hall.candleW/E` and `hall.coil#` whenever you try to light them (`M1`). Players must split across the lane to shut and bar all 3 draft doors (`hall.doorBar`, `counting.front_door.bolt`, `grotto.barWest`) simultaneously (`L6`) — sealing themselves inside until the altar candles stay lit for 6 s!
- **Haunted Hook:** Unbar one door silently right before the 6 s finishes (`door creak` reveals which room broke the seal!).

##### T3-X8 · Deliver the Seventh Costume (`送衣入台`) — `counting → stage`
- **Objects:** `counting.gown_7`, `counting.folded_robe`, `counting.cap_7`, `counting.bamboo_hat`, `counting.gown_tag_7`, `stage.robeW/E`, `stage.chestW/E`
- **Atomic Formula:** `D4 + D3 + E3 + E4 + V3 + M7`
- **How It Plays:** Inspect `counting.gown_7` (and the loft's `folded_robe` + `bamboo_hat`) to identify which dead-actor garment piece is missing from the Opera Stage's backstage rack; carry it across the east bridge (`E3`), place it into `stage.chestW/E` or onto `stage.robeW/E`, and turn away (`V3`) as the backstage curtain shifts.
- **Haunted Hook:** Lay `counting.loft_ladder` flat to delay fetching `folded_robe`/`bamboo_hat`.

##### T3-X9 · The Three-Room Night Watch (`更鼓晨钟`) — `counting → hall → stage`
- **Objects:** `counting.warning_board`, `counting.door_bell`, `hall.bell` / `woodenFish`, `stage.drum` / `smallDrum`
- **Atomic Formula:** `D5 + E9 + S4 + L2 + E8(×3) + M2 + M7`
- **How It Plays:** A three-room acoustic relay across the manor (`3–4p` shines here, `2p` does a tight 2-room sprint): Player A reads the watch count (1–4) on `counting.warning_board` and rings `counting.door_bell`; within 8 s, Player B strikes `hall.bell` the same count; within 8 s, Player C finishes on `stage.drum`.
- **Haunted Hook:** Ring an extra stroke from the wrong room to break the count and draw the ghost.

##### T3-X10 · Water From the Back Yard (`取水洗碑`) — `counting yard → grotto`
- **Objects:** `counting.water_vat`, `counting.rice_bowl` (or `hall.vaseW`), `grotto.tablet` (`无字碑`) or `grotto.plaster`
- **Atomic Formula:** `D1 + E1 + E3 + V7 + E10/E2 + E9 + M3 + M7`
- **How It Plays:** Open `counting.water_vat` in the Counting House yard, dip/carry `counting.rice_bowl` brimming with dark well water (`V7` — running spills it and forces a return!), carry it through the side lane and `grotto.gateWest`, and splash/wipe the soot off `grotto.tablet` (`无字碑`) to expose the hidden inscription.
- **Haunted Hook:** Shatter `counting.rice_bowl` (`M3` — fallback: use `hall.vaseW` or `counting.tea_cup`) or bolt `counting.back_door` behind the water-carrier!

##### T3-X11 · The Gourd Tunnel Cipher (`葫芦暗道`) — `grotto ↔ counting` or `hall`
- **Objects:** `grotto.slab`, `grotto.brick`, `counting.loose_wall_brick_1–3` / `loose_floorboard_1–4` / `hall.brickE/N`
- **Atomic Formula:** `D3 + E5 + E9 + D2 + E1 + E2 + M7`
- **How It Plays:** Slide aside `grotto.slab` (the stone with a gourd guarding the secret Apothecary tunnel) to uncover a carved wall-brick coordinate diagram on the descent steps. Cross to the Counting House (or Ancestral Hall) and pry open the exact matching `loose_wall_brick_*` or `loose_floorboard_*` to retrieve the stashed key/slip.
- **Haunted Hook:** Slide `grotto.slab` closed while someone inspects the steps, or re-hide the retrieved slip in another floorboard.

##### T3-X12 · Two Masks, One Face (`双面照影`) — `stage ↔ grotto`
- **Objects:** `stage.chestW/E` (painted mask), `grotto.mask` (unpainted), `grotto.makeupBox`, `grotto.brush`, `trayRouge/Powder/Ink`
- **Atomic Formula:** `D2 + D5 + S5 + L4 + E10 + M3 + M7`
- **How It Plays:** Player A finds the painted mask in the Opera Stage; **only Player A's phone sees the exact half-wiped opera makeup pattern** (which cheek has rouge, powder, or black ink). Player B stands at the Grotto dressing table with `grotto.mask` and `makeupBox`. Without talking, Player A must either carry the Stage mask across to show it side-by-side, OR mark the 3-stroke pattern onto a wall/board (`E10`) so Player B paints an exact twin!
- **Haunted Hook:** Shatter either mask (`M3`, fallback errand) or deliberately paint the wrong cheek color (`wet paint` clue).

---

## 5. Tier 4 — Master Escape-Room Set-Pieces & Full-Manor Metapuzzles (Very Hard / Nightmare · 90–180 s · 4–6 Atoms)

> **Role in pacing:** True escape-room climaxes. Designed for Night 3, veteran groups, or an optional **"Deep Escape Mode"** where 1–2 grand metapuzzles anchor the entire session (counting as 3–4 signs or unlocking an alternate/secret ending). Every single set-piece is solvable silently via phones, respects `objects.md` discrete states, and weaves social deduction directly into the puzzle mechanics.
> **Count:** **14 concrete master set-pieces**.

---

### T4-1 · The Closing Gong (`未完之戏 · 补锣`) — All 4 Rooms
- **Objects:** `grotto.script`, `counting.head_ledger`, `counting.gown_7`, `hall.name1–7`, `stage.drum`, `stage.zither`, `stage.doorOut`/`doorIn`, `stage.table1–4`, `stage.gong`
- **Atomic Formula:** `D3 + D5 + E9 + L2 + L5 + S6 + E8 + M2 + M7`
- **The Escape-Room Arc:**
  1. **Gather the 3 Acts of the Interrupted Play:**
     - In `grotto`, read `grotto.script` (`戏文残页`) to learn the final cue's instrument rhythm and door timing.
     - In `counting`, inspect `head_ledger` (`雇替角一名`) and `gown_7` to identify which costume/seat belongs to the Stand-In.
     - In `hall`, uncover the hidden slip inside the matching `hall.name#` tablet to learn the final line ("Without the closing gong, no guest may leave").
  2. **Stage the Final Act (`S6`):** Players return to the Opera Stage. Each phone receives an asymmetric stage cue (sit at back-row `table#`, open `doorOut`/`doorIn` simultaneously, strike `drum`/`zither` in cue order).
  3. **The Taboo Finale:** Once the cues align, the stage lamps briefly blaze gold as on the murder night. Everyone sits motionless (`V2`) in the back row (`table1–4`) while one player strikes **`stage.gong`** — ending the unfinished opera and triggering the rare kind ending (`补锣`).
- **Haunted Counterplay:** Strike `stage.gong` *early* before the cues are ready (spoils the rite and summons the ghost at full speed!), or burn the slip in `hall.name#`.

---

### T4-2 · The Four-Corner Roll Call (`四角点名`) — Ancestral Hall (`2–4 Players`)
- **Objects:** 4 corners of `hall`, `hall.censer` (5th station when 4 players play — always `N + 1` stations!), `hall.name1–7`, `hall.lanternW/E`, `hall.doorBar`
- **Atomic Formula:** `D1 + V5 + S6 + L2 + E8 + V2 + M1 + M6`
- **The Escape-Room Arc:**
  1. All lanterns in the Ancestral Hall are dimmed (`V5/M1`). Players each take one corner (with `hall.censer` acting as the extra station so **1 station is always empty**).
  2. One at a time, a player walks along the wall to the next station and taps whoever is standing there (`action`). If the station is empty, they **knock twice on the wall (`E8`)** and stay; the next player moves.
  3. Each clean round turns over one `hall.name#` tablet on the shrine.
  4. **The Turn (`M6`):** On Round 3, **nobody knocks** — every station has a figure standing in it because the Stand-In stepped into the empty corner!
  5. **The Win Condition:** Everyone must deduce silently that there is *no empty corner left* and **all hold `STILL` (`V2`) simultaneously for one full round**. Whoever keeps walking is either the Stand-In or a haunted traitor trying to keep the ritual spinning.
- **Haunted Counterplay:** Deliberately knock twice even when a station isn't empty, or keep walking during the silent freeze round to spoil the consensus!

---

### T4-3 · The Ledger of Seven Debts (`七笔死账`) — Whole Manor Ring Audit
- **Objects:** `counting.head_ledger`, `counting.clerk_abacus_1–6`, `counting.gown_7`, `stage.front1–5` (`cup#`/`stool#`), `hall.dishBuns`/`tablet#_#`/`candleW/E`, `grotto.stool7`/`riverLamp7`/`goBoard`
- **Atomic Formula:** `D4 + D5 + L3 + E3/E4/E5/E7 + S5 + M6 + M7`
- **The Escape-Room Arc:**
  1. `counting.head_ledger` reveals that the house is stuck on the number **7** (`客七位`), creating **one phantom excess in every single room**:
     - `stage`: 1 extra cup or stool set at the dead row (`front1–5`).
     - `hall`: 1 extra bun (`bun#`), wine cup, or inverted tablet (`tablet#_#`).
     - `grotto`: `stool7` by the water, `riverLamp7`, or 1 extra Go stone (`stoneNext`).
     - `counting`: 6 `clerk_abacus_*` reading `7` + `gown_7`'s stray shoes by the hatch.
  2. **Asymmetric Phone Truth (`D5`):** Each player's phone only sees the true discrepancy count for **one** room (not all four!).
  3. Players must physically correct all 4 rooms (`6` instead of `7`) within the same night — removing/extinguishing/resetting the phantom 7th item in every region before stamping `head_ledger` with `house_seal`.
- **Haunted Counterplay:** Quietly sneak back into an already-cleared room and flip one abacus back to `7`, relight `riverLamp7`, or set a 7th bun back on the dish — forcing players to check dust/wet-print trails!

---

### T4-4 · The Blind Surveyor (`暗室引路`) — Pitch-Black Grotto or Hall + Outside Vantage
- **Objects:** `grotto` back passage peepholes / `hall` translucent paper lattice doors (`"through": 0.55`!), `grotto.paving1–4`, `grotto.stoneMouth/Gallery/Cave`, `grotto.chime1–5`, `hall.tileA–F`, `hall.door#`
- **Atomic Formula:** `D5 + V5 + M1 + S5 + E8 + E1 + E2`
- **The Escape-Room Arc:**
  1. A supernatural draft plunges the interior of the Grotto (or Ancestral Hall) into **total darkness (`M1/V5`)** — lanterns cannot ignite inside until the target seal is broken!
  2. One player stays at the **outside vantage** (the Grotto's 3 back-passage peepholes, or just outside the Hall's glowing translucent paper lattice windows). Only from this outside vantage do faint moonlit floor runes, safe tiles, and the ghost's silhouette appear!
  3. The Blind Surveyor guides 1–3 teammates through the pitch-black room **without voice**, using only physical signals:
     - Flickering/raising their lantern against the left/center/right paper window (`"through": 0.55` shines through!).
     - Knocking 1/2/3 times on wood or striking `chime1–5` (`1 = freeze, 2 = left, 3 = right, 4 = open here`).
  4. Once the dark team pries open the 2–3 exact hidden tiles/stones and completes the seal, the lanterns ignite simultaneously.
- **Haunted Counterplay:** If the *Surveyor* is haunted, they can steer friends straight into the ghost or a trap tile — unless friends notice the knocks don't match the window glow!

---

### T4-5 · The Weight of a Name (`称名定魂`) — `hall → counting → grotto`
- **Objects:** `hall.portraitA`, `hall.name1–7`, `hall.redCloth`, `counting.key_board`, `key_1–6`, `strongbox_lock`, `strongbox`, `strongbox_floor`, `balance`, `brass_weight_1–5`, `steelyard`, `clerk_abacus_1–6`, `cupboard_floor`, `grotto.tablet`, `grotto.tabletFoot`, `grotto.mirror`
- **Atomic Formula:** `D3 + E9 + L1 + L3 + L4 + E3 + E4 + E5 + E10 + S1 + M7`
- **The Escape-Room Arc (Classic 3-Room Escape Chain):**
  1. **Act I (`hall`):** Move `hall.portraitA` (`holds`) + `hall.redCloth` (`covers`) to find a hidden genealogy cipher giving a **key number** and a **silver tare weight**.
  2. **Act II (`counting`):** Pull that `key_#` off `key_board`, unlock `strongbox_lock` → open `strongbox` → lift `strongbox_floor` to get the stamped silver ingots (`strongbox_silver_*`). Balance the exact tare on `counting.balance` + `steelyard` (`L3`), which reveals which floorboard/cupboard cavity (`cupboard_floor` or `wall_niche`) holds the **Jade/Bronze Seal Token**.
  3. **Act III (`grotto`):** Carry the token (hands full `V7`!) through the lane into the Grotto, place it onto `grotto.tabletFoot`, and shine **two crossed lanterns (`S1`)** onto `grotto.tablet` (`无字碑`) — the blank stone blazes with the Stand-In's shadow across the black pond.
- **Haunted Counterplay:** Multiple subtle sabotage points (hide the key, shift a brass weight, shut the cupboard on the searcher, bar `grotto.gateWest`) — every single one recoverable and trace-leaving!

---

### T4-6 · The Living Shadow Play (`人偶替身`) — `stage + counting + hall`
- **Objects:** `stage.screen`, `curtainW/E`, `lantern1–20`, `front1–5`, `lute`, `judge.gavel`, `counting.umbrella`, `hall.sash`, `hall.paperBoyBanner`
- **Atomic Formula:** `D2 + D5 + L4 + E3 + E4 + E6 + S5 + S6 + M7`
- **The Escape-Room Arc:**
  1. The Opera Stage's backdrop glows like the opening shadow-play cloth (`room.pane`). A 3-frame playbill appears only to a player standing in the **Courtyard dead row (`front1–5`)** — showing 3 silhouettes holding iconic manor props (e.g., *Oiled-Paper Umbrella* from Counting House, *White Silk Sash* or *Spirit Banner* from Hall, *Lute* or *Gavel* from Stage).
  2. Teammates fetch the required props from across the manor (`E3`), step **behind `curtainW/E` or `screen`** holding the props while lighting the exact rear `lantern#` (`E6`) to project their silhouettes onto the cloth.
  3. The Courtyard viewer raises their lantern (`V1`) when the silhouette matches Frame 1 → 2 → 3 in sequence (`L2`).
- **Why It's Unforgettable:** You literally **become the shadow puppets** from the opening film — and on Frame 3, an *extra* silhouette appears on the cloth beside your friends.
- **Haunted Counterplay:** Stand behind the cloth holding the wrong prop or snuff the backlighting lantern.

---

### T4-7 · The Ring of Barred Doors (`锁环困鬼`) — Whole Manor Ring Geography Puzzle
- **Objects:** `hall.doorBar`, `hall.sideDoor`, `counting.front_door.bolt`, `counting.back_door.bolt`, `counting.yard_gate`, `grotto.barWest`, `grotto.barNorth`
- **Atomic Formula:** `D1 + L6 + E12(×4) + S4 + S2 + E6 + M4 + M7`
- **The Escape-Room Arc:**
  1. Because the manor is a **ring** (`connected-manor.md`), the ghost can circle behind any room after 6 seconds. To finish a delicate 25-second ritual (e.g., lighting all 4 `hall.coil#` + `candleW/E` without a single gust, or decoding `grotto.tablet`), players must **lock down the ring behind the ghost**.
  2. Players track the ghost's gate creaks (`D6`), then coordinate barring 3 specific doors in sequence (`hall.doorBar`, `counting.front_door.bolt`, `grotto.barWest` / `barNorth`) so the ghost is bottled in the opposite quadrant — while leaving **one escape path open** so nobody is trapped in a dead end (`L6`)!
- **Haunted Counterplay:** Quietly unbar the door nearest the ghost (`creak + bar pose flipped`) — or bar the one exit a teammate needs!

---

### T4-8 · The Six Suspects' Alibis (`六客证词`) — Whole Manor Deduction Without Naming a Killer
- **Objects:** 6 iconic suspect-linked items across the 4 rooms: `counting.tea_cup` / `stage.front#.cup#` (`红袖夫人` / poisoned teacup), `counting.iron_abacus` (`金掌柜`), `hall.register` / `counting.head_brush` (`白师爷`), `grotto.slab` / `grotto.jar` (`青竹郎中`), `counting.steelyard` / `stage.flagsW` (`蓝镖头`), `stage.coupletW` / `grotto.script` (`紫衫书生`)
- **Atomic Formula:** `D2 + D5 + E9(×6) + L5 + S5 + E10 + M6 + M7`
- **The Escape-Room Arc:**
  1. Honors `setting.md` strictly: **never names a killer** — instead, all six suspects lied about *which room* they stood in at midnight!
  2. Six alibi slips are tucked beside the six suspect-linked objects across the manor. Each player's phone can read **only 2 of the 6 slips clearly** (the rest appear blurred unless viewed with a friend's lantern `S1`).
  3. Every alibi claims *"I was in Room X, not Room Y."* Comparing all 6 reveals a clean **logical contradiction**: two people swear they were alone in the same room — leaving **1 room unaccounted for**, where the **7th guest** stood!
  4. Players converge on that deduced room and mark its designated `faces_for_marks` wall/tablet (`E10`) to expose the 7th guest's hidden seal.
- **Replay Variation:** The 6 room-assignments shuffle mathematically every night (guaranteed unique logical solution by generator!).
- **Haunted Counterplay:** Burn or smudge one alibi slip (`M3` — still solvable from the other 5 + elimination, just harder!), or mark the wrong room.

---

### T4-9 · The Funeral of Nobody (`无名之祭`) — `counting + hall + grotto`
- **Objects:** `counting.gown_7`, `grotto.mask`, `hall.coffin`, `coffinPillow`, `riceBowl`, `bun#`, `cup#`, `cushion1–3`, `grotto.riverLamp1–7`
- **Atomic Formula:** `D3 + L1 + L2 + E3 + E4 + E6 + E7 + V3 + V5 + S6 + M7`
- **The Escape-Room Arc:**
  1. Prepare a 4-stage proper burial rite for the Nameless Stand-In who never received one:
     - **Garment:** Bring `counting.gown_7` (the dead-fastened `左衽` robe) or `grotto.mask` to `hall.coffin` (`E3 + E4`).
     - **Offerings:** Lay `coffinPillow`, `riceBowl`, 3 `cup#`, and exact `bun#` count on `hall.offeringTable`.
     - **River Crossing:** Light all 7 `grotto.riverLamp1–7` in ascending order (`L2`) so the soul can cross the pond.
     - **Final Bow (`S6`):** Return to `hall`, extinguish all room lanterns (`V5`) except two held high over the open `hall.coffin`, and kneel on `hall.cushion1–3` with backs turned to the door (`V3`) for 8 seconds.
- **Haunted Counterplay:** Shatter `riceBowl` or `grotto.mask` (`M3`), snuff a river lamp, or shut `hall.coffin` mid-bow.

---

### T4-10 · The Split-Room Symphony (`四境同音`) — All 4 Rooms Simultaneously (`3–4 Players`)
- **Objects:** `stage.drum`/`zither`, `hall.bell`/`woodenFish`, `counting.door_bell`/`iron_abacus`, `grotto.chime1–5`
- **Atomic Formula:** `D1 + S4 + S6 + L2 + E8(×6) + M2 + M7`
- **The Escape-Room Arc:**
  1. Each player takes station in a different region of the manor ring (in 3p, 3 regions are active).
  2. **Chain Reaction:** Only when Room A rings does Room B's phone briefly illuminate its target instrument + beat count (for 6 seconds!). When Room B answers, Room C lights up; then Room D; then back to Room A — completing a **6-beat acoustic wave around the entire manor ring**!
  3. **Social Deduction Brilliance:** Because everyone is alone in their own room (`connected-manor.md`: "a single player in a region counts as lonely!"), the ghost hunts aggressively *and* **any haunted player who sneaks out of their room to sabotage misses their cue** — immediately exposing who broke the ring!
- **Haunted Counterplay:** Strike the right beat 1 second late or ring a decoy instrument to summon the ghost onto a teammate.

---

### T4-11 · The Forged Guest Book (`假名册`) — Courtyard Gate + Counting House + Ancestral Hall
- **Objects:** Courtyard Guest Book (`名册`), `counting.visitor_book`, `counting.head_brush`, `counting.head_ink`, `counting.house_seal`, `counting.seal_paste_box`, `hall.register`, `hall.inkBrush`, `hall.inkStone`
- **Atomic Formula:** `D4 + D5 + E9(×3) + L5 + E3 + E10(×3) + M4 + M7`
- **The Escape-Room Arc:**
  1. Three books record who entered Shen Manor: the Courtyard Gate `名册`, `counting.visitor_book`, and `hall.register`. Each book has **one extra smudged line (`客七位`)**, and each player's phone only sees *one* book's true mismatch clearly (`D5`).
  2. Players compare the three books to deduce the **single forged name** that appears in two books but is spelled wrong (or written with a dragged brush stroke) in the third.
  3. Carry `counting.house_seal` + `seal_paste_box` (or `inkBrush` + `inkStone`) across all three locations and strike through + seal the phantom line (`E10`) in all 3 books within 90 seconds before the ink bleeds back (`M4`).
- **Haunted Counterplay:** Shatter `house_seal` (`M3` — fallback: brush + ink), or stamp a *living friend's* name by mistake (dims that friend's lantern!).

---

### T4-12 · The Extra Shadow (`镜中多影`) — Multi-Room Mirror & Light Triangulation
- **Objects:** `grotto.mirror`, `stage` bronze mirror, `hall.portraitA–C`, `grotto.water`, `candleW/E`, `oilLamp1–4`, `lanternBoat`
- **Atomic Formula:** `D4 + L4 + E3 + E4 + E5 + E6 + S1 + M6 + M7`
- **The Escape-Room Arc:**
  1. Across the manor, players place and angle reflective/framed surfaces (`grotto.mirror`, `stage` mirror, `hall.portraitA–C`) and light flanking candles/oil lamps (`E6`) so light bounces cleanly across the room.
  2. When N players stand together in a triangulated room, they count the shadows cast on the `faces_for_marks` wall: in 3 rooms there are `N` shadows; in **1 room there are `N + 1` shadows** — and the extra shadow points straight at the exact hidden container (`holds`) holding tonight's master relic!
- **Haunted Counterplay:** Extinguish one flanking candle (`smoke drift`) or turn a mirror `pose` 15° off-angle to obscure the extra shadow.

---

### T4-13 · The Vanishing Ink Trail (`湿墨追凶`) — Whole Manor Ring (`2–4 Players`)
- **Objects:** `counting.head_ink`, `counting.loose_sheet_*`, `hall.note1–3`, `hall.brazier`, `stage.judge.paper`, `grotto.tablet`, `faces_for_marks` across all 4 rooms
- **Atomic Formula:** `D6 + M4 + E6 + E9 + E10 + S3 + M7`
- **The Escape-Room Arc:**
  1. Invisible-ink paper slips (`counting.loose_sheet_*` / `hall.note#`) only reveal their message when held **near a live flame** (`hall.brazier`, `counting.brazier`, `stage.judge.candle`, `grotto.candle`) — and fade back to blank 20 seconds after leaving the heat (`M4`)!
  2. Slip 1 (warmed at `counting.brazier`) names a hidden container in `hall`; Slip 2 (warmed at `hall.brazier`) names a hiding spot in `grotto`; Slip 3 (warmed at `grotto.candle`) reveals the final mark to stamp on `stage.judge.paper` (`E10`).
  3. Players can run it as a **relay (`S3`)** — one player stays by a brazier keeping the clue readable while another sprints across the ring before the ink fades!
- **Haunted Counterplay:** Burn a slip completely in the brazier (`ash on lantern` + triggers backup slip in `registerDrawerN`), or snuff the brazier right as a friend arrives.

---

### T4-14 · The Lantern Constellation (`灯阵镇宅`) — All 4 Rooms Light-State Network
- **Objects:** `stage.stoneLantern1–6`, `hall.oilLamp1–4`, `counting.paper_lantern` (×3), `grotto.lamp1–8` & `riverLamp1–7`
- **Atomic Formula:** `D5 + L4 + L6 + E6 + E7 + S5 + M1 + M7`
- **The Escape-Room Arc:**
  1. Four walls/boards (one per room: `stage.plaque`, `hall.motto`, `counting.motto_board`, `grotto.name`) each show a **4-point compass diagram** of which cardinal lamps (North/South/East/West) in *another* room must be **LIT** vs. **OUT**.
  2. Players split across the manor, read their local room's diagram (which actually instructs a *different* room!), and relay the light pattern non-verbally (by marking the compass symbol on a hallway wall `E10`, or walking over to light/extinguish lamps directly).
  3. When all 4 rooms match their target constellations simultaneously, every flame in the manor briefly shifts to warm gold — driving the ghost back and unlocking the gate bell!
- **Haunted Counterplay:** Snuff 1 lit lamp or relight 1 dark lamp in any room (`smoke trail`) — forcing the team to audit which room went out of sync!

---

## 6. Thinking Outside the Box — New Actions (`新动作`), New Props & Future Manor Rooms

To push *One Too Many* far beyond "walk up, press open, raise lantern," this section proposes:
1. **16 new player actions (`新动作`)** that stay 100% compatible with silent phones, discrete server states (`objects.md`), and zero free physics.
2. **28 high-leverage new interactables** to retrofit into the 4 already-modelled rooms.
3. **6 new manor locations/rooms to build next** (fulfilling `setting.md`'s full Shen Manor map and the two secret/north exits already built in `Rockery Grotto`), with **24 bespoke escape-room tasks** tailored to them.

---

### 6.1 Sixteen New Player Actions (`新动作`)

| # | Action (EN / ZH) | Phone Interaction & State | Why It's Terrifying | Escape-Room & Social Uses |
| --- | --- | --- | --- | --- |
| **A1** | **Press Ear / Listen** (`贴耳听`) | Hold button at door, coffin, wall, water vat, or floorboard → screen dims/vignettes, directional stereo audio amplifies the other side | You are completely blind to your own back while listening to breathing or knocking inches from your ear | Hear if the ghost is behind a barred door before opening; decode knocking ciphers from inside `hall.coffin` or the next room; hear hollow bricks (`D4`) |
| **A2** | **Peek / Crack Open** (`窥缝 / 偷看`) | Hold button at keyhole, paper-window hole, curtain slit, wardrobe louvre, or grotto peephole → narrow masked camera into next space | Seeing an eye staring *back* through the hole, or watching the ghost walk past 1 metre away | Check if a room is safe before unbarring; Blind Surveyor spotting (`T4-4`); inspect locked rooms before finding their key |
| **A3** | **Kneel / Crouch Low** (`跪伏 / 俯身`) | Toggle low camera height (0.55 m eye level), slow movement | Dropping to floor level puts you eye-to-eye with dark spaces under tables, altar cloths, and curtains — and lets you see **extra bare feet** standing behind cloth | Look under `stage.judge`, `hall.altarTable`, `counting.bench`, `grotto.table`; pass beneath low beams or eye-level gaze traps; authentic ritual kneeling on `hall.cushion#` |
| **A4** | **Blow** (`吹气`) | Short tap/hold directional breath (`puff` event); already exists for haunted blowing lanterns, now usable on world objects! | Leaning close to a dusty tablet or flickering wick with your face inches away | Blow dust/ash off `hall.tablet#_#` or `grotto.tablet` to reveal strokes; blow candle smoke sideways to trace which way a hidden tunnel draft flows (`D6`); snuff a row of candles |
| **A5** | **Cup / Shield Flame** (`护火`) | Hold while walking (`V7` slow walk, tight light cone) | Your light shrinks to 1.5 m around your hand — you can't see what's 3 m ahead in the lane | Carry a lit candle/incense through outdoor wind, rain, or drafty doorways without it blowing out (`T3-X1`) |
| **A6** | **Hold Breath** (`屏息`) | Hold button while inside a `fits_a_person` hiding spot (`coffin`, `cupboard`, `altarTable`, `curtain`) — stamina bar blurs edges; releasing late causes a loud gasp! | Heartbeat thumps in headphones as footsteps pause right outside your wood slats | Hide from the ghost inside real furniture (`computer-version.md`); silence yourself during acoustic stealth tasks |
| **A7** | **Close / Shield Eyes** (`闭眼 / 遮目`) | Hold button to deliberately black out your own screen while walking/standing (only faint directional audio + tactile vibration remain) | Voluntarily blinding yourself in a horror game while trusting a friend's voice/knocks or walking past a cursed portrait/paper child | Survive gaze-triggered haunts; cross the East Bridge without looking back (`别回头`); navigate past `paperBoy`/`paperGirl` |
| **A8** | **Sprinkle Ash / Rice** (`撒灰 / 撒米`) | Carry ash/rice/flour (`E3`) and apply to any floor `faces_for_marks` → creates a persistent powder patch (`marks`) that stamps footprints whenever anyone (human, haunted, or ghost!) crosses it | Returning to a room and seeing **wet footprints walking straight into an empty wall** — or proving your "friend" secretly crossed the lane | Forensic trap against the haunted player! Set powder traps at doorways, ladders, or strongboxes to catch who tampered with a room |
| **A9** | **Pour / Dip / Wash** (`斟 / 蘸 / 洗`) | Discrete vessel state (`empty / water / tea / wine / ink / rouge`): transfer liquid between pot, cup, bowl, inkstone, or onto a dusty stone | Listening to slow liquid pouring in dead silence; watching black water turn crimson | Pour tea for the dead row (`T1-S1`); wash soot off `grotto.tablet` (`T3-X10`); grind ink with water (`inkStone`) before writing; steam-reveal invisible ink |
| **A10** | **Burn / Offer** (`焚纸 / 烧符`) | Use a carried paper item (`note#`, `loose_sheet`, `strongbox_note`, `talisman`) on a lit `brazier` or `candle` → consumes paper, emits smoke, triggers ritual or ash-writing | Feeding paper to fire briefly illuminates the whole room in orange — exposing anyone lurking in the corners | Burn forged IOU/debts; burn spirit money for `hall.brazier`; warm invisible-ink slips near flame without burning them (`T4-13`) |
| **A11** | **Tie / Bind / Hang** (`系绳 / 捆门 / 挂物`) | Attach silk sash (`hall.sash`), red cord, or rope between two hooks or around door handles (`state: bound`, takes 4 s to untie!) | Hearing something violently tug at a door handle you only tied shut with a thin strip of white silk | Temporarily bind a door to slow the ghost (`L6`); hang a mirror/lantern/bell on an empty hook; string a trip-bell cord across a lane |
| **A12** | **Rub / Wipe** (`拓印 / 擦拭`) | Hold 3 s with rubbing paper + charcoal (`拓碑`) or cloth on a carved stele, foggy mirror, or bloody wall | Wiping mist off a bronze mirror slowly reveals not your own reflection, but the face behind you | Take a physical rubbing (`lift`able copy!) of a wall carving in Room A to carry and compare in Room B; wipe soot/blood off mirrors and windows |
| **A13** | **Turn Dial / Crank Winch** (`转机关 / 摇辘轳`) | Discrete multi-pose rotation (`pose 0..7`) with heavy mechanical clack (`M2`) | Slow, loud cranking locks you in place while raising something unknown from a dark well or cellar | Chinese character brass padlocks (`字锁`); water-well winch (`辘轳`); backstage curtain pulley; rotating `转轮藏` sutra wheel; `浑天仪` armillary rings |
| **A14** | **Step On / Weight Down** (`踩压 / 配重`) | Pressure plate (`floor tile` / `scale pan` / `chair`) stays active ONLY while a player stands on it (`at`) OR a heavy object (`censer`, `handStone`, `silver_ingot`, `stool`) rests `on` it | Choosing whether to leave a friend standing alone on a pressure flagstone while you enter a dark vault — or sacrificing your carried item to hold the latch! | Classic co-op escape-room gatekeeping! Hold open a hidden rockery slab, secret scroll doorway, or stage trapdoor while a friend searches inside |
| **A15** | **Drop / Cast Test** (`掷 / 投石问路`) | Drop a `handStone` / `coin` into a well/pond/jar, or cast `moonBlock1–2` / shake `fortuneCup` → audio/pose result tells depth or omen | Dropping a stone into a dry well and hearing it hit *soft cloth* — or hearing someone **toss it back up** | Test which hollow/well hides a real passage vs. flooded trap; divination puzzles (`掷筊`, `摇签`) |
| **A16** | **Point Lantern / Knock Code** (`指灯 / 敲暗号`) | Two dedicated non-verbal comms gestures: narrow beam pointer (`computer-version.md`) + crisp rhythmic tap (`1–5` knocks audible through walls) | Communicating in desperate silence across a dark courtyard or through a locked coffin lid | Unlocks complex Tier 3–4 split-clue & Blind Surveyor puzzles smoothly on phones **with zero voice chat**! |

---

### 6.2 Twenty-Eight New Interactable Objects to Retrofit Into the 4 Existing Rooms

These small, self-contained models plug directly into the existing 4 rooms' `objects.json` pipelines and massively multiply escape-room puzzle depth:

#### Opera Stage & Courtyard (`stage`) — 7 Additions
1. **Backstage Rope Winch & Counterweight (`幕绳绞盘`)** — `turn_dial/crank`: raises/lowers hanging backdrop banners, revealing hidden backstage alcoves or changing the shadow-play backdrop (`pose 0–2`).
2. **Stage Floor Trapdoor (`台板暗门`)** — hidden `under` `stage.carpet` (`covers`!): opens down into a dark shallow crawlspace (or future Understage Cellar) with a wooden latch.
3. **Wooden Playbill Rack (`戏单牌架`)** — holds 6 removable wooden opera-title slips (`lift`/`place`/`read`): rearranging the tonight's playbill titles solves sequence & deduction puzzles!
4. **Backstage Makeup Mirror & Cinnabar Box (`后台铜镜妆匣`)** — lets Stage host reflection & mask-painting tasks independently of the Grotto.
5. **Wooden Clapper (`檀板`)** — explicitly called for in `review-of-gemini-plot.md` so drum+clapper rhythm puzzles keep `stage.gong` taboo!
6. **Courtyard Rain-Catcher Brass Basin (`铜水盆`)** — reflects the eaves/moonlight from above (spot a figure standing on the stage roof beam in the reflection!).
7. **Stage Wing Shutter Slats (`侧厢百叶窗`)** — `peek`/`open`: lets a player in the wing peek at the Courtyard dead row without stepping onto the exposed stage deck.

#### Ancestral Hall (`hall`) — 7 Additions
8. **White Rice & Incense-Ash Sack (`白米香灰袋`)** — source for the `SPRINKLE` (`A8`) footprint-trap mechanic right beside the offering table!
9. **Rotating Bronze Censer Base (`转底香炉`)** — turning `hall.censer` to specific compass directions (`pose 0–3`) clicks open `hall.shrineDrawer` or `hall.screenFlap`!
10. **Soul-Summoning Brass Handbell (`招魂铃`)** — portable `lift` + `strike` bell: ringing it forces the ghost to reveal its direction with a distant answer ring (at the cost of drawing it straight to you!).
11. **Red Silk Thread Spool (`红线轴`)** — used with `TIE / BIND` (`A11`) to string trip-cords across hall thresholds, bind doors, or connect matching tablets.
12. **Rubbing Paper & Charcoal Block (`拓碑纸墨`)** — used with `RUB` (`A12`) on `hall.founder` or `hall.motto` to carry exact engravings into another room.
13. **Padlocked Genealogy Chest (`铁锁家谱匣`)** — 3-character Chinese dial lock (`字锁`, `A13`) protecting the true Shen family branch chart.
14. **Hanging Oil-Lamp Pulley (`吊灯滑轮`)** — lower the high mourning lanterns to eye level to search inside their paper shades or relight them (`pose`).

#### Counting House (`counting`) — 7 Additions
15. **4-Character Brass Word Lock (`汉字密码锁`)** — replaces or upgrades `strongbox_lock` / `loft_trunk_1` with a real escape-room combination lock (`turn_dial` poses!).
16. **Loft Rope Basket / Dumbwaiter (`阁楼吊篮`)** — hangs beside the loft hatch: lets a player stranded upstairs lower a found ledger/key down (or pull up a candle/lantern!) even when `loft_ladder` is laid flat!
17. **Wax-Seal Melting Spoon & Stick (`火漆勺`)** — melt red wax over a lit candle (`E6 + A9`) to seal letters/ledgers or cast a temporary copy of a key impression!
18. **Sliding Peep-Shutter to the Side Lane (`暗格窥窗`)** — lets a player behind the counter `PEEK` (`A2`) directly into the side lane toward the Ancestral Hall doors before unbolting `front_door`.
19. **Wall-Mounted Cipher Abacus Frame (`暗格算盘框`)** — setting its 4 rods to the deduced audit number releases a hidden drawer behind `motto_board`.
20. **Iron Safe Key-Tag Hook Board Upgrade (Color-Coded Ribbons)** — silk tassels on `key_1–6` whose true colours only show accurately under bright lantern light (`S1`).
21. **Torn Receipt Spindle (`账签铁针`)** — stack loose receipts in chronological order (`L2`) to uncover the missing 7th guest's arrival hour.

#### Rockery Grotto (`grotto`) — 7 Additions
22. **Stone Sluice Wheel (`池塘水闸`)** — `turn_dial` (`pose 0–2`): slowly drains/lowers the grotto pond level (`grotto.water` Z height drops 0.4 m!), exposing **submerged stepping stones and a sunken iron box**!
23. **Rotating Bagua Stone Lantern Head (`八卦石灯罩`)** — rotate the pierced lantern cap (`pose 0–7`) so its carved aperture projects a single glowing glyph onto the opposite wet rock wall or `grotto.tablet`!
24. **Acoustic Speaking Tube / Echo Hole (`石壁传音孔`)** — carved stone ear-hole (`A1 PRESS_EAR` + `A16 KNOCK_CODE`) carrying sound directly between the Grotto cave and the Courtyard/Apothecary!
25. **Bamboo Wind-Chime (`竹风铃`)** — hangs above `gateWest` / `gateNorth`; clatters audibly whenever the ghost or a player crosses the threshold (can be muffled by `TIE`ing it!).
26. **Submerged Stepping Stones & Sunken Chest (`水底暗箱`)** — only reachable/openable once the Sluice Wheel lowers the water (`L6`)!
27. **Charcoal Brazier Tripod in the Dressing Alcove (`妆台炭盆`)** — lets Grotto warm invisible-ink play scripts (`T4-13`) and burn paper locally.
28. **Mossy Stone Pressure Flagstone (`机关石阶`)** — `STEP_ON / WEIGHT_DOWN` (`A14`): holding weight on a forecourt stone keeps `grotto.slab` (the heavy gourd stone) unlocked so a friend can enter!

---

### 6.3 Six New Manor Rooms to Build Next (+ 24 Bespoke Escape-Room Tasks!)

`docs/manor-horror/setting.md` already names 5 unbuilt rooms of Shen Manor (`药房 Apothecary`, `藏经阁 Sutra Pavilion`, `观星楼 Star Tower`, `茶室 Tea Room`, `大堂 Grand Hall`), and `Rockery Grotto` already has **two physical exits pointing straight to them** (`grotto.slab` → secret tunnel to **Apothecary**; `grotto.gateNorth` → **Sutra Pavilion**)! Adding an **Understage Cellar / Well Courtyard** creates a 3D vertical layer beneath the ring.

---

#### New Room 1 · The Apothecary (`药房` — connects to Grotto's secret `grotto.slab` tunnel & Side Lane)
- **Mood:** Bitter dried herbs, porcelain jars clinking, glowing charcoal under a clay decoction pot, clinical coldness.
- **Signature Interactables to Model:**
  - **100-Drawer Medicine Cabinet (`百子柜`)** — 24+ playable named herb drawers (`open`/`search`/`read` labels like 朱砂, 断肠草, 安神香, 白芷).
  - **Bronze Acupuncture Mannequin (`针灸铜人`)** — life-size hollow bronze figure with 8 clickable acupoint holes (`pose` needles) — inserting pins in the right points unlatches its chest cavity (`holds`)!
  - **Herbal Precision Balance (`药戥子`)** & **Stone Mortar & Pestle (`药臼`)** — crush and weigh exact dried herbs (`L3`).
  - **Clay Decoction Pot over Charcoal Stove (`煎药砂锅`)** — `light` + `pour` + brew; emits colored steam (white = safe, green = poison!).
  - **Poisoned Teacup (`毒茶盏` — direct nod to `setting.md`!)** & **Silver Testing Needle (`试毒银针`)** — dip silver needle into cups/pots (`A9`): needle turns **black** in poisoned vessels!
  - **Prescription Slip Rack (`药方架`)**, **Hanging Dried Herb Bundles (`干草药束`)**, **Mortuary Linen Curtain (`隔帘`, `fits_a_person`)**.
- **4 Bespoke Tasks (Tier 1 → Tier 4):**
  1. *(Tier 1)* **Test the Teacups (`银针试毒`):** Lift `silver_needle` and dip it (`A9`) into 4 porcelain cups on the counter; find the 1 cup that turns the needle black (`D4`) and pour it out (`A9`) without spilling on your lantern.
  2. *(Tier 2)* **Fill the Midnight Prescription (`抓药煎汤`):** Read a faded `prescription_slip` under friend-light (`S1`), open the 3 named drawers of the `100-drawer cabinet` (`百子柜`, some drawers have spiders/cobwebs or false bottoms!), weigh the exact dosage on `药戥子`, and drop them into the simmering `decoction_pot`.
  3. *(Tier 3)* **The Bronze Mannequin's Points (`铜人点穴`):** Read Doctor Qingzhu's anatomy scroll (`read` + `D5` split clue: Phone A sees front meridians, Phone B sees back meridians); lift 3 brass needles and insert them into the exact acupoints on the `bronze_mannequin` (`pose`) — its bronze head slowly turns to look at you as its chest clicks open!
  4. *(Tier 4 — Cross-Room)* **Brew the Smoke That Reveals (`安魂烟` — Apothecary + Hall + Stage):** Gather dried mugwort from `百子柜`, incense ash from `hall.brazier`, and dark water from `counting.water_vat`; grind in `药臼`, brew over `decoction_pot`, and carry the smoking clay censer (`V7`) into the Opera Stage — its herbal smoke turns the invisible Stand-In's breath visible in mid-air for 30 seconds!

---

#### New Room 2 · The Sutra Pavilion (`藏经阁` — directly behind existing `grotto.gateNorth`!)
- **Mood:** Towering cedar shelves, spinning wooden prayer wheel, whispering paper scrolls, nightingale floorboards that chirp under every footstep.
- **Signature Interactables to Model:**
  - **Giant Rotating Sutra Wheel (`转轮藏`)** — massive octagonal wooden bookcase (`turn_dial` `pose 0–7`, loud wood groan `M2`!) whose rotation physically opens/closes hidden passages and aligns bookcase alcoves!
  - **Woodblock Printing Press, Ink Roller & Carved Blocks (`雕版印刷台`)** — ink a woodblock (`A9`) and press blank paper (`A12`) to print a readable clue (`read`)!
  - **Stone Rubbing Stele (`古碑`)** — use `RUB` (`A12`) to capture an invisible inscription onto portable paper.
  - **Nightingale Floorboards (`响板`)** — creak loudly (`M2`) whenever walked on unless you `KNEEL/SLOW` (`A3`) or step only on marked tiles!
  - **Hanging Prayer Banners (`经幡`)**, **Bamboo Slip Rolls (`竹简`)**, **Locked Relic Sutra Chest (`经匣` with `字锁`)**.
- **4 Bespoke Tasks (Tier 1 → Tier 4):**
  1. *(Tier 1)* **Walk the Silent Planks (`踏无声板`):** Cross the Sutra Pavilion floor to touch a specific `bamboo_slip` without stepping on the 4 creaking `nightingale floorboards` (safe path glows only under a friend's raised lantern `S1`).
  2. *(Tier 2)* **Print the Missing Page (`雕版拓经`):** Find the missing carved woodblock hidden in a scroll cubby (`D2`), fit it into the `printing_press` (`E4`), roll `ink` (`A9`), press a blank sheet (`A12`), and read the freshly printed character (`E9`).
  3. *(Tier 3)* **Turn the Sutra Wheel (`转轮藏阵`):** 2-player spatial puzzle: Player A cranks the massive `转轮藏` (`pose 0–7`, groaning loud enough to attract the ghost `M2`), while Player B watches the upper/side alcoves align — stopping on the 3 exact faces whose hanging `prayer_banners` match the couplet rule (`L5`) unlocks the inner hollow of the wheel (`holds`, `fits_a_person`!).
  4. *(Tier 4 — Cross-Room)* **The Stolen Scripture (`藏经寻源` — Sutra Pavilion + Hall + Counting House):** Take stone rubbings (`A12`) from 2 steles (Pavilion + `grotto.tablet`), overlay them with a translucent printed sheet from the `woodblock_press` (`L4` visual overlay!), revealing a 4-character combination for the `字锁` sutra chest — inside lies the original deed explaining how the manor's ring was sealed.

---

#### New Room 3 · The Star Tower (`观星楼` — vertical upper pavilion overlooking the whole manor!)
- **Mood:** Cold midnight wind, creaking wooden stairs, starlight spilling through roof slits, dizzying height looking down over the entire courtyard & pond.
- **Signature Interactables to Model:**
  - **Rotating Bronze Armillary Sphere (`浑天仪`)** — 3 nested brass rings (`pose 0–5` each) that must align with the skylight beam (`L4`).
  - **Sliding Roof Shutters (`天窗活板`)** — `open`/`shut` in 4 quadrants (`N/S/E/W`): lets pale blue moonlight hit specific **Floor Zodiac Tiles (`星宿砖`)**, illuminating hidden glyphs *only* where moonlight falls!
  - **Fixed Brass Spyglass (`千里镜`)** — `PEEK` (`A2`) + `turn` (`pose 0–3`): looks straight down into the **Courtyard, Opera Stage, Side Lane, and Grotto roof hole** in real time!
  - **Bronze Water Clock (`铜壶滴漏`)** — steady dripping gauge (`M4` timer / adjust valve `pose` to slow or speed a ritual countdown!).
  - **Bell Tower Rope (`楼钟绳`)** — pulls a deep roof bell audible across every room (`S4/M2`).
- **4 Bespoke Tasks (Tier 1 → Tier 4):**
  1. *(Tier 1)* **Open the North Skylight (`启天窗见星`):** Slide open the designated roof shutter (`E1`) and stand motionless (`V2`) in the square of blue moonlight until the zodiac tile beneath your feet glows.
  2. *(Tier 2)* **Watch From the Spyglass (`千里镜寻踪`):** 2-player task (`S5`): Player A peers through the `spyglass` (`A2`), panning across the Courtyard/Grotto roof hole where **only through the lens** a glowing sign or the ghost's true silhouette stands out — guiding Player B below by ringing the tower bell (`1/2/3` pulls) or flashing a lantern from the balcony!
  3. *(Tier 3)* **Align the Armillary Sphere (`定浑天仪`):** Read the midnight star chart (`read`), open the exact 2 roof shutters (`L6`), and rotate the 3 rings of the `armillary_sphere` (`A13`) until the shadow of its brass gnomon points straight onto the matching `floor_zodiac_tile` — unlocking the hidden floor compartment beneath that tile!
  4. *(Tier 4 — Whole Manor)* **The Watchtower Coordinator (`观星定局` — Star Tower + All Ground Rooms):** One player climbs to the Star Tower (`isolated = lonely!`) with access to the `spyglass`, `bell_rope`, and `water_clock` (pausing/buying time for teammates below by adjusting the drip valve!), coordinating 3 ground teammates across the Courtyard, Hall, and Grotto to light matching directional lanterns (`T4-14` supercharged with live vertical oversight!).

---

#### New Room 4 · The Tea Room (`茶室` — quiet pavilion overlooking the pond between Courtyard & Hall)
- **Mood:** Hissing kettle steam, delicate porcelain, translucent paper folding screens where a human shadow stands inches away on the other side.
- **Signature Interactables to Model:**
  - **Charcoal Tea Stove & Boiling Kettle (`风炉铁壶`)** — `light` + `pour` boiling water (`A9`): steam rises and **reveals invisible heat-reactive lacquer writing** on nearby trays, mirrors, and fans!
  - **6 Numbered Tea Canisters (`锡茶罐`)** — `open`/`search`/`lift`; one smells/looks wrong (`D4`).
  - **Folding Paper Screens (`折屏`)** — 4 panels (`pose` fold/unfold): changes room sightlines (`L6`) and casts eerie close-up shadows (`"through": 0.55`).
  - **Guqin Table (`古琴案`)** — 7-string zither (`strike`, breakable strings) with subtle harmonic resonance.
  - **Moon Window (`月洞门`)** — open circular frame overlooking the black pond toward the Grotto landing (can flash lanterns across the water!).
- **4 Bespoke Tasks (Tier 1 → Tier 4):**
  1. *(Tier 1)* **Steam the Lacquer Tray (`蒸汽显字`):** Light the `charcoal_stove`, pour boiling water from the `kettle` (`A9`), and hold the blank lacquer tray over the steam (`V2`) until hidden calligraphy surfaces.
  2. *(Tier 2)* **Brew the Six-Guest Tea (`烹六客茶`):** Find the 2 un-poisoned tea canisters (`D4` / silver needle or friend-light), steep them in the `zisha_teapot`, and pour (`A9`) into 6 cups — leaving the 7th cup dry (`L3`).
  3. *(Tier 3)* **Shadows Behind the Folding Screen (`折屏辨影`):** Fold/unfold the 4 `folding_screens` (`E5/L6`) and place `oil_lamps` behind them so the overlapping paper shadows form a clear Chinese character on the main wall (`L4`) — while an extra, uninvited shadow occasionally walks between the lamp and the screen!
  4. *(Tier 4 — Cross-Room)* **Signal Across the Pond (`隔池照月` — Tea Room ↔ Rockery Grotto):** Through the circular `moon_window`, a player in the Tea Room has direct line-of-sight across the black water to the `grotto` landing (`boat`, `riverLamp1–7`, `stool7`)! Both sides synchronize lantern flashes and lamp states across the pond while the ghost stalks the dark bridge between them (`S4 + S5`).

---

#### New Room 5 · The Grand Hall (`大堂` — the formal reception core of Shen Manor)
- **Mood:** Cavernous lacquer pillars, a ceremonial banquet table set for 6 (plus one chair pulled back), a closed crimson-and-black sedan chair sitting indoors where no sedan chair should be.
- **Signature Interactables to Model:**
  - **Ceremonial Sedan Chair (`大轿`, `fits_a_person`!)** — parted curtains, dark interior seat, pole handles; hiding inside or peeking in reveals secret carvings on the seat cushion!
  - **Banquet Table of Seven Seats (`七席大桌`)** — 7 chairs, 7 place settings, wine ewers, chopsticks (one pair planted upright like funeral incense `倒头筷`!).
  - **Six Suspects Portrait / Calligraphy Gallery (`六客轴画`)** — 6 hanging scrolls; pulling the right scroll cord rolls it up (`open`), exposing a hidden wall safe or doorway (`covers`).
  - **Grand Spirit Wall (`影壁`)** — massive carved entry screen with a narrow hidden niche behind it (`holds`).
  - **Tall Pendulum / Water-Chime Clock (`座钟`)** — hands can be set (`turn_dial` `pose 0–11`) to midnight (`子时`) to chime loudly (`M2`) and unlock the clock's base drawer!
- **4 Bespoke Tasks (Tier 1 → Tier 4):**
  1. *(Tier 1)* **Pull Down the Upright Chopsticks (`撤倒头筷`):** Find the 1 banquet seat whose chopsticks stand vertically in the rice bowl (`D4`), pull them flat (`E5`), and turn your back on the empty chair (`V3`) as it creaks.
  2. *(Tier 2)* **Inside the Sedan Chair (`入轿探符`):** Part the curtains of the `sedan_chair` (`E1`), step inside (`V6`) with lantern dimmed (`V5`) to read the stitched cipher on the silk ceiling — while a friend guards the curtains (`S2`).
  3. *(Tier 3)* **Set the Clock to Midnight (`拨钟至子时`):** Deduce the true hour the opera stopped from `counting.head_ledger` and `stage.plaque`; crank the `grand_clock` hands (`A13`) to that hour — as it chimes 12 thunderous strokes (`M2`, drawing the ghost into the Grand Hall!), its base drawer pops open (`E1`) revealing a relic while players must hold `STILL` (`V2`) during the chimes.
  4. *(Tier 4 — Whole Manor)* **The Banquet Seating Deduction (`子夜排座`):** Combine `setting.md`'s 6 suspects (`红袖夫人`, `金掌柜`, `白师爷`, `青竹郎中`, `蓝镖头`, `紫衫书生`) into a pure logic seating puzzle on the 7-seat banquet table! Six slips across the manor give relative seating constraints (*"Shopkeeper Jin sat opposite Secretary Bai; Lady Hongxiu sat beside the empty 7th seat"*). Placing each suspect's signature token (`tea_cup`, `iron_abacus`, `brush`, `herb_bundle`, `gavel/flag`, `fan`) at the right seat exposes which chair belongs to the 7th guest — and opening the loose floor tile beneath *that exact chair* finishes the rite!

---

#### New Room 6 · Understage Cellar & Well Courtyard (`台下地窖 / 古井小院` — vertical underground layer!)
- **Mood:** Damp earth, dripping stone well, wooden beams vibrating with footsteps of teammates walking right over your head on the Opera Stage!
- **Signature Interactables to Model:**
  - **Deep Stone Well with Hand-Crank Winch & Bucket (`辘轳古井`)** — `turn_dial/crank` (`A13`): slowly cranks a wooden bucket up from pitch-black water (loud wooden ratchet `M2`!), or lowers an item/lantern down into the well!
  - **Understage Timber Beams & Sound Gaps (`戏台地梁`)** — look up through cracks in the floorboards to see the bright glow of teammates' lanterns walking on the Opera Stage directly overhead!
  - **Puppet & Prop Storage Crates (`木偶旧箱`)** — headless opera mannequins, spare painted masks, wooden limbs (`open`/`search`/`lift`).
  - **Drainage Sluice Valve (`地窖水闸`)** — physically linked to the Grotto pond (`L6` cross-room drainage!).
- **4 Bespoke Tasks (Tier 1 → Tier 4):**
  1. *(Tier 1)* **Drop a Stone Into the Well (`投石问井`):** Lift a pebble (`handStone`) and drop it into the well (`A15`), pressing your ear to the stone rim (`A1`): count the echoes to learn a digit (1–5) — and flinch when a faint knock answers back from below.
  2. *(Tier 2)* **Crank Up the Well Bucket (`摇辘轳打水`):** Hold `turn_dial/crank` (`A13`) for 8 seconds (`loud wooden ratchet M2`) to haul the dripping bucket up from the dark well, search what came up inside (`E2` — sometimes a drenched silk shoe, a brass key, or a broken mask!), and lower it back down.
  3. *(Tier 3 — Vertical Co-op)* **Footsteps Overhead (`台上下应` — Opera Stage ↔ Understage Cellar):** Player A descends through the trapdoor beneath `stage.carpet` into the cellar; **only from underneath** can they see which stage floorboards glow or drip red! Player A knocks upward on the exact ceiling plank (`A16`), and Player B standing on the Opera Stage above listens (`A1`) and places a stool/candle on that exact board (`S5`).
  4. *(Tier 4 — Cross-Room)* **Drain the Sunken Vault (`排池开匣` — Understage Cellar + Rockery Grotto):** Player A opens the drainage sluice valve in the Understage Cellar and holds a heavy crate/weight onto the pressure lever (`A14`, or holds it manually while guarding against the ghost in the dark cellar!), draining the Grotto pond (`grotto.water` drops!) so Player B in the Rockery Grotto can cross the newly exposed stepping stones, open the sunken iron chest, and escape before the sluice slams shut (`M4`)!

---

## 7. The Recombination Engine — Generating 1,000+ Fresh Nights From Atomic Archetypes

Listing 126 concrete tasks is only half the win. The deeper architectural goal is **never hand-coding 126 bespoke state machines**: instead, the engine implements ~15 small atomic primitives, and a **Night Generator** binds parameterized **Archetypes** to any open room's `objects.json` metadata (`can`, `holds`, `spots`, `on`, `needs`, `covers`, `fits_a_person`, `light`, `faces_for_marks`, `sound`).

### 7.1 Atomic Task Recipe Schema (Conceptual Data Spec)

```json
{
  "id": "archetype.uncover_carry_place",
  "tier": 2,
  "minPlayers": 2,
  "rooms": ["stage", "hall", "counting", "grotto"],
  "discovery": {
    "atom": "D3",
    "containerFilter": { "has": "holds", "hasAny": ["covers", "needs", "on"] },
    "propFilter": { "can": ["lift"], "fitsIn": "container" }
  },
  "steps": [
    { "atom": "E5_OR_E1", "target": "$cover", "note": "Clear box/cushion/cloth/gate first" },
    { "atom": "E1", "target": "$container" },
    { "atom": "E2", "target": "$container", "reveal": "$prop" },
    { "atom": "E3", "target": "$prop", "posture": "V7_SLOW_CARRY" },
    { "atom": "E4", "target": "$prop", "toSpot": "$destSpot", "coupling": "S1_FRIEND_LIGHT" }
  ],
  "modifiers": ["M3_BREAKABLE", "M5_EXTRA_BLOCK"],
  "sabotage": ["break_in_container", "relocate_prop", "rebar_gate"],
  "fallback": {
    "onBroken": "replace_with_tier1_or_sibling_prop",
    "onBlocked": "unblockable_by_any_player"
  }
}
```

Because every room exports its own `objects.json` directly from Blender (`ROOMS.md`), **any new room automatically inherits every compatible archetype the moment it is plugged into the manor ring** — zero per-room boilerplate!

---

### 7.2 Twenty Reusable Parametric Archetypes (Combinatorial Multiplier)

| # | Archetype | Atomic Formula | Randomized Parameter Slots | Compatible Existing Rooms | Estimated Distinct Variants |
| --- | --- | --- | --- | --- | --- |
| **P1** | `HIDE_AND_POSTURE` | `D2 + E1 + E2 + V1/V2/V3/V4 + S1` | Container (`holds`: 130+ across 4 rooms) × Prop × Posture (`raise`/`still`/`back`/`stare`) | All 4 | **300+** |
| **P2** | `LAYERED_UNCOVER` | `D3 + E5/E1 + E1 + E2 + S2` | Any `on`/`needs`/`covers`/`blocked_while` pair (`box->chest`, `cushion->tile`, `redCloth->name`, `gate->drawer`, `board->niche`, `ladder->hatch`) | All 4 | **40+** |
| **P3** | `ODD_ONE_OUT_SET` | `D4 + E9/E2 + E5/E6/E7 + S1` | Any repeated object family (`front1–5`, `robe#`, `tablet#_#`, `name1–7`, `gown_1–7`, `abacus_1–6`, `riverLamp1–7`, `lamp1–8`, `stool1–7`) × Anomaly type | All 4 | **120+** |
| **P4** | `DARK_READ` | `D1/D2 + V5 + S1 + E9` | Any `can: ["read"]` surface × Friend-light angle × Character/line | All 4 | **60+** |
| **P5** | `LOUD_RHYTHM` | `D1 + L2 + E8(×N) + M2` | Any `can: ["strike"]` soundmaker × Beat count (1–5) × Posture (`still`/`back`/`stare`) | All 4 | **80+** |
| **P6** | `FRAGILE_CARRY` | `D2 + E3 + V7 + E4 + M3` | Liftable prop × Start container × Destination `spot` (same room or cross-room `M7`) | All 4 | **200+** |
| **P7** | `LIVING_FLAME_RELAY` | `D1 + E3 + E6 + V7 + S2/S3 + M4` | Source flame (`brazier`/`candle`) × Carried wick (`candle`/`oilLamp`/`incense`) × Target burner/wick across rooms | All 4 | **50+** |
| **P8** | `SYNCHRONIZED_PAIR` | `D1 + S4 + E1/E6/E8 + M1/M2` | Twin doors (`doorOut/In`), twin candles (`W/E`), or cross-wall instruments (`drum↔chimes`, `bell↔drum`) × Window Δt (3–6 s) | All 4 | **45+** |
| **P9** | `SPLIT_HALVES_REUNITE` | `D2(×2) + L1 + E3 + S5` | Any paired items (`tally_half_1+2`, `key+lock`, `mallet+chime`, `seal+paste+paper`, `striker+bell`) × Container locations | All 4 | **90+** |
| **P10** | `LIGHT_CONSTELLATION` | `D4/D5 + L2/L4 + E6/E7 + M1` | Any multi-flame cluster (`lantern#`, `oilLamp#`, `coil#`, `lamp1–8`, `riverLamp1–7`) × Target bitmask (3–5 lamps) | All 4 | **100+** |
| **P11** | `COUNT_CORRECTION_7_TO_6` | `D4 + L3 + E3/E5/E7 + M6` | Any set of 6–7 props (`abacus`, `buns`, `cups`, `stools`, `riverLamps`, `goStones`, `gowns`) × Target count (`N` players or `6`) | All 4 | **45+** |
| **P12** | `WEIGHT_OR_BEAD_BALANCE` | `D1 + E9 + L3 + E3/E4/E5` | Clue source (`ledger`/`warning_board`/`script`) × Mechanism (`balance`, `steelyard`, `clerk_abacus_*`, `iron_abacus`) × Target numeric value | `counting` (+ future `apothecary`) | **60+** |
| **P13** | `SEAL_AND_MARK_CHAIN` | `D2 + E9 + E3 + E10 + (A10)` | Clue book/tablet × Tool (`seal+paste`, `brush+ink`, `brush+rouge`) × Target `faces_for_marks` surface (170+ in Stage alone!) | All 4 | **100+** |
| **P14** | `HIDE_INSIDE_CIPHER` | `D5 + V6 + V5 + S5 + E8` | Any `fits_a_person` cavity (`hall.coffin`, `hall.altarTable`, `counting.cupboard`, `stage.judge`, `stage.curtainW/E`) × Secret interior clue × Target outside object | `stage`, `hall`, `counting` | **35+** |
| **P15** | `LOCK_IN_GUARD` | `D3 + S2 + E5/E1 + E2` | Any single-exit zone (`counting` loft + `loft_ladder`, `counting` counter + `counter_gate`, `counting.cupboard`, `hall.coffin`, `grotto` behind `slab`) | `hall`, `counting`, `grotto` | **30+** |
| **P16** | `MIRROR_ANGLE_REVEAL` | `D2 + L4 + E3 + E4 + E5 + S1` | Reflective object (`grotto.mirror`, `stage` mirror) × Blank/inverted target (`grotto.tablet`, `stage.screen`, `hall.motto`) × Friend lantern position | All 4 | **25+** |
| **P17** | `DRAFT_SEAL_ISOLATION` | `D1 + L6 + E12(×2–3) + E6 + M1` | Any 2–3 barred doors (`hall.doorBar`, `counting.front/back_door.bolt`, `grotto.barWest/North`) × Fragile flame to keep lit | `hall`, `counting`, `grotto` | **20+** |
| **P18** | `PEEP_AND_GUIDE` | `D5 + S5 + A2/V4 + A16` | Vantage point (`grotto` peepholes, `hall` translucent lattice doors, `counting` lane shutter, future `Star Tower` spyglass) × Target room objects | `hall`, `grotto`, `counting` | **40+** |
| **P19** | `RULE_FILTER_ELIMINATION` | `D5 + E9(×2–3) + L5 + E1/E10` | 2–3 readable clues across rooms eliminating decoys (e.g., 6 suspects' alibis, fortune stick + register, play script + couplets) → 1 exact target | All 4 | **150+** |
| **P20** | `GROUP_ROLL_CALL` | `D1 + S6 + V2/V5 + E8 + M6` | Simultaneous station set (`hall` 4 corners + `censer`, `stage` back-row seats + `gong`, 4-room acoustic ring, `hall` cushions) | All 4 | **15+** |

**Result:** Just **20 clean atomic archetypes** parameterized over the 4 existing rooms generate **1,500+ distinct playable configurations** — and every single one feels handcrafted because the room models are rich with bespoke architecture and lore!

---

### 7.3 Night Director & Pacing Presets (Choosing the Right Mix)

To keep nights fresh *and* well-paced, the Night Director shouldn't just pick random tasks — it should assemble a **balanced playlist** with hard anti-repetition rules:

#### Three Recommended Game Modes / Presets
| Mode | Target Duration | Regions Open | Task Mix (per 3–4p night) | Best For |
| --- | --- | --- | --- | --- |
| **1. Quick Night (`初夜` — current default)** | **4–6 min** | 1–2 rooms | 6–8 **Tier 1** + 2–3 **Tier 2** | First-time groups, fast party rounds, mobile drop-in |
| **2. Connected Manor (`深宅` — Night 2–3)** | **7–11 min** | 2–4 rooms (ring) | 4 **Tier 1** + 4 **Tier 2** + 2 **Tier 3** (1 single-room + 1 cross-room) | Core replayable experience; real tension between splitting up vs. staying safe |
| **3. Escape Room Mode (`破局` — optional toggle)** | **15–25 min** | All 4 rooms (ring) | 2 **Tier 1** (warm-up/replacements) + 3 **Tier 2** + 3 **Tier 3** + **1–2 Tier 4 Master Set-Pieces** | Dedicated horror-escape groups who want deep deduction & unforgettable set-pieces |

#### Anti-Boredom & Fairness Constraints for the Generator
1. **No Back-to-Back Verb / Posture Repeats:** A player never receives two `STRIKE` tasks, two `STARE` tasks, or two `HIDE_AND_POSTURE` tasks in a row.
2. **Mandatory Variety Quota:** Every night's pool must include at least:
   - 1 **acoustic** task (`E8` — creates ghost-attraction drama),
   - 1 **darkness/posture** task (`V3/V4/V5` — creates quiet vulnerability),
   - 1 **layered/search** task (`D2/D3` — uses the hiding places),
   - 1 **carry/logic** task (`E3/L1/L3` — forces movement with lowered lantern),
   - 1 **true co-op** task (`S4/S5/S6` — prevents solo speedrunning).
3. **2-Player vs. 3–4-Player Scaling:**
   - **2p:** Prioritize `S1` (friend-light), `S2` (guard/doer), `S4` (2-point sync), `S5` (peephole/coffin cipher). Automatically exclude 3–4 station splits (`T3-X9`, `T4-10`) or compress them to 2 stations.
   - **3–4p:** Unlock 3–4 station rituals (`T4-2` Four Corners with `censer`, `T4-10` Split-Room Symphony, `T4-6` Living Shadow Play, `T4-8` Six Suspects' Alibis).
4. **Spatial Walk Budget (`connected-manor.md`):** Consecutive Tier 1–2 errands for the same player stay within ≤ 25 seconds walking distance; only Tier 3–4 chains deliberately stretch across opposite ends of the ring.
5. **Zero-Softlock Guarantee (`test-tasks.js` invariant):**
   - Every task referencing a breakable prop (`M3`) declares a **fallback** (a sibling object in the room, an alternate method like brush-instead-of-seal, or immediate errand replacement).
   - Every lock-in (`coffin`, `cupboard`, `loft_hatch`, barred doors) can **always** be opened from outside by any other player — and after 20 s of continuous knocking from inside, the ghost or a forced-shove option frees a trapped player at the cost of loud noise (`M2`) + extinguished lantern, so **griefing or disconnects can never softlock a night**.

---

## 8. Haunted Player Sabotage Playbook (Paired to Every Atomic Category)

In *One Too Many*, great tasks aren't just fun for the living — they give the **haunted player** juicy, subtle, detective-grade ways to interfere **without ever deciding the night alone** (`computer-version.md` rule: every sabotage leaves a real trace!).

| Atomic Category | Haunted Sabotage Move | Cooldown / Cap | Forensic Trace Left for Innocent Players (No Voice Needed!) |
| --- | --- | --- | --- |
| **Hidden (`D2/M3`)** | **Break in Secret:** shatter mirror, mask, vase, jar, abacus, cup, or seal while still inside its closed container | Max 1–2 / night (existing cap) | Dull thud within 10 m; shards inside; **blood on breaker's lantern for 45 s** |
| **Carry / Spot (`E3/E4`)** | **Quietly Relocate:** lift a key, mallet, tally half, gavel, or seal and stash it in another container nearby | 45 s cooldown; cannot leave the current room | **Clean rectangle in the dust** (`wear`) where it stood; anyone walking past sees it in your hand! |
| **Layered / Doors (`D3/E12`)** | **Bar / Block:** drop `hall.doorBar`, `front_door.bolt`, `grotto.barWest`, lay `counting.loft_ladder` flat, or swing `counter_gate` open | 30 s cooldown | Loud timber thump / bar clack; **only someone standing on the inside** could have barred it! |
| **Lock-In (`V6/S2`)** | **Shut Them In:** close `hall.coffin`, `counting.cupboard`, or `counting.loft_hatch` on a searching friend | 50 s cooldown | Trapped friend's **frantic knocking** rings through the room while one "friend" casually walks away! |
| **Flame (`E6/E7`)** | **Snuff / Relight Wrong:** blow out a required candle/river lamp/brazier, or relight a lamp that must stay dark | 35 s cooldown | **Smoke drifts directly away from the breather**; ash stays on haunted lantern for 60 s |
| **Count / Deduction (`L3/L5`)** | **Restore the "7":** flip one corrected `clerk_abacus_*` back to `7`, slip a 7th bun back onto `dishBuns`, or swap two `hall.tablet#_#` | 45 s cooldown | **Wet footprints** (`prints`, 15 s) + fresh dust smear on the shrine/desk |
| **Mark / Clue (`E9/E10`)** | **Paint False Sign / Wipe Mark:** draw a decoy sign on `faces_for_marks` or wipe a finished sign | 60 s cooldown | Decoy paint glistens **wet** under raised lantern; wiping leaves wet footprints |
| **Acoustic (`E8/S4`)** | **Spoil the Beat / Ring Early:** strike a taboo instrument (`stage.gong`) or add an extra knock to break a rhythm/code | 40 s cooldown | Directional stereo sound pinpoints which room/wing broke silence; green lantern flash for 2 s if calling ghost |
| **Asymmetric (`D5/S5`)** | **Misdirect Silently:** as the Peephole/Window Spotter, shine lantern at a trap tile or knock the wrong count | Unlimited (pure social bluff!) | Friends comparing the window glow vs. knock count catch the contradiction — pure social deduction! |

---

## 9. High-Leverage Implementation Roadmap & Open Questions for Claude

Because we want maximum replayable variety per line of engine code, here is how unlocking the remaining `objects.md` verbs scales up this brainstorm pool:

### 9.1 Verb-Unlock Leverage Curve
1. **Phase 1 — Add `move` (`pose`) + `light` (`flame`) + shared state table (`objects.md`):**
   - Immediately unlocks **~45% of all Tier 1 & Tier 2 tasks** across all 4 rooms (abacuses, paper children, loose rocks, river lamps, candles, lantern constellations, door bars, loft ladder, screens, cushions, peephole spotting, draft sealing).
2. **Phase 2 — Add `lift` / `place` (`place: seat / spot`) + `read` (close-up text/clue view):**
   - Jumps coverage to **~80% of the entire pool**, unlocking all carry relays (`传灯不灭`, `归镜入祠`, `合对牌`), `needs` lid clearing (`box -> chest`), keys + strongbox, weighing silver (`balance`/`steelyard`), ledger/tablet genealogy audits, and almost all **Tier 3 single-room & cross-room chains**!
3. **Phase 3 — Add `mark` (`faces_for_marks`) + `fits_a_person` (`V6`) + non-verbal `point/knock` (`A16`):**
   - Unlocks **100% of Tier 3 & Tier 4 Master Set-Pieces** (Coffin Cipher, Wardrobe Floorboard, Blind Surveyor, Living Shadow Play, Forged Guest Book, Six Suspects' Alibis, Four-Corner Roll Call).
4. **Phase 4 — Out-of-the-Box Expansion (`Section 6`):**
   - Add the highest-impact new actions (`A1 PRESS_EAR`, `A2 PEEK`, `A3 KNEEL`, `A8 SPRINKLE ASH`, `A10 BURN`, `A13 TURN_DIAL`) and prioritize **Apothecary (`药房`)** or **Sutra Pavilion (`藏经阁`)** first as Room #5, since `Rockery Grotto` already has their physical doorways modelled!

### 9.2 Questions for Claude & Caleb's Review
1. **Mode Split:** Should Tier 3–4 escape-room puzzles live inside a dedicated lobby mode (**Escape Room Mode / `破局`** — 15–25 min) while **Quick Night (`初夜`)** stays 4–6 min with Tier 1–2? That lets both casual party players and hardcore escape-room groups get exactly the pacing they want.
2. **Silent Communication Primitives:** For Tier 3–4 split-clue puzzles (`D5/S5`) played online without voice chat, which 1–2 non-verbal tools feel cleanest on a phone screen: **lantern beam pointer (`指灯`)**, **tap-to-knock (`敲暗号`)**, **leave a quick mark on a wall (`画记号`)**, or **show carried item when standing close**?
3. **Lock-In Safety Valve:** For claustrophobic puzzles like *The Coffin Cipher* (`T3-H2`), *Loft Lock-In* (`T3-C1`), and *Inside the Tallied Cupboard* (`T2-C7`), does a "knock 3 times → loud force-open escape after 20 s (snuffs lantern + calls ghost)" feel like the right balance between real dread and anti-griefing?
4. **First New Room After the 4-Room Ring:** Between **Apothecary (`药房`)** (connects behind `grotto.slab`, brings `毒茶盏` & `针灸铜人`), **Sutra Pavilion (`藏经阁`)** (connects behind `grotto.gateNorth`, brings rotating `转轮藏`), and **Star Tower (`观星楼`)** (vertical spyglass over all 4 rooms), which excites you most to build next?
