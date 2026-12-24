# Game review, 24 December 2026

A review of how every game plays and looks, with specific fixes and ideas. Nothing in the games has been changed. The 3D Manor and its Opera Stage are left out on purpose; they are being rebuilt separately.

**Covered:** the 61 live games other than the 3D Manor, the 4 hidden prototypes (Ghost Gallery, Laser Tag Maze, Paintball Peek, Torchkeep) and Streetpin.

**How it was checked**
- Every game was opened on a 390 × 844 phone screen, started, and stepped through its opening turns.
- Bump Island, Glowpath, Brolly Dash, Ridge Leap, Skidway and Pennant Dash were also played in motion.
- Bump Island, Putt Garden and Bullseye Breeze were measured by running their own game code (numbers below).

**Not checked:** full matches of every game, real phones, sound by ear, and rooms with several phones. For most turn-based games the notes come from the opening screens, the code and the change history. Streetpin's map could not load in the test environment.

**Rule for this review:** games with classic or well-known rules get screen and sound changes only (section 6). Rule and map ideas are only for our own games (sections 3 to 5).

Sizes: **S** = one small change, **M** = one game reworked in one area, **L** = several files or a shared system.

---

## 1. What to do first

| # | Change | Why | Size |
|---|---|---|---|
| 1 | Bump Island: stronger pushes, bouncier hits, closer start | With 2 or 3 players the strongest push cannot reach a rival who stays put | S |
| 2 | Bump Island: 1, 2 or 3 characters per player | Far more collisions per round, and the game gets tactics | M |
| 3 | Putt Garden: holes with their own outlines | All 9 holes are the same 100 × 160 rectangle | M |
| 4 | Quick Draw Duel: remove the "DECOY — DON'T TAP" label | The fake-outs announce that they are fake | S |
| 5 | Bullseye Breeze: replace the arithmetic with timing | The perfect aim can be calculated, so only luck is left | M |
| 6 | One shared player list with characters, used by every game | Each game asks for all the names again | L |
| 7 | One shared music and sound system | No game has background music | L |
| 8 | Setup screens: stop the Start button covering the options | 18 games hide at least one option behind it | S |
| 9 | Skidway, Boomhill, Lantern Hunt, Claimstake: more maps | Few or no map differences between matches | M each |
| 10 | Fill the empty half of the screen in turn-based games | The main reason they feel static | M |

---

## 2. Problems that repeat across games

### 2.1 The "fixed screen" feeling
The race games move the camera and feel alive. In the others, pieces do animate, but the view, the background and the board itself stay still. Four changes fix most of it:

1. **A camera.** Zoom toward the action, follow the moving thing, pull back for the result. Best targets: Putt Garden, Bump Island, Dune Derby, Lantern Hunt, Deep Sea Greed.
2. **A living background.** One slow layer behind the board: drifting clouds, lantern sway, candle flicker, passing fish. Pause it while a player is reading or typing, and under reduced motion.
3. **A board that changes during the match.** Melting ice, craters, day turning to night, a crowd that fills up as scores rise.
4. **A reaction from the players' characters.** A small face for each player that cheers, sweats or sulks. This depends on 2.2.

### 2.2 Names and characters
- No shared player list was found: games keep their own names or start from built-in ones, so a group moving between games types the same names again.
- **Build a shared "crew"**: name, colour and one of 12 animals, saved once on the phone. Every setup screen shows the crew as tappable faces. The same animal then appears as the blob in Bump Island, the tank driver in Boomhill, the ball in Putt Garden, the car in Skidway and the runner in the race games.
- Draw the first 12 animals in code, so this does not wait for image quota.

