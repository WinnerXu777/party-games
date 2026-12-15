# Computer players (bots)

A bot is a seat that the platform plays for. It makes the same moves a person could, from the same information a person has. The design has three parts: where bots run, what a bot may know, and what "easy / medium / hard" mean.

## 1. A bot is a seat, not a special game mode

- A bot occupies a normal seat (`players[i]`), so engines do not know bots exist. The engine only sees `act(state, seat, action)`.
- Rooms: the host adds bots in the lobby ("Add computer", pick easy, medium or hard). Bots count toward min and max players, are always "online", and are named from a short list (Pixel, Biscuit, Comet, ...). At least one human must be in the room, and if every human leaves the room closes.
- The server plays for bots: when the game is waiting on a bot seat (`engine.waitingOn`), it waits a short, human-feeling delay (about 0.8 to 1.6 s, longer for hard moves so people can follow what happened), asks the engine for a move, and applies it through the normal `act` path. Everyone sees the same events as for a person.
- Pass-the-phone games can use the same bots later (`PartyGames.createLocal` with `bots: {seat: level}`); the pass screen simply skips bot seats.
- If a bot ever returns an illegal action or throws, the server falls back to the engine's `autoplay` default, so a game can never stall because of a bot.

## 2. What a bot may know: the view, and nothing else

The engine exports three optional hooks. They get the seat's own `view`, never the full state, so a bot cannot cheat even by accident and the "no hidden information leaves the engine" rule still holds.

```js
botLevels: ["easy", "medium", "hard"],
botDecide(view, level, mem, rng) -> action          // legal action for view.me; may read and write mem
botObserve(view, events, level, mem) -> void         // optional: called with the same events a person would see, to keep notes
```

- `mem` is a small JSON object the server keeps per bot seat for the whole game: the bot's notebook (Midnight Manor: cards seen, who passed, who showed something).
- Events are public by design (the engine's `events` never name a secret), so feeding them to a bot is the same as a person watching the table.
- `rng` is the server's random source; bots use it for choices and for deliberate mistakes.
- A game without `botDecide` simply cannot take bots yet; the lobby says so.

## 3. Difficulty

The same three levels in every game, defined by what the bot is allowed to do, not by cheating:

| Level | Skill | Memory | Mistakes | Think |
|---|---|---|---|---|
| Easy | Plays legal, sensible-looking moves from simple rules. Beatable by a new player. | Remembers only what it was shown directly. | On about a quarter of turns it picks a random legal move. | Short |
| Medium | Good rules of thumb, takes sure things, avoids obvious blunders. Beats casual players. | Keeps a normal notebook. | About one turn in ten is a random legal move. | Short |
| Hard | Plays close to the best moves it can find: full deduction or Monte Carlo look-ahead on the public state. | Perfect notes. | None on purpose; only random tie-breaks so it is not predictable. | Longer |

Per game:

- **Dune Derby**: hard bots estimate odds by playing the rest of the leg (and the race) out many times with the real rules from the public state, then pick the action with the best expected coins (leg bet, race bet, tile, or roll). Medium uses far fewer, leg-only look-aheads and skips risky race bets. Easy rolls about half the time and otherwise bets or places tiles by gut feel.
- **Midnight Manor**: easy keeps a basic notebook and accuses only when sure; medium adds simple elimination from what others show and heads for rooms it has not covered; hard tracks every pass and every "someone showed a card" clue, works out which cards can still be in the case file, plans suggestions to learn the most, and accuses the moment it is sure (or very likely).
- **Pebble Pit (mancala)**: a real look-ahead over the rules: easy 1 move deep (and often random), medium 4, hard 9 with alpha-beta, preferring extra turns and captures.
- **Hex Chain**: scores a position by how many more tiles each side needs for its chain (cheapest route, enemy tiles block). Easy plays near the action with noise, medium plays the best one-move gain, hard looks three moves ahead over the best candidates. Bots use the pie rule: they swap a strong opening tile and open modestly themselves.
- **Ultimate Grid**: easy takes a small board when it can and blocks the obvious; medium and hard run Monte Carlo tree search (350 and 4000 playouts).
- **Chronicle Line**: the computer "remembers" each year with an error (easy about 45 years off, medium 12, hard 3) and places the card by what it remembers. It only knows the title shown on the card.

## 4. How bots are tested

- Every bot, every level: hundreds of random full games between bots finish with no illegal action and no exception.
- A bot never gets more than its seat's view (the tests call `botDecide` with `engine.view` output only).
- Strength order is checked on real runs: hard beats medium beats easy by a clear margin over a few hundred games.
- A room with bots is run end to end through the server.

## 5. The bots we have, and what each level does

Every engine's own file has the full note above its `botDecide`. In short (strength numbers are from `tools/test-engines.js` and each game's `test-engine.js`):

| Game | easy | medium | hard |
|---|---|---|---|
| Liar's Dice (`dice`) | bids what it holds | plays the odds, calls on evidence | reads the table's bids, bluffs a little |
| Hidden Fleet (`fleet`) | random shots, finishes a ship it finds | checkerboard hunt, follows a line | counts every placement that still fits, fires at the likeliest square |
| Thorn & Bloom (`skull`) | cautious, never bluffs | bids on odds | adds occasional bluffs (wins of 450: 70 / 121 / 259) |
| Crazy Eights Plus (`eights`) | any legal card | keeps the commonest suit | plans suit calls and penalty stacks (wins of 600: 138 / 223 / 239) |
| Bluff Cards (`bluff`) | calls rarely, slips | hypergeometric odds from the claims so far | adds a pile-size term and bluffs; share against three mediums 0.00 / 0.27 / 0.73 |
| Twenty-One (`blackjack`) | random stand | rule of thumb | full basic strategy plus card counting (return per chip: -0.048 / -0.007 / +0.012) |
| Hold'em Night (`holdem`) | 40-sample equity, loose | 90 samples | 260 samples, sizing and bluffs (tournament wins of 150: 12 / 64 / 74) |
| Blind Hand (`blind`) | acts on certainties only | plays on a good chance, hints playable cards | simulates how the hinted player will read a hint (average score at 2-5 players: 7-11 / 13-17 / 17-19) |
| Blind Auction (`auction`) | random bids | fixed share of the lot's value | learns winning-bid ratios and stays out of last place near the end (per-seat wins at a 4-player table: 0.11 / 0.22 / 0.45) |
| Putt Garden (`minigolf`) | aims at the cup, large error | tries about 240 putts, small wobble | tries about 1,200 putts, routes round walls with a distance map (strokes over 54 holes: 425 / 151 / 120) |
| Blind Chronograph (`clock`) | stops 14% off the target | 7% | 3.5% (error grows with the target time) |
| Beat Echo (`beat`) | remembers about 3 pads | about 6 | about 10 |

A game that plays only in the same room on one screen (`quickdraw`) or alone (`circuit`, `ladder`) has no bot seat.

## 6. Games without computer players

Some games cannot have a bot seat by nature: drawing and guessing (`draw`) needs eyes on a canvas, and the other write-and-vote games work on what people write. Such an engine simply has no `botDecide`; the server refuses "Add computer" for it ("has no computer players yet") and the lobby greys the control out. `games/draw/engine.js` is the example. If a game can use a stand-in (canned answers, random votes) it gets one instead, and says so in a comment.
