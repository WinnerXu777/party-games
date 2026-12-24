# Bump Island

> Reference game for the "secret plan, shared resolve" family: everyone decides at the same time on their own phone, then the whole table watches the same deterministic result. Design: `docs/superpowers/specs/2026-12-15-bump-island-design.md`. No extra endpoints: it uses the ordinary turn contract, with the optional `deadline` for the time to choose (`docs/game-contract.md`). If something is missing or wrong, write it in `games/bumpisland/NEEDS.md`.

**Players:** 2 to 8   **Modes:** pass the phone, own phones (room code, everyone plans at the same time)
**Owner split:** Claude wrote `engine.js`, `sim.js`, the tests and a complete working `index.html` with procedural art (everything is drawn with canvas shapes, no image files needed).

Little penguins slide around on a round ice floe that melts a ring at a time. Everyone secretly picks a push, all pushes happen at once, and whoever is still on the ice at the end is the winner.

## Rules (what the engine and the simulation implement)

- **Cast:** each player has 1, 2 or 3 characters, with at most 8 on the ice (3 each with 2 players, 2 each with 3 or 4, else 1; a higher wish is lowered). All characters have the same size and weight. They start evenly spaced on a ring of radius 45, players taking turns around it.
- **Islands:** round floe (radius 100 units, 12 smaller after every round); long floe (a tall oval, 0.8 as wide and 1.3 as tall, starting spots drawn at random because the ends are safer); pinball ice (a circle with ice posts that throw a blob back harder than it came; a post sinks when the melt reaches it); the ring (a round floe with a hole in the middle); twin floes (two small floes joined by a bridge that sinks in round three). Surprise picks one at random.
- **Surprises** (Party rules, one a round, shown before anyone chooses): the fish (first to touch it pushes 1.35 times as hard next round), the snow pile (stops the first one to reach it), a crack (that side breaks off after the round), the seal (slides along its dotted line and bumps whoever it meets).
- **Snowballs** (Party rules): a player who is out rolls one snowball a round in from one of 8 places on the rim; it nudges the first one it meets.
- **Plan:** every player still on the ice secretly picks one of 16 directions and a push strength of 1, 2 or 3 (about 31, 62 or 93 units on open ice) for at least one of their characters. The others stand still and block. Plans stay hidden until the last player has locked in.
- **Bump:** all pushes happen at the same instant and the floe is simulated for 3 seconds in fixed steps (slippery friction, equal weight). A hit gives back more than it took (1.3) and even a soft touch shoves (at least 0.6 units a step each). Anyone whose centre leaves the floe is out and stays out.
- **Melt:** after the bump the floe loses a ring; anyone now beyond the edge is out as well, the outermost first. After round 8 the game ends.
- **Result:** the last player with anyone on the ice wins. If the last ones fall in the same round, whoever fell last wins. If they fell at almost the same moment, or several are still on the ice after round 8, those players play a sudden death: one push on a small round floe. Places follow the moment each player lost their last character.
- **Time to choose** (rooms): 10 seconds, 10 more in round 1 and 5 more for each extra character; 8 seconds when only snowballs are missing. Whoever is late stands still (the page sends what was aimed so far just before the end).
- **Classic rules** leave out surprises and snowballs.
- A player who is away has their outermost character moved one step toward the middle after a while so nobody is stuck.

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

