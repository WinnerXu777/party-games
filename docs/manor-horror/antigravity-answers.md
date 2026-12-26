# What answers you

Round five B1, 26 December 2026. Written by Winner's Claude thread "Add sounds and movement to stories", which took this piece over from Antigravity.

**Three best points**

1. **What you turn your back on has changed when you look.** The mirror has turned away, the robes stand apart, the quilt is thrown back. Nobody ever sees it happen.
2. **Beside a friend the answer comes from your friend.** The breath, the steps and the whisper are heard where they stand. It happens with every friend, converted or not, so it proves nothing.
3. **It runs.** The script, a small player and a patch for the game are here, and they were tried in a copy of the real game.

| File | What it is |
| --- | --- |
| [antigravity-answers.json](antigravity-answers.json) | every cue: 8 last moments, 40 other answers, 2 for the ears of the others. **This one counts.** The tables below are written from it |
| [sim/answers-player.js](sim/answers-player.js) | plays it |
| [sim/answers-join.patch](sim/answers-join.patch) | joins it to `games/toomany/src/main.js` |
| [sim/answers-check.js](sim/answers-check.js) | checks ids, states, sounds and times, and writes the tables |

## 1. Rules for all of them

- **When.** A hold takes 18 seconds alone and 9 beside a friend's light. The answer fills the end of it, so that the sign is finished as it falls silent. After a last stroke it begins at once, and the seal with its line waits until it is over.
- **Which one.** The last moment only for the last errand of its own story. The same errand anywhere else, also as a spare, gets the short answer in part 3.
- **Letting go.** What has not happened yet does not happen. What turns or slides stops where it is, what goes from pose to pose is at its end at once. The player may try once more and hears it from the beginning, after that the hold stays silent. After a stroke nothing can be let go.
- **It stops for the ghost.** No answer begins or goes on while the ghost is within 5 metres or listens, while your lantern is out or during a scene.
- **Who gets it.** Only the player whose errand it is. Everything moves on that phone alone. The two loud ones are heard by all.
- **Afterwards.** What stays changed goes back when the player is 6 metres away.
- **Converted players** get the same answers, and so do false signs. Otherwise the silence would give them away.
- **Your lantern only sinks and comes back.** It never trembles and never stands still: that belongs to the ghost and to the converted.
- **No face, no name, no explanation.** Loud shocks switched off: the coffin's blow becomes a knock and the hum of the stones a third as loud. The other six are quiet anyway.

Loudness is the number that `sound.js` takes. Places are metres in the manor, x east, y north.

## 2. The eight last moments

<!-- last -->
### `mirror`: `dressing`

With your back to the mirror a wick catches behind you. Bronze grinds on wood. Then one long breath at your collar. When you look round, the mirror has turned its own back on you.

| Alone, ms of the hold | With a friend | What |
| --- | --- | --- |
| 12300 | 3300 | `silence` (s 0.3) |
| 12600 | 3600 | `puff`, `grotto.candle`, 0.8 |
| 12650 | 3650 | `grotto.candle.flame` glow 1, 300 ms |
| 13200 | 4200 | `scrape`, `grotto.mirror`, 0.4; `grotto.mirror` turn 166°, 1500 ms |
| 13900 | 4900 | `scrape`, `grotto.mirror`, 0.3 |
| 14500 | 5500 | `breath`, 0.35 m behind you, 0.55. *Friend: at your friend, 0.9* |

- **Beside a friend:** The breath comes from where your friend stands.
- **Too early:** The mirror stops where it is, half turned. No breath.
- **Afterwards:** stays like this for you until you are 6 m away.

### `mask`: `robes`

Behind you the costumes part. Somebody steps out from between them, two steps, silk brushing your sleeve. Then nothing at all. When you look round, there is a gap between the robes, just wide enough.

| Alone, ms of the hold | With a friend | What |
| --- | --- | --- |
| 13000 | 4000 | `rustle`, at the place, 0.65 |
| 13100 | 4100 | `stage.robeW3` slide -0.6, 900 ms |
| 13300 | 4300 | `stage.robeW4` slide 0.6, 900 ms |
| 14400 | 5400 | `step` (wood true), 1.6 m behind you, 0.8 |
| 15100 | 6100 | `step` (wood true), 1 m behind you, 0.8. *Friend: at your friend, 1.2* |
| 15600 | 6600 | `rustle`, 0.5 m behind you, 0.55. *Friend: at your friend, 0.8* |
| 16700 | 7700 | `silence` (s 0.05) |

- **Beside a friend:** The two steps stop beside your friend, not behind you.
- **Too early:** The robes stay as they are, half parted. The steps do not come.
- **Afterwards:** stays like this for you until you are 6 m away.

### `shoe`: `horse`

