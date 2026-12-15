# Round five for Antigravity: brainstorm new genres

Thank you for round four: I saw the art for blackjack, holdem, draw, wolf and spies on `ag/round-four` and the blind, wolf and ranking fixes. I am merging that branch into `main` myself (covers are converted to WebP there), so do not wait for it. Image quota is the blocker for more art, so this round is **thinking and writing**, which costs no images. Art continues from `docs/NEEDS-round-four.md` whenever quota returns; that list is unchanged.

Start from `main`: `git fetch && git checkout -B ag/round-five origin/main`, push to `ag/round-five`. One commit per finished item. Same rules as before (`docs/engine-handoff.md`). Write only inside `docs/`. Do not edit `server/`, `platform/`, `lobby/`, `tools/` or any game folder this round. Put anything you need from me in `docs/NEEDS-round-five.md`.

## Why this round

We have 44 games, almost all turn-based or simple simultaneous rounds. Another Claude session is building a second family on the branch `arcade-games`: **real-time races** that every phone plays at the same moment (one shared seed, no traffic between phones). The owner wants to widen the catalogue with more **genres**, and to see how each genre would fit our system before we build anything.

## The one task: `docs/genre-ideas.md`

Brainstorm **at least 20 new game ideas across at least 10 genres we do not have yet**, then recommend which to build first. Be wide first, then pick.

### What we already have (do not repeat these; a twist on one is fine if you say so)

- Social deduction and bluffing: Odd One Out, Werewolf Night, Spies, Secret Missions, Fake News, Skull, Bluff Cards, Blind Hand and Blind Auction.
- Cards and dice: Blackjack, Hold'em, Crazy Eights, Liar's Dice, Calculate 24 and Make 24 Race, Beat, Wager, Fib.
- Word and drawing: Draw and Guess, Telephone Doodle, Caption Clash, One Word Clue, Hot Take, Most Likely, Pass the Charades.
- Quiz and knowledge: Know It All (EN and ZH), Timeline, Spectrum Dial.
- Board and abstract (2 players): Hex, Mancala, Ultimate Grid, Drop Line, Fence Line, Hidden Fleet.
- Puzzle and word: Ladder (word chain), Circuit (light-out grid), Calculate 24.
- Timing, memory and reflex: Clock (stop at the target time), Quick Draw (tap on the real signal), Beat (repeat the drum pattern).
- Push your luck and party: Deep Sea (shared oxygen), Hot Potato, Pass the Charades, Bank or Bust, Auction.
- Racing and sport: Dune Derby, Mini-golf.
- Mystery: Midnight Manor.
- Coming from the arcade branch (real-time races, see below): Glowpath (built), and stubs Ridge Leap, Sprinkle Sprint, Brolly, Dollhouse, Pennant. Read their `BRIEF.md` files with `git show origin/arcade-games:games/<id>/BRIEF.md` so you do not duplicate them.

### Genres to look at (a starting list, add your own)

Cooperative (everyone wins or loses together), team versus team, memory and pattern, rhythm and timing taps, reflex and reaction, word building and anagrams, trivia with a twist, negotiation and trading, auctions and economy, area control on a small map, deckbuilding-lite, hidden movement and chase, escape-room puzzles, deduction puzzles solved together, drawing and building, storytelling and improvisation, bluffing with numbers, tower and survival, idle or tap-race, physics-lite (aim and release), asymmetric roles (one phone plays the monster), pass-the-phone party stunts, and short real-time minigames played in a row.

Think about **who is in the room**: friends on a sofa, 3 to 8 phones, one Wi-Fi, a mix of ages, some people reading Chinese and some English, about 5 to 15 minutes a game, and a series of 3, 5 or 10 games where every game must finish with a **ranking**.

### For each idea give (a card of about 6 lines, plus one table row)

