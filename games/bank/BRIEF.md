# Bank or Bust

**Players:** 2 to 6   **Modes:** pass the phone, own phones (room code), computer players
**Owner:** Antigravity (end-to-end)

A push-your-luck six-dice vault game. Roll six brass dice, lock in scoring combinations, and decide whether to bank your haul or press your luck for more.

## Rules (what the engine implements)

- Players take turns rolling up to **6 six-sided dice**.
- On your turn you roll the available dice (`roll`).
- If the roll contains **no scoring combination**, you **bust**: your unbanked turn haul is lost and your turn ends (`next`).
- Otherwise you must set aside (`keep`) at least one valid scoring combination from the rolled dice. Every die you set aside must contribute to the score.
  - **Single 1**: 100 pts
  - **Single 5**: 50 pts
  - **Three of a kind**: three 1s = 1,000 pts; three 2s–6s = face × 100 pts (200–600)
  - **Four of a kind**: 2 × three-of-a-kind (1s = 2,000; 2s–6s = face × 200)
  - **Five of a kind**: 3 × three-of-a-kind (1s = 3,000; 2s–6s = face × 300)
  - **Six of a kind**: 4 × three-of-a-kind (1s = 4,000; 2s–6s = face × 400)
  - **Full Run** (1-2-3-4-5-6 in one roll): 1,500 pts
  - **Three Pairs** (three distinct pairs or a pair + quad in one 6-die roll): 750 pts
- After locking scoring dice, if all 6 dice have been scored (**Hot Tray**), you immediately get all 6 dice back to keep rolling with your accumulated turn haul.
- You then choose to **Roll** the remaining dice (`roll`) or **Bank** your turn haul (`bank`) into your permanent vault.
- When any player banks to reach or exceed the **target score** (default `3,000`; options `2,000`, `3,000`, `5,000`), the **Final Round** begins: every other player gets one last turn to try to beat the leader. Highest vault score wins.

## Theme: Copper Foundry Vault

Warm cast-iron slate, burnished copper plates, minted brass dice, and cream ledger ink.

| | |
|---|---|
| Background | `#18161B` |
| Surface | `#242129` |
| Text | `#F6F0E4` |
| Accent | `#E07A47` |
| Brass | `#F3C969` |
| Teal | `#2A7B76` |
| Display font | Archivo Black (Google Fonts) |
| Body font | DM Sans (Google Fonts) |

This theme belongs to this game alone. Includes a small **Games** link (`href="../../"`) in the top corner drawn in this game's style.

## Screens

- Setup (2–6 players, target score 2,000 / 3,000 / 5,000)
- Active turn tray: scoreboard strip, unbanked turn haul, live dice tray with tap-to-select scoring dice, Roll / Keep / Bank controls
- Bust banner & Next Player button
- Final Round alert banner
- Game Over podium & final ledger
- How to Play sheet (including the full scoring table) and Settings sheet (sound, reduced motion, restart)

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { target: 3000 } }
```

Phases: `ready` → `picking` → `choice` → (`ready`/`picking` or `busted`) → `over`

`view(state, p)` returns:

```
{
  id: "bank", phase, me, turn, names, target,
  scores: [int], turnPoints: int, diceLeft: int,
  tray: [int], keptThisTurn: [[int]],
  finalRound: boolean, finalTriggeredBy: int|null,
  lastEvent: string, winner: int|null, winners: [int]
}
```

Actions accepted by `act(state, p, action)`:
- `{ type: "roll" }` (in `ready` or `choice`)
- `{ type: "keep", indices: [int] }` (in `picking`)
- `{ type: "bank" }` (in `choice`)
- `{ type: "next" }` (in `busted`)

Events returned from `act`:
- `rolled { player, tray, busted }`
- `kept { player, dice, points, turnPoints, hotTray }`
- `banked { player, gained, total, finalRound }`
- `busted { player, lost }`
- `gameOver { winner, winners, scores }`

Hidden information: None (all rolls and scores are public).

## Content

None.

## Art

Image prompts in `assets/games/bank/manifest.json`. The game renders crisp inline SVG brass dice and copper vault framing with zero art dependencies.

## Definition of done

1. Works at 360 px wide, no sideways scroll, tap targets ≥ 44 px, visible keyboard focus, respects `prefers-reduced-motion`.
2. Engine passes `node tools/test-engines.js bank` and `node games/bank/test-engine.js` (determinism, scoring, hot tray, bust, final round, bot strength).
3. Room mode works via `RoomShell.boot("bank", ...)` and passes `node tools/room-play.js bank 2 200`.
4. Fixtures exist for `ready`, `picking`, `choice`, `busted`, and `over`.
