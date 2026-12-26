# Trying to break Trust or Mistrust (Round Four, B4)

Independent stress-test of the Trust or Mistrust ending and 5–8 player evidence rules, built from scratch from `one-long-night.md` and `player-look.md` in `docs/manor-horror/sim/break-ending.js` (20,000 simulated nights per strategy per player count `n = 2..8`, exact 2-player payoff matrix, and 50,000 outfit deals per `n = 5..8`). Nothing was copied from `sim/verdict.js` or `sim/long-night.js`.

## Three biggest breaks found

1. **Converted players trusting each other (`k >= 2`, 4–8 players) flips the game upside down (`C = 81.5–85.0%` vs `H = 67.5–71.4%`).** Because another converted player's Trust adds `+1` to `word(i)` and a tie does not spot them, a single human who catches a converted player red-handed (`+1 - 1 = 0`) fails to expose them. In 4 players with 2 converted (`40%` of nights), at most one converted player can ever be spotted; both average **85.0%** escape versus **67.6%** for humans, directly breaking the rule that being converted is worse.
2. **In 2 players, stopping the single human from finishing hands the converted player a guaranteed 100% escape even if caught red-handed.** An unfinished human's choice is thrown away (`counts for nobody`), so `word(converted) = 0` even when the human presses Mistrust. The converted player cannot be spotted and immediately wins `tasks` (**100%**) while the human gets `late` (**60%**). The best 2-player converted plan is brazen, zero-stealth sabotage.
3. **In 5–8 players, a colour thread always fits at most 2 people, so the colour-twin instantly knows the exact culprit (100%) by eliminating themselves.** Whenever a converted player drops a torn thread (30% of sabotages at `n = 5`, rising to 50% at `n = 8`), one innocent player in the room immediately knows the exact outfit from one clue alone. If players also talk aloud and all finished humans pile Mistrust onto that one outfit, every human gets the **90%** easiest trial (`H` jumps from **72.3%** to **81.7%**).

---

## Assumptions (stated plainly)

- **Trial pass rates** come verbatim from `one-long-night.md`: `right` = 90%, `together` / `ally` = 85%, `alone` / `late` = 60%, `apart` = 35%, `wrong` / `spotted` = 15%, `tasks` = 100%, `fooled` = 0%.
- **Converted count `k` per night** uses the `TURN.fate` distribution by player count (`n = 2`: 50% `k=0`, 50% `k=1`; `n = 4`: 15/45/40% for `k=0/1/2`; `n = 6`: 10/30/35/25% for `k=0/1/2/3`; `n = 8`: 5/25/30/25/15% for `k=0..4`). Because real touches can miss or happen late, real nights will have slightly lower mean `k`, so we also report exact `k >= 2` slices separately.
- **Human task completion** in normal play: `90%` when `k = 0`, `80%` when `k = 1`, `72%` when `k >= 2` (sabotage slows humans). Buddy pairs working at 2x light speed finish `95–98%` of the time.
- **Normal-play inference baseline:** Each finished human independently spots a converted player `35–50%` of the time (`50%` at `n = 2`, `35%` at `n = 3..4`, `42%` at `n = 5..8` with evidence), clears a living friend `40%` of the time, falsely suspects a living friend `8%` of the time, and otherwise trusts a random player (`45%`) or goes alone (`55%`). Normal converted players find their kin `35%` of the time when `k >= 2` (dead flame near the ghost).
- **What this model cannot measure:** Real human skill at holding still, how often a group naturally spots a dead flame in 3D, or social persuasion at the table.

---

## Strategy stress test across 2 to 8 players

Every cell shows **Human escape % / Converted escape %** (`H% / C%`, 20,000 nights each). Bold marks strategies that break the game (`C > H` or `H >= 80%` via an exploit).