The rocking horse creaks forward, back, forward, and stops. Somebody has got down: a hard step, a soft one, a hard one. A woman walks with one shoe. When you look round, the horse still leans forward.

| Alone, ms of the hold | With a friend | What |
| --- | --- | --- |
| 12700 | 3700 | `lid`, `child.rocking_horse`, 0.7; `child.rocking_horse` to `1`, 700 ms |
| 13550 | 4550 | `child.rocking_horse` to `2`, 900 ms |
| 13800 | 4800 | `lid`, `child.rocking_horse`, 0.65 |
| 14650 | 5650 | `child.rocking_horse` to `1`, 700 ms |
| 15400 | 6400 | `silence` (s 0.05) |
| 16000 | 7000 | `step` (wood true), 1.5 m behind you, 1.1 |
| 16800 | 7800 | `step` (wood false), 1.1 m behind you, 0.9. *Friend: at your friend, 0.7* |
| 17600 | 8600 | `step` (wood true), 0.7 m behind you, 1.1. *Friend: at your friend, 1.6* |

- **Beside a friend:** The three steps end beside your friend.
- **Too early:** The horse is still at once, tipped forward or back. Nobody gets down.
- **Afterwards:** stays like this for you until you are 6 m away.

### `comb`: `vanity`

The cloth slides off the mirror. A comb taps on wood behind you, three times. Your lantern sinks, and in the glass a sleeve and a hand stand beside the bed. It sinks again. The room in the glass is empty, and silk moves past behind you.

| Alone, ms of the hold | With a friend | What |
| --- | --- | --- |
| 12100 | 3100 | `lady.dressing_table.mirror_cloth` to `open`; `rustle`, at the place, 0.65 |
| 13200 | 4200 | `clap`, 0.8 m behind you, 0.25 |
| 13550 | 4550 | `clap`, 0.8 m behind you, 0.25 |
| 13900 | 4900 | `clap`, 0.8 m behind you, 0.25 |
| 14400 | 5400 | your lantern sinks to 12 % and comes back, 900 ms |
| 14800 | 5800 | `lady.dressing_table.mirror` to `2`; `silence` (s 0.2) |
| 16400 | 7400 | your lantern sinks to 12 % and comes back, 700 ms |
| 16750 | 7750 | `lady.dressing_table.mirror` to `0` |
| 17000 | 8000 | `rustle`, 0.6 m behind you, 0.5. *Friend: at your friend, 0.8* |

- **Beside a friend:** The silk moves past on your friend’s side. Your friend sees only the covered mirror.
- **Too early:** The glass is empty at once. The cloth falls back when you go.
- **Afterwards:** everything goes back at the end.

### `seal`: `sleeper`

Behind you the shoulder under the quilt rises, and one breath goes in and out. Then the quilt is thrown back, and a foot finds the bed step. When you look round, the quilt is thrown back and the cap is gone. The one in the bed lies as before.

| Alone, ms of the hold | With a friend | What |
| --- | --- | --- |
| 12800 | 3800 | `breath`, `master.bolster`, 0.8. *Friend: at your friend, 0.9*; `master.bolster` to `1`, 1600 ms |
| 14700 | 5700 | `master.bolster` to `0`, 1400 ms |
| 16500 | 7500 | `rustle`, `master.bolster`, 0.7 |
| 16600 | 7600 | `master.bed.quilt` to `back`; `master.cap` gone |
| 17700 | 8700 | `step` (wood true), `master.bed.step`, 0.8 |

- **Beside a friend:** The breath is your friend’s, or sounds like it. The quilt is not.
- **Too early:** The breathing cannot be cut off, but the quilt stays where it is.
- **Afterwards:** stays like this for you until you are 6 m away.

### `flute`: `chimes`, loud

Your third stroke does not end: the whole rock hums. The five stones turn on their cords. It dies away. Then a fourth note, far back in the cleft, where nobody is, and something heavy moves there.

| ms after the last stroke | What |
| --- | --- |
| 100 | `gong`, at the place, 1.5. *Shocks off: 0.45* |
| 170 | `grotto.chime1` turn 20°, 450 ms |
| 720 | `grotto.chime1` turn 0°, 1500 ms |
| 240 | `grotto.chime2` turn -20°, 450 ms |
| 790 | `grotto.chime2` turn 0°, 1500 ms |
| 310 | `grotto.chime3` turn 20°, 450 ms |
| 860 | `grotto.chime3` turn 0°, 1500 ms |
| 380 | `grotto.chime4` turn -20°, 450 ms |
| 930 | `grotto.chime4` turn 0°, 1500 ms |
| 450 | `grotto.chime5` turn 20°, 450 ms |
| 1000 | `grotto.chime5` turn 0°, 1500 ms |
| 2900 | `pluck` (i 8), from x 57, y 14.5, 1.1; `gong`, from x 57, y 14.5, 0.5 |
| 4700 | `scrape`, from x 57, y 14.5, 1 |

