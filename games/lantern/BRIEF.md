# Lantern Hunt (`lantern`)

**Players:** 3 to 6
**Length:** 8 minutes (one round per player; everyone plays Thief once)
**Modes:** Pass the phone, Rooms (turn-based with private seat views, Shape A), Computer players (easy, medium, hard)

## Pitch

One of you is a hidden Thief slipping between 16 lantern posts on one of four maps; the rest chase by footprints and sound.

## Rules

1. **Rotating Thief:** A game lasts `N` rounds (one per player). Each player plays the Thief exactly once.
2. **Map:** 16 connected lantern posts (`n00`–`n15`). One map is used for the whole game, so everyone plays Thief on the same streets. Option `map`: `"surprise"` (default, picks one), or:
   - **Village** (`village`): streets and shortcuts, no special rule.
   - **Harbour** (`harbour`): two shores. The ferry between West Ferry and East Ferry crosses on even turns only, for everyone. Sound does not carry over the water.
   - **Hill Town** (`hill`): stairs can only be taken downhill; lanes go both ways. Sound carries both ways on stairs.
   - **Night Market** (`market`): 4 posts are crowded, picked again every round and shown to everyone. The Thief leaves no footprints when leaving a crowd.

   The Thief starts at a random post; Hunters start at distinct posts at least 2 steps away.
3. **Turns (up to 8 per round):**
   - The Thief moves first to any connected post.
   - Each Hunter then moves to a connected post or holds their post to search.
   - If a Hunter lands on the Thief's post (or the Thief steps onto a Hunter's post), the Thief is caught immediately.
   - If the Thief avoids capture through all 8 turns, the Thief escapes.
4. **Clues for Hunters:**
   - **Footprints:** Posts the Thief left 1–2 turns ago (never the Thief's current post).
   - **Noise ring:** Each Hunter's lantern glows with a noise ring whenever the Thief is within 2 steps of them.
   - The Thief sees all Hunters and footprints. Hunters never see the Thief's current post in `view(state, seat)`.
5. **Scoring & Balance:**
   - If caught after `t` full turns survived (`0..7`): Thief scores `t + 1`; every Hunter scores `max(1, round((8 - t) * 0.65))`, and the Hunter who made the catch gets a `+2` bonus.
   - If the Thief escapes (survives all 8 turns): Thief scores `10`; each Hunter scores `1`.
   - **500-game balance check on each map (3–6 players, hard bots), average round score Thief / Hunter:** village 4.13 / 4.25, harbour 4.03 / 4.14, hill 4.11 / 4.30, market 3.96 / 4.38 (at most 9.6% apart; the test allows 25%).
6. **End of game:** After all `N` rounds, highest total score wins. Ties stay tied.

## Engine contract

- **Shape:** A (turn-based, private per-seat `view`).
- **Actions:** `{ type: "move", to: "n00".."n15" }` during `"play"`; `{ type: "next" }` by seat `0` during `"roundOver"`.
- **`ranking(state)`:** Sorted by total score descending, ties grouped, every seat once, no mutation.
- **`onlineOptions`:** `["map"]`.
- **Map data:** `MAPS[key]` has `nodes`, `edges`, `stairs` (`[top, foot]`), `ferry`, `crowds`; `movesFrom(key, post, turnNo)` lists the posts one move away on that turn.
- **View extras:** `map` (never `"surprise"`), `crowd` (post ids), `ferrySails` (this turn).

## Look & Feel

- **Palette:** Foggy Cobble Night — deep teal-black `#0D1518`, lantern amber `#F4B942`, pale moon mist `#DCE8E6`, footprint ochre `#D9822B`, hunter sky `#4EA8DE`, crimson thief cloak `#E63946`.
- **Fonts:** Cinzel (display), Source Sans 3 (UI), JetBrains Mono (turns/scores).
- **Art:** Zero images required — each map is an SVG drawn in code, with its own backdrop.
- **Camera:** the map zooms to the player whose turn it is. On the Thief's turn every other view shows the whole map, so the camera never gives the Thief away. The small map in the corner shows everything and switches the zoom off.
