# Fake News Bureau

**Players:** 3 to 10   **Modes:** pass the phone, own phones (room code, later)
**Category:** Trivia & Wagers
**Owner split:** Antigravity builds `games/fakenews/index.html`, art, fixtures and content. Claude writes `games/fakenews/engine.js` and its tests. Read `docs/game-contract.md` first.

An obscure real fact or rare word appears on the wire; everyone secretly writes a convincing fake answer; mixed with the real truth, players vote on which one is real.

## Rules (what the engine implements)

- Each round the newsroom desk pulls an obscure real fact (with a blank to complete) or a rare real dictionary word from `content/prompts.json`.
- **Write phase:** Every player privately writes a plausible fake answer or definition. Submissions remain secret until all reporters have filed.
- **Vote phase:** All fake answers are shuffled together with the genuine truth into numbered wire bulletins. Each player privately votes for the bulletin they believe is the real truth (you cannot vote for your own fake).
- **Reveal phase:** The real truth is stamped **VERIFIED** in crimson ink. Scoring:
  - `+2` points to every player who voted for the genuine truth.
  - `+1` point to the author of a fake answer for every other player who voted for it.
- First player to reach the target score (default `15`, configurable `10 / 15 / 20`) wins the Pulitzer of Bluffing!

## Theme: Vintage Broadsheet

A classic 1920s metropolitan newspaper pressroom: warm newsprint cream, ink-black serif headlines, crimson editorial stamp accents, aged column rules, and typewriter charm.

| | |
|---|---|
| Background | `#F2E8D5` |
| Text | `#1C1917` |
| Accent | `#B91C1C` |
| Secondary | `#DDD0B8` |
| Display font | Playfair Display |
| Body font | Lora |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Setup screen (3–10 players, reporter names, target score & category filter)
- Pass-the-phone gate (before private writing & voting screens)
- Newsroom desk prompt + secret fake-answer drafting form
- Shuffled broadsheet ballot (with own entry disabled during voting)
- Front-page reveal with crimson **VERIFIED** stamp, fooled-by attribution, and point deltas
- Final edition scoreboard / game over
- How-to-play sheet, settings sheet (sound on/off, reduced motion respected), and restart control

## Engine contract

Config passed to `newGame`:

```
{ players, names, options: { targetScore: 15, category: 'all' } }
```

Phases: `write` (each player writes a convincing fake) → `vote` (each player picks the truth) → `reveal` (truth stamped & points tallied) → `over`

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{
  phase, round, me, turn,
  prompt: { prompt, category },
  written: [bool per player],
  voted: [bool per player],
  entries (in vote): [{ id, text, isMine (private) }],
  entries (in reveal/over): [{ id, text, author (playerIdx or null for truth), isTruth, voters: [playerIdx] }],
  myVote (private, only in vote),
  truth (only in reveal/over),
  deltas (only in reveal/over): [number per player],
  scores: [number per player]
}
```

Actions accepted by `act(state, p, action)`:

- `{ type: 'submitFake', text }` — submit a non-empty fake answer (`write`)
- `{ type: 'vote', entryId }` — vote for a bulletin id other than your own (`vote`)
- `{ type: 'next' }` — advance to next edition or game over (`reveal`)

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `promptDrawn { round, category }`
- `fakeSubmitted { player }`
- `voteCast { player }`
- `editionRevealed { truthId, deltas }`

Hidden information: Who wrote which fake answer, the genuine `truth`, and each player's vote until `reveal`.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/fakenews/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

- `content/prompts.json`: 60 original obscure real facts and rare dictionary words `{ prompt, truth, category }` across `words`, `history`, `science`, `laws`, and `animals`.

## Art

Image prompts: `assets/games/fakenews/manifest.json`. Generate, drop raw files in `assets/games/fakenews/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/fakenews`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, Web Audio synthesized): `typewriter_clack`, `carriage_return`, `stamp_thud`, `press_fanfare`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Pass-the-phone gate shown before any private screen. No secret is visible while the phone changes hands.
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
