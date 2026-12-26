# Every line of the game, checked once more (Round Four, B3)

Checked all **407 lines** of `games/toomany/words.js` on `origin/claude/project-thread-hbl56k` against `one-long-night.md`, `player-look.md`, `engine.js`, `src/main.js`, and `src/gate.js`. Only the **42 keys** that need a change are listed below. Nothing in `games/toomany/` was touched.

## Three best catches

1. **`youAre3` and `evilTask` still carry Hold the Bar and a shoulder-peek leak.** `youAre3` still tells a converted player `you need a living hand to lift for you` / `要有活人替你抬门栓`, and both lines tell them to finish their own task (which does not count in `engine.js:outcome()`). Worse, `evilTask` (`Finish it too, look busy, and be trusted` / `也要做完，装作很忙，让人信你`) sits on the main HUD right where `main.js:373` tries to hide a player's role from anyone glancing over their shoulder.
2. **`drop_thread` produces broken Chinese in live play.** `main.js:240` substitutes `hue_*` (`红巾`, `黄巾`, `青巾`, `紫巾`) into `{color}`, so `一根扯断的线，颜色是{color}的。` currently renders as **`一根扯断的线，颜色是红巾的。`** Changing it to `一根扯断的线，和{color}同色。` fixes the sentence without breaking `hue_*` as player outfit names in 2–4 player games.
3. **Three other old-game leftovers still show to players.** `endTime` says `The incense has burnt out` / `香烧完了` when 3+ players all stay inside at the gate (`engine.js:dawn()`), `sentAway` still says the ghost comes back `with another face` / `换一张脸` even though nobody shows a face during the night, and `gate_bell` translates the gate bell as `门铃` (a modern apartment doorbell) instead of `大门的钟`.

---

## 1. Old rules, wrong facts, and leaks (12 keys)

| Key | Current (EN / ZH) | Proposed (EN / ZH) | Reason |
| --- | --- | --- | --- |
| `youAre3` | `Finish your task. At the gate you need a living hand to lift for you.` / `把你的事做完。到了大门口，要有活人替你抬门栓。` | `Keep up appearances, and leave their tasks undone. At the gate, do not be seen through.` / `混在他们中间，别让他们把事做完。到了大门口，别被看穿。` | Leftover from Hold the Bar (`lift for you` / `抬门栓`), and converted players do not need to finish their own task (`engine.js:outcome()`). |
| `evilTask` | `Finish it too, look busy, and be trusted.` / `也要做完，装作很忙，让人信你。` | `Keep near the others. Do not let them doubt you.` / `别离大家太远。别让他们起疑。` | Misleads converted players into finishing their own task, and `look busy` / `装作很忙` gives away their role to anyone glancing over their shoulder (`main.js:373`). |
| `endTime` | `The incense has burnt out` / `香烧完了` | `Nobody got out` / `一个也没出来` | Leftover from the three-night game: in `engine.js:dawn()`, `why === "time"` fires when 3+ players all stay inside after the gate, not because incense ran out. |
| `drop_thread` | `A torn thread. Color: {color}.` / `一根扯断的线，颜色是{color}的。` | `A torn thread. Color: {color}.` / `一根扯断的线，和{color}同色。` | `main.js:240` fills `{color}` with `hue_*` (`红巾`/`黄巾`/`青巾`/`紫巾`), producing `颜色是红巾的。` Keeps `hue_*` intact for 2–4 player outfit names. |
| `sentAway` | `The light drove the ghost off. It will be back with another face.` / `灯光赶走了鬼。它会换一张脸回来。` | `The light drove the ghost off. It will come back as someone else.` / `灯光赶走了鬼。它会扮成另一个人回来。` | Under `player-look.md`, nobody shows a face during the night; everyone wears a veil and headdress. |
| `gate_fooled` | `It was not human. It leaves, and you stay.` / `那不是人。它走了，你留下。` | `It was not human. The gate shuts on you.` / `那不是人。门在你面前关上了。` | In `engine.js:outcome()`, trusting a converted player does not guarantee they leave (they still stay if spotted or if they fail their trial), which can contradict the reveal page 15 seconds later. (Note: `gate.js:41` also animates the mate walking out.) |
| `gate_bell` | `The gate bell is ringing. Meet at the gate.` / `门铃响了。到大门口集合。` | `The gate bell is ringing. Meet at the gate.` / `大门的钟响了。到大门口集合。` | `门铃` is a modern apartment doorbell; `goal1` already calls it `大门的钟`. |
| `drum_1` | `The second watch. Now it touches people.` / `二更了。从现在起，它会碰人。` | `The second watch. Now its touch can take somebody over.` / `二更了。从现在起，它碰过的人可能不再是人。` | The ghost already touches and darkens players in the first watch; what starts in the second watch (`TURN.from = 1`) is conversion. |
| `endManyLine` | `{name} walked out with you. It was not {name}.` / `{name}跟你们一起出来了。可那不是{name}。` | `{name} walked through the gate. That was not {name}.` / `{name}走出了大门。可那不是{name}。` | Singular `It was` breaks when 2+ converted players leave (`list(bad)` -> `"Alice, Bob"`), and `walked out with you` is wrong if no human escaped. |
| `mine_tasks` | `Too many tasks were left undone, so the gate opened for you.` / `太多人没做完事，门为你开了。` | `Enough tasks were left undone, so the gate opened for you.` / `没做完的事够多了，门为你开了。` | In a 2- or 3-player game with 1 converted player, only 1 human failing triggers `tasks`; `太多人` ("too many people") is wrong for 1 person. Matches `helpGate4`. |
| `homeRule` | `Soon you must say whom you trust.` / `等会儿，你得说出你信谁。` | `Soon you must choose whom you trust.` / `等会儿，你得选出你信谁。` | `say` / `说出` can nudge players in the same room to announce choices aloud, contradicting `gate_ready` (`Nobody sees it`) and `warn` (`You do not need to talk`). |
| `incenseLow` | `One minute until the drum.` / `离更鼓还有一分钟。` | `One minute left.` / `还剩一分钟。` | `main.js:215` also shows this 1 minute before the gate bell at the end of the third watch, not only before a watch drum. Parallels `incenseLast`. |

