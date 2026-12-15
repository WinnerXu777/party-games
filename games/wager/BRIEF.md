# Ballpark Wager

**Players:** 3 to 12   **Modes:** pass the phone, own phones (room code, later)
**Category:** Trivia & Wagers
**Owner split:** Antigravity builds `games/wager/index.html`, art, fixtures and content. Claude writes `games/wager/engine.js` and its tests. Read `docs/game-contract.md` first.

Everyone guesses a surprising numerical fact; guesses sort on a betting mat; players wager chips on which guess is closest without going over.

## Rules (what the engine implements)

- Each round the engine draws a surprising numerical estimation question (for example, how many dimples are on a standard golf ball).
- **Guess phase:** Every player privately enters a whole-number guess. Guesses stay hidden until all players have submitted.
- **Bet phase:** All guesses are revealed and sorted ascending on a green-baize betting mat. Identical guesses share a single slot. A special **All Too High** slot sits on the far left for when every guess exceeds the true answer.
- Each slot has an odds payout: the median slot pays `2:1`, adjacent slots pay `3:1`, outer slots pay `4:1` or `5:1`, and **All Too High** pays `6:1`.
- Every player receives 2 free betting tokens each round (and may optionally wager extra chips from their bankroll) to place on up to 2 slots they think will be closest without going over.
- **Reveal phase:** The true numerical answer is revealed. The winning slot is the highest guess less than or equal to the true answer (or **All Too High** if every guess went over).
- Scoring: Winning wagers pay out their slot's odds multiplier; losing extra chips are forfeited (free tokens return next round). The author(s) of the winning guess also receive a `+3` chip bonus.
- Played over 7 rounds (configurable: 5, 7, or 10). Highest chip total after the final round wins.

## Theme: Pub Chalkboard

A warm, dimly lit neighborhood trivia pub: deep chalkboard green, cream chalk lettering, burnished brass accents, felt betting lanes, and clinking poker chips.

| | |
|---|---|
| Background | `#1E2D24` |
| Text | `#F5F0E1` |
| Accent | `#E5A93C` |
| Secondary | `#2E4738` |
| Display font | Fredoka |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (3–12 players, player names, round count)
- Pass-the-phone gate (before private guess & private wager screens)
- Chalkboard question & secret numerical guess pad
- Sorted betting mat with odds lanes and chip placement
- Dramatic answer reveal with winning lane highlight & chip payout ledger
- Final scoreboard / game over
- How-to-play sheet, settings sheet (sound on/off, reduced motion respected), and restart control

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { rounds: 7, startingChips: 4 } }
```

Phases: `guess` (each player enters a secret number) → `bet` (each player wagers on the sorted mat) → `reveal` (true answer and payouts) → `over`

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase, round, totalRounds, me, turn,
  question: { q, unit },
  submitted: [bool per player],
  myGuess (private, only in guess),
  slots (only in bet/reveal/over): [{ id, label, value, authors: [playerIdx], odds }],
  myBets (private, only in bet): [{ slotId, amount }],
  bets (only in reveal/over): [{ player, slotId, amount }],
  answer (only in reveal/over),
  winningSlot (only in reveal/over),
  deltas (only in reveal/over): [number per player],
  chips: [number per player]
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'submitGuess', value }` — player submits a non-negative number (`guess`)
- `{ type: 'placeBets', bets: [{ slotId, amount }] }` — player locks in 1 or 2 wagers (`bet`)
- `{ type: 'next' }` — advance to next round or game over (`reveal`)

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `questionDrawn { round, question }`
- `guessSubmitted { player }`
- `matSorted { slots }`
- `betsPlaced { player }`
- `answerRevealed { answer, winningSlot, deltas }`

Hidden information: Each player's guess during `guess` and each player's wagers during `bet`, plus the true `answer` until `reveal`.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/wager/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

- `content/questions.json`: 60 original, fun, family-friendly numerical estimation questions `{ q, answer, unit }`.

## Art

Image prompts: `assets/games/wager/manifest.json`. Generate, drop raw files in `assets/games/wager/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/wager`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, Web Audio synthesized): `chalk_tap`, `chip_clink`, `mat_deal`, `bell_reveal`, `payout_fanfare`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Pass-the-phone gate shown before any private screen. No secret is visible while the phone changes hands.
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
