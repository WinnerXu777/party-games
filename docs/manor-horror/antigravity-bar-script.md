# Hold the Bar (`替人开门`), second by second

Written by Antigravity, 25 December 2026 (B3). Production script for the settled ending in `picks-from-winners-side.md` (all four repairs intact, zero rule changes), keeping all existing ending names in `games/toomany/words.js` and the closing film in `games/toomany/tale.js` unchanged.

## Three best points

1. **Zero new gestures, zero name lists:** Players pick with the gesture they already know — look at a friend and hold the bottom-right lantern button 2.0 s (`raise`), or look away into the dark courtyard and hold 2.0 s to run. Other players' lanterns stay waist-high so choices stay private.
2. **A silent climax, not a jumpscare:** When you lift for a converted friend, ambient sound drops out; you see their hands flat atop the bar pushing down, their lantern flame standing dead still, and a heavy dull wooden thump as the bar pins you inside while they slip through the crack.
3. **Every phone edge case covered:** Idle defaults to running; latecomers stay inside without stalling; disconnects unlock any lock on them and grant +6 s grace; unfinished tasks still lift safely for friends (and still drop the bar if converted).

---

## 1. How the choice works on a phone

During the 20 s choice window, players stand in a fixed semicircle 1.4 m inside the South Gate (`PLACE.doorstep`). Walking locks so nobody blocks cameras; horizontal drag turns freely 360°.

| Intent | Phone movement (known from `words.js`) | Your phone | Other phones |
| --- | --- | --- | --- |
| **Lift for a friend** | Drag camera so friend is in center cone (`±22°`), **hold bottom-right round button 2.0 s** | Quiet white ring fills; light tick at 1.0 s, firm wood-thump vibrate at 2.0 s; faint warm rim around friend | Nothing changes — character stays still, lantern waist-high looking at the bar |
| **Trust nobody and run** | Drag camera toward the dark courtyard (`north ±45°`, no friend in cone), **hold round button 2.0 s** | Same ring fills with cool grey rim; prompt shows `bar_hold_dark` | Same neutral waist-high stance; nobody sees you turn or lock |
| **Cancel / switch** | Release before 2.0 s to cancel; after locking, aim elsewhere and hold 2.0 s again before `T0 + 23.0 s` | Old rim clears; new ring fills from 0% | Hidden until `T0 + 23.0 s` |

**No accidents:** Brief taps reset to 0% with no lock. Locking requires a steady 2.0 s hold on target. No clickable list of names appears.

---

## 2. Second-by-second timeline (2, 3, and 4 players)

Times start at `t = 0.0 s` when the final required sign finishes and `phase` enters `home`.

### Phase A: Gather at the Gate (`0.0 – 25.0 s`, ends early once all arrive)

- **`0.0 s`:** One deep bronze courtyard bell rings. Ghost hunt stops (`sniff = null`). Golden mark guides back to South Gate; `bar_bell` shows 4 s.
- **`0.0 – 25.0 s`:** Walk to `PLACE.doorstep`. Early arrivers see the heavy timber bar `门栓` resting across the iron brackets of the shut gate.
- **Early end:** 1.2 s after all connected players reach `PLACE.doorstep` (or at `25.0 s`), gather ends. Below, `T0` marks that instant.

### Phase B: Semicircle Setup (`T0` to `T0 + 3.0 s`)

- **`T0 + 0.0 s`:** Characters settle onto marks facing the gate:
  - **2 players:** 1 friend 1.6 m front-left by the bar; dark courtyard behind.
  - **3 players:** 2 friends at `-35°` and `+35°`; dark courtyard behind.
  - **4 players:** 3 friends at `-45°`, `0°`, `+45°`; dark courtyard behind.
- **Audio:** Iron bolts clack shut (`wood + iron`). Night wind drops to low hum; no music.
- **Visual:** Own flames burn normally. If a player's task is unfinished, dim grey `bar_unfinished` sits at the top.
- **`T0 + 0.8 s`:** `bar_prompt` fades in at bottom center.

### Phase C: Private Choice (`T0 + 3.0` to `T0 + 23.0 s`, 20 s)

- **`T0 + 3.0 s`:** Camera drag and bottom-right button unlock. Aiming at a friend shows only their short name above their shoulder + `bar_hold_friend`; aiming into dark shows `bar_hold_dark`.
- **`T0 + 3.0 – 18.0 s`:** Players talk and lock one choice (2.0 s hold). Locked state shows `bar_locked_friend` or `bar_locked_dark`; re-holding elsewhere switches cleanly.
- **All-locked shortcut:** If every player at the gate is locked and nobody is mid-hold, countdown compresses to **3.0 s left**.
- **`T0 + 18.0 – 23.0 s`:** Quiet wooden clapper ticks once per second, slowing on the last two beats. Choices freeze at `T0 + 23.0 s`.

### Phase D: The Lift and the Fall (`T0 + 23.0` to `T0 + 31.0 s`, 8 s climax)

