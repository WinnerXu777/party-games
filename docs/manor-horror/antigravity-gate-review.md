# Comments by Antigravity: Review & Real-Life Brainstorm for `the-gate.md`

> **Author:** Antigravity (comments & brainstorm)
> **Status:** Under review (for Claude & Caleb)
> **Branch:** `ag/round-eleven-gate-review` (off `origin/round-eleven-manor-horror`) · Document only, no code changed.
> **Reviewing:** [the-gate.md](the-gate.md) and [sim/circle.js](sim/circle.js) (commits `d99c84f`, `5a13379`).

---

## Executive Summary

**Do Not Look Back (`别回头`) is a huge step forward over voting.** Its folklore hook is chilling, the directed ring scales cleanly from 2 to 8+ players (even odd counts), it forbids choosing yourself, and it prevents converted players from piggybacking on each other or all humans piling onto one confirmed friend.

Below are two layers of comments from Antigravity:
1. **Part I — Concrete Critique & Fixes** for Claude's current two proposals (*Do Not Look Back* and *Borrowed Fire*).
2. **Part II — Real-Life Exit Logic:** Thinking from first principles about what **terrified real people** would actually do at a haunted front gate when trying to get out *without letting a converted ghost escape* — producing three grounded new gate designs (*Hold the Bar*, *One at a Time Over the Brazier*, and *Divided Flame / Shadow Crossing*), a logical proof of why pure "block the monster" fails with multiple converted players, and real-life tells during the night.

---

# Part I — Critique & Fixes for `the-gate.md`

## 1. Five Cracks in *Do Not Look Back (`别回头`)*

1. **The 20-second jostling creates chasing and helplessness:** In `sim/circle.js`, circle positions settle through abstract swaps. In live 3D, **the person behind you controls the pairing, not you.** Even if you spent 18 minutes deducing Bo is converted, Bo can chase your back right until the drum stops — turning a 20-minute horror climax into tag. Worse, catching Bo behind you still gives a 15% chance to die on `SHORT = 0.85`, while having a friend behind you is 100% safe.
2. **Unfinished humans become free "anti-ghost turrets":** A living player who failed their task cannot go home either way. Because looking back only hurts the looker (never an innocent friend behind them!), an unfinished human has **zero downside** to always looking back — trapping any converted player behind them for free, and leaking who finished during positioning.
3. **2-player math skew:** At `SHORT = 0.85, LONG = 0.35`, trusting survives `1 - q` while looking back survives `0.35 + 0.50q` (where `q` = conversion chance). They cross at **`q = 43.3%`**: if more than ~43% of 2p nights have a conversion, blind players should *always* look back instead of trusting.
4. **Converted players have zero agency once the drum stops:** *"Their own look does nothing."* Once the circle locks, the traitor just walks passively hoping not to be looked at.
5. **Single-clue phone tightrope:** Real lanterns already flicker, walking bobs the light, and flinching shakes the screen. On a dim phone from 4 m away, separating *normal flicker* vs. *ghost-near shiver* vs. *dead stillness* risks being either unreadable (feels like luck) or too obvious (living-room players say *"look at my feet, it's shivering!"*).

## 2. Targeted Fixes for *Do Not Look Back*

- **Kill the jostling — use *Arrival Order (`先后成环`)* or *Locking Stone Seals (`落座成环`)*:**
  - *Arrival Order:* The order players enter the gate circle sets the ring (2nd behind 1st, …, last behind 1st). Rushing in 1st gets you off the dark grounds fast, *but* you inherit whoever lingered longest; waiting outside to slip behind a trusted friend leaves you alone in the dark while the ghost hunts stragglers — and stepping directly behind someone looks suspicious! Zero jostling, and the anti-buddy-pair property still holds for `n > 2`.
  - *Locking Seals:* `N` unlit stone seals ring the courtyard; stepping onto one locks your feet (15 s). Early claimers look innocent but expose their back; late claimers pick a back but everyone watches them do it.
- **Stop the unfinished-player turret exploit:** If an unfinished player looks back at an **innocent** friend, breaking the circle startles that friend too (brief stillness test or dimmed lantern). Now they only look back when genuinely suspicious.
- **Rebalance 2p & reward certainty:** Lower `LONG` to `0.20–0.25`, keep 2p clean nights near `50%` (now blind trust = `50%`, blind look-back ≈ `52%`, knowing = `92%+`), and raise `SHORT` to `0.90–0.95` so catching a traitor rarely feels like a random twitch death.
- **Give the traitor one subtle gate action:** Once during the lap, a converted player may press **Whisper (`唤名`)** (soft whisper to the person ahead) or **Hush (`敛步`)** (silence their own footsteps for 3 s) — pure psychological play while the house also whispers randomly behind everyone.
- **Non-gyro stillness fallback (`稳灯`):** Hold one thumb/cursor inside a slowly drifting halo around your flame for 3 s (`SHORT`) or 9 s (`LONG`). Works identically on laptops and phones without motion permissions.