- Setup (pass-the-phone): 2 to 8 players with names, characters each, island, rules, How to play. In a room the lobby offers the same options
- "Pass the phone to <name>" gate, then that player's plan screen (own blob highlighted, a ring of 16 directions to tap or drag, three strength buttons, a faint preview of the push, Lock in; with a team: tap or drag one of your characters, or use the character buttons, and Stay) and a gate to the next
- A row on top shows who is left: one chip a player, one dot a character
- The bump: everyone's pushes revealed as arrows, then the animation from `last.frames`, freeze, shake, stars and sound as strong as the hit, scraped trails, splashes on falls, slow motion and a zoom on the last knock-out, the floe then melts a ring. After the last bump the best hit of the game is shown again slowly (tap to skip; not with reduced motion)
- Out of the game: the snowball screen (tap a place on the rim or use the two arrows, then Roll it in); players who are out sit on small icebergs
- Round recap and a "Next round" button on every phone; in a room it presses itself (the engine's `autoNext`)
- The shared podium with awards (`platform/finish.js`; the engine's `awards` counts them in `state.stats`)
- Room only: the pill at the top shows who is still choosing. People who join late watch: the picture and one line, no controls

Controls: tap or drag on the direction ring, three 64 px strength buttons, Lock in. Touch targets are at least 44 px. `prefers-reduced-motion` skips the slow-motion and uses a quick fade between the start and end positions.

## Engine contract

Config passed to `newGame`:

```
{ players: 2..8, names, options: { each: 1 | 2 | 3, map: 'round' | 'long' | 'pinball' | 'ring' | 'twin' (anything else: a surprise), mode: 'party' (default) | 'classic' } }
```

Phases: plan -> bump -> plan ... -> over. There is no `turn` key on purpose: everyone plans at once. Blob `i` belongs to seat `i % players`, so with one character each blob and seat are the same number.

`view(state, p)` (p = seat, or null for the public view):

```
{ phase, round, rounds: 8, radius, map, each, posts: [[x, y, r]], me, names,
  blobs: [{ blob, seat, num: 1..3, x, y, alive, outRound }],      // the floe is centred on (0, 0), y down
  planned: [bool],                               // per seat. plan phase: who has locked in; bump phase: who has tapped Next
  mine: [{ blob, dir, strength }] | null,        // your own plan, plan phase only
  last?: { round, radius, nextRadius, start, end, plans: [{dir, strength}|null] per blob, outs: [{blob, seat, step, shrunk}], frames,
           hits: [{ step, a, b, v, spin, pa, pb, post? }] },      // the last bump, public. b is null for a hit on a post
  mode, cuts: [[side, at]],                      // sides broken off so far (0 top, 1 right, 2 bottom, 3 left)
  surprise,                                      // plan phase: { kind: 'fish' | 'snow', x, y } | { kind: 'crack', side, at } | { kind: 'seal', x, y, vx, vy } | null
  strong: [blob], sudden: [seat] | null, canThrow, thrown,      // sudden in the bump phase: these players go on to the last push
  // last also has: map, sudden, cuts, nextCuts, surprise, got: { blob, step } | null, balls: [{ seat, spot, x, y, vx, vy, end, hit }], strong; a hit on the seal has seal: [x, y] and b null
  best?: { seat, ball, victims: [seat], hard, from, to, last },  // only in `over`: the best hit, with the bump it was in
  winner?, ranking? }                            // only in `over`
```

`last.frames` has one entry every 3 steps (61 entries), each `[[x, y] per blob]`, for animating; `plans` are revealed there for the first time. `hits` gives each contact its step, its closing speed `v`, its sideways speed `spin` and where both blobs were.

Actions accepted by `act(state, p, action)`:

- `{ type: 'plan', moves: [{ blob, dir: 0..15, strength: 1..3 }] }`: 0 is straight up, then clockwise in 22.5 degree steps. A player with one character left may send `{ type: 'plan', dir, strength }`
- `{ type: 'snow', spot: 0..7 }`: a player who is out rolls in a snowball (0 is the top of the rim, then clockwise)
- `{ type: 'time' }`: only from the server's clock (seat null), while people choose
- `{ type: 'next' }`: leave the bump screen (the next round starts when everyone still playing has sent it)

Events: `locked {seat}` (never says what), `bump {round, plans, outs}`, `round {round, radius}`, `over {winner}`.

Hidden information: every plan until the bump is resolved.

## Art

`assets/games/bumpisland/manifest.json` lists optional sprites and backgrounds. The page draws everything with shapes so the game plays with none of them.
