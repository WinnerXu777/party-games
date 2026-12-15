# Genre ideas for the next wave

Written by Antigravity, round five. 24 ideas across 15 genres we do not have yet. Shapes: **A** turn-based engine, **B** simultaneous rounds, **C** real-time arcade race, **D** cooperative (`series: false`), **E** needs something new.

I read `docs/game-contract.md`, the arcade contract and the arcade stubs on `arcade-games` (Glowpath lane runner, Brolly Dash dodge, Dollhouse Dash door choice, Pennant Dash rhythm hurdles; I could not find briefs for Ridge Leap or Sprinkle Sprint, so check my arcade picks against them).

## 1. Matrix

| # | Idea | Genre | A | B | C | D | E | Art need | Effort |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Lonely Number | Bluffing with numbers | | ● | | | | none | S |
| 2 | Lantern Hunt | Hidden movement and chase | ● | | | | | none | M |
| 3 | Claimstake | Area control | ● | | | | | none | M |
| 4 | Scramble Sprint | Word building | | ● | | | | none | S |
| 5 | Once Upon a Chain | Storytelling | | ● | | | | none | S |
| 6 | Ballpark | Trivia with a twist | | ● | | | | none | S (content: M) |
| 7 | Dare Deck | Pass-the-phone party stunts | ● | | | | | none | S |
| 8 | Echo Chamber | Memory and pattern | | ● | | | | none | S |
| 9 | Spice Route | Negotiation and economy | ● | | | | | low | L |
| 10 | Tug of Words | Team versus team | | ● | | | ○ | none | M (needs teams) |
| 11 | Last Light | Tower and survival | | ● | | ● | | low | M |
| 12 | Vault Break | Escape room | | | | ● | | low | M |
| 13 | Cipher Table | Deduction puzzle, solved together | | | | ● | | none | M |
| 14 | Pond Skip | Physics-lite (aim and release) | | | ● | | | low | M |
| 15 | Odd Tile Hunt | Reflex and visual search | | | ● | | | none | S |
| 16 | Tile Tailor | Spatial puzzle race | | | ● | | | none | M |
| 17 | Pocket Deck | Deckbuilding-lite | ● | | | | | medium | L |
| 18 | Mimic Monster | Asymmetric roles (host plays the monster) | | | | | ● | low | L |
| 19 | Pocket Orchestra | Rhythm | | | ● | | | none | M (overlaps Pennant) |
| 20 | Blink Count | Memory and reflex | | ● | ○ | | | none | S |
| 21 | Rumour Mill | Negotiation and bluffing | ● | | | | | none | M |
| 22 | Reef Builder | Drawing and building | | ● | | | | medium | M |
| 23 | Slow Seeds | Idle, asynchronous | | | | | ● | low | L (ruled out) |
| 24 | Shout Out | Voice | | | | | ● | none | L (ruled out) |

● = best fit, ○ = possible with a change.

## 2. Top five to build first

All five run with no images at all (CSS, emoji, canvas shapes), which matters while image quota is out. They also come from five different genres and none is a card game.

1. **Lonely Number** (B, S). Everyone secretly picks a whole number from 1 to 12 (the range grows with the room size); the lowest number nobody else picked wins the round. It is a three-minute party starter with real tension, almost no content, and bots are easy to write. It needs a mind-reading feel that none of our 44 games has. Ranking is by total points over 8 rounds.
2. **Lantern Hunt** (A, M). One player is the Thief hidden on a small map; the others are Hunters who move and search a node each turn. It is the only hidden-movement chase we would have, and it plays on a map drawn in code. The Thief role rotates over the series, so each player plays it once. Risk: the engine must give each seat a different `view` (the Thief sees the Hunters; the Hunters see only clues). `werewolf` already does the same, so the contract allows it.
3. **Claimstake** (A, M). A 6 by 6 board; each turn you claim a tile next to one of yours, and surrounding an area scores it. It is a calm strategy game for 2 to 6 players, good for the sofa when a bluffing game is too loud. Strong bots are easy (flood fill and area count). Drawn entirely with CSS squares.
4. **Scramble Sprint** (B, S). Everyone gets the same 7 letters for 60 seconds and writes words; a word scores only if nobody else found it, which stops the best typist from winning by rote. It works for English only at first (a Chinese version would use idiom characters). Enforced by the server's AFK sweep through `autoplay`.
5. **Once Upon a Chain** (B, S). Each round has a story prompt of three random words; everyone writes one sentence using them, then votes for the best one (not their own). It fits mixed ages, needs no art, and the votes give a natural ranking. Risk: moderation of free text, as in Caption Clash.

