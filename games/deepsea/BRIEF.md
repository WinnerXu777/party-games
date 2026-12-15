# Deep Sea Greed

**Players:** 2 to 6   **Modes:** pass the phone, own phones (room code, later)
**Category:** Push-Your-Luck
**Owner split:** Antigravity builds `games/deepsea/index.html`, art, and fixtures. Claude writes `games/deepsea/engine.js` and its tests. Read `docs/game-contract.md` first.

Shared submarine oxygen tank (`25 O2`). Dive deeper down a path of treasure tiles, pick up treasure or turn back to the sub; carrying treasure drains shared oxygen faster each turn.

## Rules (what the engine implements)

- Played over `3` dives (configurable `2 / 3 / 4`). At the start of each dive, all divers board the submarine and the shared oxygen tank resets to `25 O2`.
- A chain of 24 underwater treasure ruins stretches down from the submarine in 4 depth tiers:
  - Tier 1 (shallow, tiles 1–6): values `0–3`
  - Tier 2 (mid, tiles 7–12): values `4–7`
  - Tier 3 (deep, tiles 13–18): values `8–11`
  - Tier 4 (abyss, tiles 19–24): values `12–15`
- **Choose phase (start of turn):**
  - First, the shared oxygen tank drops by the number of treasure chips the active diver is currently carrying (if oxygen hits `0`, the dive ends immediately after this turn).
  - If the diver is heading down, they decide whether to **Keep Diving** or **Turn Back** toward the submarine (once turned back, a diver cannot head down again this dive).
  - Then roll two 1–3 brass depth dice (sum `2–6`). Subtract the number of treasure chips carried (minimum `0` movement) and advance along the path, skipping spaces occupied by other divers.
- **Action phase (after moving):**
  - If the diver reaches the submarine (`pos === 0`) while returning, they are **Safe** for the rest of the dive.
  - Otherwise, if standing on a treasure tile, they may **Pick Up** the treasure (leaving an empty tile) or **Leave It**. If standing on an empty tile while carrying treasure, they may **Drop** 1 treasure to lighten their load, or **Stay**.
- **Dive End phase:** The dive ends as soon as oxygen reaches `0` OR every diver has safely returned to the submarine.
  - Safe divers reveal and bank all carried treasure values into their permanent score.
  - Divers still underwater when oxygen runs out drop their carried treasure at the bottom of the path (0 points this dive). Empty tiles are removed before the next dive, shortening the path to deeper loot!
- After the final dive, the diver with the highest total banked treasure wins.

## Theme: Brass Diving Bell

A Jules Verne abyssal expedition: deep ocean trench navy, bioluminescent aqua gauges, riveted brass diving helmets, pressure dials, and stamped stencil headings.

| | |
|---|---|
| Background | `#091E2C` |
| Text | `#DDF3F5` |
| Accent | `#F4B942` |
| Secondary | `#12384F` |
| Display font | Bungee |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (2–6 divers, diver names, dive count)
- Shared brass oxygen gauge bar (`25 → 0 O2`) pinned at top of play screens
- Dive path map showing the submarine, all 4 depth tiers, treasure stacks, and diver positions
- Turn control panel: Keep Diving / Turn Back toggle + Roll Brass Dice button
- Tile action prompt: Pick Up Treasure / Leave It / Drop 1 Treasure
- Dive End summary (who made it back vs. who sank, treasure values revealed)
- Final Expedition Scoreboard / game over
- How-to-play sheet, settings sheet (sound on/off, reduced motion respected), and restart control

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { dives: 3, maxOxygen: 25 } }
```

Phases: `choose` (turn back choice + roll) → `action` (take / leave / drop on landed tile) → `diveEnd` (dive summary) → `over`

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase, dive, totalDives, oxygen, maxOxygen, turn,
  path: [{ index, tier, hasTreasure, stackCount, diver (playerIdx or null) }],
  divers: [{ pos, returning, safe, carryingCount, carryingTiers: [1..4], banked }],
  lastRoll (optional): { dice: [a, b], penalty, steps },
  lastSummary (only in diveEnd/over): { reason, safeDivers: [idx], drownedDivers: [idx], gained: [number per player] },
  winner (only in over)
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'roll', turnBack: bool }` — choose direction and roll depth dice (`choose`)
- `{ type: 'tileAction', action: 'take' | 'leave' | 'drop' }` — resolve landed tile (`action`)
- `{ type: 'nextDive' }` — launch next dive or finish expedition (`diveEnd`)

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `oxygenDrained { amount, remaining }`
- `diverRolled { player, dice, penalty, steps, pos }`
- `treasureTaken { player, tier }`
- `treasureDropped { player }`
- `diverReturned { player }`
- `diveEnded { reason, gained }`

Hidden information: Exact point values on unbanked treasure tiles remain face-down until a diver safely returns to the submarine at `diveEnd`.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/deepsea/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Art

Image prompts: `assets/games/deepsea/manifest.json`. Generate, drop raw files in `assets/games/deepsea/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/deepsea`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, Web Audio synthesized): `bubble_drain`, `dice_rattle`, `treasure_clink`, `klaxon_low_o2`, `sub_hatch_win`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Illegal actions show the engine's error message in plain words.
5. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
6. Fixtures exist for every phase and match the view shapes above.
7. No external requests except Google Fonts. No secrets in the repo.
