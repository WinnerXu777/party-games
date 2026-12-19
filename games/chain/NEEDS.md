# Needs: Once Upon a Chain (`chain`)

## Registry entry (`games.json`)

- **id:** `chain`
- **title:** `Once Upon a Chain`
- **players:** 3–8
- **modes:** pass-the-phone, room, bots (`easy`, `medium`, `hard`)
- **onlineOptions:** `["rounds"]` (values: 3, 5, 8; default 5)
- **pitch:** Three random words, one sentence each (140 chars), then vote anonymously for the best line.

## `tools/room-play.js` MOVES entry

- In `"write"` phase: `{ type: "submit", text: "The " + view.words[0] + " met a " + view.words[1] + "." }`.
- In `"vote"` phase: pick the first ballot where `!b.isMine`: `{ type: "vote", id: b.id }`.
- In `"reveal"` phase (seat 0): `{ type: "next" }`.

## Profanity / moderation hook (for platform)

Per round-six instructions, no profanity filter is implemented inside the game. A shared platform moderation hook would ideally:
- Run server-side (and optionally client-side preview) on submitted free-text strings before broadcasting.
- Reject or mask slurs/harassment while allowing normal concrete nouns from the word bank, returning a plain error message ("Please rephrase your sentence.") rather than crashing the round.
- Be opt-in per room or enabled by default in public rooms.

## Art (deferred until image quota resets)

Three tier-1 images listed in `assets/games/chain/manifest.json`:
1. `cover.png` (640x640) — home-page card cover
2. `logo.png` (768x256) — title lettering
3. `bg.png` (1080x1920) — warm cream storybook background

Page is fully playable and styled with pure CSS today.

## Look refresh (2026-12-17): notes for the engine

- **Story history in `view()`.** The view only carries `lastReveal`, so in room mode the page builds the story itself from each `lastReveal` and keeps it in `sessionStorage` (`pg_chain_room_story`). Someone who joins or opens a new tab mid-game sees only the chapters revealed since then. Please add `story: [{ round, words, text, authors }]` (the winning line or lines of each finished chapter) to `view()`; the page would read it instead. Local play already reads `state.history`.
- **Tied winners.** When two lines tie, the page joins them into one chapter, in ballot order. If the rules should pick one, the engine should say which.
- **Room timer.** The 60 s / 30 s countdown is still a page-side timer (seat 0 sends `timeUp`). A `deadline` in the view would let every phone show the same time after a refresh.
- The doc matched the code (template layout, word chips, "Submit Sentence", instant bots, no sound). The page now has local save/restore (`pg_chain_save_v1`, local play only) and sound/vibration settings.

## Done (Claude)

- `deadline()` closes writing (60 s) and voting (30 s) on the server's clock, with `view().clockGraceMs` for last-second submissions. Every phone counts down from `game.clockLeft()`; seat 0 no longer sends timeUp.
