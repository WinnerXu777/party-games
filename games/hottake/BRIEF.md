# Hot Take Meter

**Players:** 3 to 12   **Modes:** pass the phone, own phones (room code, later)   **Category:** Icebreakers
**Owner split:** Antigravity builds `games/hottake/index.html`, art, fixtures and content. Claude writes `games/hottake/engine.js` and its tests. Read `docs/game-contract.md` first.

A quirky debate statement hits the studio screen. Everyone secretly locks in Agree / Disagree / Depends AND predicts what the room majority will pick, then an animated split meter awards points for sharp room-reading.

## Rules (what the engine implements)

- Each round the engine draws an unused debate statement from `content/takes.json` (filtered by the selected pack, or all 100 takes).
- The statement is read aloud on the studio screen (`take` phase).
- Each player privately takes a turn (`lock` phase) and chooses TWO things:
  1. **Your Stance:** `agree`, `depends`, or `disagree`.
  2. **Majority Call:** which stance (`agree`, `depends`, or `disagree`) you predict will get the most votes in the room.
- Once everyone locks in, the animated **Hot Take Meter** (`reveal` phase) reveals the 3-way split, each player's stance, and the winning majority stance(s).
- Scoring:
  - Predict a clear sole majority stance → **+2 points**.
  - If two or three stances tie for the top count, predicting any tied-top stance → **+1 point**.
  - Otherwise → **0 points**.
- After `options.rounds` rounds (default 8), the player(s) with the highest room-reading score win the Late-Night Host Trophy (`over` phase).

## Theme: Late-Night Studio

A glowing late-night talk-show broadcast set: deep midnight studio purple, warm tungsten stage spotlights, glowing gold ON AIR signage, bold comic-broadcast headlines, and an animated 3-way studio meter.

| | |
|---|---|
| Background | `#1B1035` |
| Text | `#FFF6E5` |
| Accent | `#FF9F1C` |
| Secondary | `#2E1C59` |
| Display font | Bangers (Google Fonts; swap for a close equivalent if it is unavailable) |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **← Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (3–12 players, names, topic pack selector, round count)
- Pass-the-phone gate (before each player's private stance & prediction lock)
- On-Air Hot Take statement screen
- Secret Lock-In screen (3-button Stance picker + 3-button Majority Prediction picker)
- Animated Split Meter reveal with room-reading points & stance breakdown
- Late-Night Broadcast Wrap-Up / Game Over scoreboard
- How-to-play sheet, settings sheet (sound on/off, reduced motion respected), and a clear way to restart

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { pack: 'all', rounds: 8 } }
```

Phases: `take` (statement on air) → `lock` (each player secretly locks stance + majority prediction) → `reveal` (animated split meter + scoring) → `over` (final scoreboard)

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase,
  round,
  totalRounds,
  me,
  take,
  pack,
  turn,                                // player index currently locking in (in lock)
  locked: [bool per player],
  myPick,                              // private: only for p in lock ({ stance, predict } | null)
  picks,                               // only in reveal: [{ stance, predict } per player]
  counts,                              // only in reveal: { agree, depends, disagree }
  majority,                            // only in reveal: array of winning stance keys (1 if sole, 2-3 if tied)
  deltas,                              // only in reveal: [points earned this round per player]
  scores: []                           // cumulative room-reading points per player
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'startLock' }` move from `take` to `lock`
- `{ type: 'lock', stance, predict }` submit stance and majority prediction (`'agree' | 'depends' | 'disagree'`)
- `{ type: 'next' }` advance from `reveal` to next `take` or `over`

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `takeShown { take, round }`
- `locked { player }`
- `revealed { counts, majority, picks }`
- `scored { deltas }`

Hidden information: Individual stances and predictions (`myPick` / `picks`) must never be exposed to other players or the public view before the `reveal` phase.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/hottake/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

- `content/takes.json`: 100 original, lighthearted, family-friendly hot takes across 5 themed packs (`food`, `daily`, `pop`, `tech`, `social`; 20 takes each).

## Art

Image prompts: `assets/games/hottake/manifest.json`. Generate, drop raw files in `assets/games/hottake/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/hottake`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, Web Audio synthesized): `on_air_chime`, `lock_click`, `meter_sweep`, `studio_applause`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Pass-the-phone gate shown before any private screen. No secret is visible while the phone changes hands.
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
