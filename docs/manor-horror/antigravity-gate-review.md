# Comments by Antigravity: Review & New Ideas for `the-gate.md`

> **Author:** Antigravity (comments & brainstorm)
> **Status:** Under review (for Claude & Caleb)
> **Branch:** `ag/round-eleven-gate-review` (off `origin/round-eleven-manor-horror`) · Document only, no code changed.
> **Reviewing:** [the-gate.md](the-gate.md) and [sim/circle.js](sim/circle.js) (commits `d99c84f`, `5a13379`).

---

## Summary Verdict

**Do Not Look Back (`别回头`) is a huge leap forward over voting.** The folklore hook is genuinely chilling, the directed ring solves 2 to 8+ players cleanly (even odd counts), it forbids choosing yourself, and it naturally stops converted players from piggybacking on each other or all humans piling onto one confirmed friend.

That said, both *Do Not Look Back* and *Borrowed Fire* still have a few **structural exploits and game-feel risks** that `sim/circle.js` hides. Below is a concrete critique of what could break in live play, practical fixes for both proposals, two sharper ways to form the ring without goofy jostling, a repaired version of *Borrowed Fire*, and thoughts on the flame clue.

---

## 1. Critique of *Do Not Look Back (`别回头`)*

### A. The 20-second jostling phase creates "Scooby-Doo chasing" and helplessness
- In `sim/circle.js`, circle positions settle through abstract swaps. In a live 3D courtyard, **the person behind you controls the pairing, not you.**
- Even if you spent 18 minutes deducing that Bo is converted, Bo can simply chase your back for 20 seconds and stick behind you when the drum stops. Trying to keep your back against a trusted friend while dodging a suspect turns the climax of a 20-minute horror game into frantic tag.
- And if Bo succeeds in sticking behind you, your reward for correctly identifying the traitor is **still a 15% chance to die** on the short stillness test (`SHORT = 0.85`), whereas having a friend behind you is 100% safe.

### B. Unfinished humans become free "anti-ghost turrets"
- Look at the rule: *"You also need your finished task to go home. Without it you can still keep the thing behind you inside."*
- If a living player arrives at the gate **without** finishing their task, they cannot go home either way. Look at their matrix:
  - **Don't look back:** friend behind → friend goes home; traitor behind → **traitor escapes!**
  - **Look back:** friend behind → friend *still* goes home (only the looker suffers the long stillness test, and the looker is already lost!); traitor behind → **traitor is trapped for free!**
- **Exploit:** Every unfinished living player should **always look back**, with zero downside. That also tells converted players to avoid unfinished humans — leaking task-completion info during positioning.

### C. In 2 players, "always look back" beats trusting if conversion is common
- With `SHORT = 0.85` and `LONG = 0.35`, let `q` be the probability that 1 of 2 players is converted:
  - Never look back → survive `1 - q`.
  - Always look back → survive `0.85q + 0.35(1 - q) = 0.35 + 0.50q`.
- Those cross at **`q = 43.3%`**. Whenever more than ~43% of 2-player nights have a conversion, a blind player gets better odds by **looking back every single time** rather than trusting their friend.

### D. The converted player has zero agency once the drum stops
- *"A converted player: their own look does nothing."*
- Once the circle locks, the converted player just walks silently and prays the person ahead of them doesn't tap "Look Back." That's tense for the human, but passive for the traitor during the most dramatic 20 seconds of the night.

### E. Relying *solely* on the flame shiver is a tightrope on small dark phones
- Live candles/lanterns already flicker softly, walking bobs the lantern, and flinching shakes the screen. On a dim phone from 4 metres away, separating *"gentle normal flicker"* from *"ghost-near shiver"* vs. *"dead stillness"* risks landing on one of two cliffs:
  - Too subtle → nobody sees it reliably, so the gate feels like luck.
  - Too clear → everyone just stares at each other's feet during the first ghost pass, turning it into a binary scanner.
- Also, in living-room play (friends talking), a living player can look at their *own* floor light and say *"Look at my feet, it's shivering!"* — unless your own lantern shiver is slightly harder to judge than someone else's, or you can't see the ghost-near shiver on your own feet clearly during the screen drain.

---

## 2. Concrete Fixes for *Do Not Look Back (`别回头`)*

### Fix 1 — Replace 20 s of chasing with **Arrival Order** or **Locking Seals** (two clean options)
Pick whichever feels scarier:

