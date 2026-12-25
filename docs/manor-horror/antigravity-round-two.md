# One Too Many (多一个人) — Round Two Brainstorm: One Long Night

> **Branch:** `ag/round-eleven-brainstorm-two` (off `origin/round-eleven-manor-horror`) · Design document only, no code changed.

---

## Three Strongest Ideas

1. **Fix 2 players with uncertain conversion (0 or 1) + a Prisoner's Dilemma gate.** Two players breaks only when conversion is guaranteed. If the 2p ghost is dodgeable (~45–50% clean nights, ~50–55% one converted), the gate becomes *Trust (lantern down)* vs. *Bar them inside (point)*: wrong accusation traps the accuser, trusting a converted partner traps the truster, and mutual trust on a clean night saves both.
2. **Replace "break a prop" with plausible-deniability time theft.** Breaking props barely moved survival in `sim/long.js` (82% → 80%) because the board refills. What actually hurts under a fixed clock is **reversing a multi-step task, poaching easy shared tasks, barring doors to cut the ring, and "poisoned help"** — each steals 30–60 s, leaves a readable trace, and looks like an honest panicked friend.
3. **Make helping your detective tool for the vote — and teach the win rule in an 18-second shadow-play coda.** Solo speedrunners hit 3 marks and arrive at the gate blind, where silence is risky and wrong guesses backfire. Assisting friends reveals how they behave under pressure; a silent 4-beat puppet addition right after the existing opening film shows *three marks, backfire, and one-for-one replacement* with zero lecture.

---

## 1. The Vote and the Price of a Wrong Accusation

**Key catch:** Under Caleb's rule (*a traitor wins only if un-exiled AND ≥ 1 good player per traitor is lost*), if every good player earns 3 marks and stays silent, **zero good players are lost — so every traitor loses.** Silence therefore **must** carry a cost when a traitor escapes. Keep marks **hidden until after votes lock in**.

### Scheme A — *Lanterns & Claimed Silence* (Recommended baseline)
- **Choice:** Point at one player or keep lantern down (silent). All votes lock privately and reveal together.
- **Exile:** **≥ 2** votes trap someone (3p rule in Section 2).
- **Wrong accusation:** Pointing at an innocent costs **1 mark** (with a 3-mark cap, 3 → 2: you stay behind and count as a lost good player).
- **Silence risk:** Each escaping traitor who still needs a replacement **claims one silent player** (fewest steps done, or random). Pointing accurately at the traitor shields you even without a majority.
- **How a clever player abuses it:**
  - *Traitor dogpile (4p):* Live pointing lets a traitor pile onto any innocent with 1 vote. **Fix:** Blind simultaneous reveal.
  - *Free-riding:* A 3-mark player guessing someone missed 3 marks goes silent safely. **Fix:** Escaping traitors claim a silent player *before* counting short-marked players.

### Scheme B — *Sworn Witness (`押灯`)* (1-on-1 wager)
- **Choice:** Point at one player or keep lantern down.
- **Exile:** **One accurate good vote** traps a traitor (no majority needed).
- **Wrong accusation:** Pointing at an innocent traps **the accuser** immediately while the innocent walks free (paying 1 lost body). A traitor's vote never traps an innocent.
- **Silence risk:** If nobody hits the traitor, silent good players enter the draw to be swapped out for each escaping traitor. On a 0-converted night, silence is the only way everyone escapes.
- **How a clever player abuses it:**
  - *Designated Sniper (4p):* Unsure players go silent while one confident player fires — one hit saves all; one miss kills only the sniper.
  - *Framing meta:* Traitors frame Innocent A (e.g., barring a door after A leaves) to bait a fatal wrong shot. Tense, though harsh for newcomers.