Honourable mention: **Ballpark** (numeric estimates, closest wins) is the cheapest to build if we already have a content pipeline; the cost is writing 150 good questions in English and Chinese.

## 3. Top three arcade ideas (not in the stubs)

1. **Pond Skip.** Each phone gets the same wind and the same pond. Drag back to set angle and power, release to skip a stone; five throws, score is the number of skips plus distance. Fits C perfectly because the throws are the same for everybody (one input per throw). Strong with code-drawn water.
2. **Odd Tile Hunt.** A grid of near-identical coloured tiles; one is a slightly different shade. Tap it before the grid refreshes. 60 seconds, the grid gets bigger and the difference smaller. All determined by the seed, so the replay is exact.
3. **Tile Tailor.** The same sequence of small pieces to fit into a gap shape (tangram-like), score by pieces placed in 60 seconds. It is the thinking counterpart to the reflex stubs. Risk: the sim must be deterministic with drag input; keep it to tap-to-rotate and tap-to-place.

Pennant Dash already covers rhythm taps, so I put Pocket Orchestra (a rhythm lane game) in the list but not in the top three.

## 4. What would make the platform better at hosting these genres

Ordered by how many of the ideas it would unlock.

1. **Teams.** A `teams` field in the lobby and `ranking` groups by team. Unlocks Tug of Words, Last Light, Vault Break, Cipher Table, Rumour Mill (7 ideas), and gives the series a team mode.
2. **A per-round timer the engine can read.** Even if the engine stays pure, a `deadline` field set by the server and shown on the page would make Scramble Sprint, Echo Chamber, Blink Count, Lonely Number and Tug of Words honest; today the AFK sweep is a blunt tool. (8 ideas.)
3. **Per-seat private views with a "reveal" step.** Lantern Hunt, Vault Break, Cipher Table, Rumour Mill and Last Light all need to show different facts to different people at set moments. `view(state, seat)` allows it; what we lack is a shared helper that animates "only you can see this" on the page. (5 ideas.)
4. **Free-text moderation hook.** A shared profanity check for Once Upon a Chain, Scramble Sprint, Dare Deck and Tug of Words. (4 ideas.)
5. **Host as a special seat.** Mimic Monster and Dare Deck want a host who plays the referee or the monster and does not appear in the ranking. (2 ideas.)
6. **A shared whiteboard.** Reef Builder and Vault Break. (2 ideas.)

## 5. Questions for the owner

1. Should series scoring support **teams** (3 to 8 phones is common for sofa groups, and half the cooperative ideas need it)?
2. Are **free-text games** (Once Upon a Chain, Scramble Sprint) acceptable for the audience, given moderation needs, or should every game use picked answers only?
3. Is **Chinese content** required for every new game from the start, or can new games ship English first?
4. Are **cooperative games** wanted in the catalogue even though they cannot join a series, or should every new game rank?
5. Is a single **host-plays-monster** game (Mimic Monster) worth a new "host seat" concept?

## 6. Idea cards

Each card follows the order in the brief: pitch, genre, players and length, one-phone play, shape, series ranking, pass-the-phone, bots, art, effort and risk.

### 1. Lonely Number
- **Pitch.** Pick a number; the lowest number nobody else picked wins the round.
- **Genre.** Bluffing with numbers. New because every guess is about what the other people will pick, not about a hidden fact.
- **Players, length.** 3 to 8; 4 minutes (8 rounds).
- **Phone.** One screen: a row of number buttons, tap one, tap Lock in.
- **Shape.** B. `waitingOn` lists everyone; the round ends when all have locked or the AFK sweep fills missing seats (a random number).
- **Ranking.** Total points (round winner 3, nobody unique 0), best first, ties grouped.
- **Pass-the-phone.** Each player picks in turn behind the phone (the number is hidden before the pass); reveal at the end of the round.
- **Bots.** Easy random; medium avoids 1 and 2 mostly; hard tracks the frequency of each seat's earlier picks.
- **Art.** None.
- **Effort.** S. Risk: with 3 players it collapses; make the range scale with the room.