Server resolves all outcomes strictly by the settled rules before sending each phone its tailored 8 s clip:

- **`T0 + 23.0 – 25.0 s` (Step to the bar):**
  - *Lifted for a friend:* Camera steps beside your chosen friend at the bar; hands reach for the wood.
  - *Ran:* Camera turns briskly into the dark courtyard; footsteps and shifting wood sound behind you unseen.
- **`T0 + 25.0 – 27.5 s` (The lift):**
  - *Safe pair (human lifted for you, task finished):* Heavy timber groans upward (`creak`, 1.8 s). Cold moonlight slices through a 25 cm gap as the gate opens.
  - *Left-over human (lifted for a human who lifted for someone else):* You lift one end; they slip toward their own partner before wind swings the heavy leaf shut in front of you. `bar_leftover` shows 1.5 s → **short ghost trial** (`Phase E`).
  - *Lifted for a converted player — **THE QUIET SCARE (`T0 + 25.0 – 29.5 s`)**:*
    1. **`25.0 s`:** Wind and crickets cut abruptly to near-silence (`-24 dB`), leaving only cloth rustle and fingernails grazing timber.
    2. **`25.6 s`:** Your lantern rises as you strain upward. Light catches their hands and face: **both hands lie flat atop the bar, pressing down instead of lifting.** Their lantern flame stands **completely motionless, razor-straight**, unshaken by draft.
    3. **`26.8 s`:** The beam slips off the iron catch and drops dead with one **heavy, dull wooden thump** (low-pass < 220 Hz — zero scream, zero sting, zero flash).
    4. **`27.4 s`:** While the bar pins your side shut, they slide sideways through the narrow gap (only if their task is done; if unfinished, they stand still inside staring at you as the latch clicks shut).
    5. **`28.2 – 29.0 s`:** Through the 2 cm crack of the shut gate, one eye and cheek linger 0.8 s in moonlight, then vanish. `bar_dropped` fades in quietly. No ghost trial follows.
  - *Converted lifted by a living hand:* On your phone, you watch them strain upward while your hands press calmly down; at `26.8 s` the bar drops on them. Task done → you slip out (`bar_evil_out`); task unfinished → latch shuts on you too (`bar_evil_stuck`).
  - *Converted lifted only by converted (or nobody):* Timber never budges (`bar_dead_hands`). Gate stays shut; nobody leaves.
- **`T0 + 29.5 – 31.0 s`:** Escaped players stand outside in moonlight; pinned/unfinished stay inside with a dim lantern; trial players hear soft drums start.

### Phase E: Ghost Trial (`T0 + 31.0` to `T0 + 40.5 s`, runners & left-overs only)

Finished/pinned phones hold a quiet threshold frame (`bar_wait_others`, max 9.5 s) so everyone hits the ending together.

- **Short trial (`4.5 s`, ~70% pass):** Left-over humans, OR runners with **no other human left in the house** (including 2p vs 1 converted). Stand-In steps within 1.5 m; low heartbeat and sniff. Use existing **Keep Still** (`help_still`: hands off screen, or finger steady in ring if no motion sensor) for `4.5 s`. Pass → side wicket opens (`bar_trial_pass`); fail → lantern snuffs (`bar_trial_fail`).
- **Long trial (`9.5 s`, ~20% pass):** Runners when ≥1 other human remains in the house. Stand-In circles closer at `3.0 s` and `6.5 s`, pauses beside the ear at `7.5 s` (false relief before final 2.0 s). Tighter stillness threshold for `9.5 s`.

### Phase F: Endings & Film (`T0 + 40.5 s+`)

Existing `words.js` ending titles and `tale.js` shadow-play film run unchanged:

- **All humans out, zero converted out** → `endWon` (*Everybody came out* / *都出来了*) + `out` / `allOut` / `youWin` (or `quietNight`).
- **Some humans out, zero converted out** → `endSome` (*You got out* / *你们出来了*) + `oneLess` / `stay`.
- **Any converted player escaped** → `endMany` (*One too many has left* / *多走了一个*) + `unseen` / `ghostWins` (converted phone shows `endHaunted`).
- **2p, nobody out** → `endBoth` (*It has you both* / *它抓到了你们两个*) + `houseFull`.
- **3–4p, nobody out** → `endTime` / `houseFull`.

---

## 3. Player-count walkthroughs (2, 3, and 4 players)