### Scheme C — *Trace Wall + Rare 4th Mark (`明账暗指`)*
- **Choice:** Gate wall shows anonymous traces (stalled/broken rooms, empty calls) for 30 s, then blind vote.
- **Exile:** Strict plurality with **≥ 2 votes** in 4p (ties exile nobody).
- **Wrong accusation:** Wrong accusers lose **1 mark**. A rare **4th mark** survives at 3; a 3-mark player drops to 2 and stays.
- **Silence risk:** If a traitor escapes, **every silent player loses 1 mark** (3 → 2).
- **How a clever player abuses it:**
  - *4th-Mark Immunity:* Veterans ignore helping to farm a 4th mark for a risk-free vote unless 4th marks only come from Watch 3's big task.
  - *Mass wipeout:* Three silent players all dying at once feels too punishing.

**Unsure of:** Scheme A vs. Scheme B in 3p — both need a run in `sim/long.js`.

---

## 2. Arithmetic for 2, 3, and 4 Players

Why `sim/long.js` struggled: in **3p**, requiring both good players to guess right independently gave `0.55² ≈ 30%` exile odds (55% survival); in **2p**, guaranteed conversion killed all mystery.

| Players | Possible `k` | When | Target `k` mix | Marks | Traitor needs marks? | Exile threshold |
| --- | --- | --- | --- | --- | --- | --- |
| **2** | **0 or 1** | Watch 2–3 (dodgeable) | ~45% zero, ~55% one | 3 | Yes (2 + 1 ghost mark) | **1 accurate point** traps traitor; wrong traps accuser; both silent on `k=0` = both live |
| **3** | **0 or 1** (never 2) | Watch 2–3 | ~20% zero, ~80% one | 3 | Yes (2 + 1 ghost mark) | **1 accurate good point** traps traitor (Scheme B), or Scheme A where 1 point blocks traitor unless other good player missed |
| **4** | **0, 1, or 2** | Watch 2 (≤1), Watch 3 (≤2) | ~10% zero, ~65% one, ~25% two | 3 | Yes (2 + 1 ghost mark) | **≥ 2 points** exile; if `k=2` and 1 is exiled, the other still needs 1 lost good player |

- **Zero conversions must stay possible:** Makes 2p work; in 3p/4p a 10–20% clean-night chance makes silence defensible.
- **4p allows up to 2 converted silently:** A Watch 2 convert never knows if Watch 3 converted a second teammate (raising needed bodies from 1 to 2), keeping sabotage fierce until the bell. Never allow `k = 2` in 3p (only 1 good player exists).
- **Traitors should need marks (1 hidden mark on conversion + 2 real marks):** Gives cover, **poaches easy tasks off the shared board**, and forces a trade-off between own marks vs. sabotage. Failing marks traps them too.
- **Counts as "lost":** Good players `< 3` marks, wrongly exiled innocents, fallen wrong accusers, and silent players claimed by an escaping traitor.

**Unsure of:** Keeping 2p near 50/50 as players master dodging; Watch 2–3 ghost speed or one 2p call ambush needs tuning in `sim/long.js`.

---

## 3. Sabotage That Matters

Breaking props barely moved survival because the board refills. Real sabotage attacks **time, light, routes, and progress** using **only actions an honest clumsy friend can trigger** (no traitor-only colors/marks):