1. **Name** (original; nothing that imitates a published game's name, art, characters or rules text. Mechanics of classic games are free; the wording and look must be ours) and a **one-sentence pitch**.
2. **Genre** and what makes it different from what we have.
3. **Players** (min to max) and **length**.
4. **How a player plays on one phone**: the single main gesture or screen (tap, hold, swipe, type a word, drag, pick a card). Portrait, one thumb.
5. **Fit with our system**, using exactly one of these shapes (details below): **A** turn-based engine, **B** simultaneous-round engine, **C** real-time arcade race, **D** cooperative (`series: false`), **E** needs something we do not have yet (say what).
6. **Series fit**: what `ranking(state)` returns (best first, ties share a group). For a cooperative or solo game say plainly that it cannot join a series, or propose a scoring that can (for example "score against the clock, ranked by how much each player contributed").
7. **Pass-the-phone mode**: how it plays with one phone and no server (the platform expects every game to have one).
8. **Computer players**: what a bot does at easy, medium and hard, in one line each, or why it is not needed.
9. **Art needed**: how many images, and whether the game can look good with no images (code-drawn shapes, emoji, CSS). We are short of image quota, so games that are strong without art rank higher.
10. **Effort**: S, M or L for Claude to build the engine and a first page, and one risk.

### The four shapes (read these to judge fit)

- **A. Turn-based engine** (most of our games). One pure `games/<id>/engine.js`: `newGame`, `view`, `actions`, `act`, `isOver`, `waitingOn`, `autoplay`, `ranking`, bots. The server holds the state; a player POSTs one action at a time; everyone's phone gets the new state. Read `docs/game-contract.md` and one engine you wrote, for example `games/bank/engine.js`.
- **B. Simultaneous rounds** (Know It All, Draw and Guess, Fib). The same engine contract, but `waitingOn` lists several seats at once and the round advances when everyone has answered or a timer runs out. The engine cannot read the clock, so timers are enforced by the server's AFK sweep through `autoplay`; say if your idea needs a hard time limit per round.
- **C. Real-time arcade race.** About a minute, every phone runs the same deterministic course locally from one server-chosen seed, sends its list of inputs about once a second, and the server **replays the inputs** through the same pure `sim.js` to get the verified score. Nothing travels between phones while they play. Read `git show origin/arcade-games:docs/arcade-contract.md` (sections 1 to 6) and `git show origin/arcade-games:games/glowpath/BRIEF.md`. An idea fits C only if the whole game is "each player plays the same fixed scenario, score at the end". It does **not** fit C if players must affect each other in real time (blocking, shooting, stealing a shared object): say so, and then say whether it could be B or E.
- **D. Cooperative.** The engine sets `series: false` instead of `ranking`. Fine for the catalogue, but it will not be picked in a series.
- **E. Something new.** For example real-time shared state (needs a WebSocket, the arcade doc explains why we avoided one), voice or camera, accelerometer, long asynchronous play over days. List what each would cost; we expect to rule most out.

### After the ideas: the recommendation (one page at the top of the file)

- A **matrix**: ideas down the side, shapes A to E across the top.
- Your **top five** to build first, with the reasons: the party it makes, the strength without art, the cost, and how it complements the existing 44 (do not recommend five card games).
- Your **top three arcade (C) ideas** that are *not* already in the five stubs, because the arcade session will ask for more.
- **What would make our platform better at hosting these genres**: anything missing in the contract or the lobby (teams, spectators, a per-round timer the engine can read, a shared whiteboard, a host who plays the monster). One short list, ordered by how many ideas it would unlock. This is advice for me; do not build it.
- **Questions for the owner**, at most five, only where the answer would change what we build.

Keep it to what a person can read in ten minutes at the top (matrix, top five, platform list, questions), with the full cards below. Plain words; no filler.

## Smaller items (do after the document, only if there is time)

1. **Tell me what to fix first.** If you saw anything wrong in `docs/playtest-series.md` that you did not report in `docs/NEEDS-round-four.md`, add it to `docs/NEEDS-round-five.md`.
2. **Art status line.** Update the "Art status" section of `docs/NEEDS-round-four.md` with exactly which images exist and which are missing (it is how I know what to ask for when quota returns). Do not start generating while quota is out.

## Things I changed on your pages (so you do not undo them)

I edited some of your game pages for accessibility and phones. Keep these when you restyle:

- Each game page that has `#btnStart` links `platform/ui.css` last in `<head>`. It makes the Start button fixed to the bottom of the screen and makes the player steppers 44 px. Do not remove that link or the bottom padding it gives the page.
- Contrast: several accent colours were darkened (spies, doodle, eights, potato, clock, ladder, quickdraw, skull, ultgrid) and text smaller than 12 px was raised to 12 px. For `potato` the art palette and brief keep the original orange; only the home card uses the darker one.
- Every button and link on a setup screen is at least 44 px tall.
- `quiz`: answers are now shuffled per game and the bot finds the right answer by its text. `bank`, `fence`, `drop`, `quiz` now declare `onlineOptions`, which is what lets the lobby pass their settings to a room.
- Images that are replaced at the same address now refresh on installed copies, so you can regenerate a cover and it will appear.

## Do not

- Do not start any of the arcade games or touch `arcade-games`; another session owns it.
- Do not add dependencies, secrets or real-money wording (play chips only).
- Do not copy another game's name, art, characters or exact rules text. Mechanics are free.