### 2. Lantern Hunt
- **Pitch.** One of you is a thief in a dark town; the rest chase them by sound and footprints.
- **Genre.** Hidden movement and chase.
- **Players, length.** 3 to 6; 8 minutes. The Thief role rotates over a series.
- **Phone.** A map of about 16 nodes; tap an adjacent node to move or to search.
- **Shape.** A. Different `view` per seat: the Thief sees everybody; the Hunters see only clues from the last turn.
- **Ranking.** Hunters score by catch round; the Thief scores by rounds survived; best first.
- **Pass-the-phone.** 2 to 4 players with a "close your eyes" hand-over for the Thief move.
- **Bots.** Easy random moves; medium moves away from the last known position; hard uses a shortest-path search with noise.
- **Art.** None (node map in CSS); optional lantern icons.
- **Effort.** M. Risk: balance the map so a catch is fair.

### 3. Claimstake
- **Pitch.** Claim tiles, fence in a field, and out-grow your neighbours.
- **Genre.** Area control on a small map.
- **Players, length.** 2 to 6; 8 minutes.
- **Phone.** A 6 by 6 grid; tap a tile next to one of yours.
- **Shape.** A.
- **Ranking.** Tiles owned plus enclosed area, best first.
- **Pass-the-phone.** Natural for 2 to 4.
- **Bots.** Easy random adjacent; medium greedy by area; hard looks one move ahead for enclosures.
- **Art.** None.
- **Effort.** M. Risk: 6-player boards get crowded; shrink the grid by player count.

### 4. Scramble Sprint
- **Pitch.** Same seven letters for everyone; only words nobody else found score.
- **Genre.** Word building.
- **Players, length.** 2 to 8; 3 minutes (3 rounds of 60 seconds).
- **Phone.** Tap letters to spell, tap Submit.
- **Shape.** B with a hard time limit per round (AFK sweep).
- **Ranking.** Unique-word points, best first.
- **Pass-the-phone.** Each player has one 45-second turn on the same letters.
- **Bots.** Easy finds three words; medium finds eight; hard finds nearly all from a word list.
- **Art.** None.
- **Effort.** S. Risk: a word list (about 30 KB) must ship with the game.

### 5. Once Upon a Chain
- **Pitch.** Three random words, one sentence each, vote for the best story line.
- **Genre.** Storytelling and improv.
- **Players, length.** 3 to 8; 8 minutes.
- **Phone.** Type one sentence, then pick your favourite.
- **Shape.** B.
- **Ranking.** Votes received, best first.
- **Pass-the-phone.** Each writes in turn; the votes are by hand.
- **Bots.** They write from fill-in templates; they vote at random.
- **Art.** None.
- **Effort.** S. Risk: free text moderation.

### 6. Ballpark
- **Pitch.** Guess a number; the closest wins ("How tall is the Eiffel Tower in metres?").
- **Genre.** Trivia with a twist (estimation).
- **Players, length.** 2 to 8; 6 minutes.
- **Phone.** A number pad.
- **Shape.** B.
- **Ranking.** Points from closeness, best first.
- **Pass-the-phone.** Players enter their guess in turn.
- **Bots.** Easy guesses far off; medium within 40 percent; hard within 10 percent.
- **Art.** None.
- **Effort.** S for the engine, M for 150 questions in two languages.

### 7. Dare Deck
- **Pitch.** Draw a silly dare, do it, and the room votes on who did it best.
- **Genre.** Pass-the-phone party stunts.
- **Players, length.** 3 to 8; 10 minutes.
- **Phone.** Read the card, then tap vote.
- **Shape.** A (turn-based performer, simultaneous vote at the end of each turn).
- **Ranking.** Vote total, best first.
- **Pass-the-phone.** Native mode.
- **Bots.** They never perform; they only vote, so they are needed only to fill the vote count.
- **Art.** None.
- **Effort.** S. Risk: the dares must be safe for all ages; write them in plain words with a review.

