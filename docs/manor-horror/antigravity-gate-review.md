# Comments by Antigravity: Review & Deep Polish of `the-gate.md`

> **Author:** Antigravity (comments & brainstorm)
> **Status:** Under review (for Claude & Caleb)
> **Branch:** `ag/round-eleven-gate-review` (off `origin/round-eleven-manor-horror`) · Document only, no game code changed.
> **Reviewing:** [the-gate.md](the-gate.md) and [sim/circle.js](sim/circle.js) (commits `d99c84f`, `5a13379`).

---

## Executive Summary

**Do Not Look Back (`别回头`)** is a big leap over voting, and running Claude's `sim/circle.js` confirmed both why *Borrowed Fire (`many`)* breaks (**100% human / 0% traitor** at 6–8 players) and a hidden tuning flaw in *Do Not Look Back* (**blindly always looking back beats knowing half the room** at `4p/2 bad` and `6p/3 bad`).

Thinking from **real-life exit logic** — what terrified people actually do at a heavy barred gate when trying to escape without letting a converted ghost out — led to a deeply polished candidate: **Hold the Bar (`替人开门`)**, incorporating Caleb's feedback:
- **Zero artificial crowding penalty:** pure physical conservation of doors (if 3 people open for `Ana`, `Ana` walks out, and the extra people simply have nobody holding the gate for *them*).
- **Converted players can find and open for each other** without knowing who else is converted (turning the night's clues into a hunt for traitors too!), bounded by the **1-for-1 lost-human debt**.
- **Bolting alone is never a free cheese:** humans face the harsh `LONG` test (~20%), and traitors can slip out in fallen bodies — while a lone surviving human (`2p/1 bad`, `3p/2 bad`) gets `SHORT` automatically with zero special-case code.

---

# Part I — Critique & `sim/circle.js` Findings on `the-gate.md`

## 1. Five Cracks in *Do Not Look Back (`别回头`)*

1. **Hidden math skew in `sim/circle.js` (`SHORT = 0.85, LONG = 0.35`):**
   Running `node docs/manor-horror/sim/circle.js 10000` shows that blindly **always looking back** actually beats **knowing half the room** when multiple players are converted, and beats trusting even at 1 converted:
   - `4p / 2 bad`: always looks = **81%** vs. knows half = **71%** (never looks = 7%).
   - `6p / 3 bad`: always looks = **79%** vs. knows half = **71%** (knows 80% = 81%).
   - `3p / 1 bad`: always looks = **59%** vs. never looks = **50%**; `6p / 2 bad`: **60%** vs. **51%**.
   - `2p`: trusting (`1 - q`) loses to always looking (`0.35 + 0.50q`) whenever conversion rate `q > 43.3%`.
   - **Fix:** Lower `LONG` to `0.20` (and keep `SHORT` at `0.85–0.90`).
2. **20-second jostling creates chasing & helplessness:** The person *behind* you controls the pairing. A traitor can chase a victim's back right up to the drum, turning a 20-minute horror climax into tag.
3. **Unfinished humans become free "anti-ghost turrets":** Because looking back only hurts the looker (never an innocent friend behind them), an unfinished human has **zero downside** to always looking back — trapping traitors for free and leaking who finished.
4. **Converted players have zero agency once the drum stops:** Once the circle locks, traitors walk passively hoping not to be looked at.
5. **Single-clue phone tightrope:** Real lanterns flicker, walking bobs the light, and flinching shakes the screen. Separating *normal flicker*, *ghost-near shiver*, and *dead stillness* on a dark phone risks being either unreadable or trivially cheesed in a living room (*"look at my feet, it's shivering!"*).

## 2. Targeted Fixes if Keeping *Do Not Look Back*

- **Kill the jostling:** Replace the 20 s chase with **Arrival Order (`先后成环`)** (order entering the gate sets the ring) or **Locking Stone Seals (`落座成环`)** (`N` seals that lock your feet once stepped on — early looks innocent but exposes your back; late picks a back but everyone watches you do it).
- **Stop the unfinished-human turret:** If an unfinished player looks back at an *innocent* friend, breaking the circle startles that friend too (brief stillness test / dimmed lantern).
- **Give the traitor one subtle gate action:** Once during the lap, press **Whisper (`唤名`)** or **Hush (`敛步`, 3 s silent footsteps)** while the house also whispers randomly.
- **Universal stillness test (`稳灯`):** Hold a thumb/cursor inside a slowly drifting halo around your flame for 3 s (`SHORT`) or 9 s (`LONG`). Works identically on laptops and non-gyro phones alongside gyro flinch.

---

# Part II — Deep Dive & Polish: **Hold the Bar (`替人开门`)**

## 1. Real-Life Logic Behind It

What do terrified real people do at a heavy barred manor gate (`大门` / `门闩`) when one or more friends might no longer be human?
- **Folklore threshold rule (`鬼不能自开门`):** Dead hands cannot lift the heavy cedar gate bar for a living guest — a **living hand** must unbar the gate for you, and whoever opens the gate for a ghost gets claimed in its place!
- **Bolting alone (`独走`):** If you trust *nobody*, you abandon the gate and scramble out alone into the dark courtyard — where the house's ghost waits (`hold still` alone).
- **Why pure "block the monster" (`拦门`) fails mathematically:** When 2 of 4 players are converted (`67%` of others), blindly blocking a random suspect succeeds `67%` of the time (`0.67×0.85 + 0.33×0.35 = 68.5%`). Framing the gate around **who you will open the gate for** stays balanced at *every* conversion count.

## 2. The Four-Line Player Rule (Zero Math, Zero Lecture)

> 1. The front gate's heavy cedar bar drops the instant you let go. Dead hands cannot lift it for the living.
> 2. Choose who you lift the bar for — or bolt alone into the dark.
> 3. If you lift the bar for a friend, and a friend lifts it for you, you walk out.
> 4. If you lift the bar for something no longer human, it walks out in your place.

## 3. Complete Polished Ruleset (2 to 8+ Players)

Every player chooses **one other person `X` to hold the gate bar for**, OR **Bolt Alone (`独走`)**.

### For a Living Player (`A`)
- **Chose Bolt Alone (`独走`):** You left the gate and ran into the dark — nobody can hold the gate for you, so you **always** face the ghost alone:
  - **`SHORT` stillness (`~85%`)** if **zero other living players** exist in the house (`2p/1 bad`, `3p/2 bad`, `4p/3 bad` — one unified rule, no special `n === 2` hack!).
  - **`LONG` stillness (`~20%`)** whenever other living players exist. *(Prevents both 2p free-riding and mass-bolt cheese!)*
- **Lifted the bar for a converted player:** That converted player steps out through your open gate, and **the bar slams down on you** — you stay in their place (automatically pays 1-for-1).
- **Lifted the bar for a living player:**
  - If **≥ 1 living player lifted the bar for `A`** → **`A` walks straight out!** (Even if 2 friends picked `A` — zero artificial crowding penalty on `A`!)
  - If **nobody living lifted the bar for `A`** (e.g., 3 friends all piled onto `Ana`, so `Ana` could only open back for 1 of them, or only a traitor picked `A`) → **`A` is left at a closed gate** and must bolt alone (`LONG` stillness, or `SHORT` if `A` is the last living human).
- **Physical conservation kills pile-on automatically:** Confirming 1 safe human (`Ana`) out of 8 no longer saves all 7 others — if 5 friends all open for `Ana`, `Ana` walks out and only the 1 friend `Ana` picked walks out; the other 4 simply have nobody holding their gate!

### For a Converted Player (`G`) — Three Paths Out (All Obeying 1-for-1 House Debt)
Converted players **do not know who else is converted** (or even if another exists). A converted player needs **1 lost living body per escaping converted player** and escapes via any of three paths:
1. **Earned a human's trust:** A living player lifted the bar for `G` → `G` escapes, and that trapped opener pays `G`'s 1-for-1 body automatically.
2. **Found a secret ally (`G1 ↔ G2`, or closed ghost cycle):** Two converted players who don't know each other **both guess and lift the bar for each other**! They unlock the gate for each other **provided enough living players were lost** (unfinished tasks, failed solo bolts, or extra humans who opened for a ghost).
   - *Why this is brilliant:* Converted players now **hunt the night's tells (steady flame / no warm breath) too**, trying to spot a secret ally without exposing themselves — and because the 1-for-1 debt still applies, spotting an ally in Watch 2 NEVER lets them stop sabotaging!
   - *Partial debt:* If `G1 ↔ G2` match but only **1** spare lost human exists, only 1 escapes (whoever finished their task first or was converted earlier); if **0** humans were lost, both stay trapped.
3. **Fallen-body slip (stops "everyone bolts alone" stalemate):** If `G` chooses **Bolt Alone** and at least one living player who bolted alone **fails** their stillness test, `G` slips out in that fallen human's place. (So mass-bolting kills ~80% of humans *and* still lets traitors escape!)

## 4. Solving Silent-Play Collisions (Two Polished Staging Options)

A Monte Carlo test revealed one critical subtlety: in **silent 6–8 player play** (zero talking!), if 8 living players each pick 1 random trusted friend blindly, ~27% accidentally get zero openers purely by Birthday-Paradox overlap! Two clean ways to polish that to ~0% accidental loss:

### Staging A — *First Choice + Backup (`主副两手`)* (Fastest · 15 s · Zero Sniping)
- In 4+ players, you secretly tap **First Choice** and (optionally) **Backup** (or Bolt Alone).
- **Strict rule:** If your **First Choice is converted**, you are trapped immediately — your Backup **never** saves you!
- **Spillover:** Only when 2+ living players pick the same *living* First Choice does the extra hand spill over to their Backup (if their Backup is converted, they're trapped; if living, they open for their Backup!).
- **Why it shines:** Preserves 100% blind simultaneous lock-in (zero sniping, zero jostling) while eliminating frustrating silent collisions at 6–8 players.

### Staging B — *The Relay Chain (`接力抬闩`)* (Most Cinematic · Zero Collisions With 1 Pick!)
- The manor lights one random player's lantern first (`Ana`, 6 s to walk up and place her hand on the bar for one person `Bo`). Then `Bo` steps forward and lifts for someone not yet chosen (`Cy`), and so on until everyone is linked (or bolts alone).
- **Dead links stay hidden until the end:** Converted players step forward and pick someone just like humans. Only once the chain closes do all dead hands drop at once — snapping every link where a human picked a traitor, and stranding anyone whose opener had dead hands!
- **Bonus horror beat:** As someone walks up to hold *your* bar, you get 3 tense seconds to accept their open gate or yank back and Bolt Alone!
- *Trade-off:* Takes ~35–50 s with 6–8 players vs. 15 s for Staging A.

## 5. Simulation Check (Staging A, Pure Silent Play, 8,000 Rounds Each)

Simulated locally with `SHORT = 0.85, LONG = 0.20`, converted players knowing 50% of allies, and **zero talking**:

| Players / Converted | All Bolt (cheese test) | Silent Blind (`k=0`) | Silent Knows Half (`k=.5`) | Silent Knows Most (`k=.8`) |
| --- | --- | --- | --- | --- |
| `2p / 0 bad` | 19% / — | 85% / — | 92% / — | 97% / — |
| `2p / 1 bad` | 85% / 15% | 9% / 91% | 48% / 52% | 70% / 30% |
| `3p / 0 bad` | 20% / — | 82% / — | 91% / — | 93% / — |
| `3p / 1 bad` | 20% / 96% | 27% / 80% | 74% / 30% | 94% / 7% |
| `3p / 2 bad` | 86% / 5% | 8% / 46% | 27% / 36% | 57% / 20% |
| `4p / 1 bad` | 20% / 99% | 33% / 91% | 79% / 45% | 91% / 24% |
| `4p / 2 bad` | 20% / 46% | 18% / 56% | 63% / 23% | 91% / 5% |
| `6p / 2 bad` | 20% / 48% | 29% / 68% | 78% / 27% | 88% / 15% |
| `6p / 3 bad` | 20% / 40% | 18% / 54% | 68% / 23% | 89% / 8% |
| `8p / 2 bad` | 20% / 48% | 36% / 73% | 83% / 29% | 86% / 25% |
| `8p / 4 bad` | 20% / 31% | 16% / 54% | 74% / 18% | 88% / 8% |

**What this proves:**
- **No blind cheese:** Mass-bolting loses hard (`20%` human survival, `31–100%` evil escape) everywhere except lone-human nights (`2p/1 bad`, `3p/2 bad`), where bolting *should* be the heroic move.
- **Observation dominates luck:** Moving from `k=0` → `k=0.5` → `k=0.8` lifts human survival cleanly from ~20–35% → ~65–80% → ~88–94% across **every single player count from 2 to 8**, without talking!
- **Converted players stay dangerous (`15–45%` escape at `k=0.5`)** across all sizes.

## 6. Polishing Edge Cases & The 15-Second Phone Reveal

1. **Unfinished-task players:** They cannot leave, *but* they still lift the bar for one friend! That gives them a heroic, tense final decision (*"lift for the friend I trust most — and pray I don't let a ghost out"*). If a living friend lifts for an unfinished living friend, the opener is **not** punished (living hands are still living); the unfinished friend simply stays behind because their task is undone.
2. **Living-room talking & buddy pacts (`A ↔ B`):**
   - Talking is allowed for 20 s before the drum brings silence (`one-long-night.md`), where converted players bluff into the chain and claim stale Watch 2 observations.
   - If playtests show two friends gluing together all night to form a safe `A ↔ B` 2-cycle in 4+ players, either **Staging B (Relay Chain)** breaks 2-cycles naturally, or add one rule for `N ≥ 3`: *"The hand that opens for you cannot be the hand you open for."*
3. **Physical 3D staging & 15-second reveal sequence (no sterile vote screen!):**
   - Everyone gathers facing the massive barred cedar gate (`大门`), lanterns low. You tap/walk up to the friend's figure in 3D to lay your hand on the bar for them, or turn toward the dark courtyard wall to Bolt Alone.
   - **Beat 1 (Drum, 2 s):** Lanterns dim; hands lock on the beam.
   - **Beat 2 (The Lift, 4 s):** The heavy cedar beam groans upward; you see the silhouette you opened for step into the mist while footsteps approach your own gate.
   - **Beat 3 (Personal Ending per Phone):**
     - *Clean exit:* Cold air and stars rush through the open doors; you step outside.
     - *Opened for a ghost:* Halfway through, their neck turns too far with a pale green smile — **the cedar beam crashes shut inches from your face** as they walk out in your place.
     - *Nobody living opened / Bolted alone:* Your bar never moves; your flame shrinks to an ember as the ghost steps out for the stillness test (`稳灯`).
     - *Secret converted pair escaped:* Two dead flames step out side by side into the starlight, burning eerily steady in the wind while the gate locks behind the trapped friends.

---

# Part III — Alternative Gate Ideas & Real-Life Tells

### Other Gate Options (for comparison)
- **One at a Time Over the Brazier (`逐个跨火盆`):** Players step up to the gate fire one by one; only someone *still inside* can hold the lantern over the smoke for them (`照烟`). Pushing to go early looks suspicious; waiting till last risks being left alone with a monster. Keep outcomes hidden in the mist until the gate shuts to prevent late-turn info leaks.
- **Divided Flame (`分火`, repaired *Borrowed Fire*):** Taking fire from the same living friend splits their flame (`1` borrower = straight home, `2` = `SHORT` stillness, `3+` = `LONG` stillness). Eliminates both pile-on and musical chairs.

### Real-Life Tells During the Night (Beyond Only the Flame Shiver)
| Tell | Real-life logic | How a smart traitor hides it | Phone fit |
| --- | --- | --- | --- |
| **1. Flame Shiver (`灯影颤`)** *(Claude's primary)* | Living hands & ground light pool tremble when the ghost nears; dead hands stay smooth & steady | Keep moving or step behind a pillar | Show on **ground light pool** (not just tiny wick). Mute your *own* floor shiver during screen drain to stop living-room self-proof |
| **2. No Warm Breath (`无白气`)** | On a freezing midnight, living players exhale faint mist in lantern light; dead bodies breathe no warm air | Keep back turned, lantern low, or stay > 2.5 m away | **Huge synergy with helping!** Only visible face-to-face up close; cannot be trivially self-proven across a room |
| **3. Silent / Delayed Gravel Steps (`无声步`)** | Classic Stand-In lore: converted steps are too soft or halt half a beat late | Walk slowly or move during loud drums/wind | Great on headphones; secondary tell for muted phones |
| **4. Threshold Hesitation (`门槛怯步`)** | Converted bodies subtly hitch for half a second crossing a doorway or passing a lit brazier | Cross gates alone | Subtle, zero UI, rewards watching friends enter rooms |

---

## What I Am Unsure Of (Under Review)

1. **Staging A (`First + Backup`) vs. Staging B (`Relay Chain`) for *Hold the Bar*:** Staging A is fast (15 s) and verified by the table above, while Staging B needs zero backup UI and creates huge theatrical dread at the gate — but takes ~40 s with 6–8 players and needs a simulation check on how converted players choose links in sequence.
2. **Fallen-body slip on `Bolt Alone`:** Keeping `fallenSlip = true` makes mass-bolting punishing (`96%` evil escape at `3p/1 bad`), which strongly deters cheese — check whether `fallenSlip` feels intuitive in fiction (*"the ghost slipped out behind the person who panicked in the dark"*).
3. **2-player `all bolt` at `2p/1 bad`:** Even with `LONG = 0.20`, if `2p/1 bad` gives `SHORT = 0.85` to a lone human bolting alone, check the 2p clean-night rate `p(clean)` so blind players sit near 50/50 (`p(clean) ≈ 0.50` → trusting blind = 50%, bolting blind = `0.50×0.20 + 0.50×0.85 = 52.5%`).
4. **Adding *No Warm Breath (`无白气`)* alongside *Flame Shiver*:** Pairs calm close-up observation (helping) with tense ghost-near observation — worth testing on real phones whether two subtle tells feel rich or too busy.
