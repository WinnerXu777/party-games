# Most Likely To...

**Players:** 3 to 12   **Modes:** pass the phone, own phones (room code, later)   **Category:** Icebreakers
**Owner split:** Antigravity builds `games/likely/index.html`, art, fixtures and content. Claude writes `games/likely/engine.js` and its tests. Read `docs/game-contract.md` first.

A lighthearted superlative prompt appears, everyone secretly votes for a player in the room, and an animated Polaroid bar chart reveals who takes home the crown.

## Rules (what the engine implements)

- Each round the engine draws an unused superlative prompt from `content/prompts.json` (filtered by the selected pack, or all 120 prompts).
- Everyone sees the prompt on screen, then secretly votes for one player in the room (self-voting is controlled by `options.allowSelfVote`, default `true`).
- Once every player has voted, the engine tallies the votes and awards the round's **Superlative Crown** to the player(s) with the most votes (ties share the crown and both record the superlative in their scrapbook).
- Scoring: every player who voted for a crowned winner earns **+1 point** for reading the room.
- After `options.rounds` rounds (default 10), the game ends with a final Polaroid Scrapbook showing the highest-scoring room readers and every player's collected Superlative Crowns.

## Theme: Polaroid Scrapbook

A warm, tactile Polaroid scrapbook: cream paper stock, hand-lettered coral marker headings, washi-tape accents, and instant-photo frames pinned to a sunlit table.

| | |
|---|---|
| Background | `#FAF3E8` |
| Text | `#2B2118` |
| Accent | `#E76F51` |
| Secondary | `#EADBC8` |
| Display font | Permanent Marker (Google Fonts; swap for a close equivalent if it is unavailable) |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **← Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (3–12 players, names, pack selector, round count, allow-self-vote toggle)
- Pass-the-phone gate (before each player's private vote)
- Prompt card screen (instant-photo Polaroid showing the superlative prompt)
- Secret vote grid of players (Polaroid mini-tiles with tap-to-select & lock)
- Animated bar-chart reveal with Superlative Crown award and vote breakdown
- Final Polaroid Scrapbook / Game Over (scores + each player's earned superlatives)
- How-to-play sheet, settings sheet (sound on/off, reduced motion respected), and a clear way to restart

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { pack: 'all', rounds: 10, allowSelfVote: true } }
```

Phases: `prompt` (table reads the superlative) → `vote` (each player privately picks a player) → `reveal` (animated bar chart + crown) → `over` (scrapbook summary)

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase,
  round,
  totalRounds,
  me,
  prompt,
  pack,
  allowSelfVote,
  turn,                      // player index currently voting (in vote)
  voted: [bool per player],
  myVote,                    // private: only for p in vote (player index or null)
  votes,                     // only in reveal: [target player index per voter]
  tally,                     // only in reveal: [vote count per player]
  winners,                   // only in reveal: [player indices with highest votes]
  deltas,                    // only in reveal: [points earned this round per player]
  crowns: [[prompt strings]],// superlatives earned per player so far
  scores: []                 // cumulative room-reader points per player
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'startVote' }` move from `prompt` to `vote`
- `{ type: 'vote', target }` cast secret vote for player index `target` (`vote`)
- `{ type: 'next' }` advance from `reveal` to next `prompt` or `over`

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `promptShown { prompt, round }`
- `voteCast { player }`
- `revealed { tally, winners, votes }`
- `scored { deltas }`

Hidden information: Individual votes (`myVote` / `votes`) must never be exposed to other players or the public view before the `reveal` phase.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/likely/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

- `content/prompts.json`: 120 original, family-friendly superlative prompts across 6 themed packs (`everyday`, `adventure`, `quirky`, `party`, `wholesome`, `chaotic`; 20 prompts each).

## Art

Image prompts: `assets/games/likely/manifest.json`. Generate, drop raw files in `assets/games/likely/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/likely`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, Web Audio synthesized): `shutter_snap`, `vote_stamp`, `bar_rise`, `crown_fanfare`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Pass-the-phone gate shown before any private screen. No secret is visible while the phone changes hands.
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
