# Stop the Clock

**Players:** 2 to 12   **Modes:** pass the phone
**Owner split:** Antigravity builds `games/clock/index.html`, art, fixtures and content. Claude writes `games/clock/engine.js` and its tests. Read `docs/game-contract.md` first.

A target duration appears (e.g. 7.00s). Tap Start, watch the Swiss chronograph fade invisible after 2 seconds, and tap Stop as close to the target as possible. Closest wins the round.

## Rules (what the engine implements)

- Each round the engine picks a target duration in milliseconds (default range `4000`–`12000` ms, rounded to `0.50s` or `0.25s`, e.g. `7000` ms = `7.00s`).
- Players take turns in order on the same phone. Before each player's turn, a ready screen announces whose turn it is and the round's target time.
- On their turn, the player taps **Start** on the chronograph. For the first `2000` ms (configurable `fadeAfterMs`), the live sweeping red second hand and digital display are visible. After `2000` ms, the dial fades completely invisible so the player must count in their head!
- The player taps **Stop** whenever they believe the target duration has elapsed. The frontend measures elapsed ms via `performance.now()` and submits `{ type: 'stop', elapsedMs }` to the engine.
- After all players have completed their attempt for the round, all times and deltas (`|elapsedMs - targetMs|`) are revealed simultaneously on the round results board.
- **Scoring:** The player with the smallest absolute delta wins the round (`+1` point; ties award `+1` to each tied closest player). If the winning stop is within `±100 ms` (`0.10s`) of the target, they also earn a **Swiss Bullseye** bonus (`+1` extra point, total `+2`).
- First player to reach `targetScore` (default `5` points) wins the match!

## Theme: Swiss Chronograph

A brushed-titanium Swiss precision timepiece: matte gunmetal casing, crisp luminous white indices, a sweeping scarlet chronograph hand, tachymeter bezel markings, and bold condensed numerals.

| | |
|---|---|
| Background | `#161A1E` |
| Text | `#F2F4F7` |
| Accent | `#E63946` |
| Secondary | `#2B323B` |
| Display font | Oswald (Google Fonts; swap for a close equivalent if unavailable) |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (2–12 players, target score, difficulty/fade timing)
- Pass-the-phone / ready screen showing the round target and active player
- Live Swiss Chronograph screen (precision SVG dial with 60 tick marks, red sweep hand, digital readout that fades invisible after 2.00s, tactile Start/Stop pusher button, and immediate local lock-in feedback)
- Round result leaderboard (everyone's elapsed time, delta from target, closest winner highlight, bullseye badge)
- Game over podium & precision awards
- How to play sheet, settings sheet (sound on/off, reduced motion respected), and clear restart

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { targetScore: 5, fadeAfterMs: 2000, minTargetMs: 4000, maxTargetMs: 12000 } }
```

Phases: `ready` (announce target & next player) → `turn` (active player runs chronograph & submits `elapsedMs`) → `result` (all attempts compared, points awarded) → `over` (champion crowned)

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase,
  round,
  me,
  turn (active player index in ready/turn),
  targetMs,
  fadeAfterMs,
  done: [bool per player],
  attempts (only in result/over: [{ player, elapsedMs, deltaMs }]),
  roundWinners (only in result: [playerIdx]),
  bullseye (only in result: bool),
  scores: [int per player],
  targetScore,
  bestDeltaMs (only in over: { player, deltaMs }),
  winner (only in over: playerIdx)
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'beginTurn' }` advance from `ready` to `turn` for the active player
- `{ type: 'stop', elapsedMs }` active player submits their measured elapsed time in ms (`elapsedMs > 0`)
- `{ type: 'next' }` advance from `result` to the next round's `ready` (or `over`)

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `turnStarted { player, targetMs }`
- `clockStopped { player }`
- `roundScored { winners, bullseye, deltas }`
- `matchOver { winner }`

Hidden information: Other players' `elapsedMs` attempts during the `turn` phase so later players cannot calibrate off earlier players' exact numbers until `result`.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/clock/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

No external content file needed; target durations are generated procedurally by the engine.

## Art

Image prompts: `assets/games/clock/manifest.json`. Generate, drop raw files in `assets/games/clock/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/clock`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, Web Audio synthesized): `chrono_tick`, `pusher_click`, `fade_whoosh`, `bullseye_chime`, `round_bell`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Pass-the-phone gate shown before each player's turn so prior attempts stay hidden.
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
9. Committed on branch `ag/clock`, with a short note listing anything the engine needs.

When the game is ready, Claude flips its entry in `games.json` to `playable`.