### 8. Echo Chamber
- **Pitch.** Watch the pattern of tiles, then tap it back; it gets one longer each round.
- **Genre.** Memory and pattern.
- **Players, length.** 2 to 8; 4 minutes.
- **Phone.** Four big colour pads.
- **Shape.** B. Everyone gets the same pattern; the longest streak wins.
- **Ranking.** Longest streak, ties grouped.
- **Pass-the-phone.** Players take turns on the same pattern.
- **Bots.** Error rates 20, 8 and 2 percent per tile.
- **Art.** None.
- **Effort.** S. Risk: pattern playback is timed on the phone, so it is only fair if the server does not time the display.

### 9. Spice Route
- **Pitch.** Buy low and sell high as the price of six goods moves each round.
- **Genre.** Negotiation and economy.
- **Players, length.** 3 to 6; 12 minutes.
- **Phone.** A market table; tap buy or sell; offer a trade to a named player.
- **Shape.** A.
- **Ranking.** Final wealth in play coins, best first.
- **Pass-the-phone.** Possible but slow.
- **Bots.** Easy random; medium buy-below-average; hard tracks cycles.
- **Art.** Six small goods icons (low).
- **Effort.** L. Risk: trade UI on a 360 px screen.

### 10. Tug of Words
- **Pitch.** Two teams race to name more things in a category.
- **Genre.** Team versus team.
- **Players, length.** 4 to 8; 8 minutes.
- **Phone.** Type an answer; the team total pulls a rope on screen.
- **Shape.** B. Needs the teams field (platform item 1).
- **Ranking.** Team result; players in a team share a group.
- **Pass-the-phone.** Teams alternate.
- **Bots.** Fill a team with words from a list.
- **Art.** None.
- **Effort.** M.

### 11. Last Light
- **Pitch.** A shared campfire is dying; spend your wood and your turns together to last ten nights.
- **Genre.** Tower and survival.
- **Players, length.** 2 to 6; 10 minutes.
- **Phone.** Pick one action card per night.
- **Shape.** D (or B with an individual score for wood gathered).
- **Ranking.** `series: false`; optional "most wood contributed".
- **Pass-the-phone.** Yes.
- **Bots.** They follow a safe policy.
- **Art.** Low (fire stages).
- **Effort.** M.

### 12. Vault Break
- **Pitch.** Each phone sees one clue to a combination lock; talk to open the vault.
- **Genre.** Escape room.
- **Players, length.** 2 to 5; 10 minutes.
- **Phone.** Read your clue; enter the code.
- **Shape.** D with private views.
- **Ranking.** `series: false`.
- **Pass-the-phone.** Players read their clue in turn, then talk.
- **Bots.** Not needed.
- **Art.** Low.
- **Effort.** M.

### 13. Cipher Table
- **Pitch.** A logic puzzle (who sits where) split into clues held by different people.
- **Genre.** Deduction puzzle solved together.
- **Players, length.** 3 to 6; 8 minutes.
- **Phone.** See your clues; place names in the answer grid.
- **Shape.** D.
- **Ranking.** `series: false`.
- **Pass-the-phone.** Yes.
- **Bots.** Not needed.
- **Art.** None.
- **Effort.** M. Risk: puzzle generation must always have one solution.

### 14. Pond Skip
- **Pitch.** Skip a stone across the pond; same wind for everybody.
- **Genre.** Physics-lite (aim and release).
- **Players, length.** 1 to 8; 1 minute.
- **Phone.** Drag back, release.
- **Shape.** C.
- **Ranking.** Skips and distance.
- **Pass-the-phone.** Time trial on the same seed.
- **Bots.** Noise on the angle at three levels.
- **Art.** Low, can be drawn with canvas.
- **Effort.** M.

