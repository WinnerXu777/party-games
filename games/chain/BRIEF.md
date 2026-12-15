# Once Upon a Chain (`chain`)

**Players:** 3 to 8
**Length:** 8 minutes (default 5 rounds; options: 3, 5, 8)
**Modes:** Pass the phone, Rooms (simultaneous two-phase rounds, Shape B), Computer players (easy, medium, hard)

## Pitch

Three random words, one sentence each (max 140 characters), then vote for your favourite line.

## Rules

1. Each round shows **three random concrete words** drawn from a 200-word list.
2. **Write phase:** Every player writes one sentence (trimmed, max 140 characters) using **at least one** of the three words. If time runs out (`timeUp`), any missing submission counts as `(no sentence)` and cannot be voted for.
3. **Vote phase:** All submitted sentences appear in a shuffled anonymous list (no author names). Every player votes for their favourite sentence **other than their own**. Missing votes on `timeUp` are skipped.
4. **Scoring:** Each vote gives the sentence's author **1 point**. The author(s) of the round-winning sentence (most votes, > 0) earn **+1 bonus point**.
5. **End of game:** After `rounds` rounds (default 5), highest total score wins. Ties stay tied.

## Engine contract

- **Shape:** B (simultaneous rounds, two phases per round: `"write"` -> `"vote"` -> `"reveal"` -> next or `"over"`).
- **Actions:**
  - In `"write"`: `{ type: "submit", text }` or `{ type: "timeUp" }`.
  - In `"vote"`: `{ type: "vote", id }` or `{ type: "timeUp" }`.
  - In `"reveal"`: seat `0` sends `{ type: "next" }`.
- **Hidden info:** During `"vote"`, `view(state, seat)` hides author names and seat indices on ballots (`id`, `text`, `isMine` only).
- **`ranking(state)`:** Sorted by total points descending, ties grouped, every seat once, no mutation.
- **`onlineOptions`:** `["rounds"]` (`3`, `5`, `8`).

## Look & Feel

- **Palette:** Storybook Press — warm ivory `#FAF4E8`, bookcloth burgundy `#7A1F3D`, forest ink `#1E3A34`, gilded ochre `#C98A2B`, charcoal `#241E1C`.
- **Fonts:** Playfair Display (storybook title & quotes), Inter (UI), JetBrains Mono (timers & scores).
- **Art:** Zero images required — CSS-drawn storybook index cards, word pills, and wax-seal vote badges.