| Strategy | `n=2` | `n=3` | `n=4` | `n=5` | `n=6` | `n=7` | `n=8` | Breaks the game? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Normal play (baseline)** | 69.0 / 40.0 | 70.9 / 42.4 | 70.8 / 53.1 | 72.5 / 49.2 | 72.3 / 52.6 | 72.8 / 50.5 | 72.8 / 52.4 | Baseline (`H > C` by +18–29) |
| **1. Say sides & clues aloud** | 78.0 / 42.2 | **81.3** / 33.6 | **81.0** / 48.3 | **81.5** / 44.9 | **81.7** / 49.4 | **81.9** / 47.9 | **81.7** / 51.8 | **Yes (pile-on Mistrust = 90% for all humans)** |
| **2a. Trust in a circle (all obey)** | 59.0 / 47.9 | 58.2 / 58.1 | 57.1 / **59.5** | 59.9 / **62.7** | 60.0 / **62.3** | 62.6 / **64.8** | 61.4 / **64.7** | Self-defeating for humans (`-11` pts) |
| **2b. Trust in a circle (C sabotages freely)** | 62.4 / 58.1 | 60.0 / **72.7** | 58.5 / **68.0** | 60.6 / **74.7** | 60.5 / **71.6** | 62.9 / **76.4** | 61.4 / **74.1** | Terrible for humans (`C` unpunished) |
| **3. Converted trust each other** | 69.0 / 40.0 | 71.0 / 42.2 | 71.0 / **68.7** | 72.6 / **66.4** | 72.5 / **73.3** | 72.7 / **71.6** | 72.7 / **73.8** | **Yes (`C > H` at `k >= 2`, see below)** |
| **4. Converted all mistrust 1 human** | 68.9 / 40.0 | 70.8 / 42.7 | 71.0 / 37.0 | 72.5 / 35.5 | 72.4 / 34.0 | 72.8 / 34.2 | 72.7 / 33.0 | No — trap for converted (`-16` to `-19` pts) |
| **5. Everybody goes alone** | 60.0 / 47.7 | 60.0 / 58.5 | 60.0 / **69.4** | 60.0 / **72.9** | 60.0 / **74.1** | 60.0 / **76.3** | 60.0 / **76.4** | Self-defeating for humans (0% spotting) |
| **6. Pre-night human pair agreement** | **79.8** / 23.2 | **79.5** / 29.6 | **79.2** / 40.9 | **80.0** / 43.3 | **79.8** / 45.6 | **80.6** / 46.1 | **80.2** / 45.6 | **Borderline** (kills horror + `tasks`) |
| **7. Converted leaves false evidence** | 65.3 / 44.9 | 64.7 / 50.7 | 62.5 / 60.6 | 60.9 / **61.8** | 60.5 / **63.8** | 60.2 / **64.0** | 59.0 / **64.3** | Strong if humans blindly mistrust on 1 clue |
| **8. Two friends stay side-by-side** | **81.8** / 19.6 | 78.0 / 27.6 | 76.3 / 47.3 | 76.3 / 45.8 | 75.6 / 50.2 | 75.5 / 48.8 | 75.1 / 50.1 | Pair gains **+9 to +11 pts** (`81.5–82.3%`) |

### Why Strategy 3 ("Converted trust each other") is the worst break

Conditioned on nights where at least two players actually get converted (`k >= 2`), converted allies trusting in a pair or ring dominate humans at every player count:

| Case | Normal (`H% / C%`) | Converted trust each other (`H% / C%`) | Converted outcomes (`spotted` / `tasks` / `ally` / `apart`) |
| --- | --- | --- | --- |
| `n=4, k=2` | 67.5 / 61.0 | **67.6 / 85.0** | 2% / 8% / 91% / 0% |
| `n=5, k=2` | 70.4 / 58.1 | **70.7 / 83.6** | 6% / 19% / 75% / 0% |
| `n=6, k=2` | 71.4 / 56.6 | **71.4 / 82.1** | 11% / 30% / 59% / 0% |
| `n=6, k=3` | 69.5 / 59.6 | **69.6 / 83.4** | 3% / 2% / 95% / 0% |
| `n=7, k=3` | 70.6 / 56.3 | **70.5 / 82.4** | 5% / 7% / 88% / 0% |
| `n=8, k=3` | 71.3 / 54.8 | **71.2 / 81.5** | 8% / 13% / 79% / 0% |
| `n=8, k=4` | 69.8 / 59.3 | **69.9 / 83.0** | 3% / 1% / 96% / 0% |