---

# Part II — Thinking Logically From Real Life: Exiting Without Letting a Ghost Out

Step back from abstract games and ask: **If 4 to 8 real people were trapped in a haunted Chinese manor at midnight and knew one (or more) of their friends was no longer human, what would they actually do at the front gate?**

### Five Real-Life Human Instincts at a Haunted Exit

1. **"Don't open the gate for everybody at once — check people at the threshold!"** Nobody in real life would jog in a circle to leave a house. They would stop at the heavy barred cedar gate (`大门` / `门闩`) and ask: *Who do we actually let walk out?*
2. **The Folklore Rule of Thresholds (`鬼不能自开门`):** In real Chinese folklore, a ghost or unclean thing **cannot cross a home's threshold or lift its heavy front bar on its own** — a **living hand must unbar the door or invite it across**. And if a living person lets a ghost out into the world, the house claims the opener's place to pay the debt!
3. **"Who goes first, and who gets stuck last?"** In real life, **nobody wants to be the last person left inside a dark yard with a monster** — yet whoever rushes to be first out looks desperate and suspicious!
4. **"Screw all of you, I'm climbing out alone."** If you trust *nobody*, you abandon the gate ritual and bolt alone into the pitch-black courtyard/wall — where the house's ghost is waiting for you (`hold still` alone in the dark). Caleb's rule (*trust nobody = face the ghost alone*) is literally **real-life survival logic**.
5. **Why pure "block/shove the monster inside" (`拦门`) mathematically breaks when `k ≥ 2`:**
   - A natural real-life instinct is *"don't pick someone to trust — physically block the suspect from leaving!"*
   - **Logical check:** Suppose 2 of 4 players are converted (`k = 2`), so 2 of the 3 people you see are monsters (`67%`). Even if blocking an innocent triggers the long stillness test (`35%`) and blocking a monster traps it with the short test (`85%`), **blocking a random person blindly succeeds 67% of the time** (`0.67×0.85 + 0.33×0.35 = 68.5%`) — much higher than trusting anyone!
   - **Takeaway:** This proves logically why Claude was right to drop accusing and frame the gate around **trusting a living person** (or **unbarring the gate for a living person**) rather than pointing at a suspect!

---

## Three New Real-Life-Logic Gate Designs (2 to 8+ Players)

Every option below obeys all of Caleb's hard rules: scales 2–8+ players, no pairs, no marks, works with multiple converted players, no converted-on-converted collusion, and **trust nobody = face the ghost alone and hold still**.

### Real-Life Option A — **Hold the Bar (`替人开门` — "Who Will You Unbar the Gate For?")**

> **The front gate's heavy cedar bar (`门闩`) drops the instant you let go. Dead hands cannot lift it. You must choose ONE person to unbar the gate for — or refuse everyone and bolt alone into the dark.**

- **How it works (private simultaneous lock-in, then played out one by one at the gate):**
  - Each player secretly chooses **ONE other person `X`** to lift the bar for — or chooses **Bolt Alone (`独走`)**.
  - **If you lift the bar for a living friend `X`:** `X` steps out safely (provided `X` finished their task). Because you let a living guest out, the threshold stays clean for you — **as long as someone living also lifted the bar for you** (otherwise you must bolt out alone: `short` stillness test if you helped a human, `long` if nobody backed you!).
  - **If you lift the bar for a converted player `X`:** **You just opened the manor gate for a ghost!** `X` steps out into the night, smiles back over its shoulder, and the heavy bar slams shut on **you** — you stay in `X`'s place!
  - **If you Bolt Alone (`独走`):** You open the gate for nobody and face the ghost alone in the dark (`long` stillness test — or `short` in 2p if the other player was indeed converted).
  - **Dead hands cannot lift the bar:** A converted player picking another converted player (or a human) opens nothing — a converted player **only** escapes if a **living** player chooses to unbar the gate for them!
  - **Anti-pile-on rule:** Only **one** person can hold the bar while `X` walks through. If 3 people all rush to unbar for one confirmed safe friend (`Ana`), only one holds the bar cleanly; the extra helpers didn't actually clear anyone and must face the threshold test (`short` for 2, `long` for 3+).