| Sabotage | Damage (30–60 s) | Noticeable trace | Honest clumsy excuse | Never softlocks |
| --- | --- | --- | --- | --- |
| **1. Reverse a step (`退步`)** | Undo Step 1 while owner fetches Step 2 (snuff candle, shut chest, move chair back); costs 40–60 s | Fresh smoke, closed lid, footsteps | "Wind / I bumped it looking for mine" | Task stays alive |
| **2. Poach easy pool (`抢活`)** | Finish shortest safe tasks first, leaving slower, louder, darker tasks for friends | Always grabbing quick Stage jobs, skipping Hall | "Rushing my own 3 marks!" | Board still guarantees enough marks |
| **3. Bar a door (`落闩`)** | Drop `hall.doorBar` or shut `passageDoor#` from inside (+30 s detour or corners a runner) | Loud bar clack; only someone *inside* could bar it | "Ghost was behind me!" | Ring layout; auto-unbars after 45 s if empty |
| **4. Poisoned help (`帮倒忙`)** | Answer a call, then at 75% step off-light, drop lantern, or flinch — resets hold & calls ghost | Pattern across assists ("ghost always comes with Bo") | "Phone shook / slipped" | Worker can finish solo (20 s) |
| **5. Misplace a prop (`移物`)** | Carry shared tool (`bellStriker`, `fishMallet`, `judge.seal`, `coffinPillow`) elsewhere in **same room** (+35 s) | Clean dust ring; seen carrying it | "Dropped it fleeing the ghost!" | Stays in room; glints after 45 s |
| **6. Darken rooms (`灭灯`)** | Snuff standing flames (`hall.candleW/E`, `stage.stoneLantern#`) to slow solo work & shrink sight | Smoke drifts from breather; dark trail | "My task needed dark!" | Hand lanterns still work & relight |
| **7. Decoy call (`空喊`)** | Trigger "Ask for help" from an empty corner or near ghost, pulling friends 30 s off-route (cooling their task) | Gate wall logs empty calls; nobody working there | "Ghost chased me away!" | Costs time only |

Keep **breaking (`whole → broken`) at 1–2/night** as a dramatic shock, not the main weapon.

---

## 4. Helping: The Dilemma and the Rare Gain

### Why you hesitate
1. **Selfish clock vs. starving the traitor:** Helping gives **no mark**, and leaving a multi-step task cools its last step after 60 s. *Yet* letting a good friend miss 3 marks hands the traitor their needed replacement body!
2. **Caller doubt:** Map pulses an area, not who called. Alongside Claude's rule (*unanswered 10 s → ghost answers*), add one Watch 3 twist: **once per night, the ghost sends a fake help pulse.**
3. **Exposed back:** Lighting a friend's sign locks your camera onto their work, exposing your back.

### Why you still help
- **Main payoff — *Witness Proof*:** Standing beside someone for 10 s shows whether they finish steps cleanly or repeatedly stall/summon the ghost. Pure solo runners hit 3 marks and arrive at the gate blind.
- **Rare gains (~1 in 4 completed assists, never a full mark):**
  1. **Hot Wick (`借火`, ~20%):** Brighter gold flame for 60 s — your *next* solo step runs at friend speed (10 s) and resists one gust. Zero new UI.
  2. **Shared Glimpse (`余光`, ~10%):** Your map pulses one unclaimed hidden item's area for 12 s.
  3. **Breather:** For 20 s after a clean assist, the ghost prefers any lone player elsewhere first.

---

## 5. Eight New Long Tasks With Steps (Opera Stage & Ancestral Hall Only)

All eight use **only existing objects** in `opera_stage/objects.json` and `ancestral_hall/objects.json`, existing `objects.md` verbs + postures (`raise`, `still`, `back`, `stare`), **no small text, no sums, no new buttons**, and zero duplicates from [review-of-antigravity-tasks.md](review-of-antigravity-tasks.md).

1. **Muffle the Singing Wing (`封乐器` — Opera Stage):** `stage.lute`/`fiddle`/`cymbal1–2`, `stage.chestW/E`, `stage.boxW/E`.
   - *Steps:* Follow an unplayed hum to the vibrating instrument and `lift` it (hums loudly, drawing the ghost); clear `boxW/E` off `chestW/E`, drop it inside, shut the lid, and hold `still` while it knocks from within.
   - *Friend helps:* Clears/opens the chest, lights your carry, halves the hold.
   - *Spoiled by:* Re-opening the lid mid-hold or stacking `boxW/E` back on top.