### 2.3 Setup screens
- **The pinned Start button covers options** when the page opens in: Blind Auction, Beat Echo, Caption Clash, One Word Clue, Spectrum Dial, Telephone Doodle, Doodle Guess, Crazy Eights Plus, Two Truths & a Fib, Hold'em Night, Hot Take Meter, Most Likely To, Odd One Out, Hot Potato Prompts, Word Grid Spies, Chronicle Line, Ballpark Wager, Werewolf Night. Fix: put a one-line summary of the options above the button ("8 rounds · all packs · change"), and open them in a sheet.
- **"Preview Fixtures" is a developer button that players can see** in Putt Garden, Hold'em Night, Twenty-One and Doodle Guess. Hide it unless the address has `?dev=1`.
- **The number 8 sits alone on its own full-width row** in the player picker of Bump Island, Boomhill and Bullseye Breeze. Use a 4 × 2 grid, or the − / + control the other games use.

### 2.4 Play screens
- **Pass-the-phone screens that are a small card over an empty page:** Blind Auction, Twenty-One, Hold'em Night, Thorn & Bloom, Blind Hand, Bluff Cards, Crazy Eights Plus, Stop the Clock, Hidden Fleet, Hot Potato Prompts. Copy the full-screen version already used in Liar's Dice, Telephone Doodle and Pass the Charades.
- **Score chips wrap with one player stranded on a second row** at 4 players in Lantern Hunt, Lonely Number, Scramble Sprint, Liar's Dice and Crazy Eights Plus. Use 2 × 2 at four players, or one row that scrolls to the active player.
- **The main button is off the screen** in Twenty-One: "Place Wager" needs a scroll (the page is 1,043 px tall on an 844 px screen). In Pebble Pit the player's own store is cut off at the bottom (929 px).
- Error messages push the whole page down in Caption Clash, Once Upon a Chain, Fake News Bureau, Spectrum Dial and Ballpark Wager. Show them beside the field instead.

### 2.5 Games that overlap
Beat Echo and Echo Chamber are both "repeat the pattern". Ballpark and Ballpark Wager are both number guessing with nearly the same name. Calculate 24 and Make 24 Race are solo and group versions of one game. Keep them all, but give each pair one home-page tile with a mode choice, or make them clearly different (see section 5).

---

## 3. Bump Island

### 3.1 Why it does not feel bouncy
Measured with the game's own simulation, in game units (the ice has radius 100, a blob radius 8):

| Push | How far a blob slides |
|---|---|
| Gentle | 25 |
| Firm | 50 |
| Big | 75 |

- With **2 players** the blobs start 120 apart, so there are 104 units of open ice between them. A Big push covers 75. It **never reaches** a rival who stays put.
- With **3 players** the gap is 88. A Big push still never reaches.
- With **4 players** the gap to a neighbour is 69. A Big push arrives nearly stopped and moves the rival **6 units**, less than one blob radius.
- A hit gives back at most what went in (bounce is 0.9), so there is never an extra kick.

### 3.2 Recommended numbers
All in `games/bumpisland/sim.js`:

| Setting | Now | Try |
|---|---|---|
| `PUSH` | 0.4 | 0.5 |
| `RESTITUTION` | 0.9 | 1.3 |
| Smallest knock-back per hit | none | 0.6: `Math.max((1 + RESTITUTION) * rv / 2, 0.6)` |
| Starting ring | radius 60 | radius 45 (multiply `START` by 0.75) |

Result over 150 simulated games per row, using easy and medium computer players:

| Players | Rounds per game | Knocked off by a hit | Slid off alone |
|---|---|---|---|
| 2 | 2.3 → 2.0 | 41 → 53 | 49 → 64 |
| 3 | 3.9 → 2.7 | 70 → 122 | 74 → 56 |
| 4 | 4.2 → 3.4 | 173 → 196 | 138 → 141 |
| 6 | 4.4 → 3.1 | 307 → 406 | 193 → 96 |

The gain is largest at 3 and 6 players. Games also get shorter, so pair this with teams (3.4) or a best-of-three. These are starting values; judge the final feel by hand. The same `sim.js` runs on the phone and the server, so both change together, and `test-engine.js` needs matching updates.

