# Lonely Number (`lonely`)

**Players:** 3 to 8
**Length:** 4 minutes (default 8 rounds; options: 5, 8, 12)
**Modes:** Pass the phone, Rooms (simultaneous rounds, Shape B), Computer players (easy, medium, hard)

## Pitch

Everyone secretly picks a whole number; the **lowest number nobody else picked** wins the round.

## Rules

1. Each round, every player secretly picks a whole number from `1` to `N`, where `N = players + 3` (so 3 players pick from `1..6`; 8 players pick from `1..11`).
2. Players may change their pick until they tap **Lock in**.
3. Once every player has locked in, all picks are revealed at the same time.
4. The **lowest number picked by exactly one player** wins the round and earns **3 points**.
5. If every picked number was chosen by two or more players (no unique pick), nobody scores that round.
6. After `rounds` rounds (default 8), the player(s) with the most points win. Ties stay tied.

## Engine contract

- **Shape:** B (simultaneous rounds).
- **Phases:** `"pick"` -> `"reveal"` -> (next `"pick"` or `"over"`).
- **Actions:**
  - In `"pick"`: `{ type: "pick", n }` (set/change draft pick), `{ type: "lock" }` (lock current draft pick), or `{ type: "lock", n }` (pick and lock in one step).
  - In `"reveal"`: seat `0` sends `{ type: "next" }` to start the next round or end the game.
- **Hidden info:** During `"pick"`, `view(state, seat)` only includes `myPick` for `seat` (never other seats' picks) and `locked[i]` booleans.
- **`autoplay(state, seat, rng)`:** Picks a random legal number in `1..N` using `rng` and locks it (or `{ type: "next" }` in `"reveal"`).
- **`ranking(state)`:** Sorted by total points descending, ties grouped in inner arrays, every seat once, no mutation.
- **`onlineOptions`:** `["rounds"]`.

## Look & Feel

- **Palette:** Slate vault `#141821`, card `#1E2433`, warm cream `#F6F1E3`, brass gold `#E5A93B`, unique-winner teal `#2DD4BF`, clash coral `#F05D5E`.
- **Fonts:** Fraunces (display/numbers), DM Sans (UI), JetBrains Mono (scores).
- **Art:** Zero images required — CSS-drawn brass number tiles and reveal tally bars.