---

## 2. Language mismatches and split terms (13 keys)

| Key | Current (EN / ZH) | Proposed (EN / ZH) | Reason |
| --- | --- | --- | --- |
| `thing_door` | `a stage door` / `上场门` | `a stage door` / `戏台门` | `where_door` says one of the two blue doors at the back of the stage; `上场门` names only the left entrance door (the right is `下场门`). |
| `area_left` | `Left wing` / `左侧台` | `Left wing` / `左厢` | Same room has three Chinese names (`左侧台`, `鼓乐厢`, `左厢`); unify to `左厢` to match `where_robes`. |
| `area_right` | `Right wing` / `右侧台` | `Right wing` / `右厢` | Same room has three Chinese names (`右侧台`, `弦乐厢`, `右厢`); unify to `右厢` to match `where_robes`. |
| `where_drum` | `In the wing left of the stage` / `戏台左边的鼓乐厢` | `In the left wing beside the stage` / `戏台左厢` | Unifies wing name with `area_left` and `where_robes`; matches `where_gong`. |
| `where_gong` | `In the wing left of the stage` / `戏台左边的鼓乐厢` | `In the left wing beside the stage` / `戏台左厢` | Matches `where_drum` verbatim (required by `test-words.js` duplicate-English check). |
| `where_zither` | `In the wing right of the stage` / `戏台右边的弦乐厢` | `In the right wing beside the stage` / `戏台右厢` | Unifies wing name with `area_right` and `where_robes`. |
| `verb_strike_bells` | `Ring for the family. Three times.` / `替主人家摇三下铃。` | `Pull the bell for the family. Three times.` / `替主人家拉三下唤铃。` | EN button (`btn_strike_bells`) says `Pull` (pull-cord wall bells), while ZH says `摇铃` (handbell); align both to pull-cord bells. |
| `btn_strike_bells` | `Pull` / `摇铃` | `Pull` / `拉铃` | Matches EN `Pull` and `verb_strike_bells` (`Ring` is already taken by `btn_strike_bell` / `敲磬`). |
| `help_open` | `Search the house: chests, hanging robes, tables with a long cloth. Stand close and press the button in the middle.` / `到处找：戏箱、挂着的戏服、垂着布的桌子。走近，按中间的按钮。` | `Search chests, hanging robes, and under the judge's table. Stand close and press the middle button.` / `找戏箱、戏服后和公案底下。走近，按中间的按钮。` | `seek` calls it `the judge's table` / `公案`, while this line calls it `tables with a long cloth` / `垂着布的桌子`; also trims 15 chars. |
| `help_raise` | `Stand before it and look at it. Hold the round button at the bottom right until the ring is full.` / `站到它面前看着它。按住右下角的圆钮，直到圆环填满。` | `Stand before it and look at it. Hold Raise (bottom right) until the ring fills.` / `站到它面前看着它。按住右下角的「举灯」，直到圆环填满。` | Names the actual button (`Raise` / `「举灯」`) instead of `the round button`. |
| `helpGate` | `Walk to the gate, all of you, and hold the round button at the bottom right together.` / `大家都走到大门前，一起按住右下角的圆钮。` | `Walk to the gate together and hold Raise (bottom right) at the same time.` / `大家都走到大门前，一起按住右下角的「举灯」。` | Names `Raise` / `「举灯」` consistently with `help_raise`. |
| `speedPics` | `Old pictures. {n} a second, sharpness {k}` / `旧版全景图，每秒 {n} 帧，清晰度 {k}` | `Old pictures. {n} pictures a second, sharpness {k}` / `旧版全景图，每秒 {n} 帧，清晰度 {k}` | Missing unit noun in English (`{n} a second`); now matches `speed3d`. |
| `story_flute_2` | `Carry the flute, and listen who answers.` / `带着笛子，听听谁在应。` | `Carry the flute, and listen for who answers.` / `带着笛子，听听谁在应。` | Missing preposition in English (`listen for who answers`). (Note: B1 on `ag/round-eleven-stories` replaces all 24 `story_*` lines.) |

