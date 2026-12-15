# Ballpark (`ballpark`)

**Players:** 2 to 8
**Length:** 5 minutes (default 5 rounds; options: 5, 8, 12)
**Modes:** Pass the phone, Rooms (simultaneous + server `deadline`, Shape B), Computer players (easy, medium, hard)

## Pitch

Guess a real-world number before the 20-second clock runs out — closest to the bullseye wins the round.

## Rules

1. Each round shows a concrete numeric estimation question (with unit and range hint) from a 60-question bank.
2. **Guess phase (20s clock):** Everyone secretly enters a number within `[min, max]`.
3. When everyone locks in — or the server `deadline` triggers `{ type: "timeUp" }` from seat `null` — all guesses are revealed on a number line.
4. **Scoring:**
   - Closest guess(es) to the true answer earn **3 points**.
   - Second-closest guess(es) (with 3+ players) earn **1 point**.
   - Exact bullseye earns **+2 bonus points**.
   - Missing guesses when time runs out score 0.
5. **End of game:** After `rounds` rounds (default 5), highest total score wins. Ties stay tied.

## Engine contract

- **Shape:** B with server-enforced `deadline(state)` (`20000 ms`, key `"r<round>:guess"`, action `{ type: "timeUp" }`).
- **Actions:** `{ type: "guess", value }` in `"guess"`; `{ type: "timeUp" }` from seat `null` only; `{ type: "next" }` from seat `0` in `"reveal"`.
- **Hidden info:** During `"guess"`, `view(state, seat)` hides other players' guesses and the true `answer`.
- **`ranking(state)`:** Sorted by total points descending, ties grouped, every seat once, no mutation.
- **`onlineOptions`:** `["rounds"]` (`5`, `8`, `12`).

## Look & Feel

- **Palette:** Vintage Stadium Scoreboard — deep slate `#121C22`, scoreboard cream `#F7F2E4`, field teal `#2A9D8F`, bullseye coral `#E76F51`, warm gold `#E9C46A`.
- **Fonts:** Archivo Black (scoreboard numbers), Inter (UI), JetBrains Mono (units/deltas).
- **Art:** Zero images required — CSS scoreboard cards and SVG/CSS number-line reveal.