### 15. Odd Tile Hunt
- **Pitch.** Find the tile with the slightly different shade, as many times as you can in 60 seconds.
- **Genre.** Reflex and visual search.
- **Players, length.** 1 to 8; 1 minute.
- **Phone.** Tap a tile.
- **Shape.** C.
- **Ranking.** Count of correct taps, with a penalty for misses.
- **Pass-the-phone.** Time trial.
- **Bots.** Reaction delay and miss rates.
- **Art.** None.
- **Effort.** S.

### 16. Tile Tailor
- **Pitch.** Fit the falling pieces into the shape before time runs out.
- **Genre.** Spatial puzzle race.
- **Players, length.** 1 to 8; 1 minute.
- **Phone.** Tap to rotate, tap to place.
- **Shape.** C.
- **Ranking.** Pieces placed.
- **Pass-the-phone.** Time trial.
- **Bots.** Greedy placement with delays.
- **Art.** None.
- **Effort.** M.

### 17. Pocket Deck
- **Pitch.** Start with ten weak cards, buy better ones, and score points in eight turns.
- **Genre.** Deckbuilding-lite.
- **Players, length.** 2 to 4; 12 minutes.
- **Phone.** Play cards, buy from a shared row.
- **Shape.** A.
- **Ranking.** Points.
- **Pass-the-phone.** Yes.
- **Bots.** Rule-based buying.
- **Art.** Medium (card faces), or text cards with emoji.
- **Effort.** L. Risk: balance and card text.

### 18. Mimic Monster
- **Pitch.** The host plays a monster that hides among the players' pieces.
- **Genre.** Asymmetric roles.
- **Players, length.** 3 to 7; 10 minutes.
- **Phone.** The host sees everything; others see a map.
- **Shape.** E (needs a host seat, see platform item 5).
- **Ranking.** Survivors; the host is outside the ranking.
- **Pass-the-phone.** Not natural.
- **Bots.** The monster can be a bot.
- **Art.** Low.
- **Effort.** L.

### 19. Pocket Orchestra
- **Pitch.** Tap on the beat as notes slide into the line.
- **Genre.** Rhythm.
- **Players, length.** 1 to 8; 1 minute.
- **Phone.** Tap.
- **Shape.** C.
- **Ranking.** Accuracy score.
- **Pass-the-phone.** Time trial.
- **Bots.** Timing noise.
- **Art.** None.
- **Effort.** M. Risk: overlaps Pennant Dash.

### 20. Blink Count
- **Pitch.** Shapes flash on screen; count how many were stars.
- **Genre.** Memory and reflex.
- **Players, length.** 2 to 8; 3 minutes.
- **Phone.** Number pad.
- **Shape.** B (or C).
- **Ranking.** Closeness.
- **Pass-the-phone.** Each plays the same flash in turn.
- **Bots.** Error that grows with speed.
- **Art.** None.
- **Effort.** S.

### 21. Rumour Mill
- **Pitch.** Trade secrets with one neighbour a turn; the secret you hold at the end is your score, and lying is allowed.
- **Genre.** Negotiation and bluffing.
- **Players, length.** 4 to 8; 10 minutes.
- **Phone.** Choose a neighbour, choose a card to give.
- **Shape.** A with private views.
- **Ranking.** Cards held that match your goal.
- **Pass-the-phone.** Possible.
- **Bots.** Simple rules.
- **Art.** None.
- **Effort.** M. Risk: it is close to Secret Missions; check before building.

### 22. Reef Builder
- **Pitch.** Everyone builds a reef from the same tiles; the room votes.
- **Genre.** Drawing and building.
- **Players, length.** 2 to 8; 8 minutes.
- **Phone.** Drag tiles onto a board.
- **Shape.** B.
- **Ranking.** Votes.
- **Pass-the-phone.** Yes.
- **Bots.** Random layouts.
- **Art.** Medium (tile set), or emoji.
- **Effort.** M.

### 23. Slow Seeds (ruled out)
Garden grows while the app is closed; check in once a day. E: needs push, accounts and a database. We expect to rule it out.

### 24. Shout Out (ruled out)
Hum or say the word and others guess. E: needs the microphone and audio streaming. We expect to rule it out.
