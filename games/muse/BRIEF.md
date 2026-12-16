# Muse (`muse`)

**Players:** 3 to 8
**Length:** 15 to 25 minutes (one turn as Storyteller each; option: two turns each)
**Modes:** Pass the phone, Rooms (hidden hands, Shape A with simultaneous phases), Computer players (easy, medium, hard)

## Pitch

One player tells a tale about a secret picture. Everyone else slips in a picture that fits the tale, and then everybody guesses which picture was the Storyteller's. A clue that is too obvious or too strange scores nothing for the Storyteller.

## Rules

1. Every player holds **6 picture cards**. The pictures are abstract and dreamlike, with no words on them.
2. Each round one player is the **Storyteller** (seats take turns). They secretly choose one of their pictures and say a **clue**: a word, a phrase or a sound, up to 60 characters.
3. Every other player chooses the picture from their own hand that best fits the clue, face down.
4. The pictures are shuffled and shown together. Everyone except the Storyteller **votes** for the picture they think is the Storyteller's. Nobody may vote for their own picture.
5. Scoring:
   - If **everybody** found the Storyteller's picture, or **nobody** did: the Storyteller scores 0 and every other player scores 2.
   - Otherwise the Storyteller scores 3, and everybody who found the picture scores 3.
   - Each vote on someone else's decoy picture is worth 1 point to the owner of that decoy, up to 3 per round (not when nobody voted at all).
6. Everybody draws back up to 6 cards. After `players x laps` rounds (default laps 1) the highest score wins; ties stay tied.

## Engine contract

- **Phases:** `"clue"` -> `"play"` -> `"vote"` -> `"reveal"` -> (next `"clue"` or `"over"`).
- **Actions:** `{type:"clue", card, text}` (Storyteller), `{type:"play", card}` (others), `{type:"vote", card}` (not the voter's own card), `{type:"next"}` (seat 0 in `"reveal"`), `{type:"timeUp"}` (server clock; `p` is `null`).
- **Clocks:** clue 90 s, play 45 s, vote 45 s. `deadline(state)` returns a new `key` per phase and round.
- **Hidden info:** `view(state, seat)` has only that seat's `hand`, `myCard`, `myVote`; the table is a shuffled list of card ids with **no owners**; the Storyteller's card and owners appear only in `view.result` after `"reveal"`. The clue is `null` in the view during `"clue"`.
- **`view.turn`:** the single seat everybody is waiting on, or `null` when several seats may act at once.
- **`options`:** `onlineOptions: ["laps"]` (1 or 2).
- **Cards:** `games/muse/content/cards.js` (136 cards: `id` `c001..c136`, `title`, `scene` (the image prompt), three `tags` that computer players "see"). Add new cards only at the end.

## Look & Feel

- **Palette:** Gallery plum `#1D1527`, panel `#33244A`, cream `#F7EFE0`, lamp amber `#F2B84B`, teal `#5FD3C4`, rose `#EF7B8F`.
- **Fonts:** Fraunces (display), Nunito (UI).
- **Art:** 136 portrait pictures (2:3). The page works with no images: it draws a small abstract picture from each card's tags. Painted pictures are picked up from `assets/games/muse/generated/cards/cNNN.webp` or `.png`. See `docs/muse-images.md`.