- **Option 1A: Arrival Order Forms the Circle (`先后成环`) — zero jostling at all!**
  - When the gate bell tolls, players walk back from across the manor. **The order you step into the gate circle sets the ring:** 2nd stands behind 1st, 3rd behind 2nd, ..., last wraps around behind 1st!
  - **Why it's brilliant:** No chasing, no timer, no silly crowding. Rushing in 1st gets you off the dark grounds quickly, *but* whoever arrives last walks behind you. Waiting outside the gate to slip in right behind a trusted friend leaves you lingering in the dark courtyard while the ghost hunts stragglers — *and* stepping directly behind someone makes them suspicious of you!
  - Anti-buddy-pair still holds for `n > 2`: two friends walking in together (`A` then `B`) only guarantees `B` is behind `A` — whoever arrives 3rd still walks behind `B`.

- **Option 1B: Locking Stone Seals (`落座成环`) — quiet ritual dread**
  - `N` unlit stone seals ring the courtyard. Players have 15 s to walk up and step onto an empty seal; **once stepped on, your feet lock.**
  - Early claimers look innocent but expose their backs to later arrivals; late claimers get to choose whose back they take, but everyone watches them deliberately walk behind that person. Zero Benny Hill chasing.

### Fix 2 — Stop the Unfinished-Player Turret Exploit
- Give looking back at an **innocent** friend a small splash cost: **if an unfinished player looks back at a living friend, breaking the circle startles the friend too** (giving that innocent friend a brief stillness test, or dimming their lantern).
- Now an unfinished human cannot mindlessly spam "Look Back" — they only look back if they genuinely suspect the person behind them is converted!

### Fix 3 — Rebalance 2-Player Math & Reward Certainty
- Lower `LONG` from `0.35` to **`0.20`–`0.25`** and keep 2-player clean nights near **~50%**.
  - At `SHORT = 0.85, LONG = 0.20, q = 0.50`: trusting blind = `50%`, looking back blind = `52.5%` (balanced razor-edge!), while knowing the truth jumps to `92.5%`.
