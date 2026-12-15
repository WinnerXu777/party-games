# Two Truths & a Fib

**Players:** 3 to 10   **Modes:** pass the phone, own phones (room code, later)   **Category:** Icebreakers
**Owner split:** Antigravity builds `games/fib/index.html`, art, fixtures and content. Claude writes `games/fib/engine.js` and its tests. Read `docs/game-contract.md` first.

The active Storyteller privately enters 2 true statements and 1 fib (with optional starter ideas). The 3 statements shuffle onto gold-foil scratch tickets, everyone votes on which ticket is the fib, and a tap-to-scratch foil reveal exposes the fib!

## Rules (what the engine implements)

- Players take turns as the **Storyteller** (`teller`) across `options.rotations` full rotations (default 1 turn per player, or 2 rotations for a longer game).
- **Write (`write`):** The Storyteller privately enters 2 true statements and 1 fib (each non-empty, up to 140 characters). Optional starter ideas from `content/starters.json` help inspire ideas.
- **Discuss (`discuss`):** The engine shuffles the 3 statements into slots A, B, and C (`statements: [s0, s1, s2]`) and remembers the secret `fibIndex` (`0 | 1 | 2`). The table reads the 3 tickets and grills the Storyteller with quick questions out loud.
- **Vote (`vote`):** Every player except the Storyteller secretly votes on which ticket (`0`, `1`, or `2`) is the fib.
- **Scratch Reveal (`reveal`):** All votes are shown and the gold-foil scratch overlay lets the table tap or rub to expose which ticket is the **FIB** and which two are **TRUTH**.
- **Scoring:**
  - Each voter who correctly spots the fib earns **+2 points**.
  - The Storyteller earns **+1 point for every voter they fooled** (voted for a truth instead of the fib).
- After all rotations finish, the player(s) with the highest score win (`over`).

## Theme: Gold-Foil Scratch Ticket

A gleaming emerald-and-gold vintage scratch-off parlor ticket: deep velvet emerald felt, shimmering foil-gold metallic accents, perforated ticket stubs, and geometric art-deco display lettering.

| | |
|---|---|
| Background | `#1D352D` |
| Text | `#FDF8EC` |
| Accent | `#F4C430` |
| Secondary | `#2D4F43` |
| Display font | Righteous (Google Fonts; swap for a close equivalent if it is unavailable) |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **← Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (3–10 players, names, rotations selector)
- Pass-the-phone gate (before the Storyteller's private `write` screen and before each voter's private `vote` screen)
- Private Write screen (2 Truth fields + 1 Fib field + expandable Starter Ideas drawer powered by `content/starters.json`)
- Table Discuss screen (3 shuffled gold-foil ticket cards A, B, C ready for live Q&A)
- Secret Vote screen (pick ticket A, B, or C as the fib)
- Interactive Tap-to-Scratch Gold-Foil Reveal (tap each foil ticket to scratch off and reveal TRUTH vs FIB, plus a one-tap "Scratch All" button, plus round score breakdown)
- Grand Prize Scoreboard / Game Over
- How-to-play sheet, settings sheet (sound on/off, reduced motion respected), and a clear way to restart

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { rotations: 1 } }
```

Phases: `write` (Storyteller privately enters 2 truths + 1 fib) → `discuss` (3 shuffled tickets on table) → `vote` (each non-teller privately picks the fib) → `reveal` (scratch-off foil reveal + scoring) → `over` (final scoreboard)

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase,
  round,
  totalRounds,
  me,
  teller,                    // player index of the Storyteller for this round
  statements,                // only in discuss/vote/reveal: [string, string, string] (shuffled)
  turn,                      // player index currently voting (in vote)
  voted: [bool per player],  // teller entry is true/skipped
  myVote,                    // private: only for p in vote (0|1|2 or null)
  votes,                     // only in reveal: [0|1|2 or null for teller, per player]
  fibIndex,                  // only in reveal: 0 | 1 | 2
  fooledCount,               // only in reveal: number of voters fooled by teller
  deltas,                    // only in reveal: [points earned this round per player]
  scores: []                 // cumulative points per player
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'submit', truths: [string, string], fib: string }` Storyteller submits 2 truths & 1 fib (`write`, teller only)
- `{ type: 'startVote' }` move from `discuss` to `vote`
- `{ type: 'vote', card }` cast secret vote for card `0 | 1 | 2` (`vote`, non-teller only)
- `{ type: 'next' }` advance from `reveal` to next `write` or `over`

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `submitted { teller }`
- `voteCast { player }`
- `revealed { fibIndex, votes, fooledCount }`
- `scored { deltas }`

Hidden information: `fibIndex` and which statements were truths vs. fib must NEVER appear in `view()` before `reveal`. Individual votes (`myVote` / `votes`) must not appear to other players before `reveal`.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/fib/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

- `content/starters.json`: 40 fun, original, family-friendly prompt starters to inspire truths and fibs across 5 categories (`travel`, `talents`, `childhood`, `food`, `wild`; 8 starters each).

## Art

Image prompts: `assets/games/fib/manifest.json`. Generate, drop raw files in `assets/games/fib/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/fib`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, Web Audio synthesized): `ticket_punch`, `vote_click`, `foil_scratch`, `fib_reveal`, `jackpot_win`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Pass-the-phone gate shown before any private screen. No secret is visible while the phone changes hands.
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