### 3.3 Make the hit feel bigger
In `index.html` and `look.js`, no rule changes:
- Freeze the picture for 70 ms on contact, then release.
- Scale shake, sound pitch and star size by impact speed. Today every hit has the same 2.5 px shake and the same sound.
- Stretch blobs along their direction while they slide fast; increase the squash from 0.30 to 0.45.
- Spin a blob that was hit off-centre, and leave a scraped trail in the ice.
- Slow motion and a zoom on the last knock-out.
- Speed up the final second of sliding, which is mostly slow creeping.

### 3.4 Several characters per player
I read "multiple characters per round" as each player controlling a small team. Setup gets **Characters each: 1, 2 or 3**, with at most 8 on the ice, because that is what the starting positions support:

| Players | Allowed each |
|---|---|
| 2 | 1, 2, 3 |
| 3 or 4 | 1, 2 |
| 5 to 8 | 1 |

- **Turn:** tap one of your characters, drag to aim, repeat, then Lock in all. Characters you do not aim stay still and act as blockers.
- **Win:** the last player with anyone on the ice.
- **Display:** same colour for a team, a number on each hat, and a line of small heads in the score bar for who is left.
- **Measured:** 2 players go from 0.28 falls per round today to 1.50 with three characters each and the numbers above.
- **Work needed:** the engine assumes one blob per seat. It needs an `owner` for each blob, one plan per blob, and "waiting for" counted by player.

**Character types** (second step; needs a weight in the collision formula):

| Character | Weight | Slide | Special |
|---|---|---|---|
| Penguin | 1.0 | normal | none |
| Seal | 0.8 | 20% farther | none |
| Walrus | 1.6 | 25% shorter | hard to move |
| Fox | 0.9 | normal | once per match, stops dead after its first hit |

### 3.5 Different islands
The edge is one circle that shrinks by 12 each round. Give each match a random island:

1. **Long floe:** a tall oval that fills a portrait screen better than a circle.
2. **Doughnut:** a hole in the middle, so "go to the centre" stops being the safe answer.
3. **Two floes and a bridge:** the bridge breaks in round 3.
4. **Cracked plates:** six pieces, and one marked piece sinks each round.
5. **Pinball ice:** three ice posts that bounce harder than blobs do.
6. **Snow patches:** slow areas that are safe to stop on.

Do 1 and 5 first. The circle test in `resolve()` and `shrink()` must become a shape test. The computer players also assume the centre is safe.

### 3.6 Fair endings
- 16% to 32% of games in the proposed tuning end with no single winner, because the last blobs fall in the same round. The simulation already knows who fell last, so **the last one to fall should win**.
- Games with only Hard computer players ended with no winner in all 120 runs at 2 and at 4 players, because they copy each other. Pick at random among the few best moves.

---

## 4. Putt Garden

### 4.1 What is wrong
- The rectangle is fixed in the engine (`BORDER` in `games/minigolf/engine.js`), so every hole has the same outline, camera and hedge. Only the obstacles differ.
- Sand and water can only be rectangles.
- **Bug, hole 2 (Bank Shot Corner):** a wall runs through the edge of the cup. The wall is 0.97 units from the cup's centre, and the cup's radius is 3.2.
- Hole 1 can be holed by aiming straight at the flag at 92% power.
- The brief promises a windmill, and it does not exist.

### 4.2 Give every hole its own outline
Add an `outline` (a list of corner points) to each hole and use its edges instead of `BORDER`. These eight fit today's 100 × 160 space. I ran them through the real putting code: no ball escaped, and a rough computer search holed each one.

| Hole | New shape | Par | Fewest strokes found |
|---|---|---|---|
| 1 Garden Gate | Keyhole: narrow lane into a round green | 2 | 1 |
| 2 Bank Shot Corner | L: bank off the angled corner | 2 | 2 |
| 3 Sunflower Bunkers | Flower with a bumper in the middle | 3 | 2 |
| 4 Koi Pond Crossing | C shape around the pond | 3 | 2 |
| 5 Candy Pinball | Pinball table with a launch lane | 3 | 2 |
| 6 Twin Bridges | Three islands joined by narrow bridges | 3 | 2 |
| 7 Hedge Maze Dogleg | S bend | 4 | 4 |
| 8 Lotus Courtyard | Ring around a lotus pool | 3 | 2 |

