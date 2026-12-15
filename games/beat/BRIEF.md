# Beat Echo

**Players:** 2 to 8   **Modes:** pass the phone
**Owner split:** Antigravity builds `games/beat/index.html`, art, fixtures and content. Claude writes `games/beat/engine.js` and its tests. Read `docs/game-contract.md` first.

A Simon-says 1980s pocket drum & synth machine: 6 glowing neon pads play a beat sequence; the active player repeats the sequence from memory and taps one new pad to extend the groove for the next player.

## Rules (what the engine implements)

- The pocket synth has 6 pads numbered `0` to `5`:
  - `0`: **KICK** (808 sub bass)
  - `1`: **SNARE** (retro synth snare)
  - `2`: **HI-HAT** (crisp metallic hat)
  - `3`: **LEAD C** (neon synth C4)
  - `4`: **LEAD E** (neon synth E4)
  - `5`: **LEAD G** (neon synth G4)
- The sequence starts with `1` random pad (or `2` on Pro mode). Each player starts with `lives` (default `1` for sudden death, or `2` for extended play).
- On the active player's turn:
  1. **Listen (`listen`):** The synth plays back the current `sequence` one pad at a time, lighting up each pad and playing its Web Audio tone. When ready, the active player advances to `echo`.
  2. **Echo & Extend (`echo`):** The player taps out every pad in `sequence` in exact order (`step` advances `0 .. sequence.length - 1`). Once they match the entire sequence, they tap **1 new pad** (`0..5`) to extend the beat! The turn then passes to the next surviving player.
- **Miss (`miss`):** If the player taps the wrong pad during the echo step, they lose a life (if lives reach `0`, they are eliminated). The screen shows which pad was expected vs tapped. After `miss`, the sequence either resets to length 1 (if `resetOnMiss` is true, default `false` — keeps the same beat or trims by 1 so the groove stays exciting; default: trims 1 step if length > 2 so the next player has a fair shot) and play continues to the next surviving player.
- **Victory (`over`):** The last surviving player wins! (Track `longestChain` for bragging rights.)

## Theme: 1980s Pocket Synth

A retro 1980s neon pocket synthesizer: deep synthwave plum casing, glowing cyan LCD readout, 6 backlit neon arcade pads (cyan, magenta, electric lime, amber, violet, coral), cassette tape ribs, and chunky Bungee lettering.

| | |
|---|---|
| Background | `#1A1025` |
| Text | `#F4F1FF` |
| Accent | `#00F5D4` |
| Secondary | `#321E4A` |
| Display font | Bungee (Google Fonts; swap for a close equivalent if unavailable) |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (2–8 players, lives per player, tempo BPM) + interactive 6-pad soundcheck strip
- Listen phase screen (synth chassis with live LED step dots, "Play Beat" button that animates & sounds out the sequence, "My Turn — Echo It!" button)
- Echo & Extend screen (6 large >=44px tactile glowing synth pads with live Web Audio drum/synth synthesis, progress LEDs showing Echo steps vs the final "+1 New Pad" step)
- Miss / Elimination screen (shows expected pad vs tapped pad, remaining lives/survivors, continue button)
- Game Over screen (champion banner, longest beat chain, replay full winning groove button)
- How to play sheet, settings sheet (sound on/off, reduced motion respected), and clear restart

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { lives: 1, startLength: 1, bpm: 120 } }
```

Phases: `listen` (active player watches/hears the current beat) → `echo` (active player taps sequence + 1 new pad) → `miss` (wrong pad feedback & life loss) → `over` (last player standing)

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase,
  round,
  me,
  turn (active player index),
  sequence: [int 0..5],
  progress (int: how many pads correctly echoed so far in echo phase; equals sequence.length when ready to add +1 pad),
  lives: [int per player],
  eliminated: [bool per player],
  bpm,
  longestChain,
  lastMiss (only in miss: { player, expected, actual, eliminatedNow }),
  winner (only in over: playerIdx)
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'startEcho' }` advance from `listen` to `echo`
- `{ type: 'tap', pad }` active player taps pad `0..5` during `echo` (validates against `sequence[progress]`, or appends to `sequence` when `progress === sequence.length`)
- `{ type: 'continue' }` advance from `miss` to the next surviving player's `listen` phase (or `over`)

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `padHit { player, pad, progress }`
- `beatExtended { player, pad, newLength }`
- `padMissed { player, expected, actual, eliminatedNow }`
- `synthWinner { winner, longestChain }`

Hidden information: None — Beat Echo is an open tabletop audio-memory game where everyone hears the beat, though only the active player taps the pads.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/beat/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

No external content file needed; all 6 drum and synth voices are synthesized in real time via Web Audio API.

## Art

Image prompts: `assets/games/beat/manifest.json`. Generate, drop raw files in `assets/games/beat/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/beat`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (synthesized via Web Audio API): `pad_0_kick`, `pad_1_snare`, `pad_2_hihat`, `pad_3_leadC`, `pad_4_leadE`, `pad_5_leadG`, `extend_chime`, `miss_buzz`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`.
4. All 6 synth pads produce distinct, crisp Web Audio sounds on tap and during sequence playback.
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
9. Committed on branch `ag/beat`, with a short note listing anything the engine needs.

When the game is ready, Claude flips its entry in `games.json` to `playable`.