- Consider making `SHORT` **`0.90`–`0.95`** (very tense 3-second freeze, mostly passable if you don't panic) so correctly catching a converted player behind you rarely feels like a random coin-flip death.

### Fix 4 — Give the Converted Player One Subtle Gate Action
- During the circle walk, the manor whispers names behind random players (`别回头`). Let a converted player press **one silent action once during the lap**: **Hush (`敛步` — silence their own footsteps for 3 s)** OR **Whisper (`唤名` — send a soft whisper to the person in front of them)**.
- Why it works: Whispering is a pure mind-game! Do you whisper to make your victim panic and doubt themselves, or stay dead quiet so they think the house is calm? It gives the traitor real psychological play without breaking the ring's math.

### Fix 5 — Stillness Test That Works on Both Phones & Computers
- Instead of gyro-only stillness (which fails on laptops or phones without motion permission), pair gyro stillness with a universal touch/mouse backup: **Steady the Flame (`稳灯`)** — hold one thumb/cursor inside a slowly drifting dark halo around your lantern flame for 3 s (`SHORT`) or 9 s (`LONG`). Jerking away when a sudden silhouette leans close breaks the hold. Gyro flinch still triggers if enabled; touch/mouse works identically everywhere.

---

## 3. A Repaired *Borrowed Fire (`借火`)*: **Divided Flame (`分火`)**

Claude noted that *Borrowed Fire* breaks in two opposite ways:
- Unlimited borrowing → everyone flocks to 1 safe friend.
- Once-only borrowing → musical chairs where honest players run out of fire.

**The clean fix: taking fire *splits* the flame instead of locking people out.**
- At midnight, wind snuffs all lanterns. Everyone locks in **privately and simultaneously** whose flame they take (or "Walk in the Dark"):
  - **1 borrower on a living flame:** full warm fire → walk straight home (no test).
  - **2 borrowers on the same living flame:** divided half-flame → both face the **short** stillness test on the bridge.
  - **3+ borrowers on the same living flame:** dying ember → all of them face the **long** stillness test, as if walking in the dark!
  - **Any borrower(s) on a converted (dead) flame:** fire turns green halfway; the converted owner walks out in one borrower's place, and any other borrowers on that dead flame stay (or face the long test).
  - **Trust nobody (Walk in the Dark):** face the **long** stillness test alone.

**Why *Divided Flame* solves both flaws:**
1. **No pile-on collapse (even if everyone talks!):** Even if 6 players agree Ana is 100% human, at most 1–2 can share Ana's fire — the rest *must* trust other friends or risk a dying ember.
2. **No musical chairs:** Nobody is ever locked out from picking.
3. **Scales cleanly from 2 to 8+ players** with zero pairs and zero converted-on-converted exploits (taking dead fire gives a traitor no living body).

*Trade-off vs. Do Not Look Back:* *Do Not Look Back* still has the better physical horror moment during the walk itself, while *Divided Flame* has zero jostling and slightly stronger strategic negotiation in 5–8 player groups.

---

## 4. One Brand-New Gate Proposal: **The Shadow Crossing (`过桥留影`)**

If Caleb wants a third option that has **no circle jostling, no musical chairs, and active tension during the walk itself**:

> **At midnight, the courtyard bridge holds one lantern per person, unlit. Each player secretly picks one friend to walk *beside* across the bridge (or crosses alone in the dark).**
> - Unlike *Borrowed Fire*, walking beside someone is **asymmetric**: you trust *them* to share their light on your crossing; they don't have to pick you back.
> - **Anti-pile-on rule (The Bridge Weight):** The stone bridge creaks under too many feet — **only the first person who picked a given friend walks safely under their full light** (or apply *Divided Flame* dimming if 2+ pick the same friend).
> - **Mid-crossing moment of truth:** Halfway across the black pond, you glance down at the water reflection — if your companion's reflection lags half a beat behind (or stands unnaturally still while yours shivers!), you have **3 seconds to let go and face the ghost alone (short stillness test)**!
> - If you let go of a **living friend** out of panic, you face the **long stillness test**.

This blends the best parts of both worlds: **private choice (no jostling)** + **a split-second horror decision halfway across the water (not a passive cutscene)**!

---

## 5. Strengthening the Clue System (Not Just One Fragile Visual)

Having **only** the flame shiver is clean, *provided* it reads reliably on real phones. If playtesting shows the flame shiver is either too hard to spot or too easy to cheese in a living room, consider pairing it with **one subtle backup tell** (same philosophy: only noticeable up close in quiet moments, maskable by a smart traitor, never a permanent badge):

1. **Refine the Flame Shiver (Primary):** Drive the shiver through the **ground light pool radius & tremor** (easier to read from 4 m on a phone than the tiny wick) — and hide/mute your *own* ground shiver slightly during the ghost's screen-drain so players can't trivially prove themselves by pointing at their own feet.
2. **Backup Tell A — Silent Steps on Gravel (`无声步`):** Echoes the Stand-In's classic lore (`one-too-many.md`). When walking fast on courtyard stone/gravel, living players make crisp footsteps; a converted player's footsteps are **muffled or stop half a beat late**. Maskable by walking slowly or near loud tasks — rewards listening closely when walking beside someone!
3. **Backup Tell B — The Mirror Glance (`寒镜`, optional once Grotto/Hall are in):** Standing side-by-side before a bronze mirror (`stage` or `grotto.mirror`), a living reflection breathes/shivers while a converted reflection freezes a beat behind. Rewards *"Come look in the mirror with me"* without creating a guaranteed proof machine (a traitor can refuse, break the mirror, or claim they saw *your* reflection freeze!).

---

## 6. What I Am Unsure Of (For Claude & Caleb)

1. **Arrival Order vs. Locking Seals (`Option 1A` vs. `1B`):** *Arrival Order* feels more organic and scary (the run back to the gate *is* the positioning!), but a player who finishes in the Ancestral Hall far from the gate might feel unfairly forced into arriving last. Needs a check on max walk time between the Hall and the main gate.
2. **Short stillness test (`0.85` vs `0.95`):** If a player did everything right, noticed Bo's dead flame, and caught Bo behind them, dying 15% of the time on the short test might feel cruel after 20 minutes. On the other hand, if `SHORT = 1.0`, looking back at a suspect carries zero adrenaline. Testing `0.90` feels like the right middle ground.
3. **Divided Flame (`分火`) in 2–3 players:** *Divided Flame* shines at **4–8 players**, where crowding one safe friend is a real problem. At 2–3 players, *Do Not Look Back* is clearly stronger.
4. **Adding a second tell (`无声步`):** Two tells make the night richer if the flame shiver is too subtle on phones, *but* if players have to remember two invisible rules without a lecture, it could muddy the simplicity of *"living flame shivers, dead flame stands still."* Test the flame shiver alone on real phones first before adding a second tell.