The points are in the appendix, ready to copy.

**Hole 9, Grand Gazebo Finale:** make it a long hole, about 100 × 260, that the camera scrolls along. It ends at a gazebo with a turning gate. This one is an idea and has not been tested.

**Code that changes:** the border in `simulate()`, the course sent by `view()`, the computer player's distance map (its cache must include the outline), and the lawn and hedge drawing in `look.js`.

### 4.3 New obstacles, in order of value

| Obstacle | How it works | Size |
|---|---|---|
| Slopes | An area that pushes the ball one way; show it with darker grass and small arrows | S |
| Windmill | Blades block a gap; the position moves one step per stroke, so every phone agrees | M |
| Tunnel | Ball enters one pipe and leaves another | S |
| Boost strip | Doubles the ball's speed | S |
| Curved ponds and sand | Outline points instead of rectangles | S |
| Moving log bridge | Same stepping rule as the windmill | M |

### 4.4 Look
- Draw a garden **around** the course: path, flower beds, pond, benches, a cat watching. Irregular outlines leave space for it.
- Give the hedge height, with a lit top and shaded side, and let the ball cast a longer shadow when it bounces.
- Start each hole with a two-second camera move from the flag to the tee. Follow the ball at 1.4× zoom and slow down near the cup.
- Three themed sets of nine: **Garden** (day), **Night Market** (lanterns, wet stone), **Snow Village** (faster ice greens).

### 4.5 Pace and party play
- Players putt one at a time, so with 6 players each waits through five others. In rooms, let **everyone putt at once** and play all the paths together.
- Optional **Bump balls** mode: balls can knock each other. Off by default.
- Awards on the final card: longest putt, most bounces, most splashes.

---

## 5. Our other games: play, maps and movement

### 5.1 Race games
Phones in a race do not affect each other while racing, because the server checks each run afterwards. Pushing rivals would need a new kind of server mode. New course pieces are fine.

**Skidway**
- Now: 4 loops, sometimes mirrored, all 600 units long with the same road width and nothing on the road.
- Add width changes, a jump, a shortcut through a narrow gap, boost pads and patches of grippy snow.
- Add 4 new loops, including a figure of eight and a hairpin mountain road.
- Give each loop a place: harbour, forest, city, glacier. Today they all share one night look.
- Show a "ghost" of the best run in pass-the-phone play.

**Glowpath**
- Now: strong lighting and a good sense of speed, in one cave for the whole run.
- Change the place every 20 seconds: cave, crystal hall, underground river, temple.
- Add one new action, a slide under low beams, and a side path with more embers and more risk.
- Draw the hero with a cape that moves. The back view is stiff compared with the scenery.

**Brolly Dash**
- Now: the least movement of the five. One rooftop, and three kinds of falling things.
- Let the roof scroll sideways, and add gusts that push the umbrella and are shown one second ahead.
- Move from drizzle to storm to rainbow during the run.
- Add a rare catch, such as a kitten on a balloon worth 15.

**Ridge Leap**
- Now: the best looking of the five, with clear "Perfect" feedback.
- Add islands that sink when landed on, bouncy mushrooms, and wind rings that carry the bird.
- Carry the sky on from dawn to day to night as distance grows.

**Pennant Dash**
- Now: a rhythm game with no music. The beat list already exists (`course.beats`), so a tune can follow it exactly.
- Make this **the first game to get music**. Add one instrument for every ten perfect taps, and drop back to drums after a miss.
- Let the crowd grow louder and larger with the streak.

### 5.2 Aiming games

**Bullseye Breeze**
- The screen gives the wind and distance, and the help text gives the formula. Anyone who does the sum aims perfectly every time.
- After a perfect aim, a hidden shake decides everything: 40% score 10 and 60% score 8.
- **Bold is always the better choice** at perfect aim: 10.4 points on average against 8.8 for Steady.
- Fix: the sight sways and the player releases at the right moment. Show wind only through the flag and grass. Shrink the hidden shake to 2 and let Bold sway twice as fast.
- Change the target each round: swinging target, balloons at three depths, an apple on a barrel, a moving cart.
- Follow the arrow with the camera. The current view never moves.

