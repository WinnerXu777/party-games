# Second game review, 24 December 2026

A second look at every game except the 3D Manor, after round nine went live (commit `b61402a`), held to a higher bar: not "is it broken" but "would a group choose it over a popular party game, and ask for another round". Public games and platforms were studied for comparison; each borrowed idea has a link. Classic games keep their rules here: only screens, sound, computer players and optional host settings change.

This document only suggests. No game was changed. The first review is [`1224review.md`](1224review.md).

**Contents:** 1 The verdict · 2 Did round nine work · 3 Fix first · 4 What popular party games do better · 5 The room experience · 6 Home page and lobby · 7 Bump Island · 8 Putt Garden · 9 Boomhill, Breeze and the races · 10 Every other game · 11 Words and questions running out · 12 Decisions and work packages · 13 What was checked and what was not

---

## 1. The verdict

Round nine made the games look and move much better. Putt Garden, Bullseye Breeze, Ridge Leap and Boomhill now have real places in them, and the animals tie everything together.

What now separates the site from a popular party game is mostly **between** the games: getting in, knowing who you are waiting for, the ending, and playing again. Ten changes matter most.

| # | Change | Why | Where |
|---|---|---|---|
| 1 | Count the server's request limit per player, not per address | Eight people on one Wi-Fi hit "Too many requests" after 42 seconds in a test | 3.1 |
| 2 | Make every main button visible at a real phone browser's height | On a 664-pixel-high screen, the next button is off screen or under the room bar in about half of the games | 3.2 |
| 3 | Fix Hold'em with 4 to 6 players: the seats cover the shared cards | About a third of the first and last card is hidden | 3.3 |
| 4 | Show who the room is waiting for, with faces, in every game | Most games that play all at once say nothing | 5.1 |
| 5 | One shared ending: podium, awards, "Play again" in one tap | Rooms offer only "Back to the lobby" and "Leave" | 5.2 |
| 6 | Put the game list first in the lobby | It sits under about 50 tick boxes; the lobby page is 6,864 pixels long | 6.1 |
| 7 | Everybody putts at once in Putt Garden rooms | 105 strokes a game are taken one at a time | 8.1 |
| 8 | Stop computers ganging up on the first two players in Bump Island | On the round floe, players 1 and 2 won 4% and 3% of games | 7.1 |
| 9 | Give players who are out something to do | In Boomhill with four players, someone is out by the third shot | 7.3, 9.1 |
| 10 | Remember which questions a phone has seen | A second Blind Auction repeats a lot 86% of the time | 11 |

---

## 2. Did round nine work?

Measured again with the same kind of test as the first review.

| Item | Then | Now | Verdict |
|---|---|---|---|
| Bump Island, how far a Big push moves a character standing 20 units away | barely moved it | 102 units, more than the floe's radius | Works. The bounce is real |
| Bump Island, no winner with Hard computers | 100% at 2 and 4 players | 3% and 5% | Works |
| Bump Island, no winner with Medium computers | 16 to 32% in the tuning tests | 24% with 2 players, 18% with 4 | Still too high, see 7.1 |
| Putt Garden | variations in one rectangle | nine different outlines, average 1.6 to 4.6 strokes for Medium | Works well |
| Options hidden behind Start | 18 games | in a sheet with a one-line summary | Works |
| Ballpark slider | gave the answer away | starts at one end | Works |
| Endings | plain lists | podiums in Putt Garden, Breeze, Boomhill, Know It All, Dune Derby and the races; plain lists in most others | Half done, see 5.2 |
| Room bar over the bottom buttons | covered them | pinned bars are clear of it, but ordinary buttons still slide under it | Half done, see 3.2 |
| Hold'em cards | small | larger, and now covered by the side seats | Went backwards, see 3.3 |
| Tests | | 59 engines, 42 server, 12 music and 11 crew tests pass | Good |

---

## 3. Fix first

These are faults rather than ideas. They should go out before anything else.

### 3.1 The server refuses players at a full party
`server/server.js` lines 448 to 456 allow 120 requests a minute for each network address. Two things follow.

