# Scares for the five rooms of the family house 内宅异象

Proposal by Antigravity, 25 December 2026 (revised per `review-of-antigravity-round-one.md`, A2). Fifteen self-running scares across the five downstairs rooms (three per room: quiet, different on each phone, stronger). Built against `living-quarters.md`, `scenes.md`, `objects.md`, and `games/toomany/scares.js` on `origin/round-eleven-manor-horror`.

**Global rule for all five loud scares:** Never trigger a loud scare for a player who is in the last part of a task (`Face it`), where they must hold still and a startle would unfairly summon the ghost.

## Three best points

1. **Per-phone scares breed suspicion without proving conversion:** Every room has one scare showing different truth on two phones side by side (turning portrait, breathing bolster, rocking horse, feet under a curtain, mismatching mirror), sparking honest arguments without leaking roles.
2. **Discrete `objects.md` nodes and states only (zero physics):** Every scare names exact movable parts, hinges, slides, poses, and flat swap planes so modellers in parts 2–6 know what to separate, and every state reads cleanly on its own.
3. **Silent-phone, toggle-safe, and fair:** Exactly five scares are loud (`LOUD_GAP = 45 s`, suppressed during `Face it`), none matters for a task, and every loud scare has a visual cue and quiet fallback when shocks are switched off.

## Upgrades to `living-quarters.md` scares (5 of 5 allowed)

| Existing scare | Upgraded as | Improvement |
| --- | --- | --- |
| Moving chair (living) | `living.sixth_stool` | Two silent slide steps + chopsticks rising upright while backs turn |
| Breathing bolster (master) | `master.bolster_breath` | One phone only; freezes flat the instant the curtain opens wide |
| Rocking horse (child) | `child.rocking_horse` | Rocks only on the trailing player's phone while still for the leader |
| The bells (servants) | `servants.all_bells` | All bells ring together then stop dead, leaving only the extra bell swaying |
| Covered mirror (lady) | `lady.mirror_curtain` | Two phones beside the glass see different painted reflections of the bed |

## 1. Living room 大堂

### living.sixth_stool (Quiet · Upgrades moving chair)
- **Room:** Living (`living.`) · **Loud:** no
- **Sees / hears:** Silent. The sixth stool slides 0.18 m closer to the round table while nobody looks, and chopsticks in the sixth bowl stand upright. Noticed on the second pass when the gap feels tighter.
- **When:** Player turns away > 110° for >= 3 s, or leaves and returns after > 20 s.
- **Phones:** All phones (shared `pose`).
- **Parts & states:** `living.stool6` (`pose 0..2`, slide `[0, 0.18, 0]` toward table); `living.bowl6.chopsticks` (`pose 0` flat, `pose 1` upright).
- **Frequency:** Up to 2 steps per night (no reset).
- **Wrong belief:** A friend who passed through earlier nudged the stool or sat down in the dark.

### living.portrait_gaze (Different on each phone · New)
- **Room:** Living (`living.`) · **Loud:** no
- **Sees / hears:** Silent. Always on the **same one portrait** (`living.portrait3`, beside the side table): as Phone A's lantern sweeps across it, the painted face turns sideways toward a friend standing in the room. On Phone B it looks straight ahead. Only one portrait needs two textures.
- **When:** Two players in the living room, second watch or later, when Phone A lights `living.portrait3`.
- **Phones:** One phone only (random target; never tied to conversion).
- **Parts & states:** `living.portrait3.canvas` (one flat swap plane: `pose 0` straight, `pose 1` head and eyes turned sideways). The other five portraits are static.
- **Frequency:** Once per night per phone.
- **Wrong belief:** Player A assumes the house is warning them that Player B is converted.