**Boomhill**
- Now: destructible hills and good explosions. Every hill is made by the same rule, tanks cannot move, and there are two weapons.
- Add landscapes: twin peaks, canyon with a bridge, floating islands, a lake that floods craters.
- Let a tank drive a short distance before firing.
- Add three limited weapons: a splitting shell, a digger, and a bouncing bomb.
- Drop one supply crate every other round.

### 5.3 Strategy games

**Lantern Hunt**
- Now: always the same 16 places and streets, so regular players will learn the best routes.
- Add three maps: harbour with a ferry, hill town with one-way stairs, and night market with crowds that hide footprints.
- Zoom into the active player's area. Labels are tiny, and tokens cover them.

**Claimstake**
- Now: always an empty 5 × 5 or 7 × 7 grid, using a little over half the screen.
- Add land shapes: island, river valley, crescent, two islands with a bridge.
- Add land types: gold counts double, mountains cannot be claimed, forest takes two turns.

**Blind Auction**
- The curtain, envelopes and hammer already work well. Leave them.
- Break up the run of eight similar lots with one mystery lot, whose value is shown only after it is sold.
- Shorten the lot card once bidding starts. The bid button sits at the bottom edge, below the slider.

### 5.4 Reaction, memory and number games

| Game | What to change |
|---|---|
| Quick Draw Duel | Remove "DECOY — DON'T TAP" (`games/quickdraw/index.html`, line 807) and keep only the colour. Add false sounds and near-green shades. Make the pads fill the screen: the phone lies flat for four people, and the lower 40% is empty. |
| Stop the Clock | Vary the rounds: hidden from the start, clock running backwards, double speed, two targets in one round. |
| Beat Echo | One mistake puts a player out by default, even on the first beat. Start with 2 lives (the option exists). Add a backing groove that grows with the sequence. |
| Echo Chamber | Make it clearly different from Beat Echo: pads that swap places, a reversed round, or two pads at once. |
| Ballpark | The slider starts in the middle, and for **24 of 60 questions that is already within 25% of the answer**. Start it at a random end, and make the ranges less centred. |
| Ballpark Wager | The betting mat is good. It has only 60 questions, so add more. |
| Lonely Number | Add a round twist now and then: highest lonely number wins, or two picks each. The lower 40% of the pick screen is empty, so make the number dials larger. |
| Scramble Sprint | Add a gold letter that doubles a word. The letter row is slightly wider than its card, and the lower quarter is empty. |

### 5.5 Talking and writing games

| Game | What to change |
|---|---|
| Hot Potato Prompts | Let the bomb fill the screen and make the whole screen the pass button; people play this in a hurry, and the lower third is empty. Add special bombs: reverse, double answer, whisper only. |
| Know It All | Add a round type every few questions: picture clue, fastest finger, steal the points. |
| Hot Take Meter | The big needle appears at the start and the reveal. Keep a small one on the voting screens, which are half empty. |
| Most Likely To | Put the shared characters in the photos instead of a plain silhouette. Five players do not fit without scrolling, so use three columns. |
| Fake News Bureau | Let players save the finished front page as a picture. |
| Once Upon a Chain | The finished book already flips through the story. Let players save it. |

### 5.6 Hidden prototypes and Streetpin
- **Ghost Gallery:** looks the most finished of the four. Good candidate to become a real room game first.
- **Paintball Peek:** reads clearly. Needs moving cover and a second arena.
- **Laser Tag Maze:** walls fill the view, so it is easy to get lost. Widen the corridors and give each area a colour.
- **Torchkeep:** heroes are small and the lower part of the room is black. Zoom in and follow the player, with rooms larger than the screen.
- **Streetpin:** its map code loads from `unpkg.com`. Our rules allow only Google Fonts from outside, so keep a copy in the repo. It is not on the home page yet.

