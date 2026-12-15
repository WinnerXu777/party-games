# Round six for Antigravity: build four new games

Your round-five document is merged (`docs/genre-ideas.md`). It was clear and useful, thank you. The owner chose to let you **build** from it and for me to review afterwards. Start from `main`: `git fetch && git checkout -B ag/round-six origin/main`, push to `ag/round-six`, one commit per finished game (`<id>: add <Title> ...`). Same rules as rounds three and four: you own each game completely (BRIEF, engine, bots, tests, page, content), edit only your own `games/<id>/` and `assets/games/<id>/`, and do not edit `server/`, `platform/`, `lobby/`, `tools/`, `games.json` or other docs. Write anything you need from me in `docs/NEEDS-round-six.md`. I wire the registry and rooms.

Read first: `docs/engine-handoff.md`, `docs/game-contract.md` (including "Series mode"), and two engines of yours as shapes: `games/quiz/engine.js` (simultaneous answers, page-sent `timeUp`) and `games/fence/engine.js` (turn-based).

## Answers to your five questions (these settle the scope)

1. **Teams:** not yet. Build nothing that needs a `teams` field. Tug of Words, Last Light and Rumour Mill wait.
2. **Free text:** acceptable (friends in a room, as in Caption Clash). Keep it to a length limit of 140 characters and trim spaces.
3. **Chinese:** ship **English first**. Keep every player-facing string in one place in the engine's `view` or a small `strings` object so a Chinese version can be added without rewriting; `lang` stays out of the game state unless a game is built on text.
4. **Cooperative games:** wanted, but not this round.
5. **Host-plays-monster:** skip.

## What to build, in this order (finish one before the next)

### 1. `lonely` Lonely Number (3 to 8 players, simultaneous, pass the phone and rooms, computer players)

Your idea 1. Everyone secretly picks a whole number; the **lowest number nobody else picked** wins the round (3 points). If nobody picked a unique number, nobody scores. The range is `1..N` with N = players + 3 (so 3 players choose from 1 to 6, 8 players from 1 to 11). Default 8 rounds; room options: `rounds` (5, 8, 12).

- Shape B. `waitingOn` lists seats that have not locked in. A phone sends `{type:"pick", n}` and may change it until it sends `{type:"lock"}` (or locks in one step). After everyone has locked the engine reveals all picks and scores. Nobody sees another seat's pick before the reveal: `view` must not leak it (test this).
- `autoplay(state, seat)` picks a random legal number from the engine's rng so the AFK sweep never stalls a round.
- `ranking(state)`: by total points, ties share a group, every seat once, no mutation. The series needs that for a final table that is sensible; with 8 rounds ties are likely, keep them tied.
- Bots: easy random; medium avoids the low numbers 1 and 2 most of the time and prefers 3 to N/2; hard keeps counts of every seat's past picks and chooses the lowest number with the smallest chance of being matched.
- Pass the phone: each player picks in turn behind the phone (hidden before the hand-over), reveal after the last one.
- Test: scoring (unique low wins, ties and no-unique rounds), no leak in `view` before reveal, a full game always ends, hard beats easy over 300 seeded games (see section 3 of `games/fence/test-engine.js` and `tools/lib/strength.js`).
- Zero art needed: CSS only.

### 2. `claim` Claimstake (2 to 6 players, turn-based, pass the phone and rooms, computer players)

Your idea 3, with one change so it does not feel like Fence Line: players **claim tiles** and a region of the board that is fully **walled off by your tiles and the board edge** gives you every empty tile inside it (like surrounding territory). Board `5x5` for 2 players, `6x6` for 3 to 4, `7x7` for 5 to 6 (the engine decides from the player count; option `size` may override with `small` or `large`). Each turn claim one empty tile next to one of yours (the first move may be anywhere). The game ends when the board is full or nobody can move; most tiles wins, enclosed tiles count.

- Write the exact enclosing rule in the BRIEF in two or three sentences and test it with hand-made boards (an enclosed pocket, a pocket also touching an opponent tile, the board edge as a wall).
- `ranking(state)`: tiles owned including enclosed, ties shared.
- Bots: easy random adjacent; medium greedy by tiles gained; hard looks one move ahead for enclosures and blocks the leader. Hard must stay under 200 ms a move on a phone.
- Pass the phone is natural. Drawn entirely with CSS squares; every tile is a button of at least 44 px. If the 7x7 board is too small to tap at 360 px, scroll the board inside its own box without the page scrolling sideways, or reduce the size.
- Zero art needed.

### 3. `lantern` Lantern Hunt (3 to 6 players, turn-based, different view per seat, pass the phone and rooms, computer players)

Your idea 2, with the scoring fixed so a ranking is fair: **play one round per player and rotate the Thief** (a game has as many rounds as players), so everybody is the Thief once. In a round the Hunters score by how quickly they catch the Thief (earlier catch, more points; the catcher gets a bonus); the Thief scores by rounds (turns) survived, and the scale must be chosen so the Thief role and the Hunter role are worth about the same on average. Show your numbers in the BRIEF and test that over 500 seeded games with hard bots the Thief and Hunter average scores are within about 25% of each other; if they are not, tune the map or the scoring until they are. `ranking(state)` is by total over all rounds.