---

## 3. Stiff, awkward, or overlong lines (17 keys)

| Key | Current (EN / ZH) | Proposed (EN / ZH) | Reason |
| --- | --- | --- | --- |
| `loading` | `Finding the way to the gate…` / `正在寻找去大门的路……` | `Finding the way to the gate…` / `正在赶往宅门……` | Translated-sounding Chinese; shorter and more atmospheric. |
| `broken` | `The house could not be loaded. Check your connection and reload.` / `宅子没能打开。请检查网络后重新加载。` | `The house could not be loaded. Check your connection and reload.` / `宅门打不开。请检查网络后刷新。` | Natural Chinese (`刷新`), matches `noGl` (`宅门打不开`). |
| `bookLead` | `You came to see if the old stage really lights itself. Your names are already in the book.` / `听说这戏台子夜自己会亮，你们来看看。名字却已经在册上了。` | `You came to see if the old stage really lights itself. Your names are already in the book.` / `听说这老戏台子夜会自己亮灯，你们来看看。名字却早写在册上了。` | `这戏台子夜自己会亮` crowds four modifiers together; smoother and keeps "old stage" (`老戏台`). |
| `goal4` | `When the drums race and the colors drain away, it is close. Look at it, or stand still and hold the phone still.` / `板鼓越打越急、颜色褪去，鬼就近了。看着它，或者站住，拿稳手机别动。` | `When the drums race and colors fade, it is close. Look at it, or stand still and hold the phone still.` / `板鼓越打越急、画面褪色，鬼就近了。看着它，或站住拿稳手机别动。` | `画面褪色` reads far more naturally than `颜色褪去`; trims 10 chars in English. |
| `flinched` | `It heard you jump. It is coming. Hold still.` / `它听见你吓了一跳。它来了。别动。` | `It heard you jump. It is coming. Hold still.` / `你一抖，它听见了。它来了，别动。` | `听见你吓了一跳` ("heard you got startled") is unnatural Chinese; matches `goal7` (`你一抖手机，鬼就听见`). |
| `helpAsk` | `Nobody near? Press Ask for help: this place lights up on everybody's map at the top left. Press the map to make it bigger.` / `身边没人？按「求助」：这里会在每个人左上角的地图上亮起。按地图可以放大。` | `Nobody near? Press Ask for help to light this spot on everyone's map (top left). Tap the map to enlarge.` / `身边没人？按「求助」，这里会在大家左上角的地图上亮起。点地图可放大。` | Longest line in `words.js` (122 chars -> 104 chars); `点地图` is natural Chinese for tapping a phone screen. |
| `verb_stare_portrait` | `Look one of them in the eyes. Do not look away.` / `盯着其中一张脸的眼睛，别移开。` | `Look one of them in the eyes. Do not look away.` / `盯着其中一人的眼睛，别移开。` | `一张脸的眼睛` ("the eyes of a face") is clunky Chinese. |
| `where_servant` | `One of the two beside the altar of the Ancestral Hall` / `祠堂供桌两旁的两个之一` | `One of the two beside the altar of the Ancestral Hall` / `祠堂供桌两旁的两个纸人之一` | `的两个之一` sounds translated; naming `纸人` reads naturally. |
| `shatteredMine` | `It is broken. The house has another one, but first you need something else.` / `它碎了。宅子里还有一个，可你得先做另一件。` | `It is broken. The house has another one, but first you need something else.` / `它碎了。宅子里还有别的，可你得先办另一件事。` | `做另一件` drops the noun (`事`) abruptly. |
| `splinters` | `Broken. It may have been one of you, or the house.` / `碎了。也许是你们中间的人，也许是宅子自己。` | `Broken. It may have been one of you, or the house.` / `碎了。也许是你们当中有人干的，也许是宅子自己。` | `你们中间的人` sounds translated. |
| `gate_lone` | `You are the only one of your kind.` / `你的同类，一个也没有。` | `You are the only one of your kind.` / `这里没有别的同类。` | Smoother Chinese; parallels `gate_kin` (`这里还有你的同类。`). |
| `gate_wrong` | `Warm breath. They are alive.` / `有热气。他是活人。` | `Warm breath. They are alive.` / `呼吸是暖的。他是活人。` | `有热气` sounds like steam or hot food rather than a living person's breath. |
| `mine_right` | `You saw through somebody who was no longer human.` / `你看穿了一个已经不是人的。` | `You saw through somebody who was no longer human.` / `你看穿了一个已经不是人的东西。` | Ends abruptly on `的`; matches `mine_fooled` (`已经不是人的东西`). |
| `mine_stay` | `Then the ghost heard you.` / `然后鬼听见了你。` | `Then the ghost heard you.` / `结果鬼听见了你的动静。` | `然后鬼听见了你` reads like a literal English translation. |
| `helpGhost` | `Look at the ghost and it stops. When the drums race, let go of everything and keep still.` / `看着鬼，它就停。鼓点变急时，放开一切，别动。` | `Look at the ghost and it stops. When the drums race, lift your fingers and keep the phone still.` / `看着鬼，它就停。鼓点变急时，松开手指，拿稳手机别动。` | `放开一切` sounds translated; clarifies lifting fingers and holding the phone still. |
| `helpHome` | `Follow the golden mark back to the gate. Everybody comes there, also whoever is slow.` / `跟着金色的记号回大门。走得慢的人，也会到。` | `Follow the golden mark back to the gate. Even stragglers are brought there.` / `跟着金色的记号回大门。走得慢的人也会被带到门前。` | `also whoever is slow` is unidiomatic English; ZH matches `engine.js:160` (stragglers are brought to the gate). |
| `helpGate3` | `Go alone: a hard trial, but nobody can fool you. Without a finished task you must go alone.` / `自己走：一关很难，可谁也骗不了你。事没做完的人，只能自己走。` | `Go alone: a hard trial, but nobody can fool you. Without a finished task you must go alone.` / `自己走：最后一关很难，但谁也骗不了你。事没做完的人，只能自己走。` | `一关很难` reads broken in Chinese; matches `helpGate1` and `helpGate2` (`最后一关`). |

