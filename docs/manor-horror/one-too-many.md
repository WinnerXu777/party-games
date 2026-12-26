# One Too Many 多一个人

> **The night has changed on `claude/project-thread-hbl56k`:** it is now one long night, and it ends with "Trust or Mistrust". What counts there is [one-long-night.md](one-long-night.md). Of this page, the map, asking for help, the ghost coming near and the film still hold; the errands in a friend's light only, the head count and winning a friend back do not.

**2 to 4 players** (3 or 4 is best), each on their own phone. No talking is needed, so it also works online and across languages.

**In one line:** one of the lanterns beside you is not a friend, and sometimes a friend is no longer a friend.

The rules are in `games/toomany/engine.js`, the errands in `games/toomany/tasks.js` (in words: [tasks.md](tasks.md)), the scares in `games/toomany/scares.js`, all texts in `games/toomany/words.js`.

## A night (state: 25 December 2026, on the test site)

1. **Guest book and opening.** Everybody signs. There is one name too many in the book. Then the opening film: through the gate, and the old stage lights itself for a shadow play (see "The opening and the endings").
2. **Search, about five minutes.** Everybody has a secret errand: find a thing, then do something with it. **You only see your sign in a friend's light,** so nobody can finish alone.
3. **The ghost** looks like one of your friends, and like somebody else on another phone. It walks only while nobody looks at it, and goes for the loneliest. As it comes nearer, its own music takes over and the picture loses everything but red. When it stands beside you, keep the phone still.
4. **Whoever is caught is haunted.** Only their own phone says so. They work for the ghost from now on. With 2 players it wears off after 45 seconds.
5. **Home.** Once enough signs are done, everybody meets at the gate. With 3 or 4 players there is a head count: hold your lantern out at whoever you think is haunted. The most lanterns stay behind.
6. **The ending.** First what happens to you, in the yard, then the truth on the stage as a shadow play, then the last page with what really happened, minute by minute.

**Won:** enough signs, and nobody haunted goes home with you. **Lost:** the incense burns out, every lantern is out, a haunted friend leaves with you, or with 2 players it has you both.

## The map, asking for help, and the ghost coming near

Asked for by Caleb after playing a night (25 December).

- **The map** is at the top left. Press it and it grows; press again and it shrinks. You can walk while it is open. It draws itself from the floor of the room and its `box`, `map` and `areas` in `tasks.js`, so a new room needs no picture. A call from another room is shown at the door that leads there.
- **It never shows where friends walk.** The ghost looks like a friend. A figure in the house without a dot on the map would give it away at once.
- **Ask for help** puts the spot where you pressed on everybody's map for 30 seconds, with a bell, a line of text and a golden mark. It can be pressed again after 35 seconds, also without a light. If no friend comes, the ghost does (see [one-long-night.md](one-long-night.md)). The button glows when you have found your thing and nobody lights it. The haunted hear every call and may call as well: a trap looks like any other call.
- **The ghost comes near:** from about 7 metres on, the slow strings give way to bowed notes that climb, opera clappers that quicken to a roll, small gongs, and your heart. The picture darkens, loses its colors until only red is left, trembles, and closes in from the edges. When it stands beside you the clappers stop dead. Code: `src/approach.js`, `src/dread.js`. The haunted do not feel any of this.
- **A start of fright:** jump or shake the phone at any time and the ghost comes straight to you, with its music and picture at once. It still listens first: hold still and it goes by. Right after a shock a small start is enough. Only you are told. Once in 40 seconds at most. A phone without a motion sensor takes a sudden pull at the picture instead, only right after a shock.
- In 700 simulated nights each, one start every three minutes per player lowers the chance to win by 5 to 7 points (2 players 74 to 69 %, 3: 78 to 72 %, 4: 77 to 70 %).
- Not tried on real phones yet: how hard a start has to be (`START` in `main.js`), and the music by ear.

## What the haunted can do

| | What | Clue |
| --- | --- | --- |
| Blow out | a friend's lantern, from behind | the smoke drifts away from whoever breathed |
| Break in secret | a mirror or mask that is still hidden. A red glimmer shows it from 5 m. Its owner only learns of it when the closet is opened | splinters, wet footprints, blood on the breaker's lantern for 45 seconds, a dull sound for anybody within 10 m |
| Shatter | the same thing after it was found | everybody hears it, and the same traces |
| Wipe out | a finished sign | wet footprints |
| Call | the ghost comes to where you are | your lantern burns green for two seconds |
| False sign | a sign that calls the ghost | the paint is wet |
| Burn | 40 seconds of the incense, once | ash on your lantern for a minute |

A broken thing is lost for the whole night. The friends need one sign more and its owner gets another errand at once. At most 2 things a night can be broken, 1 with 2 players. In 12,000 simulated nights, once somebody had changed sides, the friends won 49, 48 and 56 of 100 nights (2, 3 and 4 players) when nothing was broken, and 42, 26 and 38 when one thing was. Part of that gap is not the broken thing itself: things break more often when the haunted have more time. Two broken things were rare (37 nights) and mostly lost. Real players will show whether two is too many.

**Winning a friend back:** two lanterns held out at them for four seconds (one with 2 players). A wrong guess costs 15 seconds and that friend's light.

## The opening and the endings

Caleb approved the film on 25 December 2026. The shadow play itself (puppets, cloth, light, story, timing) stays as it is; only the rooms and the people around it may be replaced.

**Opening, 72 seconds.** The nameless actor who took the master's death, then four friends whose night shows the rules. The player's own hand moves the puppet three times (walk, raise the lantern, look back); after 3.5 seconds of nothing it goes on by itself. Skip has one dot for each player, and the search starts when everybody has skipped or seen it, at the latest after 86 seconds. Second and third nights only get the last 12 seconds. With shocks set to soft, the face behind the cloth stays away.

