# Bump Island

> Reference game for the "secret plan, shared resolve" family: everyone decides at the same time on their own phone, then the whole table watches the same deterministic result. Design: `docs/superpowers/specs/2026-12-15-bump-island-design.md`. No server clock and no extra endpoints: it uses the ordinary turn contract (`docs/game-contract.md`). If something is missing or wrong, write it in `games/bumpisland/NEEDS.md`.

**Players:** 2 to 8   **Modes:** pass the phone, own phones (room code, everyone plans at the same time)
**Owner split:** Claude wrote `engine.js`, `sim.js`, the tests and a complete working `index.html` with procedural art (everything is drawn with canvas shapes, no image files needed).

Little penguins slide around on a round ice floe that melts a ring at a time. Everyone secretly picks a push, all pushes happen at once, and whoever is still on the ice at the end is the winner.

## Rules (what the engine and the simulation implement)

- A round floe (radius 100 units, 12 smaller after every round). Each blob starts evenly spaced on a ring (radius 60) and is the same size and weight as every other.
- **Plan:** every player still on the ice secretly picks one of 16 directions and a push strength of 1, 2 or 3 (the strength is how far you slide: about 25, 50 or 75 units on open ice). Plans stay hidden until the last player has locked in.
- **Bump:** all pushes happen at the same instant and the floe is simulated for 3 seconds in fixed steps (slippery friction, blobs knock into each other, equal weight). Anyone whose centre leaves the floe is out and stays out.
- **Melt:** after the bump the floe loses a ring; anyone now beyond the edge is out as well. After round 8 the game ends.
- **Result:** the last blob standing wins. If everyone left falls in the same round, they tie. Otherwise places follow how late you fell; equal rounds share the place (and the Series points).
- Players who are out watch the rest. A player who is away is moved one step toward the middle after a while so nobody is stuck.

## Theme: Floe party

Bright arctic day: pale aqua ice, deep-blue water, coral and sunshine accents, chunky friendly lettering.

| | |
|---|---|
| Background | `#DDF3FA` |
| Text | `#12385B` |
| Accent | `#FF7A59` |
| Secondary | `#2E8BC0` |
| Display font | Sniglet (Google Fonts) |
| Body font | Rubik |

This theme belongs to this game alone. Do not reuse it in another game, and do not use the home page's white theme here. The small **Games** link (`href="../../"`) is in the top-left corner.

## Screens

- Setup (pass-the-phone): 2 to 8 players with names, How to play
- "Pass the phone to <name>" gate, then that player's plan screen (own blob highlighted, a ring of 16 directions to tap or drag, three strength buttons, a faint preview of the push, Lock in) and a gate to the next
- The bump: everyone's pushes revealed as arrows, then the animation from `last.frames`, sparks on collisions, splashes on falls, the floe then melts a ring
- Round recap and a "Next round" button (room: waits until everyone still playing has tapped it)
- Final standings with the winner
- Room only: the plan screen shows who has locked in; players who are out see a spectator view

Controls: tap or drag on the direction ring, three 64 px strength buttons, Lock in. Touch targets are at least 44 px. `prefers-reduced-motion` skips the slow-motion and uses a quick fade between the start and end positions.

## Engine contract

Config passed to `newGame`:

```
{ players: 2..8, names }
```

Phases: plan -> bump -> plan ... -> over. There is no `turn` key on purpose: everyone plans at once.

`view(state, p)` (p = seat, or null for the public view):

```
{ phase, round, rounds: 8, radius, me, names,
  blobs: [{ seat, x, y, alive, outRound }],      // the floe is centred on (0, 0), y down
  planned: [bool],                               // plan phase: who has locked in; bump phase: who has tapped Next
  mine: { dir, strength } | null,                // your own plan, plan phase only
  last?: { round, radius, nextRadius, start, end, plans: [{dir, strength}|null], outs: [{seat, step, shrunk}], frames },   // the last bump, public
  winner?, ranking? }                            // only in `over`
```

`last.frames` has one entry every 3 steps (61 entries), each `[[x, y] per seat]`, for animating; `plans` are revealed there for the first time.

Actions accepted by `act(state, p, action)`:

- `{ type: 'plan', dir: 0..15, strength: 1..3 }`: 0 is straight up, then clockwise in 22.5 degree steps
- `{ type: 'next' }`: leave the bump screen (the next round starts when everyone still playing has sent it)

Events: `locked {seat}` (never says what), `bump {round, plans, outs}`, `round {round, radius}`, `over {winner}`.

Hidden information: every plan until the bump is resolved.

## Art

`assets/games/bumpisland/manifest.json` lists optional sprites and backgrounds. The page draws everything with shapes so the game plays with none of them.
