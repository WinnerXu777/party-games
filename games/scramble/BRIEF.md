# Scramble Sprint (`scramble`)

**Players:** 2 to 8
**Length:** 3 minutes (default 3 rounds of 45 seconds; options: 3, 5)
**Modes:** Pass the phone, Rooms (simultaneous + server `deadline`, Shape B), Computer players (easy, medium, hard)

## Pitch

Same seven letters for everyone for 45 seconds — only words **nobody else found** score.

## Rules

1. Each round deals a shared rack of **7 letters**.
2. **Sprint phase (45s clock):** Tap letters or type to submit valid 3–7 letter English words formed from the rack (each tile used at most once per word). Tap **Done** early or keep going until the 45-second server `deadline` triggers `{ type: "timeUp" }`.
3. **Unique-word scoring:** Once everyone is done (or time is up), duplicate words found by 2 or more players are crossed out and score 0. Every **unique** word scores by length:
   - 3 letters = **1 pt**
   - 4 letters = **2 pts**
   - 5 letters = **3 pts**
   - 6 letters = **5 pts**
   - 7 letters = **8 pts**
4. **End of game:** After `rounds` rounds (default 3), highest total score wins. Ties stay tied.

## Engine contract

- **Shape:** B with server-enforced `deadline(state)` (`45000 ms`, key `"r<round>:sprint"`, action `{ type: "timeUp" }`).
- **Actions:** `{ type: "word", word }`, `{ type: "done" }`, or batch `{ type: "submit", words }` in `"sprint"`; `{ type: "timeUp" }` from seat `null` only; `{ type: "next" }` from seat `0` in `"reveal"`.
- **Hidden info:** During `"sprint"`, `view(state, seat)` only includes `myWords` for `seat`, never other players' words.
- **`ranking(state)`:** Sorted by total points descending, ties grouped, every seat once, no mutation.
- **`onlineOptions`:** `["rounds"]` (`3`, `5`).

## Look & Feel

- **Palette:** Vintage Letterpress Tray — warm press linen `#F7F1E5`, dark ink `#1F1B18`, wooden tile cream `#FFF9EC`, terracotta `#C84B31`, emerald unique-word `#1F7A5A`.
- **Fonts:** Fraunces (display/tiles), Plus Jakarta Sans (UI), JetBrains Mono (timers/scores).
- **Art:** Zero images required — CSS letterpress tiles and crossed-out duplicate word chips.