- **Why it feels brutally real:**
  - **2 players works with ZERO special rules:** Both human & both unbar for each other → both walk out. Partner converted & you unbar → they escape, you stay. Partner converted & you bolt alone → they stay trapped, you face the short test!
  - **Zero goofy jostling!** You stand face-to-face at the heavy wooden gate deciding whose hand you will unbar the door for.
  - **Known exploit to watch:** In 4+ players, two friends who stayed glued together could try a reciprocal 2-cycle (`A↔B`). Mitigated because sticking together all night fails tasks (`one-long-night.md`), and one could still have been silently touched in Watch 3 — or optionally forbid `N ≥ 3` reciprocal 2-cycles (*"the one who opens for you cannot be the one you open for"*).

---

### Real-Life Option B — **One at a Time Over the Brazier (`逐个跨火盆` — The Last-Person-Inside Dilemma)**

> **In real life, nobody opens the gate for a crowd — people exit one by one over the threshold fire (`跨火盆`), and only someone STILL INSIDE the courtyard can hold the gate lantern for the next person to cross.**

- **How it works (sequential tension, 45–60 seconds total):**
  - The iron brazier blazes at the gate. Players step forward **one at a time** to request exit (or the manor calls them in random/volunteer order).
  - To cross, **one player still inside** must step up and hold the lantern over the smoke for the crosser (`照烟`).
    - **If the crosser is living:** They step cleanly through the gate into the stars! (Now one fewer person remains inside the dark yard.)
    - **If the crosser is converted:** The fire leaps straight at the **lantern-holder** — the converted player escapes through the smoke, and **the lantern-holder is immediately trapped inside in their place!**
    - **If NOBODY steps up within 8 s:** The shunned player must jump the dark threshold alone (`long` stillness test if they are human; trapped immediately if they are converted — a ghost cannot cross the threshold unassisted!).
  - **The Endgame Twist (Last 2 People Inside):** Whoever waits until the end is left alone in the dark courtyard with the last remaining player. If you refuse to hold the lantern for the last person:
    - If they were **converted** → they stay trapped, and you slip out with only the **short** stillness test!
    - If they were **innocent** → you stranded a friend in the dark, and the ghost punishes you with the **long** stillness test!
- **Why it feels like a horror movie:**
  - **Every human wants to go early** (terrified of being left last inside with a monster!) — **yet pushing to go first makes everyone suspect you're a ghost trying to escape!**
  - Seeing three friends physically step *backward* away from Bo when Bo walks up to the brazier is unforgettable, wordless social horror.