- **Everybody at a party shares one address.** Test: eight players in one local room, each making one move every 3 seconds. The first refusal came after 42 seconds, and 16 of 128 moves were refused. In Doodle Guess the drawer alone sends one request for every pen stroke.
- **The live site may be stricter still.** The code reads `req.socket.remoteAddress`. On Render that is reported to be [the load balancer's address, the same for every visitor](https://community.render.com/t/accessing-client-ips-in-a-node-express-app/36282). If so, all rooms on the site share the same 120. This was read from the code and that report. It was not tested on the live site, because the test would lock out real players.

**Fix:** once a player has a valid room token, count per token (the races already do this through `Arcade.known`), about 240 a minute. Keep a per-address limit only for making and joining rooms and for bad tokens, and raise it to about 60 a minute. For the address, use the forwarded header with care: [a visitor can fake the first entries](https://community.render.com/t/accessing-client-ips-in-a-node-express-app/36282), so log what Render really sends before trusting a position in it. When a move is refused, the page should retry it once after a second instead of losing it.
**Check:** a new test in `server/test-server.js` with 8 players on one address, one move a second each for a minute, and no refusals.

### 3.2 The next button is off the screen on a real phone browser
Our page checks use 390 × 844. That is the whole glass of an iPhone 14. Inside its browser the page gets about **390 × 664** (the size Playwright uses for that phone). At that height, in a room with four players, the main button is below the screen or under the room bar in:

| Moment | Games |
|---|---|
| **During your turn** | Twenty-One (all the wager buttons), Bank or Bust (roll and bank), Liar's Dice (bid), Spectrum Dial (the dial slider, lock and send clue), Ballpark (lock in), Blind Auction (seal bid), Once Upon a Chain (turn the page), Two Truths (submit), Fake News (file), Operation Redact (ready), Wager (lower bets), Hidden Fleet (placing ships), Pebble Pit (last pit) |
| **After a round** (next) | Twenty-One, Hold'em, Liar's Dice, Caption Clash, One Word Clue, Ballpark, Hot Take, Muse, Odd One Out, Operation Redact, Stop the Clock, Lantern Hunt, Wager, Blind Auction, Once Upon a Chain, Lonely Number, Scramble, Spectrum Dial, Know It All, Most Likely To |

![How eight games look at that height](docs/review-pictures/2-phone-height.jpg)

**Fix, in this order:**
1. **One pinned action row.** Add a shared class in `platform/ui.css` (`.pg-act`) that pins a page's main button to the bottom, above the room bar. Each game puts its one main button in it. The setup screens already do this well.
2. **Make the room bar smaller.** It takes about 60 pixels at the bottom of every game. Show one small pill at the top with the room code and who is being waited for. Put Skip and Leave behind a tap on it. "Skip" is a vote to end the whole game, yet today it is a white button right beside "Your turn", where it looks like "skip my turn". Call it "Vote to end this game".
3. **Shrink the scenery first.** At heights under 700 pixels: the Blind Hand sky from 160 to 90 pixels, the Spectrum radio's wooden case removed, Twenty-One's empty felt cut, score strips on one line.
4. **Test at 664 from now on.** The tool also needs a repair: it now gets stuck on the "New player" sheet, because it taps the "+ Add" tile. Add `H=664` to `tools/look-check.js` and make "main button not reachable without scrolling" a failure.

### 3.3 Hold'em: seats cover the shared cards
With 4, 5 or 6 players at 390 pixels wide, the left and right seats sit on top of the first and last shared card: 31% and 31% hidden with four players, 31% and 38% with five, 9% with six. At 360 pixels wide with six players it is 25%. At the showdown the corner that shows the card's value is exactly the hidden part.

![Hold'em showdown with four players](docs/review-pictures/2-holdem-4-players.jpg)

**Fix** (`games/holdem/index.html`): move the side seats up to one third of the table's height and keep a clear band across the middle for five cards. **Check:** no seat overlaps a card slot at 360, 390 and 430 pixels with 2 to 8 players.

### 3.4 Smaller faults

| Game | Fault | Fix |
|---|---|---|
| Ballpark Wager | Years are written "1,914" and "1,281" (`games/wager/index.html:585`) | No comma when the unit is a year |
| Liar's Dice | If another phone taps on before the count ends, the count stops with an error (`classList` of null, line 1065) and shows "Found 0". Happened at normal computer speed too | Stop the animation cleanly when the page redraws, and keep "Next Round" locked until the count is done |
| Bluff Cards | Four computers of the same level rarely finish: 22 of 30 Medium games were still going after 1,500 decisions | See 10.2 |
| Drop Line | Two Medium computers play the very same game every time: 23 moves, first player wins, 40 out of 40 | Pick at random between equally good columns |
| Hex Chain | The first computer wins 95% although a swap rule exists | Teach the computer to use the swap |
| One Word Clue | Computers give random words: "Horizon, Signal, Velvet" for *Spinach*. The score was 0 out of 13 | Add 6 real clues for each of the 300 words |
| Stop the Clock | Says "Pass the phone to Ann" in a room, where everyone has their own phone | "Your turn, Ann" |
| Spectrum Dial | The header shows the program's own names, such as "PSYCHICPEEK" | "Peek", "Clue", "Guess" |
| Operation Redact, Stop the Clock, Ultimate Grid, Hidden Fleet, Blind Auction | The room bar takes the game's capital letters and wide spacing, and wraps to two rows at the end | Fix letter case and spacing inside `#rs-bar` |
| Fence Line | With four players the names shrink to "…" | Two by two score chips |
| Bank or Bust | Four players show as three and one; "Ann (Yo…" | Two by two chips; drop "(you)" and outline your own chip |

---

## 4. What popular party games do better

| Studied | What it does well | What we should take |
|---|---|---|
| [Jackbox, design principles](https://www.builtinchicago.org/articles/jackbox-games-design-party-pack) | One task at a time, never several choices at once; few and simple ways of answering; laughter matters more than winning; the game talks to you like a host | One pinned button (3.2); split two-question screens (10.1); shared ending (5.2) |
| [Jackbox MegaPals](https://news.xbox.com/en-us/2026/10/02/the-science-behind-best-friendship-in-the-jackbox-party-pack-12/) | Awards for single players; a map of who gets on with whom | Awards (5.2); a "who thinks alike" picture in Hot Take and Most Likely To |
| [Jackbox audience](https://www.jackboxgames.com/how-audience-play-along-differs-in-each-jackbox-game) | People beyond the player limit can vote and give likes | Late guests watch, react and join the next game (5.4) |
| [Kahoot settings](https://support.kahoot.com/hc/articles/115016055107) | With autoplay on, results and leaderboard show for five seconds each, then the game moves on | Rounds that move on by themselves (5.3) |
| [Kahoot answer streaks](https://medium.com/inside-kahoot/experimenting-with-answer-streaks-to-help-make-learning-awesome-3b3357e42595) | The streak number motivated players more than its bonus points | Show a flame and the streak in Know It All and Ballpark, with no extra points |
| [Gartic Phone modes](https://medium.com/gartic/the-ultimate-gartic-phone-guide-all-modes-explained-805404f94948) | Many modes from the same few parts | Three modes for Telephone Doodle (10.1) |
| [Telestrations, analysis](https://mechanicsofmagic.com/2026/04/18/critical-play-competitive-analysis-130/) | The best moment is the shared reveal, not the score | The reveal should run on all phones together, one page at a time |
| [Wavelength app](https://apps.apple.com/us/app/id1512834505) | Everyone sees the dial move live; emoji reactions | Live dial and reactions (5.5, 10.1) |
| [Heads Up!](https://www.commonsensemedia.org/app-reviews/heads-up) | Phone on the forehead, tilt for right or pass, one-minute rounds | A forehead mode for Pass the Charades (10.1) |
| [Golf Battle](https://apps.apple.com/au/app/golf-battle/id1422866002) | Up to 6 players in real time, a Rush mode, over 120 holes in five places | Putt together (8.1), more holes (8.2) |
| [Golf With Your Friends, review](https://www.thesixthaxis.com/2020/05/26/golf-with-your-friends-review/) | Up to twelve play at once with a tight time limit per hole; odd modes. Criticised for courses where you cannot read the ground | Time limit; every slope and wall must be visible |
| [Knockout, tips](https://www.pockettactics.com/knockout-tips) and [guide](https://techwiser.com/knockout-beginner-guide/) | The closest thing to Bump Island: penguins, hidden aim and power, shrinking ice, ten seconds to choose | It supports keeping secret turns. Take the short timer (7.2) |
| [Fall Guys, interview](https://gamesradar.com/fall-guys-interview) | Not knowing what comes next; soft, physical-looking characters; they cut the player count because it was too chaotic | One surprise a round (7.2); keep the limit of 8 characters |
| [Trackmania](https://playday.one/2023/05/19/review-trackmania/) | Bronze, silver, gold and maker's medals on every track; a track of the day | Medals and a daily run for the races (9.3) |
| [WarioWare](https://www.gamesradar.com/warioware-inc-minigame-mania-rnailed-generations) | Five-second games, one-word instructions, speeds up as you survive | One-word instructions; a "party mix" series (6.3) |
| [Archery King, review](https://www.gamezebo.com/reviews/archery-king-review-shallow-shots/) | The reviewer found taking turns dull, and the mode with moving targets and both players shooting at once far more fun | A rush round in Breeze (9.2) |
| [Keeping eliminated players busy, essay](https://jackalope-mail.neocities.org/posts/2025-05-03-PlayerEliminationEssay) | A smaller role, a threat that stays, or a way back in | 7.3, 9.1, 10.2 |

---

## 5. The room experience

All of this lives in shared files, so each change improves about 50 games at once.

### 5.1 Who are we waiting for?
The room bar only knows this for games whose view has a `turn`. In the rest (Bump Island, Werewolf, Odd One Out, Lonely Number, Breeze, Blind Auction and others) it shows just the code. The engines already answer the question through `waitingOn(state)`; the server uses it for computers and does not pass it on.

- Server: add `waiting: [seats]` to the snapshot, **only as seat numbers**. Leave it out in phases where it would give away a secret (Werewolf at night, a saboteur choosing in Operation Redact). An engine can say so with `hideWaiting: true` for the phase.
- Room bar: a row of small animal faces. Grey with a pencil means still choosing; bright with a tick means done. Text: "Waiting for Comet and Pixel".
- After 15 seconds the waiting faces wobble. The host can tap one to nudge that phone, which buzzes once.

### 5.2 One shared ending, `platform/finish.js`
Today every game ends in its own way. Ultimate Grid, Hidden Fleet and Chronicle Line have a "play again" button that in a room only leads back to the lobby. Twenty-One, Bank or Bust, Hot Take and Two Truths list names without faces.

**One component, styled by each game's own colours, in four beats:**
1. **Third, second, first** (about 4 seconds). The animals hop onto blocks from the lowest place up, with a drum roll under it. First place cheers, last place sulks and is patted by its neighbour. The drawings already exist in `platform/crew.js` (`figure`, moods). One tap skips to the end.
2. **One award for each player**, so nobody leaves with nothing. Each engine may offer `awards(state) -> [{ seat, title, detail }]`. Examples: "Biggest bump: 5 characters in one push", "Bravest bluff", "Closest miss: 0.04 seconds". A game without awards shows places only. Do not invent filler awards.
3. **Buttons:** **Play again** (large), Another game, Leave. "Play again" keeps players and settings and starts at once when the host taps it. Guests get "I'm in", which shows the host who is ready.
4. **Save picture:** a 1080 × 1350 card with the podium, the awards and the game's name, drawn on the phone with the existing `platform/save-picture.js`.

In a series, the same screen shows the running total and "Next game".
**Server:** a `rematch` action that restarts the same game with the same options. Today `rematch` is only another name for "back to the lobby".

### 5.3 Rounds that move on by themselves
In several games only the first player may press "Next" (for example Know It All, Hot Take and Odd One Out: `p === 0`). If that person is talking or has put the phone down, everybody waits.

- After a reveal, a ring fills around the Next button for 8 seconds and then the round moves on. Anyone can tap "Wait" once to stop the ring. If everyone taps Next, it moves at once.
- The time starts when the reveal animation has ended, not when it begins.
- Leave it off for Werewolf's debate, Two Truths' questions, Hot Potato and passing one phone around.
- The server's existing `deadline` hook can carry this.

### 5.4 Arriving late
Today a guest who arrives during a game reads: "A game is already running in that room. Wait for it to finish, or ask your friend to make a new room."

Let them in as a **watcher**. They pick an animal, see the public view (`view(state, null)`, which every engine already answers), can send reactions, and are seated automatically in the next game. Allow 12 watchers. A watcher must never receive a player's view; add a test that checks this for every engine.

### 5.5 Reactions
Six animal stickers behind a small button: laugh, wow, clap, "no way", sweat, heart. The sender's own animal pops up for 1.5 seconds with that face. At most one a second per player, no text, and a switch in the settings. Hide them while a player is writing or looking at a secret. They are also the main thing watchers and eliminated players can do.

### 5.6 Sound
Caleb likes the sounds, so the tunes stay as they are. Three additions, effects only:
- A short drum roll and a hit for the shared podium.
- The guest phones have no music, so give each phone a soft tick when it becomes that player's turn, with a short buzz.
- Two seconds of near silence before the largest reveals: the last lot, the showdown, the werewolf vote. `PGMusic.duck` already does this.

---

## 6. Home page and lobby

### 6.1 The lobby
The page is **6,864 pixels** long with four players in it. "Play a series" stands above "Pick a game" with around 50 ticked boxes, so a host who only wants to choose a game scrolls past all of them, and past every game to reach Start.

New order for `lobby/index.html`:
1. Code, **QR code** and "Share invite" in one row. The QR code is drawn on the phone with a small local script; do not send the room link to an outside service.
2. People, as a row of faces with a "+ computer" face at the end. The difficulty menu opens from that face.
3. **Two large tabs: "One game" and "Series".** One game is open first.
4. Games as picture tiles, only those that fit the number of people, with the rest under "Needs more people".
5. A Start button pinned to the bottom with the chosen game and a one-line summary of its options, as on the setup screens.

In the Series tab, replace the boxes with four ready mixes, and keep "choose games myself" as a last option: **Quick laughs**, **Brains**, **Action**, **Surprise us**.

### 6.2 The home page
Sixty-two games in one list, 8,338 pixels long, in no visible order. The first one a newcomer sees is Dune Derby.

- **Top:** "Make a room" and "Join with a code" side by side. Joining now needs a second page.
- **Then one question:** the existing "People at the table" filter, plus a second row: Laugh · Think · Move fast · Bluff · Draw · Cards and boards.
- **Shelves that slide sideways:** Start here (6 best games), Five minutes, On one phone, Big groups, Just two, On my own.
- **On each tile:** people, **minutes**, and a small sign for "own phones" or "one phone". Add `minutes`, `mood` and `start` to `tools/scaffold-games.js`.
- **Remember** the last four games played on this phone and show them first.

Suggested "Start here": Bump Island, Putt Garden, Caption Clash, Know It All, Telephone Doodle, Liar's Dice.

The plain coloured tiles still need their cover pictures. Ten of 201 pictures have been delivered on `ag/round-eight`, and that work owns `assets/`.

### 6.3 Trying before playing
The races, Bump Island, Boomhill, Breeze and Putt Garden explain themselves in text. Replace that with a **ten-second try** in the lobby or while others get ready: your own animal, one obstacle, no score. The button reads "Ready". Circuit Out's small practice board shows how well this works.
Every action screen then opens with **one word**: "Push!", "Dodge!", "Breathe!", "Tap!".

### 6.4 The player picker
- Four faces, then "Add" alone on a second row, then a row with minus and plus doing the same job. Remove the "Add" tile when plus and minus are shown. That saves about 60 pixels on most setup screens.
- Offer the faces saved on this phone as a row to tap, so a family sets up once.
- Add a dice button that gives a random animal and a funny name.

### 6.5 Rooms are missing the games' options
28 of the 57 room games show **no options in the lobby**, although 26 of them have settings in their engine (all except Dune Derby and Ultimate Grid). So a group in a room cannot choose a short game. The lobby already draws whatever `roomOptions` lists in `tools/scaffold-games.js`; in most cases only the lists are missing. Check each value against the engine first: some accept only certain numbers (Crazy Eights Plus takes 50, 100, 150 or 200), so a one-round game needs a small engine change too.

| Game | Options to add (default first) |
|---|---|
| Hold'em Night | Length: 10 hands, 20 hands, until one is left |
| Twenty-One | Rounds: 5, 10 |
| Liar's Dice | Dice: 5, 3 (quick). Ones are wild: on, off |
| Crazy Eights Plus | Points: 50, one round, 100. House cards: on, off |
| Word Grid Spies | Word pack |
| Pass the Charades | Turn: 60, 45, 90 seconds. Rounds: 2, 1, 3 |
| Telephone Doodle | Drawing time. Mode, once 10.1 is built |
| Caption Clash | Points: 5, 3 (quick). Prompt packs |
| Spectrum Dial | Teams or all together. Points: 10, 5 (quick) |
| One Word Clue, Hot Take Meter, Most Likely To, Ballpark Wager, Fake News Bureau | Rounds: normal, quick. Packs where they exist |
| Putt Garden | Holes: 9, 3 (quick), 6 |
| Deep Sea Greed | Dives: normal, quick |
| Hidden Fleet | Salvo rule: off, on |
| Hot Potato Prompts | Rounds, dares on or off |
| Make 24 Race, Thorn & Bloom | Wins needed |
| Hex Chain | Board size |
| Operation Redact, Two Truths & a Fib, Pebble Pit, Bluff Cards, Werewolf Night | The switch their setup sheet already has |

Every game should offer a **quick** choice of about 5 to 10 minutes, and the lobby should say so on the button.

---

## 7. Bump Island

### 7.1 Computers gang up on the first two players
All Medium computers aim at the nearest rival. At the start several rivals are equally near, and the code always takes the first one in the list (`nearestRival`, `games/bumpisland/engine.js:148`). In a room, the host is the first in the list.

Wins by seat, four Medium computers, 200 games on each island before and 120 after:

| Island | Now | Nearest rival picked at random when equally near |
|---|---|---|
| Round | 4 / 3 / 45 / 48% | 28 / 26 / 21 / 26% |
| Pinball | 0 / 0 / 44 / 56%, games last 2.0 rounds, half are shared wins | 28 / 21 / 22 / 30%, 3.8 rounds, 20% shared |
| Long | 23 / 25 / 20 / 33% | 29 / 23 / 25 / 24% |

**Do this first.** Treat distances within 1 unit as equal and choose with the engine's `rng`. Pinball with 20% shared wins needs one more change: when the last characters fall in the same round within a tenth of a second, play one sudden-death push on a small floe. With 2 Medium players 27 of 120 games were still shared, so it helps there too.

### 7.2 More to decide, still one drag
- **Ten seconds to choose**, shown as a shrinking ring, in rooms only. The ice cracks louder in the last three.
- **One surprise each round**, shown before anyone chooses, so it is planned for and not random punishment. Start with four: a **fish** in the middle (whoever touches it gets a stronger push next round); a **snow pile** that stops one character; a **crack** that breaks off one named side at the end of the round; a **seal** that slides across along a drawn line and bumps whoever it meets.
- **Two more islands:** a **ring** with a hole in the middle, and **twin floes** joined by a narrow bridge that sinks in round three.
- Character types stay out. Four surprises give the same variety without rules to learn.

### 7.3 Nobody just watches
A player who is out sits on a small iceberg at the edge and throws **one snowball a round**. They secretly choose one of 8 places on the rim. It rolls straight across and nudges the first character it meets with the force of a Gentle push. They cannot win, but they can decide who does. Off by default in "Classic" mode, on in all others.

### 7.4 Seeing the good moments
- **Replay the best hit** at the end in slow motion: the push that knocked out the most, with the players' names.
- The final screen has a large empty gap between title and list. Fill it with the shared podium (5.2), standing on the last piece of ice.
- During choosing, the screen uses three lines of text. Keep "Drag to aim" for the first round only.
- At the reveal, the arrows appear together. Let them pop up one by one over 0.6 seconds, weakest first, so the table has time to say "oh no".

**Files:** `games/bumpisland/`, `tools/bump-ui.js`. **Check:** wins by seat between 18 and 32% with four equal computers, shared wins under 10%, and the same result on every phone.

---

## 8. Putt Garden

The new holes are the largest improvement of round nine. What holds the game back now is waiting.

### 8.1 Putt at the same time (decision 1)
Four Medium computers need 105 strokes for nine holes, 168 when they play Easy. Only one ball moves at a time. If a person takes 5 seconds to aim, and the ball rolls for about 1.5, that is **about 11 minutes, three quarters of it watching** (about 17 at the Easy computers' stroke count).

The balls do not touch each other, so there is nothing to wait for. In rooms:
- Everyone aims and putts when ready, on their own phone. Other balls are seen as small animal balls, a little see-through.
- 60 seconds per hole. At 10 seconds the flag blinks. A ball still rolling at zero counts; otherwise the hole scores as one more than the strokes taken, up to 8.
- First in the hole gets to blow a horn. When all are in, the hole ends with everyone's path drawn at once in their colour. This is the moment that will make people laugh.
- Passing one phone stays as it is, turn by turn.

**Engine:** strokes no longer need `turn`; keep one state per player and hole, and let the hole end when all are done. `waitingOn` returns everyone still playing. Replays and scores stay on the server.

### 8.2 Eighteen holes in two gardens
Nine more holes in a **second place**, "Night Fair": dark blue grass, paper lanterns, light strings along the walls, a Ferris wheel in the distance. Order all holes from easy to hard, and make every slope readable at a glance: ground you cannot read is what [a reviewer disliked](https://www.thesixthaxis.com/2020/05/26/golf-with-your-friends-review/) in a similar game. New parts, each used in at least two holes:

| Part | How it works | Hole |
|---|---|---|
| **Pipe** | In here, out there, always the same way and speed | "Teapot": in at the spout, out at the lid |
| **Drawbridge** | Up and down in steps with each stroke, as the windmill already does | "Castle Moat" |
| **Ice patch** | One fifth of the normal grip | "Frozen Fountain" |
| **Bumper drums** | Ring in a scale as you hit them | "Drum Parade" |
| **Two cups** | The near one scores one stroke more | "Easy Way, Hard Way" |
| **Loop ramp** | Needs at least 60% power, else the ball rolls back | "Roller Coaster" |

### 8.3 The screen
- On hole 1 the ball is out of view when your turn starts; the picture shows only the flag. Begin with a one-second flight from the flag to the ball and stop with the ball in the lower third.
- The course fills about 60% of the screen, with an empty strip below. Let it run to the edges and lay the names over it.
- With four players the fourth name is cut off. Show faces with a number, no names.
- After a hole in one, slow the last half second and shake the flag. Hard computers score one on hole 1 every time, so it should feel common and happy, not rare.
- **Awards for the ending:** longest putt, most bounces, wettest ball.

**Files:** `games/minigolf/` only. **Check:** the solver finds every hole in 2 to 5 strokes, no ball leaves a course, no cup within 6 units of a wall.

---

## 9. Boomhill, Breeze and the races

### 9.1 Boomhill: games are over before they start
| Computers | Players | Turns in a game | First player out at turn |
|---|---|---|---|
| Medium | 2 | 4 | 4 |
| Medium | 4 | 9 | **3** |
| Hard | 4 | 7 | 3 |

With four players someone is usually out **before the fourth player has fired**. All the good things of round nine (driving, crates, five landscapes) go unseen.

- **More health.** Tested: 160 instead of 100 gives 16 turns and the first player out at turn 6 with Medium. With Hard someone is still out at turn 3, so also give computers a wobble in their first two shots.
- **In Turns mode, nobody is out before everyone has fired once:** a tank cannot drop below 1 health in the first round.
- **When you are out,** you fly a small balloon and once a round drop a crate at a place you choose. A crate helps whoever reaches it, so friends and grudges come into play.
- **Suggest "Volley" in rooms.** The mode where everyone aims in secret and fires together already exists, but the lobby starts on "Turns". With 4 or more players make Volley the default: nobody waits, and everyone has fired before anyone is out.
- **A closer camera.** Tanks are about 32 pixels wide on a phone. Zoom to the shooter while aiming, follow the shell, and hold for half a second on the hit.
- **Remember the last shot:** a faint dotted line of your own previous shot. This turns guessing into learning.
- **Two new weapons that change the place, not only the health:** a **dirt bomb** that builds a hill, and a **magnet** that pulls all tanks five steps toward it.

**Files:** `games/boomhill/`, `tools/boom-ui.js`.

### 9.2 Bullseye Breeze
The new aiming is good and clear. The bow, the target and the breathing all fit on one screen.
- **Round 4 becomes a rush round:** 15 seconds, moving targets (ducks on a rail, balloons), as many arrows as you like. This is the mode [a reviewer enjoyed most](https://www.gamezebo.com/reviews/archery-king-review-shallow-shots/) in a similar game.
- At the reveal the target shows small coloured rings, and arrows close together are hard to tell apart. Put each player's animal face at the edge of the target with a thin line to the arrow.
- Follow the last arrow in slow motion into the target. One arrow, not all.
- "Bold ×1.5" does not say what is risky about it. Write "Bold: ×1.5, shakier".

### 9.3 The five races
All five ran for 26 seconds with a Medium computer driving, with no errors, and each now has its own look. What is missing is a reason to run again.

- **Medals.** Bronze, silver and gold for each place and length. Set them from the computer results (Easy, Medium and Hard medians), then a fourth "maker's medal" from the best Hard run in 200. Show how far the next medal is: "0.8 seconds to silver".
- **Run of the day.** One seed from the date, the same for everyone, best of three. Kept on the phone. No accounts.
- **Instant restart** when playing alone: one tap, under half a second, no countdown the second time.
- **See the others.** In rooms draw rivals as see-through animals on the same course, as Skidway already does with its ghost. Glowpath, Brolly Dash and Ridge Leap can place them by distance from the race progress messages that already arrive.

| Race | One change of its own |
|---|---|
| Skidway | The car points up a wide empty road. Look further ahead in the direction of travel, and draw the next bend as an arrow at the edge. The first "left is right" flip comes after 7 to 12 seconds; hold it back until lap 2 for a first game |
| Glowpath | The runner's cape hides the lane in front. Lower the camera's subject by 15% and make the cape shorter |
| Brolly Dash | The runner fills a tenth of the screen and the sky most of it. Bring the camera one third closer, and let roofs change height so that there is something to do on the ground |
| Ridge Leap | The best feel of the five. Add a second path above, reached only by a perfect jump, with the best stars |
| Pennant Dash | The runner stands still in the middle. Let rivals run in the lanes beside you and let the crowd clap on the beat once you have eight in a row |

---

## 10. Every other game

Only what is new since the first review. "Ending" means the shared one in 5.2; "button" means the pinned row in 3.2. Both apply everywhere and are not repeated.

### 10.1 Talk, write, draw and quiz games

| Game | Suggestion |
|---|---|
| **Caption Clash** | Reveal the captions one at a time on all phones, two seconds each, then all together for judging. Add "everyone votes" as a host option, so nobody sits out as judge. Final round counts double |
| **Telephone Doodle** | Three modes made from existing parts: **Normal**, **Secret** (you cannot see your own lines while drawing), **Copycat** (see a drawing for 5 seconds, then draw it from memory). At the reveal the first player turns every page of every book; let each book's owner turn theirs. Each book can be saved as a picture |
| **Doodle Guess** | Send a stroke in pieces while it is being drawn, so guessers see the line grow. Combine pieces into at most four messages a second. Needs 3.1 first |
| **Spectrum Dial** | Show the team's dial move live on every phone. Add a pointer for each teammate and set the needle at their middle. Open the shutter slowly, from the far end toward the target |
| **Hot Take** | Two questions on one screen. Ask the stance first, then the guess about the room, each as three full-width buttons. In the end show **who thinks alike**: lines between faces, thicker for more agreement |
| **Most Likely To** | The page prints the number of votes and "+1 pt" under each picture while it still says "Counting the votes…" (`games/likely/index.html`, reveal screen). Show them after the count. Same "who voted for whom" picture at the end |
| **Know It All** | A flame with the number of right answers in a row. The next button hides under the scores; show only your own change ("+790, now 2nd") and leave the table for every third question |
| **Ballpark** | The reveal marks guesses with letters A, B, C and P. Use the animal faces. Let the true value slide in from the far end, past the guesses |
| **Ballpark Wager** | Same fix as 3.4 for years. Merge guess rows for more than five players, so that all bets fit |
| **Fake News** | Every story has the same grey dot picture. Draw one simple picture for each of the categories. The stamp reveal is excellent; keep it |
| **Two Truths** | Scratch strips are great. In a room let the storyteller scratch, with every phone showing the foil come off live |
| **Once Upon a Chain** | Lines are read alone and in silence. At the end, show the tale one line at a time with the writer's animal beside it |
| **One Word Clue** | Real clues for the computers (3.4). Cancelled clues should fly into each other and burst; at present they are only crossed out |
| **Odd One Out** | A full game to 10 points took 145 steps, 36 for each player. Offer 5 or 10 points in the lobby and start with 5 |
| **Werewolf Night** | Fallen players may send one word from a fixed list to the living each night ("doubt", "trust", "left", "right"). Everyone gets something to tap at night, so that sounds do not give away who has a role |
| **Operation Redact** | Turn mission cards over one by one on all phones, with a pause before the last |
| **Word Grid Spies** | Keep a list of past clues and what was guessed, for both teams. Optional timer of 90 seconds |
| **Pass the Charades** | **Forehead mode:** hold the phone to your forehead, tilt down for right, up to skip. iPhones ask for permission, so request it on the start tap and keep the buttons as a fallback. The word must be readable from 3 metres |
| **Muse** | You see one and a third of your six pictures. Show all six in two rows of three, tap to enlarge, tap again to play. The see-through "Vote for this one" button covers the pictures; pin it |
| **Scramble** | Show found words on the letters themselves as a path; end the reveal with the best word nobody found |
| **Lonely Number** | The reveal has a big empty space. Drop each player's animal onto its number one after the other, and let equal ones bump each other off |
| **Hot Potato Prompts** | Good as it is. After the bang, show how long the holder had it |
| **Stop the Clock** | In rooms let everybody press at the same time and reveal together. Four players taking turns wait three quarters of the game |
| **Beat Echo, Echo Chamber** | No tune, as decided. When a player is out, let them tap along silently and score "still got it" for a perfect row |
| **Quick Draw Duel** | One phone on the table only. Fine as it is; add a best-of-five option |

### 10.2 Cards, dice and boards (rules unchanged)

| Game | Suggestion |
|---|---|
| **Hold'em Night** | 3.3 first. A 4-player game takes about 370 decisions, 93 each. The engine has a hand limit and rising blinds, but a room cannot choose them (6.5). Offer "10 hands", "20 hands" and "until one is left", and start with 10 |
| **Twenty-One** | In a room the wager buttons are off screen at the start of every round. The last bet is already remembered, so show it as chips on the felt with one large "Same bet" button in the pinned row |
| **Bluff Cards** | Computers must bluff and call less evenly. A lower calling rate alone is not enough: at 0.15 instead of 0.6, 3 of 30 games were still open after 1,500 decisions. Give each computer its own habits when the game starts, and add a host option "stop after 15 minutes, fewest cards wins" |
| **Liar's Dice** | The bid starts at 1 × 2 even when that is not allowed. Start at the lowest legal bid. A game is 302 decisions with four players; the engine can start with fewer dice, but a room cannot choose it (6.5). Offer 3 dice for a short game |
| **Crazy Eights** | One game took up to 616 decisions because of the 100-point target, which a room cannot change (6.5). Offer one round, 50 or 100 points and start with 50 |
| **Thorn & Bloom** | Beautiful. While bidding, the table is half hidden; place the bid controls below the table |
| **Blind Hand** | You must see your teammates' cards, but they are below the screen. Put them directly under a smaller sky, with your own cards at the bottom |
| **Bank or Bust** | Show the chance of a bust before each roll as a small dial. The vault ending is one of the best on the site |
| **Dune Derby** | Pieces are small on a phone. Zoom to the camel that moves, then back |
| **Deep Sea** | Name labels when divers share a spot. The air gauge should pulse and the light go red below 5 |
| **Lantern Hunt** | Labels are cut at the map's edge, and the text list repeats the map. Fold the list away. A game is long at 29 decisions each; offer a short game in the lobby |
| **Claimstake** | The most improved board. Show how many points a tap would bring before confirming |
| **Hidden Fleet** | At 664 pixels, 56 squares are covered while placing ships. "Auto-Place" exists; run it at the start, so that players only move the ships they want to move |
| **Fence Line** | Slightly tilted lines are hard to tap. Widen the tap area to 44 pixels and show the line before letting go |
| **Drop Line, Hex Chain, Gomoku, Pebble Pit, Ultimate Grid** | Add "best of three, the loser starts". It softens the first player's advantage without touching the rules (Pebble Pit: first player 73%) |
| **Chronicle Line** | The last screen should show the whole line of dates as a poster to save |
| **Midnight Manor** | Unchanged and still the richest game. Add "waiting for" faces while others search |

### 10.3 Solo and one-phone games

| Game | Suggestion |
|---|---|
| **Calculate 24, Circuit Out, Word Ladder** | One shared daily puzzle for each, a row of the last seven days, and a result picture without the solution. Word Ladder already has a daily; copy it |
| **Laser Tag Maze, Paintball Peek, Torchkeep, Ghost Gallery** | They play against computers only and do not appear in the lobby. They are the weakest for a party. Keep them in "On my own" and spend no further work now |
| **Streetpin** | Still loads its map from an outside address and fails when that is blocked. Keep a local copy of the map script |

---

## 11. Words and questions running out

Nothing remembers what a group has already seen. Chance that the **second** game of an evening repeats something:

| Game | Items | Used per game | Chance of a repeat | Aim for |
|---|---|---|---|---|
| Blind Auction | 40 lots | 8 | 86% | 120 |
| Spectrum Dial | 150 | about 12 | 65% | 300 |
| Most Likely To | 120 | 10 | 60% | 240 |
| Hot Take | 100 | 8 | 50% | 200 |
| Wager | 99 | 7 | 41% | 200 |
| Know It All | 200 | 10 | 41% | 500 |
| Scramble | 20 racks | 3 | 40% | 100 |
| Fake News | 84 | 6 | 37% | 150 |
| Ballpark | 60 | 5 | 36% | 150 |
| Chronicle Line | 80 events | about 20 | almost certain | 250 |

1. **`platform/seen.js`:** keeps the numbers of used items on the phone for each game. At the start of a game the page passes them as `options.avoid`, and the engine draws from the rest. When fewer than one game's worth remain, start over. In rooms the host's phone supplies the list; the server must check it is a list of small numbers, at most 1,000 long.
2. **More items.** Each new fact needs a second source before it goes in. Keep the house style: no brands as jokes, nothing about real private people.
3. **Player-made packs** for Most Likely To, Hot Take and Caption Clash: write 5 to 20 of your own before the game, kept on the phone. Inside jokes are what groups enjoy most.

---

## 12. Decisions and work packages

### 12.1 Only Caleb can decide

1. **Putt Garden in rooms: does everyone putt at the same time?** Recommended: yes. It cuts most of the waiting, but you no longer all watch one ball. Passing one phone stays turn by turn.
2. **Should the games themselves be in Chinese?** The home page and lobby offer 中文. Inside, most games stay in English while the player names turn Chinese, which looks half finished. Only a few (Gomoku, Muse, Odd One Out, and the bilingual Midnight Manor, Know It All and Doodle Guess) really support it. Recommended: yes, the screens of all room games first, and words and questions later. It is about as much work as one large package.
3. **A big shared screen (television or laptop) as in Jackbox?** Recommended: not now. It is the largest possible step and would touch every game. The changes in section 5 bring most of the benefit on phones alone.

Everything else can go ahead.

### 12.2 Packages

| Package | Contents | Files it owns | Difficulty |
|---|---|---|---|
| **1. Rooms and endings** | 3.1, room bar from 3.2, all of 5. Builds `platform/finish.js` and shows it in two games as an example (Lonely Number, Bank or Bust) | `server/`, `platform/room-shell.js`, `platform/transport.js`, `platform/ui.css`, new `platform/finish.js`, `platform/seen.js`; `platform/save-picture.js`; `tools/look-check.js`; `docs/game-contract.md`; the two example games | **Demanding** (Opus) |
| **2. Lobby and home** | All of 6, including the lobby options for every game (6.5) | `lobby/`, `index.html`, `platform/crew.js` (picker only), `tools/scaffold-games.js`, `games.json` | Medium (Sonnet, higher effort) |
| **3. Bump Island and Boomhill** | 7 and 9.1 | `games/bumpisland/`, `games/boomhill/`, their page tests | **Demanding** (Opus) |
| **4. Putt Garden** | 8.2 and 8.3 at once; 8.1 after decision 1 | `games/minigolf/` | **Demanding** (Opus) |
| **5. Races and Breeze** | 9.2 and 9.3 | `games/skidway/`, `glowpath/`, `brolly/`, `ridgeleap/`, `pennant/`, `breeze/`, their page tests, `platform/arcade-client.js` | **Demanding** (Opus) |
| **6. Talk and quiz games** | 10.1 with their faults from 3.4, pinned buttons, endings, awards | The game folders in table 10.1 except the two examples | Medium (Sonnet; Opus for Telephone Doodle, Doodle Guess and Spectrum Dial) |
| **7. Cards and boards** | 3.3, 10.2 and 10.3 with their faults from 3.4, pinned buttons, endings, awards | The game folders in tables 10.2 and 10.3 except the two examples | Medium (Sonnet; Opus for the computer players of Bluff Cards and Hex Chain) |
| **8. More words and questions** | 11, point 2; the clues for One Word Clue | `games/*/content/` only | Easy (Sonnet, low effort), but every fact is checked |
| **9. Chinese screens** | Only if decision 2 is yes | `platform/lang.js`, then each game's page | Easy but long (Sonnet) |

### 12.3 Order

- **Today, as a small first release:** the request limit (3.1), Hold'em (3.3), the Bump Island tie-break (7.1) and the years in Ballpark Wager (3.4). They are small, tested faults, and they are taken out of packages 1, 7, 3 and 6.
- **First wave, side by side:** 1, 2, 3, 4, 5 and 8. Their files do not overlap.
- **Second wave:** 6 and 7, once package 1 is merged, because every game connects to the new ending and button row. Packages 3, 4 and 5 connect their own games at the same point.
- **Last:** 9, because it touches every page.

**Shared files to protect**
- `tools/scaffold-games.js` and `games.json` belong to package 2. Others send any further lobby option to package 2 as a short list, and the scaffold is run after each merge.
- `platform/ui.css` and `platform/room-shell.js` belong to package 1.
- `assets/` belongs to the art work on `ag/round-eight`.
- Pushing to main restarts the live server and ends all running rooms, so release everything together when nobody is playing.

**Checks for every package:** the game's `test-engine.js`; `node tools/test-engines.js`; `node server/test-server.js`; a full room game with three computers at **390 × 664** and at 360 pixels wide; the main button reachable without scrolling; reduced motion; the same result on phone and server for any changed `sim.js`; and, where computers play, wins by seat over at least 200 games.

---

## 13. What was checked and what was not

**Checked**
- All 66 game folders opened on a small phone screen, with no page errors except in Streetpin, whose map script is blocked in this test environment.
- 46 games were run in real rooms, one phone against computers, with pictures of every phase. 40 of them reached the final screen in the time allowed. Hold'em Night, Bluff Cards, Crazy Eights Plus, Liar's Dice, Make 24 Race and Hot Potato Prompts were still running when the time ran out.
- Main buttons at 390 × 664 in most of those games.
- Up to 40 games between computers for each engine that has them, for length and wins by seat. With 40 games, a seat difference under about 15 points means little.
- Bump Island: 1,400 games as it is and 840 with the new tie-break. Boomhill: 180 as it is, 96 with 160 health. Putt Garden: 32 games.
- The request limit, on a local copy of the server.

**Not checked**
- Real phones, and sound by ear.
- Several people on several real phones at once. The rooms had one phone and computers.
- Games without computer players (Telephone Doodle, Doodle Guess, Pass the Charades, Word Grid Spies, Quick Draw) were only opened, not played to the end.
- Midnight Manor in a room: the test could not start it, because it uses its own room screen.
- The popular games were studied through articles, store pages and reviews. They were not played for this review.
- Waiting times for people are estimates from the number of moves.
