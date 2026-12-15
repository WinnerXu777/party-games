# Quick Draw Duel

**Players:** 2 to 4   **Modes:** same-screen (phone flat in the middle of the table)
**Owner split:** Antigravity builds `games/quickdraw/index.html`, art, fixtures and content. Claude writes `games/quickdraw/engine.js` and its tests. Read `docs/game-contract.md` first.

Place the phone flat in the middle of the table with 2–4 corner tap zones. Wait for the TRUE green laser signal — ignoring decoy fake-out flashes! First tap scores +1; a false start loses a point.

## Rules (what the engine implements)

- 2 to 4 players gather around one phone placed flat on the table. Each player owns a corner/edge tap zone (oriented toward their side of the table).
- Each round starts in `ready`. Tapping **Arm Laser** advances to `armed` and generates a deterministic schedule of `0`–`3` **decoy fake-out flashes** (amber, neon-pink, or violet strobe pulses with misleading captions like `"WAIT!"` or `"FAKE!"`) followed by the **TRUE GREEN** signal delay (`signalDelayMs`).
- Once the TRUE GREEN laser fires (`signal` phase), the **first player to tap** their corner zone wins the round (`+1` point) and records their reaction time in milliseconds (`reactionMs`).
- **False Start:** If any player taps their corner zone during `armed` (before the true green laser fires, including on a decoy flash!), that player immediately triggers a **False Start**, loses `1` point (floored at `0`), and the round ends (`roundEnd`).
- First player to reach `targetScore` (default `5` points) wins the duel (`over`)!

## Theme: Neon Laser Table

A high-voltage cyberpunk neon laser tabletop arena: pitch midnight navy, crisp electric ice-white typography, neon-pink plasma rails, dark cobalt armor plates, and blinding emerald-green laser bursts.

| | |
|---|---|
| Background | `#0A0F1C` |
| Text | `#E6F1FF` |
| Accent | `#FF2E63` |
| Secondary | `#162238` |
| Display font | Bungee (Google Fonts; swap for a close equivalent if unavailable) |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (2–4 players, target score, decoy frequency)
- Same-screen tabletop arena (2–4 corner/edge tap zones with player names & live scores, central laser core reactor)
  - `ready`: "ARM LASER" trigger in the center core
  - `armed`: tense standoff pulsing core + scheduled decoy fake-out flashes (amber/pink/violet); tapping any corner triggers a false start
  - `signal`: TRUE GREEN laser burst! First corner tap captures `reactionMs` and scores
- Round End banner (shows Fastest Draw + ms or False Start culprit + updated scores + Next Round)
- Game Over screen (champion banner, fastest reaction time of the match, Play Again)
- How to play sheet, settings sheet (sound on/off, reduced motion respected), and clear restart

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { targetScore: 5, decoys: 'normal' } }
```

Phases: `ready` (players hover over corners) → `armed` (standoff with decoy flashes before green) → `signal` (TRUE GREEN active) → `roundEnd` (winner or false start shown) → `over` (first to targetScore wins)

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase,
  round,
  players,
  scores: [int per player],
  targetScore,
  decoys (only in armed: [{ atMs, color, label }]),
  signalAtMs (only in armed: int ms from arming until true green),
  roundResult (only in roundEnd/over: { type: 'win'|'falseStart', player, reactionMs? }),
  fastestDraw (only in over: { player, reactionMs } | null),
  winner (only in over: playerIdx)
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'arm' }` advance from `ready` to `armed` (generates decoy schedule & `signalAtMs`)
- `{ type: 'signalLive' }` transition from `armed` to `signal` when the green laser timer fires
- `{ type: 'tap', reactionMs? }` player `p` taps their corner zone (if in `armed`, registers a false start `-1`; if in `signal`, wins the round `+1`)
- `{ type: 'next' }` advance from `roundEnd` to next round's `ready` (or `over`)

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `laserArmed { signalAtMs, decoyCount }`
- `laserGreen {}`
- `quickDrawWin { player, reactionMs }`
- `falseStart { player }`
- `duelOver { winner, fastestDraw }`

Hidden information: None — all players share the same screen on the table.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/quickdraw/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

No external content file needed; decoy timings and fake-out prompts are generated procedurally.

## Art

Image prompts: `assets/games/quickdraw/manifest.json`. Generate, drop raw files in `assets/games/quickdraw/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/quickdraw`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, Web Audio synthesized): `arm_charge`, `decoy_blip`, `laser_green`, `draw_hit`, `false_start_alarm`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px (corner zones are large thumb pads), visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`.
4. Corner tap zones are clearly separated for 2, 3, or 4 players around one phone, with pointerdown response for zero-latency reflex taps.
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
9. Committed on branch `ag/quickdraw`, with a short note listing anything the engine needs.

When the game is ready, Claude flips its entry in `games.json` to `playable`.