**Endings.** Each phone gets its own:

| | When | What you see |
| --- | --- | --- |
| Everybody is out | won | the lamps over the gate count you, the front row turns its heads, the gate shuts |
| One is missing | won, somebody stayed | the same, one lamp stays dark |
| A friend walks out haunted | lost | the last lamp lights green, and that friend's head falls |
| That friend is you | lost, you are haunted | your own lantern burns green, and your own head falls |
| You stay behind | you were left in the house | the gate shuts in front of you, and somebody stands behind you |
| Your seat | the incense is out | the front row makes room for you |
| The dark | every lantern is out, or it has both of you | it knocks once for every guest, and once more |

After that up to three moments of this very night are played on the cloth with the players' names (who was caught, who broke what, who brought whom back), and a last act that depends on how it ended.

Where it is: `src/opening.js` and `src/endings.js` (what happens when), `src/truth.js` (which moments are shown), `src/acts.js` and `src/puppets.js` (the play), `src/theatre.js` (the cloth), `src/playbill.js` (lines, skip, prompts), `src/score.js` (sounds), `tale.js` (words and lengths). **New rooms** only change `SHEET` and `SEAT` in theatre.js, `WAY` and `TRACK` in opening.js and the places in endings.js. **New figures** need `move`, `tup`, `lit`, `walk`, `slot`, `on`, `sc`, `hide()` and, for the falling head, `unmask(k, bare)`. Pictures of any second: `tools/toomany-tale.js`.

## Why no two nights are alike

Nine of twelve errands are drawn, hiding places change, whom the ghost looks like changes, and the house lays out other scares each night. Later: three nights with points, more regions ([connected-manor.md](connected-manor.md)), habits of the ghost, house rules.

---

# The first draft (24 December 2026, replaced)

## The idea

Players see each other as robed figures with a hat and a lantern. So the game can add one more. **The copy looks like one of your friends on your phone, and like somebody else on another phone.** Nobody can tell from their own screen alone. They find out by talking: "Ana, are you next to me?" "I'm at the gate."

Rules of the copy in this draft:

- It walks where a player walked a moment ago. The delay shrinks as the game goes on.
- It does everything **a moment late**. Raise your lantern and it raises its own just after.
- It makes no footsteps.
- It never attacks and never chases.

**When you get something wrong** one player's lantern goes out. That player sees almost nothing and hears things the others do not. A friend has to walk over and relight it. Nobody is ever out of the game.

## What changed with the Stand-In story (2026-12-25)

Built this way; the text below is the first draft it came from. The reasons are in `review-of-gemini-plot.md`.

- The copy is the Stand-In. In the drum puzzle it lifts its lantern 1.3 and then 0.8 seconds late. In the last room it is exactly on time, so people have to ask each other where they stand. After a wrong choice it is late again.
- Once a night, when nobody else is near, it lights the lantern of the player in the dark. The message names the friend it looks like.
- The drum puzzle uses the drum and the clapper (板). The gong stays silent.
- Secret ending: in the last room everybody sits down in the back row and one player strikes the gong. The only hint is the line after the second tune.
- Lost: only the player who was replaced reads "They walked out together. The one beside them moves just like you." Won: one player sees a lantern still burning in the front row.
- All text is in `games/toomany/words.js`.

## The first version (being built)

Opera Stage only, about ten minutes. This is what is being built now. It is a first draft: the plot may change it.

| # | Place | Puzzle | Why you need each other | The scare |
|---|---|---|---|---|
| 1 | Gate | Read the guest book and sign it. Then stand on the threshold and hold your lanterns up together. A row of lamps over the door lights one lamp for each guest | Everyone must do it at once | There is one lamp too many. It stays dark. Then it lights as well, and the door opens |
| 2 | Courtyard | **Take your seats (入席).** Four tables have flower tags (梅兰竹菊), in a new order each game. Everyone has one right seat. The front row must stay empty: it is kept for the dead | Your phone shows the clue to somebody else's seat, never your own | Once all are seated the stage lamps blaze on, as on the night of the murder. The front row is full. The heads turn round. Then it is dark |
| 3 | Drum wing, string wing, stage | **Play them in.** One player at the zither hears a rhythm that only their phone plays. Another, out of sight at the drum and gong, has to beat it. A third stands on the stage and says which door curtain stirs (出将 or 入相), because only that door's rhythm is the true one. Three rounds, and the jobs change each round | One hears, one plays, one watches | A friend walks in and stands beside the drummer. That friend is in the other wing. After the last beat every lantern goes out at once |
| 4 | Courtyard | **Blow out one lantern (吹灯).** The unreadable line in the book is now one of your names, written twice. Decide which figure is not one of you | Only the real friend can answer: "raise your lantern now" | Choose wrong and a friend's lantern goes out. Fail again and you leave with one name too many |

**Endings.** Won: the copy's lantern goes out, and the book shows exactly the names that came in. Lost: you walk out, the final screen lists one name too many, and nobody can say which.

## The full game (25 to 30 minutes, later)

Adds, between 3 and 4:

- **The ghost doors (鬼门道).** Old stages call the two doors 出将 and 入相 ghost doors. Two players must go through at the same moment. On the other side every lantern is out.
- **The four corners (四角游戏), Ancestral Hall.** In total darkness each player stands in a corner. One at a time, walk along the wall and tap whoever is in the next corner. If the corner is empty, knock twice. Each clean round turns one tablet over. In the third round nobody knocks: there is no empty corner any more. You win by all agreeing to stand still for one round. Whoever keeps walking is not yours.

## What changes each game

Which friend the copy looks like on each phone, the flower tags, the seats, the rhythms, the true doors, the jobs.
