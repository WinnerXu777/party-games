# Chronicle Line

**Players:** 2 to 8   **Modes:** pass the phone, own phones (room code, later)
**Category:** Trivia & Wagers
**Owner split:** Antigravity builds `games/timeline/index.html`, art, fixtures and content. Claude writes `games/timeline/engine.js` and its tests. Read `docs/game-contract.md` first.

Players take turns placing an invention, movie, or historical event into the right slot on a shared chronological timeline; wrong placement loses a life.

## Rules (what the engine implements)

- The game begins with 1 anchor event card placed face up in the middle of the shared timeline, showing its title and year.
- Each player starts with `3` lives (configurable `2 / 3 / 4`).
- **Place phase:** On your turn, an unplaced event card is drawn from `content/events.json` with its year hidden. Choose which chronological slot along the timeline (`0` = before the earliest card, up to `timeline.length` = after the latest card) the event belongs in.
- **Result phase:** The event's true year is revealed!
  - If placed in a chronologically valid slot (ties with an adjacent card's year count as valid), the card locks into the timeline and the player earns `+1` point.
  - If placed in the wrong slot, the player loses `1` life and the card slides into its true chronological position on the timeline.
- A player who reaches `0` lives is eliminated from the archive.
- Game ends when either only 1 curator remains standing OR a player reaches the target score (default `8`, configurable `6 / 8 / 12`).

## Theme: Museum Archive

A quiet candlelit natural-history archive: obsidian charcoal walls, warm museum parchment labels, antique gold brass plaques, serif engraved headings, and crisp timeline rails.

| | |
|---|---|
| Background | `#231F20` |
| Text | `#F6EFE2` |
| Accent | `#D4A359` |
| Secondary | `#3A3335` |
| Display font | Cinzel |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (2–8 players, curator names, starting lives, target score, category filter)
- Pass-the-phone turn banner (optional quick handoff before placing)
- Active event card display + scrollable vertical chronological timeline with tap-to-insert slots
- Placement result reveal (true year stamped in gold, correct/wrong feedback, life counter update)
- Archive Hall of Fame / game over
- How-to-play sheet, settings sheet (sound on/off, reduced motion respected), and restart control

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { lives: 3, targetScore: 8, category: 'all' } }
```

Phases: `place` (active player chooses a slot) → `result` (year revealed, life/score updated) → `over`

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase, round, turn,
  timeline: [{ title, year, category }],
  activeCard: { title, category, year (only in result/over) },
  lastPlacement (only in result/over): { player, chosenSlot, correctSlot, correct, card },
  lives: [number per player],
  scores: [number per player],
  eliminated: [bool per player],
  winner (only in over)
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'place', slot }` — insert the active card at slot index `0..timeline.length` (`place`)
- `{ type: 'next' }` — advance to next curator's turn or game over (`result`)

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `cardDrawn { player, title, category }`
- `cardPlaced { player, chosenSlot, correctSlot, correct, year }`
- `lifeLost { player, livesLeft }`
- `gameOver { winner }`

Hidden information: Only the `year` of the `activeCard` (and the remaining deck order) is hidden until the player commits a placement.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/timeline/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

- `content/events.json`: 80 original family-friendly events `{ title, year, category }` across `inventions`, `movies`, `history`, `science`, and `culture`.

## Art

Image prompts: `assets/games/timeline/manifest.json`. Generate, drop raw files in `assets/games/timeline/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/timeline`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, Web Audio synthesized): `plaque_click`, `chime_correct`, `thud_wrong`, `archive_fanfare`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Illegal actions show the engine's error message in plain words.
5. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
6. Fixtures exist for every phase and match the view shapes above.
7. No external requests except Google Fonts. No secrets in the repo.