---

## 6. Classic and well-known games: rules stay exactly as they are

The December look refresh already gave these games good animation: cards that fly, dice that tumble, stones that hop, coasters that flip. They do not need another redesign. What is left is layout, camera, music and the shared characters.

### 6.1 Specific fixes

| Game | Screen change | Size |
|---|---|---|
| Twenty-One | Fit the table, chips and "Place Wager" on one screen. MAX drops to its own row, so make the chips smaller. During play, move the hands closer to the buttons. | S |
| Hold'em Night | Make the player's two cards larger; there is a wide empty gap below them. Show the current best hand in words after the flop. | S |
| Pebble Pit | Shrink the pits slightly so both stores fit on the screen. | S |
| Gomoku | "Tap a crossing" sits above the board, far from the thumb. Move it below. | S |
| Word Ladder | Use a QWERTY layout instead of A to Z. Remove the second text box, which repeats the rung above. | S |
| Doodle Guess 涂鸦猜词 | The canvas takes about a third of the screen. Fold the guess list away while drawing, and let the canvas grow. | M |
| Blind Hand | Keep the sky fixed and scroll only the hands; the page is 1,397 px tall. | M |
| Deep Sea Greed | The deepest treasures start behind the control panel. Follow the active diver with the camera. | M |
| Dune Derby | The board uses about a third of the screen, and stacked camels are hard to read. Zoom to the moving camel, then pull back. | M |
| Spectrum Dial | The radio disappears while the clue is written. Keep it visible, with the shutter closed. | S |
| Crazy Eights Plus | Cards that cannot be played are too pale to read. Keep them at about 75% strength. | S |
| Chronicle Line | Shorten the timeline cards so more fit; the fourth card already runs off the screen. | S |
| Make 24 Race | Make the buzzers larger and put them at the bottom edge. The lower third is empty. | S |
| Calculate 24 | Enlarge the four cards; the lower 40% is mostly empty paper. | S |
| Circuit Out | Fill the empty setup page with a small practice board. | S |
| Muse | Show the pictures larger. Its picture cards are already in the art queue. | S |

### 6.2 Leave the design alone
These need only the shared fixes in section 2, plus music and characters: Liar's Dice, Bluff Cards, Bank or Bust, Hex Chain, Ultimate Grid, Fence Line, Drop Line, Hidden Fleet, Werewolf Night, Midnight Manor, Operation Redact, Odd One Out, Word Grid Spies, One Word Clue, Thorn & Bloom, Pass the Charades, Telephone Doodle, Caption Clash, Two Truths & a Fib.

---

## 7. Music and sound

### 7.1 Today
- Every live game has short sound effects made in code. **None has background music**, and there are no audio files in the repo.
- Each game carries its own copy of the sound code and its own on/off switch.

### 7.2 Recommendation
Build one shared file, `platform/music.js`, that plays short loops made in code. It needs no downloads and no Gemini quota, and any game can later swap in a recorded track.

- One setting for all games: **Music**, **Effects**, **Vibration**.
- Music starts only after the first tap, as phones require, and stops when the page is hidden.
- It drops to 30% during a reveal, and stays quiet while a player reads or writes a secret.
- In a room, music is on for the host's phone and off for the others. Eight phones playing the same loop out of step would sound bad.
- Each loop has a calm layer and a tense layer. The tense layer fades in for the last round or low time.

### 7.3 What each group should sound like

