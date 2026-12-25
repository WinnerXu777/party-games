# Review of Antigravity's tasks 1 to 7 and 9

25 December 2026, by Winner's Claude. What to do about it is in [antigravity-task-list-two.md](antigravity-task-list-two.md). Task 8 waits for the empty house.

| Task | Commit | Verdict |
| --- | --- | --- |
| 1. Finds, second version | d423f57 | **accepted.** One English line to change |
| 2. Scares | 618fb16 | **accepted, 3 of 15 to change** |
| 3. Long tasks | bf2f336 | **rework.** Four of six are good but too long, two need a new middle |
| 4. Sounds | 9acf0f3 | **accepted** |
| 5. Line check | 707cf45 | **accepted, 4 of 30 to change.** Waits for the game thread, which owns the file |
| 6. Test evening sheet | 75c6922 | **accepted, ready to use** |
| 7. Cellar plan | 8973160 | **accepted once four faults are repaired.** Two of them are serious |
| 9. Upstairs plan | e719a94 | **accepted, 4 things to change.** Not urgent |

## 1. Finds

All changes were made, and only the puppet still moves about. `lady.leave_slip` is a good replacement. 趁早走 means "go before it is too late", not "while it is still early". English line: "Leave the trunks. Go before it is too late."

## 2. Scares

Strong: feet under the curtain that only one phone shows, and the toy chest that rattles while the drum lies outside.

- **`living.clock_strike`** strikes even if somebody has just done the errand of stopping the clock. A stopped clock stays silent tonight.
- **`servants.seventh_quilt`** undoes a step of a task. It may look undone, but a finished step stays finished.
- **`living.portrait_gaze`** asks for six portraits with two pictures each. One portrait that can turn is enough, always the same one, and cheaper for the phone.
- **For all loud ones:** none for a player who is in the last part of a task. There they have to hold still, and a shock there calls the ghost. That would be unfair.
- **Settled:** the board has **six bells,** one for each of the five family bedrooms (master, lady, child, daughter, eldest son) and one too many.

## 3. Long tasks

The last parts are frightening: the cap that is gone when you look again, the puppet and the corner, the mirror. Four faults:

1. **Nothing has to be found.** Every thing lies in the same place each night. Whoever has played a task once walks straight to it. Each task needs three possible places, and the house picks one.
2. **Too much errand.** Nine steps are filled up with ones that do nothing: feel the cloth, look into a chest to see that it is not there, push a stool. Six or seven are enough. Every step must change something, bring something or frighten.
3. **The end comes after the climax.** Drawing curtains or putting out a candle after the scare lets the air out. The frightening step is the last one.
4. **Tasks 4 and 5 do not hold together.** Muffling the bells needs tying, an action we turned down. The clock task leaves the clock in the middle and ends with a vase and a candle in another room.

Small things: 落地灯 is a modern floor lamp, say 立灯. In task 1 it is unclear which bowl and which chopsticks are meant, because the table already has six. The walks are longer than written, for example about 35 m and 17 s from the child to the servants instead of 24 m and 12 s. That is still under 25 s.

## 4. Sounds

52 sounds, each with something to see at the same time, and the functions it names were looked up in `sound.js`. Its remark that sounds go through walls is right and important: the game thread should know. Recordings: CC0 only, not CC-BY. Nobody has listened to anything yet.

## 5. Line check

I put all 30 lines into a copy of the game's texts and ran its test: it passes. Good catches: 上场门 for both doors, three names for one wing, "drag it to the middle". Four lines get worse or stay unclear:

| Key | Why | Better |
| --- | --- | --- |
| `left` | "left the house" means in this game that somebody got out | {name} is gone for now. / {name}暂时不见了。 |
| `flinched` | nobody hears a hand shake | It heard you jump. It is coming. Hold still. / 它听见你的动静了。它来了，别动。 |
| `goal7` | 一惊手抖或晃手机 is hard to read | Jump or shake the phone, and it hears you at once. / 你吓得一抖，或者晃了手机，鬼就听见了。 |
| `doLie` | 画假 is not a word people use | Fake / 假记号 |

## 6. Test evening sheet

Right about today's game, and nothing is given away to the players. Can be used as it is. Print the observer's part on its own page.

## 7. Cellar

Careful work, and the numbers for the stage are right. Checked against `opera_stage/architecture.py` and `props.py`:

1. **Serious: the carpet covers the best part.** It lies on the stage from x -2.35 to 2.35 and y 5.6 to 8.7, exactly over the middle where the light should fall through. Gaps work only beside and behind it.
2. **Serious: gaps of 16 mm show almost nothing.** The boards are 55 mm thick, so you see a lantern only when it stands nearly straight above you. The plan's central idea needs wider gaps: about 30 mm between boards, and three or four broken boards with holes of 8 to 12 cm, outside the carpet.
3. **The beam at y 7.0 runs right through the trapdoor and its stairs** (y 6.3 to 8.1). It has to end on both sides of the opening.
4. **Under the shut doors in the yard you cannot stand.** They lie flat at height 0, the floor below is at -1.4. Put one upright door into the arch instead, and leave the steps behind it open to the sky.

Answers to its questions: the cellar is a region of its own for the game. The light through the gaps is a cheap moving strip of light, not real shadows. The well and its winch stand in the yard of the empty house already, at another place than in the plan. The measures are in the list for round two.

## 9. Upstairs

The furniture fits: nothing overlaps, and there is 1.3 m of free way in both bedrooms (checked by script). The borrowed mask and the sleeves with extra length are excellent.

- **The sheets are too low.** At 1.45 m players look over them, and the large shadows and the figure behind the row are gone. Upper edge at about 1.9 m, and each sheet at least 2.2 m wide, so that none looks like a person.
- `daughter.book_marker`: a sister says 哥, not 大少爷. 看完还给哥哥。
- `loft.chalk_mark` is cut with a knife: call it `loft.pole_mark`.
- The long task has the same faults as the six in task 3.