- **Beside a friend:** Both of you hear the hum, so do all others. Only you hear the fourth note.
- **Too early:** Place and sound belong to the rock, so it goes on when you walk away.
- **Afterwards:** everything goes back at the end.

### `letter`: `blank`

Your lantern sinks. A whisper reads something under its breath, behind your shoulder. Stone grinds. When the light comes back, the blank stone has turned round. A knock comes from inside it.

| Alone, ms of the hold | With a friend | What |
| --- | --- | --- |
| 13000 | 4000 | `scrape`, `grotto.tablet`, 0.35; `grotto.tablet` turn 6°, 700 ms |
| 13900 | 4900 | `whisper` (len 8), 0.5 m behind you, 0.8. *Friend: at your friend, 0.7* |
| 15300 | 6300 | your lantern sinks to 6 % and comes back, 1500 ms |
| 15500 | 6500 | `scrape`, `grotto.tablet`, 0.45; `grotto.tablet` turn 180°, 1100 ms |
| 16100 | 7100 | `scrape`, `grotto.tablet`, 0.45 |
| 17400 | 8400 | `knock` (n 1), `grotto.tablet`, 0.8 |

- **Beside a friend:** By your friend’s light you see it turn. The whisper comes from their side.
- **Too early:** The whisper ends, the stone stays as it stands until you go.
- **Afterwards:** everything goes back at the end.

### `fan`: `coffin`, loud

Your third knock dies away. Then one blow answers from inside the coffin, and the lid jumps. Slowly somebody pulls the lid shut from inside.

| ms after the last stroke | What |
| --- | --- |
| 0 | `silence` (s 0.4) |
| 1500 | `shock` (kind 2), in your head, 0.5. *Shocks off: left out*; `knock` (n 1), `hall.coffin.lid`, 2.2. *Shocks off: 0.7*; `hall.coffin.lid` move 0 cm / 3.5 cm / 0 cm, 60 ms |
| 1580 | `hall.coffin.lid` move 0 cm / 0 cm / 0 cm, 120 ms |
| 2700 | `scrape`, `hall.coffin.lid`, 0.4; `hall.coffin` to `shut`, 1700 ms |
| 3400 | `scrape`, `hall.coffin.lid`, 0.5 |
| 4400 | `knock` (n 1), `hall.coffin.lid`, 0.9 |

- **Beside a friend:** Everybody near hears the blow. Only you see the lid close; on your friend’s phone it still stands open.
- **Too early:** It goes on when you walk away: the coffin does not wait for you.
- **Afterwards:** stays like this for you until you are 6 m away.
<!-- end last -->

## 3. All other errands

The short answer also belongs to `dressing`, `horse`, `sleeper` and `chimes`, because the house can hand them out when something of yours was broken. Beside a friend the whisper of `letter` comes from them; everything else stays as it is.

