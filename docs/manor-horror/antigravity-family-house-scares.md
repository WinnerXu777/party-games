# Scares for the five rooms of the family house 内宅异象

Proposal by Antigravity, 25 December 2026. Fifteen self-running house scares across the five downstairs rooms (three per room: one quiet, one different on each phone, one stronger). Checked against `living-quarters.md`, `scenes.md`, `objects.md`, and `games/toomany/scares.js` on `origin/round-eleven-manor-horror`.

## Three best points

1. **Per-phone scares fuel suspicion without ever naming the converted player:** In every room, one scare shows a different truth on two phones standing side by side (a turning portrait, a breathing bolster, a rocking horse, feet under a curtain, a mismatching mirror) — creating honest arguments between friends without ever leaking who is converted.
2. **Every scare maps to discrete `objects.md` nodes and states (zero physics):** Modellers get an exact list of separate hinges, slides, poses, and flat swap planes needed in parts 2–6, and every state looks right on its own for late-joining phones.
3. **Silent-phone and toggle-safe by design:** Exactly five scares are loud (`LOUD_GAP = 45 s`, matching `scares.js`), none matters for a task, and every sound has a simultaneous visual cue so players on silent phones never miss a scare.

## Upgrades to existing `living-quarters.md` scares (5 of 5 allowed)