| Setup | Example split at `T0 + 23.0 s` | Resolution under settled rules |
| --- | --- | --- |
| **2p (0 converted)** | A↔B mutual | Both leave (`endWon`, `quietNight`). If A runs while B lifts for A: A gets **long trial** (B is human, ~20%); B is left over (**short trial**, ~70%). |
| **2p (1 converted: B)** | A runs, B lifts for A | No other human left → A gets **short trial** (~70%, `endSome`); B's dead hand lifts nothing → B stays (`endHaunted2`). If A lifts for B → quiet bar drop on A; B leaves (`endMany`) if task done, else both stay (`endBoth`). |
| **3p (1 converted: C; ≥2 humans kept)** | A↔B mutual, C lifts for A | A and B leave (`endSome`); C stays. If A→B, B→C, C→A: B gets quiet bar drop from C (C leaves if task done → `endMany`); A is left over → short trial (~70%). |
| **4p (2 converted: C, D; max 2 in 4p)** | A↔B, C↔D | A and B leave; C and D cannot open for each other (Repair 2) → both stay. If A→B, B→D, C→A, D→B: B gets quiet bar drop from D; A gets short trial; C's dead hand lifts nothing → C stays. |

---

## 4. Edge cases

| Edge case | Behavior |
| --- | --- |
| **Does nothing (idle 20 s)** | Defaults to **trust nobody and run** (long trial if another human left, short if sole human). Never picks randomly. |
| **Loses connection** | After 8 s offline, character drops lantern and steps out (`left[i] = true`). Anyone locked onto them gets a double-buzz, unlocks with `bar_disc_again`, and gets `+6 s` grace if `< 6 s` remained. If they still pick nobody, they get the short trial (never betrayal). |
| **Arrives late (misses 25 s gather)** | Marked `left[i] = true` at `T0`; excluded from circle; sees gate shut from afar (`stay`). |
| **Human with unfinished task** | Shown `bar_unfinished` at `T0`. Cannot leave, **still lifts for one friend**; whoever lifts for them is **not punished** (mutual → finished friend leaves, unfinished stays; one-way → finished truster gets short trial). |
| **Converted with unfinished task** | If lifted by a living human, **bar still falls on the human** (quiet scare plays), AND the latch catches before the converted leaves (`bar_evil_stuck`) — both stay. |
| **No motion sensor** | Ghost trials use the existing finger-in-ring stillness fallback. |

---

## 5. Player-facing lines (English & Chinese)

All 16 lines fit `<= 130` EN chars, contain zero `—`/`→`, and match `{name}` holes (`games/toomany/test-words.js`).

| Key | English | Chinese |
| --- | --- | --- |
| `bar_bell` | The gate bell rang. Meet at the gate. | 门铃响了。到大门口集合。 |
| `bar_prompt` | You can only lift the bar for one friend. Or turn into the dark. | 门栓只能替一个人抬。或者转身进暗处。 |
| `bar_hold_friend` | Hold to lift the bar for {name} | 按住，替{name}抬门栓 |
| `bar_hold_dark` | Hold to trust nobody and run | 按住，谁也不信，往暗处跑 |
| `bar_locked_friend` | You chose {name}. Hold elsewhere to change. | 你选了{name}。看别处按住可改。 |
| `bar_locked_dark` | You chose the dark. Hold on a friend to change. | 你选了暗处。看朋友按住可改。 |
| `bar_unfinished` | Your task is not done. You cannot leave, but you can still lift for one friend. | 你的事还没做完。你走不了，但还能替一位朋友抬门。 |
| `bar_disc_again` | {name} is gone. Choose again. | {name}不在了。请重新选。 |
| `bar_leftover` | Nobody lifted for you. Hold still in the dark. | 没人替你抬门。在暗处别动。 |
| `bar_dropped` | Their hands pushed down. The bar fell. | 他的手往下按了。门栓落了下来。 |
| `bar_evil_out` | They lifted for you. You slipped out. | 他替你抬了门。你溜出去了。 |
| `bar_evil_stuck` | Your task was not done. The gate shut on you too. | 你的事没做完。门也把你关在了里面。 |
| `bar_dead_hands` | Dead hands cannot lift the bar. | 死人的手，抬不动门栓。 |
| `bar_trial_pass` | It walked past. You slipped out. | 它走过去了。你溜了出来。 |
| `bar_trial_fail` | Your lantern went out in the dark. | 你的灯在暗处灭了。 |
| `bar_wait_others` | The gate is shutting. Wait for the others. | 大门正在关上。等其他人。 |

---

## What I checked and what I am unsure of

**Checked:** Re-read `picks-from-winners-side.md`, `engine.js`, `words.js`, and `tale.js`. Preserved every Hold the Bar rule and all four repairs untouched, kept all existing ending names and film intact, reused only known phone gestures (`raise` hold + `still` ring), verified all 16 lines against `test-words.js`, and kept word count under 3,000.

**Unsure of / phone UX cautions (rules unchanged, flagged for real-phone testing):**
1. **Couch peeking during the 20 s choice:** Side-by-side players may glance at which way a neighbor drags their camera; keep the selection rim dim and verify on real phones whether a 2.0 s hold feels discreet yet accident-proof.
2. **2-player start angle:** Starting dead-centered on the single friend makes lifting feel automatic and running hidden; angling the initial view 30° between friend and courtyard balances both.
3. **Unfinished converted players (`bar_evil_stuck`):** Showing `bar_unfinished` privately at `T0` to converted players too prevents confusion when tricking a human still traps them inside.
