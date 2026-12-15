# Blind Auction

**Players:** 3 to 8   **Modes:** pass the phone, own phones (room code, later)
**Owner split:** Antigravity builds `games/auction/index.html`, art, fixtures and content. Claude writes `games/auction/engine.js` and its tests. Read `docs/game-contract.md` first.

Bid secretly on quirky luxury lots, cursed relics, and mystery crates — highest bidder wins the lot, but the player with the fewest coins left at the end is eliminated.

## Rules (what the engine implements)

- Every player starts with a fixed coin purse (default `100` coins) and an empty collection.
- Each round (default `8` rounds), the auctioneer unveils one lot from `content/lots.json`:
  - **Luxury** lots show their true point value upfront.
  - **Cursed** relics show a negative value (or trap penalty) — wait, why bid? Cursed relics are *reverse* lots or high-risk traps: in Blind Auction, cursed relics have a face value that can be positive *or* negative (shown as a range or known risk), OR some cursed lots carry negative points that are forced onto the *lowest* bidder! To keep the contract crisp and thrilling: every lot has a `kind` (`luxury`, `cursed`, `mystery`) and a `value`.
    - `luxury`: `value` is shown publicly; highest bidder pays their bid and adds `value` to their estate.
    - `mystery`: `value` is hidden (`?`) until the gavel falls; highest bidder pays their bid and reveals the surprise value (can be huge or tiny).
    - `cursed`: `value` is negative and shown publicly; players bid coins to *avoid* taking it — the **lowest** bidder (including `0`) receives the cursed relic (losing its `value` from their estate), while the **highest** bidder pays their bid to ward it off (or in simple standard mode: highest bidder pays their bid to dump the curse onto the lowest bidder; ties mean the curse fizzles and nobody pays).
- **Bidding:** Every player secretly enters a whole-number bid from `0` up to their current coin balance.
- **Resolution (Gavel):** All bids are revealed simultaneously.
  - For `luxury` and `mystery` lots: strict highest bidder pays their bid and wins the lot. If two or more players tie for highest bid, the lot is withdrawn ("No Sale") and all coins are returned.
  - For `cursed` lots: strict lowest bidder takes the curse (and pays `0`), while all other players pay their bid to stay safe. If two or more players tie for lowest bid, the curse splits nowhere ("Curse Fizzled") and everyone still pays their bid.
- **End of Auction & Elimination:** After the final round, the player(s) with the **strictly fewest coins remaining** (if tied for fewest, all tied players are eliminated unless everyone ties) are **eliminated** for going broke! Among surviving players, the highest total lot value wins (tiebreaker: most coins remaining).

## Theme: Art-Deco Auction House

A gilded 1920s midnight auction house: deep navy velvet, champagne cream lettering, brushed Art-Deco gold trim, geometric sunburst rays, and heavy mahogany gavels.

| | |
|---|---|
| Background | `#141824` |
| Text | `#F5E9D3` |
| Accent | `#D4AF37` |
| Secondary | `#242B3D` |
| Display font | Cinzel (Google Fonts; swap for a close equivalent if unavailable) |
| Body font | Lora |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (3–8 players, starting purse, round count)
- Pass-the-phone gate (before each secret bid)
- Lot reveal pedestal (lot artwork/icon, kind badge, blurb, public value or `?` for mystery, current purse standings)
- Secret bid screen (coin purse display, bid slider + quick chips + numeric stepper, lock-in button)
- Gavel reveal screen (dramatic bid breakdown, winner or curse recipient, updated estate values & coins)
- Final elimination & winner screen (broke player(s) crossed out, champion crowned)
- How to play sheet, settings sheet (sound on/off, reduced motion respected), and clear restart

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { startingCoins: 100, rounds: 8 } }
```

Phases: `reveal` (lot unveiled on pedestal) → `bid` (each player secretly locks in a bid) → `gavel` (all bids shown, lot awarded) → `over` (poorest player eliminated, winner crowned)

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase,
  round,
  totalRounds,
  me,
  lot: { name, kind, blurb, value (null if mystery during reveal/bid) },
  coins: [int per player],
  estate: [int per player],
  collections: [[{ name, kind, value }] per player],
  hasBid: [bool per player],
  myBid (only in bid for player p if already locked, else null),
  bids (only in gavel/over: [int per player]),
  outcome (only in gavel: { status: 'sold'|'no_sale'|'cursed'|'fizzled', winner: playerIdx|null, paid: [int], revealedValue }),
  eliminated (only in over: [playerIdx]),
  winner (only in over: playerIdx)
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'openBidding' }` advance from `reveal` to `bid`
- `{ type: 'bid', amount }` player `p` secretly locks in integer bid `0 <= amount <= coins[p]`
- `{ type: 'next' }` advance from `gavel` to next round's `reveal` (or `over` after final round)

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `lotRevealed { round, kind }`
- `bidLocked { player }`
- `gavelFall { status, winner, revealedValue }`
- `auctionOver { eliminated, winner }`

Hidden information: Individual bids during the `bid` phase and the true `value` of a `mystery` lot before `gavel`.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/auction/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

- `content/lots.json`: 40 original quirky auction lots `{ name, value, kind, blurb }` across `luxury`, `cursed`, and `mystery` kinds. Original wording, family friendly, witty Art-Deco catalog tone.

## Art

Image prompts: `assets/games/auction/manifest.json`. Generate, drop raw files in `assets/games/auction/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/auction`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, Web Audio synthesized): `gavel_strike`, `coin_clink`, `curtain_rise`, `curse_gong`, `auction_fanfare`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Pass-the-phone gate shown before any private screen. No secret is visible while the phone changes hands.
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
9. Committed on branch `ag/auction`, with a short note listing anything the engine needs.

When the game is ready, Claude flips its entry in `games.json` to `playable`.
