# Thorn & Bloom

**Players:** 3 to 6   **Modes:** pass the phone, own phones (room code, later)
**Category:** Push-Your-Luck
**Owner split:** Antigravity builds `games/skull/index.html`, art, and fixtures. Claude writes `games/skull/engine.js` and its tests. Read `docs/game-contract.md` first.

Each player has 3 rose coasters and 1 skull coaster; place coasters face down, then bid how many coasters you can flip without hitting a skull.

## Rules (what the engine implements)

- Every player begins with 4 coasters in hand: **3 Roses** and **1 Skull**.
- **Seed phase:** At the start of each round, every active player secretly places 1 coaster face down onto their mat (pass-the-phone gate).
- **Place phase:** In turn order, the active player chooses one of two actions:
  - **Place** another coaster from their hand face down on top of their own stack (if they still have coasters in hand), OR
  - **Start a Bid**, declaring how many total coasters they believe they can flip without revealing a Skull (`1` up to total coasters on the table).
- **Bid phase:** Once bidding opens, no more coasters are placed. Each remaining player in turn order must either **Raise** the bid (higher than the current bid, up to total coasters on the table) or **Pass** for the rest of the auction. When all other players pass (or someone bids the maximum possible number), the highest bidder becomes the **Challenger**.
- **Flip phase:** The Challenger must first flip all coasters on their own stack (top to bottom), and then choose any other player's top unflipped coaster one by one until they reach their bid count.
- **Result phase:**
  - **Success (all Roses):** The Challenger earns **1 Point** (2 points wins the game!).
  - **Failure (hit a Skull):** The Challenger permanently loses 1 coaster from their hand at random (if they hit their own Skull, they choose which coaster to discard). Players with `0` coasters left are eliminated.
- First player to **2 Points** (or the last player remaining with coasters) wins!

## Theme: Gilded Botanical

An opulent midnight botanical parlor: deep plum velvet, ivory cream filigree, crimson-rose coasters, gilded scrollwork, and dramatic display serif typography.

| | |
|---|---|
| Background | `#1C1427` |
| Text | `#F9EFE6` |
| Accent | `#E05263` |
| Secondary | `#35234A` |
| Display font | Abril Fatface |
| Body font | Lora |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (3–6 players, player names, target points)
- Pass-the-phone gate (before private `seed` and `place` coaster selections)
- Secret coaster hand picker (3 Roses & 1 Skull, with option to start bidding in `place`)
- Bidding parlor screen (raise bid stepper + Pass button, live table stack overview)
- Flip challenge table (own stack auto-required first, then tap rival mats to flip)
- Challenge result reveal (Rose Victory or Skull Trap + point/coaster tally)
- Final Winner / game over
- How-to-play sheet, settings sheet (sound on/off, reduced motion respected), and restart control

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { targetWins: 2 } }
```

Phases: `seed` (everyone places 1 starting coaster) → `place` (place coaster or open bid) → `bid` (raise or pass) → `flip` (challenger flips coasters) → `result` (resolve win or skull penalty) → `over`

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase, round, me, turn,
  myHand (private, in seed/place): ['rose' | 'skull'],
  stacks: [{ count, revealed: ['rose' | 'skull'], unflipped }],
  totalCoasters,
  highestBid,
  highestBidder (playerIdx or null),
  passed: [bool per player],
  flipsNeeded,
  flipsDone,
  points: [number per player],
  coastersLeft: [number per player],
  eliminated: [bool per player],
  outcome (only in result/over): { challenger, succeeded, hitSkullOwner (optional) },
  winner (only in over)
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'placeCoaster', card: 'rose' | 'skull' }` — place a coaster face down (`seed`, `place`)
- `{ type: 'bid', amount }` — open or raise the bid (`place`, `bid`)
- `{ type: 'pass' }` — pass out of the current auction (`bid`)
- `{ type: 'flip', targetPlayer }` — flip top unflipped coaster on `targetPlayer`'s stack (`flip`)
- `{ type: 'next' }` — start next round or finish game (`result`)

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `coasterPlaced { player }`
- `bidMade { player, amount }`
- `playerPassed { player }`
- `coasterFlipped { challenger, target, card }`
- `challengeResolved { challenger, succeeded, hitSkullOwner }`

Hidden information: Each player's unplayed hand (`myHand`) and the face-down identity of all unflipped coasters on the table.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/skull/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Art

Image prompts: `assets/games/skull/manifest.json`. Generate, drop raw files in `assets/games/skull/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/skull`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, Web Audio synthesized): `coaster_thump`, `bid_chime`, `flip_rose`, `flip_skull`, `rose_victory`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Pass-the-phone gate shown before any private screen (`seed` and `place`). No secret is visible while the phone changes hands.
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