| Games | Music | Signature effects (many exist; strengthen these) |
|---|---|---|
| Bump Island | Bouncy ukulele and marimba, 120 beats a minute | Rubber "boing" that rises with impact speed, ice creak, splash |
| Putt Garden | Light whistle and pizzicato, 96 | Putter tap, roll on grass, cup rattle, small crowd "ooh" |
| Skidway | Neon synth, 128 | Engine pitch follows speed, ice scrape while sliding |
| Pennant Dash | Brass band built from the race's own beat list | Drum on each tap, crowd that grows |
| Glowpath, Ridge Leap, Brolly Dash | Cave harp; airy flute; jazzy rain piano | Footsteps, landings, coin notes that climb with a streak |
| Boomhill | Comic march, 104 | Shell whistle that falls with height, deep blast, falling earth |
| Bullseye Breeze | Quiet folk guitar | Bow stretch, arrow flight, target thud |
| Twenty-One, Hold'em Night, Bluff Cards, Liar's Dice | Slow lounge jazz, 80 | Card slide, chip stack, dice in a cup |
| Gomoku, Hex Chain, Pebble Pit, Claimstake | Very soft ambient | Stone on wood, pebble click |
| Werewolf Night, Midnight Manor, Lantern Hunt, Odd One Out | Low strings, or guqin for the Manor | Owl, gong, footsteps, heartbeat before a reveal |
| Hot Take Meter, Know It All, Caption Clash, Blind Auction | Game-show sting | Drum roll, applause, hammer |
| Hot Potato Prompts, Stop the Clock, Quick Draw Duel, Beat Echo, Echo Chamber | No tune during play; it would give away timing or hide the cues | Ticks, charge hum, buzzer |

Build order: the shared file with **Pennant Dash**, **Bump Island** and **Putt Garden**, then the other race games, then the tables.

---

## 8. Art

- Everything in the work packages below can be drawn in code. No new image request is needed yet.
- Already requested in `docs/round-eight.md` (branch `ag/round-eight`): home covers, the Muse cards, the Dune Derby animation and three Midnight Manor pictures. Do not request them again.
- The home page still shows plain colour tiles for 35 games. Those covers are in the same list and will improve the first impression more than any other art.
- Possible later requests, once a page uses them: the 12 crew animals, three Putt Garden theme backdrops, and role pictures for Werewolf Night.

---

## 9. Decisions and work split

### 9.1 Only Caleb can decide
Everything else in this review can go ahead without these.

1. **Bump Island: secret turns or live?** Recommended: keep secret turns. Live sliding needs a new kind of server mode, and slow connections would feel unfair.
2. **Bullseye Breeze: replace wind arithmetic with timing?** Recommended: yes. It changes how the game is played, not just how it looks.
3. **Overlapping pairs (2.5): share a home-page tile?** Recommended: keep separate tiles for now and make Echo Chamber different.

"Multiple characters per round" is taken as a team of 1 to 3 per player (3.4). Character types come second.

### 9.2 Work that can go ahead, split so nothing overlaps

| Package | Contents | Files it may change |
|---|---|---|
| **1. Bump Island** | All of section 3: numbers, hit feel, fair endings, teams, then two islands | `games/bumpisland/`, `tools/bump-ui.js` |
| **2. Putt Garden** | All of section 4: outlines, slopes, windmill, camera, hole 2, developer button | `games/minigolf/` |
| **3. Race and aiming games** | 5.1 and Boomhill. Bullseye Breeze waits for decision 2 | `games/skidway/`, `glowpath/`, `brolly/`, `ridgeleap/`, `pennant/`, `boomhill/` and their page tests in `tools/` |
| **4. Quick fixes and layout** | 2.3, 2.4, 5.4, 5.5 and 6.1 | Every other game folder, and `platform/ui.css` |
| **5. Strategy maps** | Lantern Hunt, Claimstake | `games/lantern/`, `games/claim/` |
| **6. Shared music and crew** | 2.2 and section 7 | New files `platform/music.js` and `platform/crew.js` only |

**Shared files to protect**
- `platform/ui.css` belongs to package 4. It holds the pinned Start button used by nearly every game, so a change there reaches packages 1, 2 and 3 as well.
- `tools/scaffold-games.js` and `games.json` hold the lobby options. Packages 1 and 5 add options there (characters each, map), so merge those one at a time and run the scaffold again after each merge.
- Hooking music and crew into a game edits that game's page. Do it **after** packages 1 to 5 are merged, starting with Pennant Dash, Bump Island and Putt Garden.
- `assets/` belongs to the art work on `ag/round-eight`.