| Existing scare in `living-quarters.md` | Upgraded here as | What is improved |
| --- | --- | --- |
| Moving chair (living room) | `living.sixth_stool` | Two silent slide steps + chopsticks shifting upright while backs are turned |
| Breathing bolster (old master) | `master.bolster_breath` | One phone only, freezes the instant the curtain is pulled wide open |
| Rocking horse (youngest child) | `child.rocking_horse` | Rocks only on the trailing player's phone while staying dead still for the leader |
| The bells (servants' room) | `servants.all_bells` | All bells ring together then stop dead, leaving only the extra bell still swinging |
| Covered mirror (lady's room) | `lady.mirror_curtain` | Two phones beside the mirror see different painted reflections of the bed behind them |

---

## 1. Living room 大堂

### living.sixth_stool (Quiet · Upgrades moving chair)
- **Room:** Living room (`living.`) · **Loud:** no
- **Sees / hears:** Silent. The sixth stool at the round table slides 0.18 m closer to the table edge each time nobody looks, and the chopsticks in the sixth bowl stand upright (`pose 1`). Most players only notice on their second pass when the aisle beside the table feels narrower.
- **When:** A player enters, turns away > 110° for >= 3 s, or leaves and returns after > 20 s.
- **Phones:** All phones (shared server `pose`).
- **Model parts & states:** `living.stool6` (`pose 0` pulled out, `pose 1` halfway, `pose 2` tucked against table rim, slide `[0, 0.18, 0]`); `living.bowl6.chopsticks` (`pose 0` flat, `pose 1` upright).
- **How often:** Up to 2 steps per night (never resets).
- **Wrong belief:** A friend who passed through earlier nudged the stool or sat down in the dark.

### living.portrait_gaze (Different on each phone · New)
- **Room:** Living room (`living.`) · **Loud:** no
- **Sees / hears:** Silent. As Phone A's lantern sweeps across the six hanging portraits, one portrait's painted face swaps to look sideways straight toward whichever friend stands nearest the back screen (or toward a random player in the room). On Phone B, the portrait looks straight ahead as normal.
- **When:** Two players are in the living room, second watch or later, when Phone A illuminates the portraits.
- **Phones:** One phone only (chosen at random; never tied to conversion).
- **Model parts & states:** `living.portrait1..6.canvas` (flat swap plane, `pose 0` straight gaze, `pose 1` eyes/head angled left/right).
- **How often:** Once per night per phone.
- **Wrong belief:** Player A thinks the house is warning them that Player B is converted, when the target is purely random.

### living.clock_strike (Stronger · New · Loud 1/5)
- **Room:** Living room (`living.`) · **Loud:** **yes** (optional shock, never tied to a task; when loud shocks are off, door opens and pendulum swings silently).
- **Sees / hears:** The unwound clock on the long side table lets out one harsh brass chime (`metal`, loud) while its glass door snaps open, hands jerk to midnight, pendulum swings hard for 4 s then freezes, and both standing lanterns dip briefly.
- **When:** Second or third watch, when a player stands within 3 m of the long side table with their back to it.
- **Phones:** All phones in the living room (muffled in adjacent bedrooms).
- **Model parts & states:** `living.clock.door` (`leaf: shut/open`, left vertical hinge); `living.clock.pendulum` (`pose 0` still, `pose 1` swing ±0.25 rad); `living.clock.hands` (`pose 0` 11:55, `pose 1` 12:00).
- **How often:** Once per night (`LOUD_GAP = 45 s`).
- **Wrong belief:** A friend tripped a trap or rang the clock to summon the ghost.

---

## 2. Old Master Shen's bedroom 老爷房

### master.medicine_drawer (Quiet · New)
- **Room:** Old master (`master.`) · **Loud:** no
- **Sees / hears:** Silent. On the first visit all drawers of the medicine chest sit flush (`shut`). After the player searches behind the canopy bed or wardrobe and turns back, the top drawer stands eased open by 0.08 m (`pose 1`) with an unopened herbal packet slid onto the top edge.
- **When:** Player looks away from the medicine chest for >= 4 s after touching another object in the room.
- **Phones:** All phones (shared `pose`).
- **Model parts & states:** `master.medicine_chest.drawer1` (`leaf: shut/open`, plus `pose 1` ajar slide `[0, -0.08, 0]`); `master.herb_packet1` (`place: drawer1` / `chest_top`).
- **How often:** Once per night.
- **Wrong belief:** A friend slipped in behind them to search the medicine chest or hide a task piece.

### master.bolster_breath (Different on each phone · Upgrades breathing bolster)
- **Room:** Old master (`master.`) · **Loud:** no
- **Sees / hears:** Through half-parted canopy curtains, the bolster in Old Master Shen's robe and cap slowly rises and falls (`0.03 m` cycle every 3.5 s) with a dry quiet wheeze — **only on one phone**. Pull the curtain wide open and the bolster freezes flat immediately. On all other phones it is visibly a stiff pillow roll.
- **When:** Two players are in the room, or one player approaches the canopy bed while its curtain is half-open.
- **Phones:** One phone only (local animation + local quiet sound).
- **Model parts & states:** `master.bolster` (`pose 0` still, `pose 1` breathing scale/lift cycle on center pivot); `master.cap` (`on: master.bolster`); shared canopy `curtain` (`shut` / `open`).
- **How often:** Up to twice per night.
- **Wrong belief:** Player A swears someone is hiding in the bed while Player B sees nothing and suspects Player A is stalling or lying.

### master.peephole_eye (Stronger · New · Loud 2/5)
- **Room:** Old master (`master.`) · **Loud:** **yes** (optional shock, never tied to a task; when loud shocks are off, replaces close eye + knock with a silent silhouette across the living room).
- **Sees / hears:** On the second look through the peephole behind the canopy bed, the hole goes black for 0.5 s, then a pale eye and wide hat brim fill the far side right against the plaster, paired with a single sharp knock (`wood`, loud) on the living-room side of the wall while the night lamp flickers.
- **When:** Second time a player uses the peephole, second watch or later.
- **Phones:** Peeking phone sees the eye and hears the close knock; any friend in the living room hears only a knock from an empty wall.
- **Model parts & states:** `master.peephole.view` (flat swap plane behind the hole: `pose 0` empty living room, `pose 1` figure across room, `pose 2` close eye); `master.night_lamp` (`flame: lit/out`).
- **How often:** Once per night (`LOUD_GAP = 45 s`).
- **Wrong belief:** The peeker thinks a friend in the living room banged the wall to spook them — or realizes nobody was actually standing where their friend claimed to be.

---

## 3. The youngest child's bedroom 小少爷房

*(Nothing here shows a child hurt or dead; the fear is about who came to play.)*

### child.wall_hat (Quiet · New)
- **Room:** Youngest child (`child.`) · **Loud:** no
- **Sees / hears:** Silent. The chalk drawings on the plaster wall advance one frame between visits: the wide-brimmed hat steps closer to the five family figures until, by the third watch, the family is gone and the wall holds `N + 1` figures (matching players in the room, plus one).
- **When:** Advances once per watch, or after the room is empty for >= 25 s.
- **Phones:** All phones (shared `pose` state).
- **Model parts & states:** `child.drawing_wall.panel` (flat swap plane on plaster wall, `pose 0..3`, 4 frames fitting one square texture).
- **How often:** Up to 3 advances across the night.
- **Wrong belief:** A friend used `mark` on the wall as a prank, or the extra figure proves one friend in the room is converted.

### child.rocking_horse (Different on each phone · Upgrades rocking horse)
- **Room:** Youngest child (`child.`) · **Loud:** no
- **Sees / hears:** Just after two players pass the rocking horse, it rocks gently three times (`±0.18 rad`) with soft dry wood creaks — **only on the trailing player's phone**. On the leading player's phone, the horse never moves.
- **When:** Two players walk within 2 m of the rocking horse, or a solo player passes while facing the child's bed.
- **Phones:** One phone only (local pose cycle + local creak).
- **Model parts & states:** `child.rocking_horse` (`pose 0` level, `pose 1` forward +0.18 rad, `pose 2` back -0.18 rad, pivot on rocker floor contact `z = 0`).
- **How often:** Up to twice per night.
- **Wrong belief:** The trailing player thinks their friend brushed the horse on purpose, or that the ghost just slipped past behind them while their friend claims nothing moved.

### child.rattle_lid (Stronger · New · Loud 3/5)
- **Room:** Youngest child (`child.`) · **Loud:** **yes** (optional shock, never tied to a task; when loud shocks are off, chest lid lifts 0.04 m and settles shut silently).
- **Sees / hears:** While the toy chest is shut, the rattle drum (`拨浪鼓`) beats twice sharply (`wood` + `paper`, loud) from *inside* the closed chest, and the lid jolts upward 0.06 m and drops shut with a clack — even while the rattle drum sits visibly outside on the floor or bed. Opening the chest shows it empty.
- **When:** Second or third watch, while a player has their back to the toy chest (e.g., facing the corner stool or wall drawings).
- **Phones:** All phones in the child's room.
- **Model parts & states:** `child.toy_chest.lid` (`leaf: shut/open`, rear hinge, plus `pose 1` brief 0.08 rad jolt); `child.rattle_drum` (`pose 0` still, `pose 1` rotated 0.5 rad on handle).
- **How often:** Once per night (`LOUD_GAP = 45 s`).
- **Wrong belief:** Something small is hiding inside the toy chest right now, or a friend behind them just slammed the lid after sabotaging the box.

---

## 4. The servants' room 下房

### servants.seventh_quilt (Quiet · New)
- **Room:** Servants' room (`servants.`) · **Loud:** no
- **Sees / hears:** Silent. After a player rolls up the seventh quilt on the long brick bed, leaving the room empty for 30 s causes the seventh quilt to spread flat again with a fresh hollow in its pillow and shoes turned inward toward the bed.
- **When:** Room empty >= 30 s after the quilt was rolled, or at watch change.
- **Phones:** All phones (shared state).
- **Model parts & states:** Shared `quilt` (`rolled` / `spread` / `thrown_back`); shared `pillow` (`flat` / `hollow`); shared `shoes` (`pose 0` away, `pose 1` pointing at bed).
- **How often:** Up to twice per night.
- **Wrong belief:** A converted friend came through the back alley and deliberately undid their errand.

### servants.curtain_shadow (Different on each phone · New)
- **Room:** Servants' room (`servants.`) · **Loud:** no
- **Sees / hears:** Silent. When lantern light hits the closed middle curtain dividing the long bed, **one phone only** sees the tips of a pair of black opera boots resting flat on the floor 0.10 m below the curtain hem, pointing straight at them (nothing hanging). Pull the curtain open and the floor is bare. Other phones see only empty brick beneath the hem.
- **When:** Player approaches within 2.5 m of the shut middle curtain with lantern lit, second watch or later.
- **Phones:** One phone only (local visibility toggle while `leaf == shut`).
- **Model parts & states:** `servants.middle_curtain` (`leaf: shut/open`, slide along rail); `servants.curtain_feet` (low floor boot tips, `shown` only on local trigger while curtain is `shut`).
- **How often:** Once per night per phone.
- **Wrong belief:** Player A backs away convinced someone is hiding behind the curtain, while Player B opens it to an empty bed and thinks Player A cried wolf to stall them.

### servants.all_bells (Stronger · Upgrades the bells · Loud 4/5)
- **Room:** Servants' room (`servants.`) · **Loud:** **yes** (optional shock, never tied to a task; when loud shocks are off, only the extra unnamed bell swings hard in silence).
- **Sees / hears:** Every bell on the bell board rings together in a rising brass burst (`metal`, loud) for 3 s, then cuts dead all at once — leaving **only the extra nameless bell** swaying slowly for another 5 s.
- **When:** Second or third watch, while a player is near the bell board or searching the stove opening under the bed.
- **Phones:** All phones in the servants' room (faint rattle audible in the back alley).
- **Model parts & states:** `servants.bell_board.bell1..7` (each bell a separate child node hinged at its top loop: `pose 0` still, `pose 1` gentle tremble ±0.10 rad, `pose 2` violent swing ±0.35 rad).
- **How often:** Once per night (`LOUD_GAP = 45 s`).
- **Wrong belief:** Someone in the back alley pulled all the bell cords at once to blind the room's warning system.

---

## 5. The lady's bedroom 太太房

### lady.key_swing (Quiet · New)
- **Room:** Lady's room (`lady.`) · **Loud:** no
- **Sees / hears:** Open the key cupboard and every tagged key hangs dead still — except the single untagged key, which sways gently (±0.12 rad) with a faint quiet tap (`metal`, quiet) as if just hung back up seconds ago. On a later visit it is absent from the hook, then back again.
- **When:** Key cupboard door opened after the first watch.
- **Phones:** All phones (shared `pose`).
- **Model parts & states:** `lady.key_cupboard.door` (`leaf: shut/open`, side hinge); `lady.key_untagged` (`pose 0` still, `pose 1` gentle sway ±0.12 rad on hook pivot, `pose 2` hidden).
- **How often:** Up to twice per night.
- **Wrong belief:** Another player was just in the key cupboard moments earlier and pocketed a key without telling anyone.

### lady.mirror_curtain (Different on each phone · Upgrades the mirror)
- **Room:** Lady's room (`lady.`) · **Loud:** no
- **Sees / hears:** Silent. Lift the cloth off the dressing-table mirror: Phone A sees the bed behind them with its curtain pulled wide open and a hollowed pillow (turn round and the real curtain is shut). Phone B standing right beside them sees the curtain shut, or sees a dark shoulder behind the shut curtain.
- **When:** Whenever `lady.mirror.cloth` is lifted or moved off the glass.
- **Phones:** Different on each phone (painted reflection texture selected per phone; never tied to conversion).
- **Model parts & states:** `lady.mirror.cloth` (`leaf: shut/open`); `lady.mirror.glass` (flat swap plane, `pose 0` shut curtain, `pose 1` open curtain + hollow pillow, `pose 2` shut curtain + shoulder shadow); shared bed `curtain` (`shut` / `open`).
- **How often:** Up to 3 times per night (once per uncover).
- **Wrong belief:** Two friends argue over what the glass showed and suspect one another of lying to hide being converted.

### lady.shrine_flame (Stronger · New · Loud 5/5)
- **Room:** Lady's room (`lady.`) · **Loud:** **yes** (optional shock, never tied to a task; when loud shocks are off, candle lights and dies silently and drawer eases open without the exhale).
- **Sees / hears:** The cold shrine candle flares tall by itself (`flame: lit`) while the player faces the clothes chest; 2 s later a sharp exhale (`cloth`, loud) sweeps past their ear, snuffing the shrine candle, briefly dipping their lantern brightness for 1 s (never extinguishing it), and sliding the jewel box's bottom drawer 0.12 m open.
- **When:** Second or third watch, while a player stands between the dressing table and shrine shelf.
- **Phones:** All phones in the room see candle + drawer; sharp exhale plays loudest on the player closest to the shrine.
- **Model parts & states:** `lady.shrine_candle` (`flame: out/lit`, light node); `lady.jewel_box.drawer3` (`leaf: shut/open`, slide `[0, -0.12, 0]`).
- **How often:** Once per night (`LOUD_GAP = 45 s`).
- **Wrong belief:** A converted friend is right behind them in the dark trying to blow out their lantern.

---

## Summary of moving parts for the room modellers

| Room | Parts that must be separate nodes | Pivot / slide / swap |
| --- | --- | --- |
| Living (`living.`) | `stool6`, `bowl6.chopsticks`, `portrait1..6.canvas`, `clock.door`, `clock.pendulum`, `clock.hands` | Slide stool; swap canvas plane; door hinge + pendulum/hand pivots |
| Old master (`master.`) | `medicine_chest.drawer1`, `herb_packet1`, `bolster`, `cap`, `peephole.view`, `night_lamp` | Slide drawer; center pivot on bolster; flat swap plane behind peephole |
| Youngest child (`child.`) | `drawing_wall.panel`, `rocking_horse`, `toy_chest.lid`, `rattle_drum` | Flat swap plane on wall; floor-contact pivot on horse; rear hinge on chest lid |
| Servants (`servants.`) | Shared `quilt`/`pillow`/`shoes`, `middle_curtain`, `curtain_feet`, `bell_board.bell1..7` | Slide curtain; toggle floor boot tips; individual top-loop hinge on each bell |
| Lady (`lady.`) | `key_cupboard.door`, `key_untagged`, `mirror.cloth`, `mirror.glass`, `shrine_candle`, `jewel_box.drawer3` | Door hinge + key hook pivot; flat swap mirror plane; flame light + slide drawer |

## What I checked and what I am unsure of

**Checked:**
- **Counts & tiers:** Exactly 15 scares (3 per room: 1 quiet, 1 different on each phone, 1 stronger).
- **Loud shock cap:** Exactly 5 loud scares (`living.clock_strike`, `master.peephole_eye`, `child.rattle_lid`, `servants.all_bells`, `lady.shrine_flame`); none affects a task or gameplay state; all respect `LOUD_GAP = 45 s` and have silent/visual fallbacks.
- **Upgrades cap:** Exactly 5 upgrades of `living-quarters.md` scares (`living.sixth_stool`, `master.bolster_breath`, `child.rocking_horse`, `servants.all_bells`, `lady.mirror_curtain`).
- **Inventory & rules:** Every object named is in `living-quarters.md` ("Must have" or shared furniture); zero scares prove who is converted; no child hurt/dead; nothing hanging like a person; no killer named; no bolts explained; no closing gong; under 3,000 words.

**Unsure of:**
1. **`servants.curtain_feet` asset:** The tips of two black boots peeking beneath the middle curtain are a tiny local scare prop (not a new furniture piece, and resting flat on the floor). If modellers prefer zero extra scare geometry, the shared `shoes` prop from Part 1 can be reused locally behind the hem instead.
2. **Exact count of bells on `servants.bell_board`:** `living-quarters.md` says "one little bell for each bedroom" plus one extra bell. Downstairs has four bedrooms (master, lady, child, servants) plus living room, and upstairs has two bedrooms (daughter, eldest son) — so whether the board holds 5, 6, or 7 bells depends on whether the modeller counts downstairs bedrooms only or the whole house. I labelled them `bell1..7` as a placeholder for the family-house modeller to fix.
3. **Peephole view (`master.peephole_eye`):** In live 3D, players might actually see the real live living room through a true cut hole rather than a flat swap plane. If the hole is real geometry, `pose 2` simply pops a close flat eye/brim billboard directly on the living-room side of the opening (`shown` only to the peeking phone).
