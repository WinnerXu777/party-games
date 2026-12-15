# Fence Line

**Players:** 2 to 4   **Modes:** pass the phone, own phones (room code), computer players
**Owner:** Antigravity (end-to-end)

A sunlit meadow survey game of posts and fences. Connect neighbouring wooden posts one fence at a time; closing the fourth side of a pasture claims it and earns an extra turn.

## Rules (what the engine implements)

- The meadow is a square grid of **fields**: `4×4`, `5×5` (default), or `6×6` fields surrounded by `(size + 1) × (size + 1)` wooden posts.
- On your turn, place **one fence** (`draw`) between two horizontally or vertically adjacent posts that are not yet connected.
- If your fence completes the fourth side of **one or two fields**, you claim those fields with your colour and **immediately take another turn**.
- When every field on the meadow has been claimed, the match ends. The player with the most claimed fields wins (ties share the win).

## Theme: Sunlit Meadow Survey

Warm linen parchment map, deep sage survey ink, wooden fence posts, and four vibrant pasture colours (terracotta, slate blue, ochre gold, plum).

| | |
|---|---|
| Background | `#F3ECD8` |
| Surface | `#FBF7EC` |
| Text | `#1F3326` |
| Accent | `#C8553D` |
| Secondary | `#3A6EA5` |
| Meadow | `#5C9154` |
| Display font | Fraunces (Google Fonts) |
| Body font | Plus Jakarta Sans (Google Fonts) |

This theme belongs to this game alone. Includes a small **Games** link (`href="../../"`) in the corner styled as a survey tag.

## Screens

- Setup (2–4 players, meadow size 4×4 / 5×5 / 6×6)
- Interactive SVG meadow board with generous tap hit-zones on every fence line, last-placed fence highlight, scoreboard strip, and turn banner
- Game Over summary with final field counts and winning meadow snapshot
- How to Play sheet and Settings sheet (sound, reduced motion, restart)

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { size: 5 } }
```

Phases: `playing` → `over`

`view(state, p)` returns:

```
{
  id: "fence", phase, me, turn, names, size,
  h: [[int|null]], v: [[int|null]], boxes: [[int|null]],
  scores: [int], remainingBoxes: int,
  lastMove: { player, o, r, c, claimed }|null,
  winner: int|null, winners: [int]
}
```

Actions accepted by `act(state, p, action)`:
- `{ type: "draw", o: "h" | "v", r: int, c: int }`

Events returned from `act`:
- `fenced { player, o, r, c, claimed: [[r,c], ...] }`
- `gameOver { winner, winners, scores }`

Hidden information: None (perfect information).

## Content

None.

## Art

Image prompts in `assets/games/fence/manifest.json`. The game renders a crisp inline SVG survey meadow with zero art dependencies.

## Definition of done

1. Works at 360 px wide, no sideways scroll, fence tap targets easy to hit on phones, visible keyboard focus, respects `prefers-reduced-motion`.
2. Engine passes `node tools/test-engines.js fence` and `node games/fence/test-engine.js` (extra turns on box claim, double-box claim, board sizes 4/5/6, hard bot chain-counting beating medium and easy).
3. Room mode works via `RoomShell.boot("fence", ...)`.
4. Fixtures exist for `playing` and `over`.