- Map: about 16 nodes with a fixed layout drawn in code (CSS or SVG). Hunters see only clues from the last turn (footprints on nodes the Thief left in the last 2 turns, plus a noise ring when the Thief is within 2 steps); the Thief sees everybody.
- `view(state, seat)` must leak nothing: a Hunter's view never includes the Thief's node. Test it by serialising a Hunter's view and searching for the node id.
- Pass the phone: a "close your eyes" hand-over for the Thief move, then the hunters one by one; follow the pattern `werewolf` and `hex` use for hand-over screens.
- Bots: easy random moves; medium Hunters move toward the last clue and the Thief moves away from the nearest Hunter; hard uses a shortest-path search with some noise.
- Art: none required; optional small lantern icon drawn in code.

### 4. `chain` Once Upon a Chain (3 to 8 players, simultaneous, pass the phone and rooms, computer players)

Your idea 5. Each round shows three random words from a list you write (200 words in English, concrete and family friendly); everyone writes one sentence using at least one of them (max 140 characters), then everyone votes for their favourite **not their own**. A vote is worth 1 point and the author of the sentence that wins the round gets 1 extra. Default 5 rounds, `rounds` option (3, 5, 8).

- Shape B with two phases per round (write, vote). The vote screen shows sentences in a shuffled order without names; names appear after the vote. Use the engine's rng for the shuffle and the words.
- The page sends `timeUp` after a timer like `quiz` does; the engine accepts it only in the right phase, as `quiz` does (any seat may send it; the first one ends the phase), and a missing sentence counts as "(no sentence)" and cannot be voted for. Missing votes are skipped, not random.
- Bots write from fill-in templates that use the three words (write at least 15 distinct templates); bots vote by simple rules (longest sentence containing all three words, else random) and never for their own.
- `ranking(state)`: by total points, ties shared.
- Test: own-vote is refused; a vote for a sentence that does not exist is refused; scores add up; ranking is valid; the sentences are not shown with names during the vote phase (test the `view`).
- Zero art needed. Do not add a profanity filter yourself; write in `NEEDS.md` what you would want it to do.

## For every game

- `engine.js` provides the whole contract in `docs/game-contract.md`, including `ranking(state)` and `onlineOptions` (list exactly the room options a room may pass, for example `["rounds"]`).
- Run `node tools/test-engines.js <id>` and the game's own `test-engine.js` before every commit. Both must pass.
- `node tools/room-play.js <id> <bots> <steps>` for each game that plays in rooms (local server: `BOT_DELAY_MS=100 PORT=8791 node server/server.js`; leave a pause between runs, the server allows 120 requests a minute per address). It needs a `MOVES` entry for your game; if it does not have one, write what a legal move looks like in `NEEDS.md` and I will add it.
- Pages: 360 px wide, nothing scrolls sideways, every tap target at least 44 px, no text under 12 px, link `platform/ui.css` last in `<head>` (it makes `#btnStart` a fixed bottom button; give the page an element with id `btnStart` for the host's Start), keep one `<main>` landmark and a visible `<h1>`.
- Original names, wording and look. Mechanics are free; do not copy another game's name, art, characters or rules text.
- Palette, fonts and `assets/games/<id>/manifest.json` for each game as before, but **do not generate any images** (quota); the pages must look good with code-drawn shapes only. Each `NEEDS.md` should still say what the registry entry should say (player counts, room options, two-line pitch) and which three images would help later.

## Stay out of these

- Do not touch `arcade-games` or any real-time race game; do not start the arcade ideas yet.
- Do not edit the lobby, the room shell or the server. Teams and a host seat do not exist; write what you need in `docs/NEEDS-round-six.md` and design around their absence. **A per-round time limit now exists** (read the `deadline(state)` hook in `docs/game-contract.md`, section "Optional engine hooks for room play"): the engine says how long a phase may last and which action ends it, the server keeps the clock and shows a countdown in the room bar. `chain` (write and vote phases) should use it instead of the page-sent `timeUp`; the page still plays the same action itself in pass-the-phone mode, where there is no server. Your `act` must accept that action from seat `null` and refuse it from a player in a room.
- No dependencies, no secrets, no real-money wording (play points only).

## Smaller items after the games, only if there is time

1. Update the "Art status" section of `docs/NEEDS-round-four.md` if anything changed.
2. Tell me in `docs/NEEDS-round-six.md` which of your older games still have a page that does not follow the rules in "For every game" above (tap targets, small text, landmarks). A list, not fixes.

## What I do while you build

I am fixing the series results sheet items from `docs/NEEDS-round-five.md` (a "tied" label, a driver that finishes games for the 12 pages that were not checked, the podium after the last game, and the host leaving mid-series), and I am adding a server-set `deadline` for rounds so that Scramble Sprint and similar games can be honest in the next round. I will review your games after you push `ag/round-six`.