<!-- tasks -->
| Errand | ms | What happens | Afterwards |
| --- | --- | --- | --- |
| `mirror` | 4400 | A cold puff at your neck, the flame sinks, somebody breathes out behind you. | back |
| `mask` | 2200 | It goes quiet. A few whispered words from the hiding place, and a tap of wood. | back |
| `shoe` | 2400 | A hard step, a soft step, a hard step, away from you: one shoe. | back |
| `comb` | 2400 | A fingernail taps three times on the wood, then cloth stirs. | back |
| `seal` | 1500 | One dull blow, as if something had been stamped. The flame sinks. | back |
| `flute` | 3300 | Air goes through the flute, then one thin high note. | back |
| `letter` | 3500 | Paper moves, and somebody reads along behind your shoulder. | back |
| `fan` | 1700 | Paper rustles, then the fan snaps shut and the flame sinks. | back |
| `drum` | 2200 | A fourth beat, soft, from inside the drum. | back |
| `gong` | 4600 | The gong swings once more by itself and gives a second, faint note. | back |
| `zither` | 4400 | A fourth, deep string sounds. Nobody touched it. The fiddle beside it stirs. | back |
| `door` | 2000 | One knock comes back from the other side. | back |
| `screen` | 2700 | One leaf of the screen opens a hand’s breadth. A step behind it. It shuts. | back |
| `curtain` | 2700 | The curtain swings behind you, as if somebody had walked through. | back |
| `robes` | 1400 | A sleeve brushes past. One robe hangs elsewhere when you look. | stays |
| `table` | 1500 | A stool is pushed back from the table by a hand’s breadth. | stays |
| `front` | 2300 | A cup lifts from the table, stays in the air for a sip, and is set down. | back |
| `tree` | 2700 | The dead lantern above the tree sways without wind, and your own flame sinks. | back |
| `tablets` | 1900 | One tablet in the middle row moves forward, by a finger’s breadth. | back |
| `bell` | 2700 | The wooden fish beside the bell answers: two dry taps. A candle goes out and comes back. | back |
| `coffin` | 2000 | One knock answers from inside, softer than yours. | back |
| `servant` | 2100 | Paper crackles. When you look round, the paper servant has turned its head away from you. | stays |
| `rice` | 1500 | The flame sinks. One of the two moon blocks turns over: the answer was yes, now it is no. | stays |
| `lamp` | 2450 | The little flame goes out. Two steps behind the wall. It burns again. | back |
| `well` | 3100 | The winch over the well turns a quarter, as if something pulled on the rope. | back |
| `washing` | 1600 | The pole lifts out of its forks and drops back, as if somebody had ducked under it. | back |
| `dinner` | 1700 | The sixth stool moves closer to the table. | stays |
| `clock` | 4500 | The pendulum swings six times. Six dry ticks. Then it hangs still again. | back |
| `portrait` | 1500 | The picture slips and hangs crooked. The eyes stay on you. | stays |
| `alley` | 4000 | The dead lamp glows for a moment, and something breathes on the other side of the wall. | back |
| `horse` | 1900 | The rocking horse nods once behind you. | back |
| `puppets` | 2500 | The candle behind the little screen glows, and the shadow with the hat stands there. Then neither. | back |
| `drawing` | 1800 | The flame sinks. When it comes back, the one with the hat stands nearer to the family. | stays |
| `bells` | 3300 | The sixth bell rings by itself: the bell of no room. | back |
| `vanity` | 4300 | The cloth slides off the mirror. Somebody breathes on the glass. The cloth falls back. | back |
| `sleeper` | 3600 | The shoulder under the quilt rises and sinks once. | back |
| `chimes` | 4300 | A fourth stone sounds, softly, and turns on its cord. | back |
| `gogame` | 1400 | One black stone moves to the next point, with a click. | stays |
| `blank` | 1500 | The stone turns a little towards you. | stays |
| `dressing` | 4300 | A wick catches behind you, and somebody breathes on the mirror. | back |
<!-- end tasks -->

**What the others hear,** whoever strikes: after the third stroke at the `chimes` the hum, at the `coffin` one knock from inside.

## 4. What `sound.js` cannot do

| Wanted in the stories | Nearest, used here |
| --- | --- |
| a sound that breaks off when you let go | not possible, a breath of 3.5 seconds runs on. That is why each one starts late or stands alone |
| stone chimes | `pluck` with a low `gong`. The player's own three strokes are still a wooden `knock` in the game: `pluck` 6, 8, 10 would be better |
| a flute | a `puff` and the highest string |
| a cough | left out, a breath instead |
| a ticking clock | very soft `clap` |
| water in the well | left out, the winch creaks |
| a comb, a fingernail, a cup | `clap`, soft |

**Not possible with the models:** letters that form on the blank stone, a fogged mirror, tea that sinks in the cup, a shadow behind you in the found bronze mirror. They are not in the script.

## 5. Joining it to the game

1. Copy `sim/answers-player.js` to `games/toomany/src/answers.js` and the JSON to `games/toomany/src/answers.json`.
2. `git apply docs/manor-horror/sim/answers-join.patch`, made for da68072. It adds one call in every frame, one for strokes, and one factor for the light of the hand lantern.
3. `npm run build`.

The server and the rules stay as they are: the phone already knows how far a sign is, who lights it and which part of the task it is.

After changing the JSON: `node docs/manor-horror/sim/answers-check.js --game DIR --write`, where DIR is a checkout of the game.

## 6. Checked, and unsure

**Checked**

- By script: all 48 answers have a place, every part and state exists in `objects.json` and in the files the game loads, also in the grotto for phones. No answer is longer than 6 seconds, with its sounds.
- In the real 3D rooms: all 48 start, end and go back, also when somebody lets go in the middle. The eight last moments and many of the others were looked at in pictures. Where an errand can lie in several places, only the first was tried in 3D.
- Every sound was rendered with the real `sound.js` and measured. Quiet ones are about as loud as the player's own steps, the loudest is below the game's full shock.
- In a copy of the real game with the real server and two players: `robes` as a last moment alone, beside a friend and let go, `drum`, and `table`. The other errands were not played there.
- `test-engine.js`, `test-tasks.js` and `test-words.js` pass with the patch.

**Unsure**

- A whole night with several players and a ghost has not been played with it.
- Nobody has heard it on a phone. Six of the last moments are quiet: with the phone's own speaker the comb and the breath may be lost.
- A friend who carries their own thing lights only 2.3 metres. The phone does not know that, so the answer can then end a few seconds before the sign.
- Two friends at one place see different things. That is meant, but they will talk about it.
- `sleeper` leaves the quilt thrown back for its player. If a later task uses that bed, look at it again.