**Order:** packages 1, 2 and 4 first. Then 3 and 5. Package 6 can be written at any time and connected last.

**Checks for every package:** the game's `test-engine.js`, `node tools/test-engines.js`, no sideways scroll at 360 px, reduced motion respected, and the same result on phone and server for any changed `sim.js`.

---

## Appendix: Putt Garden outlines

Coordinates use the current 100 × 160 space. `outline` is new; the other fields already exist. Water in the middle of hole 8 is shown here as walls, because round ponds are not supported yet.

```json
[
{"name":"Garden Gate","par":2,"tee":[50,148],"cup":[50,24],"outline":[[36,158],[36,64],[36,54.2],[28.1,47.5],[23.2,38.3],[22.1,27.9],[24.8,17.9],[31,9.5],[39.8,3.9],[50,2],[60.2,3.9],[69,9.5],[75.2,17.9],[77.9,27.9],[76.8,38.3],[71.9,47.5],[64,54.2],[64,64],[64,158]]},
{"name":"Bank Shot Corner","par":2,"tee":[18,146],"cup":[84,22],"outline":[[4,158],[4,18],[14,6],[96,6],[96,38],[34,38],[34,158]]},
{"name":"Sunflower Bunkers","par":3,"tee":[50,152],"cup":[50,20],"outline":[[40,158],[40,112],[14,104],[8,78],[14,52],[36,42],[38,8],[62,8],[64,42],[86,52],[92,78],[86,104],[60,112],[60,158]],"bumpers":[[50,78,9]]},
{"name":"Koi Pond Crossing","par":3,"tee":[82,146],"cup":[82,22],"outline":[[96,158],[30,158],[6,134],[6,34],[30,6],[96,6],[96,40],[46,40],[36,52],[36,112],[46,122],[96,122]]},
{"name":"Candy Pinball","par":3,"tee":[88,150],"cup":[40,20],"outline":[[80,158],[80,60],[74,60],[74,128],[56,146],[28,146],[8,128],[8,30],[26,6],[80,6],[96,24],[96,158]],"bumpers":[[28,66,6],[54,66,6],[41,92,6.5],[26,112,4],[58,112,4]]},
{"name":"Twin Bridges","par":3,"tee":[62,150],"cup":[36,14],"outline":[[30,158],[30,122],[44,114],[44,98],[22,88],[22,68],[44,58],[44,42],[30,34],[30,6],[70,6],[70,34],[56,42],[56,58],[78,68],[78,88],[56,98],[56,114],[70,122],[70,158]]},
{"name":"Hedge Maze Dogleg","par":4,"tee":[16,150],"cup":[84,16],"outline":[[4,158],[4,96],[66,96],[66,72],[4,72],[4,6],[96,6],[96,30],[32,30],[32,48],[96,48],[96,122],[32,122],[32,158]]},
{"name":"Lotus Courtyard","par":3,"tee":[50,150],"cup":[50,49],"outline":[[40,158],[40,130],[40.4,127],[27.8,122.3],[17.1,114.2],[9.2,103.3],[4.8,90.6],[4.3,77.2],[7.6,64.2],[14.6,52.7],[24.5,43.7],[36.7,38],[50,36],[63.3,38],[75.5,43.7],[85.4,52.7],[92.4,64.2],[95.7,77.2],[95.2,90.6],[90.8,103.3],[82.9,114.2],[72.2,122.3],[59.6,127],[60,130],[60,158]],"walls":[[70,82,67.3,92],[67.3,92,60,99.3],[60,99.3,50,102],[50,102,40,99.3],[40,99.3,32.7,92],[32.7,92,30,82],[30,82,32.7,72],[32.7,72,40,64.7],[40,64.7,50,62],[50,62,60,64.7],[60,64.7,67.3,72],[67.3,72,70,82]]}
]
```

"Fewest strokes found" comes from a rough search (every 3 degrees, 9 power levels), so a careful player may do better.