---

## Checked

- **All 407 lines** of `origin/claude/project-thread-hbl56k:games/toomany/words.js` read in full and cross-checked against `engine.js`, `src/main.js`, `src/gate.js`, `outfits.js`, `one-long-night.md`, and `player-look.md`.
- **Name and role leak audit:** Verified `name(i)` in `src/main.js:29` returns outfit labels (`wearName(i)`) everywhere during the night (`asked`, `doneOther`, `stoked`, `blowTip`, `aimAt`, `outOther`, `relight`, `relit`, `chose_trust`, `chose_doubt`, `b_stay`, `b_name`) and real names (`real(i)`) only in the waiting room (`book`) and final reveal (`over`: `wore`, `endSomeLine`, `endManyLine`, `look`, `t_*`). Verified all `tell()` calls in `engine.js` match `{a}` (`seat`) and `{b}` (`by`) in `t_*`.
- **Sabotage button labels (`doBlow`, `doWipe`, `doBreak`, `doCall`, `doLie`, `doBurn`):** Left intentionally dull/short as designed in `src/main.js:273` so someone glancing over a shoulder cannot spot them.
- **Automated check:** Applied all 42 proposed changes into a temporary copy of `hbl56k`'s `games/toomany/words.js` and ran `node games/toomany/test-words.js` -> exited `0` (`407 lines are fine`; longest edited EN line is 104 chars, well under 130; all `{holes}` match; no `—` or `→`; no duplicate-EN conflicts).

## Unsure

1. **`left` and `came` (`{name} is no longer here.` / `{name} is back.`):** Kept their `{name}` holes intact here, but `player-look.md` notes that reconnecting after losing connection still gives a real person away if friends are in the same room ("my phone dropped" right as `Red feathers is back` appears). Hiding the outfit name on reconnect needs a small change in `src/main.js:424`, not just `words.js`.
2. **`gate_fooled` vs `gate.js:41`:** Changing `gate_fooled` removes the contradiction with `engine.js:outcome()` when the converted player still stays inside, **but** `src/gate.js:41` also animates the mate walking out through the gate. If that animation stays, the player sees the mate walk out even when the reveal screen says they stayed.
3. **`story_*` lines (24 keys):** Left untouched here except `story_flute_2`'s EN grammar, because B1 (`ag/round-eleven-stories`) replaces all 24 `story_*` lines as a set.