### living.clock_strike (Stronger · New · Loud 1/5)
- **Room:** Living (`living.`) · **Loud:** **yes** (optional shock, never tied to a task; suppressed during any player's `Face it`; silent fallback: door opens, pendulum swings quietly).
- **Sees / hears:** The unwound side-table clock lets out one harsh brass chime (`metal`, loud); its door snaps open, hands jerk to 12:00, pendulum swings hard 4 s then freezes, and standing lanterns dip briefly. **If somebody has already stopped the clock tonight, it stays silent for the rest of the night.**
- **When:** Second or third watch, player within 3 m of side table with back turned, only while the clock has not been stopped and no player in the room is in `Face it`.
- **Phones:** All phones in living room (muffled next door).
- **Parts & states:** `living.clock.door` (`leaf: shut/open`, left hinge); `living.clock.pendulum` (`pose 0` still, `pose 1` ±0.25 rad, `pose 2` stopped/wedged); `living.clock.hands` (`pose 0` 11:55, `pose 1` 12:00).
- **Frequency:** Once per night (`LOUD_GAP = 45 s`, never if stopped).
- **Wrong belief:** A friend failed a task or rang the clock to summon the ghost.

## 2. Old Master Shen's bedroom 老爷房

### master.medicine_drawer (Quiet · New)
- **Room:** Old master (`master.`) · **Loud:** no
- **Sees / hears:** Silent. All medicine-chest drawers start flush (`shut`). After searching behind the bed or wardrobe, the top drawer stands eased open 0.08 m (`pose 1`) with one unopened herb packet resting on the chest top.
- **When:** Player looks away from the chest >= 4 s after touching another object.
- **Phones:** All phones (shared `pose`).
- **Parts & states:** `master.medicine_chest.drawer1` (`leaf: shut/open`, ajar slide `[0, -0.08, 0]`); `master.herb_packet1` (`place: drawer1` / `chest_top`).
- **Frequency:** Once per night.
- **Wrong belief:** A friend slipped in behind them to search or hide a task piece.

### master.bolster_breath (Different on each phone · Upgrades breathing bolster)
- **Room:** Old master (`master.`) · **Loud:** no
- **Sees / hears:** Through half-parted canopy curtains, the bolster in robe and cap slowly rises and falls (`0.03 m`, 3.5 s cycle) with a faint dry wheeze — **one phone only**. Pull the curtain wide open and it freezes flat. Other phones see a still bolster.
- **When:** Two players in the room, or one peering through half-open canopy curtains.
- **Phones:** One phone only (local loop + quiet sound).
- **Parts & states:** `master.bolster` (`pose 0` still, `pose 1` breathing scale/lift pivot); `master.cap` (`on: master.bolster`); shared canopy `curtain` (`shut`/`open`).
- **Frequency:** Up to twice per night.
- **Wrong belief:** Player A swears someone is in the bed while Player B sees nothing and thinks Player A is stalling.

### master.peephole_eye (Stronger · New · Loud 2/5)
- **Room:** Old master (`master.`) · **Loud:** **yes** (optional shock, never tied to a task; suppressed during `Face it`; silent fallback: distant silhouette across the living room, no knock).
- **Sees / hears:** On the second peep behind the canopy bed, the hole blacks out for 0.5 s, then a pale eye and wide hat brim press right against the far side, paired with one sharp knock (`wood`, loud) and a night-lamp flicker.
- **When:** Second peephole look, second watch or later, not in `Face it`.
- **Phones:** Peeker gets eye + knock; any friend in the living room hears a knock from an empty wall.
- **Parts & states:** `master.peephole.view` (flat swap plane: `pose 0` empty room, `pose 1` far figure, `pose 2` close eye); `master.night_lamp` (`flame: lit/out`).
- **Frequency:** Once per night (`LOUD_GAP = 45 s`).
- **Wrong belief:** The peeker thinks a friend in the living room banged the wall — or wasn't actually in the room they claimed.

## 3. The youngest child's bedroom 小少爷房

*(No child hurt or dead; dread comes from who came to play.)*

### child.wall_hat (Quiet · New)
- **Room:** Child (`child.`) · **Loud:** no
- **Sees / hears:** Silent. Chalk drawings on the plaster wall advance one frame between visits: the wide hat steps closer to the five family figures until the third watch shows `N + 1` figures (players in room plus one).
- **When:** Once per watch, or after room stays empty >= 25 s.
- **Phones:** All phones (shared `pose`).
- **Parts & states:** `child.drawing_wall.panel` (flat swap plane, `pose 0..3`, 4 textures on one square sheet).
- **Frequency:** Up to 3 advances per night.
- **Wrong belief:** A friend used `mark` as a prank, or the extra figure proves someone in the room is converted.

### child.rocking_horse (Different on each phone · Upgrades rocking horse)
- **Room:** Child (`child.`) · **Loud:** no
- **Sees / hears:** Right after two players pass the rocking horse, it rocks three cycles (`±0.18 rad`) with soft dry wood creaks — **trailing player's phone only**. For the leading player it stays motionless.
- **When:** Two players walk within 2 m of the horse, or solo player walks past facing the bed.
- **Phones:** One phone only (local cycle + quiet creak).
- **Parts & states:** `child.rocking_horse` (`pose 0` level, `pose 1` +0.18 rad, `pose 2` -0.18 rad, floor pivot `z = 0`).
- **Frequency:** Up to twice per night.
- **Wrong belief:** The trailing player thinks their friend brushed it on purpose or is lying about nothing moving.

### child.rattle_lid (Stronger · New · Loud 3/5)
- **Room:** Child (`child.`) · **Loud:** **yes** (optional shock, never tied to a task; suppressed during `Face it`; silent fallback: lid lifts 0.04 m and settles shut silently).
- **Sees / hears:** While the toy chest is shut, the rattle drum beats twice sharply (`wood`+`paper`, loud) from *inside* the closed box and the lid jolts 0.06 m and clacks shut — even while the real rattle drum sits visibly outside. Opening shows the box empty.
- **When:** Second or third watch, player's back turned to toy chest, not in `Face it`.
- **Phones:** All phones in the child's room.
- **Parts & states:** `child.toy_chest.lid` (`leaf: shut/open`, rear hinge + `pose 1` 0.08 rad jolt); `child.rattle_drum` (`pose 0` still, `pose 1` spun 0.5 rad).
- **Frequency:** Once per night (`LOUD_GAP = 45 s`).
- **Wrong belief:** Something small hides in the chest, or a friend just slammed the lid after sabotaging it.

## 4. The servants' room 下房

### servants.seventh_quilt (Quiet · New)
- **Room:** Servants (`servants.`) · **Loud:** no
- **Sees / hears:** Silent. After a player rolls the seventh quilt neatly, leaving the room empty for 30 s spreads it flat again visually with a fresh pillow hollow and shoes turned toward the bed. **Visual only: a finished task step stays finished and never resets progress.**
- **When:** Room empty >= 30 s after rolling, or at watch change.
- **Phones:** All phones (shared state).
- **Parts & states:** Shared `quilt` (`rolled`/`spread`/`thrown_back`), `pillow` (`flat`/`hollow`), `shoes` (`pose 0` away, `pose 1` toward bed).
- **Frequency:** Up to twice per night.
- **Wrong belief:** A converted friend slipped down the alley and tried to undo their work.

### servants.curtain_shadow (Different on each phone · New)
- **Room:** Servants (`servants.`) · **Loud:** no
- **Sees / hears:** Silent. Lantern light hitting the shut middle curtain shows two black opera-boot toes resting flat on the floor 0.10 m beneath the hem (nothing hanging) — **one phone only**. Pull the curtain open and the brick floor is bare.
- **When:** Player approaches within 2.5 m of shut curtain with lit lantern, second watch or later.
- **Phones:** One phone only (local visibility toggle while `leaf == shut`).
- **Parts & states:** `servants.middle_curtain` (`leaf: shut/open`, rail slide); `servants.curtain_feet` (floor boot tips, `shown` locally while shut).
- **Frequency:** Once per night per phone.
- **Wrong belief:** Player A backs away insisting someone hides behind the curtain while Player B opens it to an empty bed and thinks Player A stalled them.

### servants.all_bells (Stronger · Upgrades the bells · Loud 4/5)
- **Room:** Servants (`servants.`) · **Loud:** **yes** (optional shock, never tied to a task; suppressed during `Face it`; silent fallback: only the sixth extra bell swings hard in silence).
- **Sees / hears:** All **six bells** on the board (master, lady, child, daughter, eldest son, plus one extra) clatter together (`metal`, loud) for 3 s, then stop dead — leaving **only the sixth extra bell** swinging slowly for 5 s more.
- **When:** Second or third watch, player near bell board or stove opening, not in `Face it`.
- **Phones:** All phones in servants' room (faint rattle in alley).
- **Parts & states:** `servants.bell_board.bell1..6` (six bells, each a separate child hinged at top loop: `pose 0` still, `pose 1` ±0.10 rad, `pose 2` ±0.35 rad).
- **Frequency:** Once per night (`LOUD_GAP = 45 s`).
- **Wrong belief:** A converted friend in the alley yanked all cords to ruin the bells as a tracking tool.

## 5. The lady's bedroom 太太房

### lady.key_swing (Quiet · New)
- **Room:** Lady (`lady.`) · **Loud:** no
- **Sees / hears:** Open the key cupboard and all tagged keys hang still — except the untagged key, which sways gently (±0.12 rad) with a faint tap (`metal`, quiet) as if just hung back. On a later visit it is gone, then back again.
- **When:** Key cupboard opened after the first watch.
- **Phones:** All phones (shared `pose`).
- **Parts & states:** `lady.key_cupboard.door` (`leaf: shut/open`); `lady.key_untagged` (`pose 0` still, `pose 1` ±0.12 rad sway on hook pivot, `pose 2` hidden).
- **Frequency:** Up to twice per night.
- **Wrong belief:** Another player was just in the cupboard and took a key without saying so.

### lady.mirror_curtain (Different on each phone · Upgrades the mirror)
- **Room:** Lady (`lady.`) · **Loud:** no
- **Sees / hears:** Silent. Uncover the dressing-table mirror: Phone A sees the bed curtain behind them pulled wide open with a hollowed pillow (turn round: real curtain is shut). Phone B beside them sees the curtain shut, or a dark shoulder behind it.
- **When:** Whenever `lady.mirror.cloth` is uncovered.
- **Phones:** Different painted reflection per phone (never tied to conversion).
- **Parts & states:** `lady.mirror.cloth` (`leaf: shut/open`); `lady.mirror.glass` (flat swap plane: `pose 0` shut, `pose 1` open + hollow pillow, `pose 2` shut + shoulder); shared bed `curtain` (`shut`/`open`).
- **Frequency:** Up to 3 times per night.
- **Wrong belief:** Two friends argue over what the glass showed and suspect each other of lying to hide conversion.

### lady.shrine_flame (Stronger · New · Loud 5/5)
- **Room:** Lady (`lady.`) · **Loud:** **yes** (optional shock, never tied to a task; suppressed during `Face it`; silent fallback: candle lights and dies silently and drawer eases open).
- **Sees / hears:** The cold shrine candle flares tall (`flame: lit`) while the player faces the clothes chest; 2 s later a sharp exhale (`cloth`, loud) blows past their ear, snuffing the candle, dipping their lantern brightness for 1 s (never extinguishing it), and sliding the jewel box's bottom drawer 0.12 m open.
- **When:** Second or third watch, player between dressing table and shrine shelf, not in `Face it`.
- **Phones:** All phones in the room see candle + drawer; exhale plays loudest on nearest player.
- **Parts & states:** `lady.shrine_candle` (`flame: out/lit`, light node); `lady.jewel_box.drawer3` (`leaf: shut/open`, slide `[0, -0.12, 0]`).
- **Frequency:** Once per night (`LOUD_GAP = 45 s`).
- **Wrong belief:** A converted friend is standing right behind them blowing at their lantern.

## Moving parts summary for modellers

| Room | Separate movable / swap nodes needed |
| --- | --- |
| Living | `stool6` (slide), `bowl6.chopsticks` (pose), `portrait3.canvas` (1 swap plane), `clock.door`/`pendulum`/`hands` (hinge/pivots) |
| Master | `medicine_chest.drawer1` (slide), `herb_packet1` (place), `bolster` (breath pivot), `cap`, `peephole.view` (swap), `night_lamp` (flame) |
| Child | `drawing_wall.panel` (swap), `rocking_horse` (floor pivot), `toy_chest.lid` (hinge+jolt), `rattle_drum` (spin) |
| Servants | Shared `quilt`/`pillow`/`shoes`, `middle_curtain` (slide), `curtain_feet` (floor toggle), `bell_board.bell1..6` (6 top pivots) |
| Lady | `key_cupboard.door` (hinge), `key_untagged` (hook pivot), `mirror.cloth` (leaf), `mirror.glass` (swap), `shrine_candle` (flame), `jewel_box.drawer3` (slide) |

## What I checked and what I am unsure of

**Checked (A2):** All 5 review points applied — `living.clock_strike` stays silent once stopped; `servants.seventh_quilt` is visual only and never undoes task progress; `living.portrait_gaze` uses one portrait (`living.portrait3.canvas`); all 5 loud scares suppressed during a player's `Face it` part; `servants.bell_board` settled at 6 bells (`bell1..6`). Still 15 scares, 5 loud max, 5 upgrades max, under 3,000 words.

**Unsure of:**
1. **`servants.curtain_feet` prop:** If modellers want zero extra geometry, shared `shoes` from Part 1 can sit locally behind the curtain hem instead.
2. **Peephole geometry (`master.peephole_eye`):** If live 3D uses a true cut hole into the living room rather than a flat swap plane, `pose 2` simply toggles a flat close-eye card directly on the living-room face of the hole for the peeking phone only.