2. **The Chair's Shadow (`移椅照屏` — Opera Stage):** `stage.chairW/E`, `stage.judge.candleW/E`, `stage.screen1–6`, `stage.front1–5`.
   - *Steps:* `move` `chairW/E` before the marked screen; `light` `judge.candleW/E` and set it on the chair `spot`; walk to `front#` and `stare` at the screen — someone sits in the empty chair's shadow.
   - *Friend helps:* Guards the candle on stage while you stare (halves stare time, watches your back).
   - *Spoiled by:* Moving the chair back, snuffing the candle, or walking through the beam.

3. **Tip the Blue Vase (`倾瓶入地` — Opera Stage):** `stage.vaseW/E`, `stage.slabW/E`, `stage.stoneLantern1–6`.
   - *Steps:* `search` `vaseW/E` (something rattles inside, too dark to grab); `lift` the vase slowly to a lit `stoneLantern#` to tip out the token; carry it to `slabW/E`, pry `open` the slab, lay it inside, and `raise` your lantern.
   - *Friend helps:* Lights the vase in place (skips the heavy carry!) and halves the final raise.
   - *Spoiled by:* Shattering `vaseW/E` beforehand (forces using the other vase) or snuffing `stoneLantern#`.

4. **Warm the Dead's Wine (`温酒敬祖` — Ancestral Hall):** `hall.cup1–3`, `hall.brazier`, `hall.altarTable`.
   - *Steps:* `lift` a wine cup (`cup1–3`, slow carry); hold `still` beside lit `hall.brazier` until it steams (`light` first if out); carry to the empty `spot` on `hall.altarTable` and turn your `back` until you hear a sip.
   - *Friend helps:* Pre-lights `brazier`, halves both holds, watches the open doors behind you.
   - *Spoiled by:* Snuffing `brazier`, shattering the cup (2 spares exist), or startling you into turning.

5. **Light the Back Passage (`点后廊` — Ancestral Hall):** `hall.curtainW/E`, `hall.passageDoor1–4`, `hall.passageLamp`, `hall.oilLamp1–4`, `hall.panelW/E`.
   - *Steps:* Part `curtainW/E` and `open` `passageDoor#` into the dark rear corridor; `light` `passageLamp` (or bring an `oilLamp#`); pry `open` `panelW/E` and `stare` inside while footsteps pass along the front of the screen inches away.
   - *Friend helps:* Holds `passageDoor#` open and lights the corridor (2× speed).
   - *Spoiled by:* Shutting `passageDoor#` and snuffing `passageLamp`, trapping you briefly in pitch black.

6. **Trade With the Coffin Pillow (`枕砖相换` — Ancestral Hall):** `hall.coffin`, `hall.coffinPillow`, `hall.brickE/N`.
   - *Steps:* `open` `hall.coffin` and `lift` out `coffinPillow` (hands full); `open` loose brick (`brickE/N`), tuck the pillow's token inside, return `coffinPillow` to `coffin`, and shut the lid.
   - *Friend helps:* Lights the dark wall to spot the brick immediately and guards the lid.
   - *Spoiled by:* Slamming the lid early, or hiding `coffinPillow` under `altarClothW/E` if dropped.

7. **Cross the Wind With a Stub (`迎风送残烛` — Ancestral Hall → Opera Stage):** `hall.candleStub` (or `oilLamp#`), `hall.sideDoor`, `stage.front1–5`.
   - *Steps:* `light` and `lift` `hall.candleStub`; walk slowly through `hall.sideDoor` into the Courtyard — **freeze (`still`) whenever a gust whistles** (moving snuffs it); place on the marked `front#` table and `raise` your lantern.
   - *Friend helps:* Opens `sideDoor`, shields you on the bridge (+2 s gust grace), halves final raise.
   - *Spoiled by:* Barring `hall.doorBar` / shutting `sideDoor` during a gust, or blowing it out from behind ("the wind!").