- **Weak spot to watch:** Takes ~45–60 s with 6–8 players (early escapees watch the remaining yard from outside the bars as spectators, which is actually dramatic, but needs pacing). Also check the "whoever goes last has most info" problem: by the time 4 people are left, everyone saw whether earlier lantern-holders got trapped — wait: **keep whether an earlier crosser was converted HIDDEN until the very end!** (Outside the gate, everyone looks like they vanished into the night mist; you don't see who actually got trapped until the gate slams shut for good!) That completely kills late-turn information leakage!

---

### Real-Life Option C — **Divided Flame (`分火`, repaired *Borrowed Fire*) & Shadow Crossing (`过桥留影`)**

- **Divided Flame (`分火` — fixes both flaws Claude found in *Borrowed Fire*):**
  - Instead of unlimited borrowing (everyone crowds 1 safe friend) or once-only borrowing (musical chairs), **taking fire from the same friend splits their flame**:
    - `1` borrower on a living flame → full warm fire → straight home.
    - `2` borrowers on the same living flame → half-flame → both face the **short** stillness test on the bridge.
    - `3+` borrowers on the same living flame → dying ember → all face the **long** stillness test.
    - Any borrower on a converted flame → turns green halfway; owner replaces one borrower.
    - Trust nobody → walk in the dark (`long` stillness test).
  - Solves both pile-on (even when talking!) and musical chairs, scaling smoothly to 2–8+ players.
- **Shadow Crossing (`过桥留影` — adds live walk tension to *Divided Flame*):**
  - Halfway across the dark bridge beside your chosen companion, you glance into the black pond reflection: if their reflection lags half a beat or fails to shiver while yours does, you get a **3-second window to break away** and face the ghost alone (`short` if they were converted, `long` if you panicked on a living friend). Combines zero-jostling private selection with a heartbeat-pounding mid-walk decision!

---

# Part III — Real-Life Tells During the Night (Beyond Only the Flame Shiver)

In real life, if you were locked in a freezing midnight manor with someone wearing your friend's face, what would actually give them away up close — without turning into a cartoonish glowing badge?

| Tell | Real-life logic | How a smart traitor hides it | Phone readability |
| --- | --- | --- | --- |
| **1. Flame Shiver (`灯影颤`)** *(Claude's primary)* | Living hands tremble & flame contracts when the ghost nears; dead hands stay eerily steady | Keep moving so the lantern swings, or stand behind a pillar | **Best if shown on the ground light pool** (not just the tiny wick). Mute/soften your *own* floor shiver during screen drain so living-room players can't just yell *"look at my feet!"* |
| **2. No Warm Breath in Cold Air (`无白气`)** | On a freezing midnight, living people exhale faint pale mist under a lantern; a dead body breathes no warm air | Keep your back turned, keep lantern low, or stay outside close range (< 2.5 m) | **Very readable & iconic!** Only visible up close when standing face-to-face helping someone — directly rewards helping! |
| **3. Silent / Delayed Gravel Steps (`无声步`)** | Classic Stand-In lore (`one-too-many.md`): converted footsteps on stone/gravel are too soft or stop half a beat late | Walk slowly, or move during loud drums/chimes/wind | Strong on headphones; weaker on muted phones — best as a **secondary** tell, not the only one |
| **4. Threshold Hesitation (`门槛怯步`)** | Real folklore: a converted body subtly slows or flickers for half a second when crossing a doorway threshold or passing a lit brazier | Walk through doors alone so nobody sees your stride hitch | Subtle, physical, zero UI — rewards watching friends walk through gates! |
| **5. Cold Mirror (`寒镜`)** | Optional once mirrors are in (`stage`/`grotto`): standing side-by-side at a bronze mirror, a living reflection shivers/breathes while a dead one lags half a beat | Refuse to look, break the mirror, or claim you saw *their* reflection freeze | Best as a high-drama optional check, never mandatory |

**Recommendation:** Test **Flame Shiver (ground pool)** + **No Warm Breath (`无白气`, visible only within 2.5 m face-to-face)** first. Warm breath solves the living-room self-proof problem naturally (you can't easily show someone else your own faint breath unless you step right up into their lantern light — which is terrifying!).

---

# Part IV — Comparison & What I Am Unsure Of (Under Review)

| Gate Option | 2–8+ players | Real-life exit feel | Zero jostling | Active walk dread | Main risk to test |
| --- | --- | --- | --- | --- | --- |
| **Do Not Look Back + Arrival Order / Seals** | Yes | High (folklore) | **Fixed!** | **Highest** | Far-room players arriving last; unfinished-player balance |
| **Hold the Bar (`替人开门`)** | Yes | **Highest** (literal gate) | Yes | Medium | Reciprocal 2-friend pact (`A↔B`) in 4+ players |
| **One at a Time Over Brazier (`逐个跨火盆`)** | Yes | **Highest** (cinema) | Yes | High | Total runtime with 6–8 players; hiding outcomes until end |
| **Divided Flame (`分火`) / Shadow Crossing** | Yes | High | Yes | High (with bridge check) | Slightly weaker than *Do Not Look Back* in 2–3 players |

### Unsure Of (Need `sim/circle.js` or Real-Phone Playtesting)
1. **Simultaneous vs. Sequential drama:** *Hold the Bar* and *Divided Flame* finish cleanly in 20 s for 8 players; *One at a Time Over the Brazier* is way more dramatic to watch, but 8 sequential turns could drag past 60 s unless each turn is snappy (6–8 s) and hidden until the gate shuts.
2. **Testing *Hold the Bar* in `sim/circle.js`:** Would love to see how *Hold the Bar* (both with and without the "no reciprocal 2-cycle when `N ≥ 3`" rule) compares to `back` and `fire` across `n = 2..8` and `know = 0 / 0.5 / 0.8`.
3. **One tell vs. two tells:** *No Warm Breath (`无白气`)* up close + *Flame Shiver* near the ghost pair beautifully (one tests you *during calm helping*, one tests you *during ghost terror*), but we should check whether two subtle tells feel rich or confusing for first-timers.
4. **Arrival Order fairness across rooms:** Once Ancestral Hall + Counting House + Grotto open, a player finishing in the Grotto arrives later than someone in the Courtyard — so **Locking Stone Seals (`落座成环`)** may be fairer across a multi-room manor than raw Arrival Order.