Note that converted players **can** find each other in live play: `engine.js:353` sends trembling-flame markers (`o.v`) to converted players too, so standing near the ghost reveals whose flame stands still (your kin). Once two converted players link up, each shields the other with `+1` Trust (cancelling one human's Mistrust!) **and** both get the `85%` easy trial.

### Notes on the remaining strategies

- **Trust in a circle:** Fails for humans. Every human clockwise behind a converted player hits `fooled` (**0%**), while converted players enjoy 0% spotting. If converted players break rank to sabotage freely, converted escape jumps to **68–76%** while humans fall to **58–63%**. No repair needed.
- **Converted all mistrust the same human:** Completely ineffective. Under `one-long-night.md`, a human's outcome depends solely on their own choice, never on how many people mistrust them. Converted players only throw away `ally` and `+1` shielding, cutting their own survival from ~52% to **33–37%**. No repair needed.
- **Everybody goes alone:** Humans lock themselves at **60.0%** and hand converted players total immunity from `spotted`, letting converted escape at **69–76%** in 4–8 players. Self-punishing for humans; no repair needed.
- **False evidence (converted framing their twin):** Humans cannot drop sabotage traces, only converted players can. When a converted player sabotages near their colour- or hat-twin and fools witnesses into mistrusting that innocent human (`wrong` = 15%), humans drop to **59–62%** and converted climb to **61–64%**. This only works if humans blindly mistrust on one piece of evidence instead of checking the flame or going alone, so it is healthy mind-game counterplay rather than a rule bug.
- **Two friends stay side by side all night:** In 3–8 player games, the buddy pair escapes **81.5–82.3%** of the time while the other humans stay at **70.9–72.8%**. If the entire room pre-agrees to pair up in Watch 1 (before conversion begins), humans reach **79–80%**, `tasks` almost disappears, and nobody ever feels alone. The existing `one-long-night.md` "helping costs" ideas (or making the ghost hunt lingerers) already address this without touching the gate rules.

---

## Two players (`n = 2`): a look of its own

Exact payoff table for the human player (`k = 0` both human, `k = 1` one converted; prior 50/50):

| Human finished? | Human chooses | `k = 0` (both human) | `k = 1` (partner converted) | 50/50 blind human avg |
| --- | --- | --- | --- | --- |
| **Yes (`ready`)** | **Trust** | H = 85% (`together`) | H = **0%** (`fooled`), C = 35% (`apart`) | **42.5%** |
| **Yes (`ready`)** | **Go alone** | H = 60% (`alone`) | H = 60% (`alone`), C = 35% (`apart`) | **60.0%** |
| **Yes (`ready`)** | **Mistrust** | H = **15%** (`wrong`) | H = **90%** (`right`), C = **15%** (`spotted`) | **52.5%** |
| **No (`!ready`)** | **Trust / Alone / Mistrust** | H = 60% (`late`) | H = 60% (`late`), C = **100%** (`tasks`) | **60.0%** |

Three structural problems unique to 2 players:

1. **Trust is dominated unless you are `> 70.6%` sure your partner is human** (`0.85p > 0.60 => p > 70.6%`). Without a strong reason to clear your partner, Going Alone (`60%`) strictly beats Trust (`42.5%`).
2. **No ambiguity once anything happens:** With only one other player in the manor, a single sabotage or Watch 2–3 touch immediately exposes the converted player (`H = 90%`, `C = 15%`), leaving the converted player with almost no subtlety once caught.
3. **The unfinished-human cliff (`C = 100%` vs `H = 60%`):** Because an unfinished human's Mistrust is discarded (`at(i) = null`), **the converted player cannot be spotted at all if the human fails to finish**, walking straight out at **100%** even if caught sabotaging right in front of the human! That rewards brazen, loud sabotage to delay the human by a few seconds instead of hiding.

---

## Can somebody work out ONE exact person? (5–8 players)

50,000 simulated deals per player count under `player-look.md` (`least = max(2, n-4)` of each headdress, distinct hues per headdress) and `one-long-night.md` (each culprit fixed to one drop kind fitting `>= 2` players):

| Players | Hue drop % / Hat drop % | **Some human self-IDs from 1 drop** | Random witness self-IDs (any / given hue / given hat) | 1 drop + room alibi (1 / 2 / 3 people with you) | 2 culprits (`hue` + `hat`): **false frame** / true hit |
| --- | --- | --- | --- | --- | --- |
| **`n = 5`** | 30.1% / 69.9% | **55.1%** | 13.9% (25.1% / 9.0%) | **35.1% / 63.9% / 100.0%** | **17.4%** / 24.9% |
| **`n = 6`** | 35.0% / 65.0% | **46.2%** | 9.4% (20.2% / 3.7%) | **20.6% / 36.9% / 62.7%** | **20.3%** / 26.9% |
| **`n = 7`** | 42.7% / 57.3% | **42.7%** | 7.0% (16.4% / 0.0%) | **15.4% / 27.6% / 44.4%** | **21.5%** / 28.3% |
| **`n = 8`** | 50.0% / 50.0% | **50.0%** | 7.3% (14.6% / 0.0%) | **14.3% / 23.1% / 34.6%** | **21.5%** / 28.7% |

Exact answers to all three questions:

1. **From two pieces of evidence:**
   - *Same culprit sabotages twice:* **No.** Each culprit drops the same kind all night, so two drops from one culprit are identical and add zero narrowing.
   - *Two different culprits sabotage (`k >= 2`, one drops a thread and one drops a headdress):* **Dangerously misleading.** Intersecting them points to one exact outfit, **and 17.4–21.5% of the time that outfit is an innocent human** (nearly as often as it is a real culprit, 24.9–28.7%).
2. **From a colour and a headdress together:**
   - **Yes — 100% unique every time**, because all 8 `(colour, headdress)` pairs are distinct. Even though the floor never drops both, a player can combine **a dark-outline headdress sighting at 7 m** (`player-look.md`: colours vanish in moonlight, outlines do not) with **a torn colour thread** on the floor (`30–50%` of drops) to name one exact outfit.
   - **Self-elimination on a colour thread (the hidden leak):** Because only two headdresses exist, a colour thread **always fits at most 2 people**. When the innocent colour-twin sees that thread (`14.6–25.1%` for a random witness, and `100%` if players talk aloud), eliminating themselves immediately identifies **one exact person**. At `n = 5`, a 2-person headdress group has the same twin leak (`55.1%` of all 5-player drops allow some human in the room to self-ID the culprit).
3. **From who is missing in a room:**
   - **Yes, very often at `n = 5..6`.** If you are standing with just **2** innocent people when a sabotage happens elsewhere and you find the drop, alibi elimination narrows to **one exact person 63.9% of the time at `n = 5` and 36.9% at `n = 6`** (and **100% / 62.7%** with 3 people together). At `n = 7..8` it stays reasonable (`23–44%` with 2–3 alibis).

---

## Smallest repairs (one sentence each, no new ending)

Only three tiny gate changes are needed to seal every game-breaking exploit, plus one optional evidence tweak if 5–6 player colour-twin self-ID feels too sharp in real play:

| # | Exploit it fixes | One-sentence player-facing repair | Simulated effect (Before -> After) |
| --- | --- | --- | --- |
| **R1** | Converted trust each other (`C = 85% > H = 68%`) | **Only a living person's trust can shield you from mistrust; trusting your own kind still gives you the easier trial, not protection.** | `n=4, k=2` ConvTrust: `C` **85.0% -> 70.2%** (`64.4%` with R3, below `H = 66.1%`); `n=6, k=3`: **83.4% -> 67.0%** (`60.9%` with R3). Normal `H` unchanged (**72.6%**). |
| **R2** | Say aloud / multi-human Mistrust pile-on (`H = 81.7%`) | **If two or more people pull off the same veil, the ghost notices the crowd and all of them face the lone trial instead of the easiest one.** | `n=6` Say-aloud pile-on: `H` **81.5% -> 65.3%**; `n=8`: **81.7% -> 62.8%** (now worse than normal play's **68.1%**). |
| **R3** | 2-player unfinished-human brazen sabotage (`C = 100%`) | **If you did not finish your task you still face the lone trial, but pulling off a converted player's veil still exposes them.** | `2p` exact (unfinished human mistrusts C): `C` **100% -> 15%** (`spotted`), `H` stays **60%**. |
| *(Opt. R4)* | 5–8p colour-twin self-ID (`100%` for twin) | **A damp thread can only be told as warm (red or yellow) or cool (green or purple), so it always fits at least three people.** | Eliminates 2-person colour-twin self-ID at `n = 5..8` without adding any new art or rules. |

With **R1 + R2 + R3** together, normal play remains comfortably human-favoured across all sizes (`n=4`: **68.1 / 43.7%**, `n=6`: **67.4 / 39.7%**, `n=8`: **66.7 / 38.0%**), converted allies drop back below humans even at worst-case `k = 2..4` (`60.9–64.4%` vs `66.1–67.4%`), voice pile-on stops paying off (**64.9%**), and 2-player brazen sabotage is punished (**15%**).

---

## Checked

- Ran `node docs/manor-horror/sim/break-ending.js`: 20,000 Monte Carlo nights per cell across 10 strategies × 7 player counts (`1.4M` nights), exact 2-player payoff matrix, 50,000 outfit/evidence deals per `n = 5..8`, and isolated + combined before/after checks for R1, R2, and R3.
- Cross-checked `resolveGate()` and `dealOutfits()` directly against `one-long-night.md`, `player-look.md`, and `origin/claude/project-thread-hbl56k:games/toomany/engine.js` (`outcome()`, `trace()`) and `outfits.js` (`deal()`).
- Did not copy `sim/verdict.js` or `sim/long-night.js`, and did not touch `games/toomany/`.

## Unsure

1. **R2's side effect in silent normal play:** When two silent humans genuinely spot the same converted player independently, R2 drops both from `90%` to `60%` (costing normal `H` about `4.5` points at `n = 6`, from `72.6%` to `68.1%`). If `60%` feels too harsh for honest coincidence, changing R2 to drop pile-ons to `easy` (`85%`? still slightly strong for talkers) or triggering R2 only at **3+ mistrusts** (in 5–8p) is an easy dial to tune after real playtests.
2. **Real-world trial pass rates:** All numbers assume the `90 / 85 / 60 / 35 / 15` guesses from `one-long-night.md`. If real phones make the 8 s (`cold`) or 11 s (`hard`) trials much easier or harder, the gap between `H` and `C` will shift — which is why B6 adds the 5-trial tally table for the playtest evening.
3. **2-player Trust threshold:** Even with R3 fixing the unfinished-human cliff, Trust in 2 players still needs `> 70.6%` confidence to beat Going Alone (`60%`). That may be fine if seeing a friend's trembling flame near the ghost reliably pushes confidence above `75%`, or it may mean 2-player `alone` feels too safe — only real 2-player runs will tell.