8. **Ring to Sleep, Take the Banner (`镇童取幡` — Ancestral Hall → Opera Stage):** `hall.bell`, `hall.bellStriker`, `hall.paperBoy`/`paperGirl` + banners, `stage.curtainW/E`.
   - *Steps:* `strike` `hall.bell` (`loud` — stills paper children for 25 s; grabbing awake snaps their head round and snuffs your lantern); `lift` the banner, carry to Opera Stage, place by `curtainW/E`, and hold `still` while it settles.
   - *Friend helps:* Rings `hall.bell` on cue and draws the ghost in the Hall while you cross.
   - *Spoiled by:* Misplacing `bellStriker` or ringing early so the paper child wakes mid-grab.

---

## 6. Twenty Scary Minutes: Escalation and Life After Three Marks

### Escalating across three watches
- **Watch 1 (`一更`, 0–5 min):** Courtyard + Stage; warm lamps burn; slow ghost only snuffs lanterns. Builds false calm.
- **Watch 2 (`二更`, 5–11 min):** Gate groans open to **Ancestral Hall**; half the courtyard lamps die; **conversions begin**; wind gusts, ghost-answered calls, and occasional extra shadows start.
- **Watch 3 (`三更 · 子夜`, 11–16 min):** Big co-op task unlocks; remaining lamps flicker out; doors/curtains occasionally shift alone (sabotage cover); ghost speeds up and swaps faces between phones.
- **Final 90 s:** Slow gate bell, thickening mist, rush back together.

### Staying busy and afraid after 3 marks
1. **You can still be converted!** Three marks make you a prime target, and waiting alone in a corner makes you the loneliest target for the ghost.
2. **You need evidence to survive the vote.** Spare minutes become a **detective hunt**: answer calls, watch who stalls steps or leaves dark rooms, check barred doors.
3. **Watch 3 Big Task perk:** Joining `Four Corners` or `Living Shadow Play` with 3 marks grants **one-time lantern armor** (survives one blowout) and puts everyone together where tells stand out.
4. **Early Gate Bell (optional, unsure):** A 3-mark player can ring the gate bell early to jump to the final 60 s — avoiding conversion, *but* stranding 2-mark friends (risking gifting a traitor their lost body) and drawing suspicion.

---

## 7. Addition to the Opening Film (~18 Seconds, Zero Lecture)

Leave the approved 72-second shadow play untouched. Append four puppet beats right after the friends enter (skipped on Night 2+):

1. **Three Marks (4 s):** Four puppets reach the closed gate. Three lanterns glow with **three red seals**; the fourth shows two. The gate cracks for three; the fourth shrinks behind bars. *Line:* `三印方得出门。` / *"Three marks to leave."*
2. **Backfire (5 s):** One shadow grows **long opera sleeves** (the Stand-In). A living puppet points — **at the wrong friend**. The innocent walks out; the accuser's flame snaps out behind bars. *Line:* `指错者，留。` / *"Point wrong, and you stay."*
3. **One-for-One (5 s):** Gate shuts. One human and **the sleeved shadow** walk away while trapped friends' lanterns behind bars turn pale green. *Line:* `走一个替身，留一个活人。` / *"For every copy that leaves, one of you stays."*
4. **The Catch (4 s):** Quick rewind-flash: the living point together at the sleeved shadow. Its flame dies behind locked bars; the living step out alone. *(No line — cut into the yard.)*

---

## What I Am Unsure Of

1. **Scheme A vs. Scheme B in 3p:** Scheme A (`≥ 2` votes) may repeat `sim/long.js`'s 55% survival dip, while Scheme B (1 accurate good vote traps a traitor) may swing too hard on guesses. Needs a `sim/long.js` comparison.
2. **2p conversion rate:** Skilled pairs might dodge the ghost >70% of nights; forcing conversion kills mystery. Hitting ~45–55% needs real-phone tuning.
3. **Early Gate Bell:** Exciting social greed, but one nervous player could cut Watch 3's big task short. Hold back unless playtests show 3-mark boredom, or require 2 players.
4. **Wind-gust freeze (Task #7):** Unfair on laggy phones unless the audio gust cue leads by 2.5–3 s.
