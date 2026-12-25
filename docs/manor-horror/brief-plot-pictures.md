# Brief for Antigravity: three small plots as pictures

25 December 2026, from Winner's side. Winner wants to show the three plots to friends on a phone and hear what they think happened, before anybody writes nine more. **You make one page to tap through.** Winner's plot thread reviews it, Winner decides.

**Branch** `ag/round-eleven-plot-pictures`, from `claude/project-thread-3jqf7m`. **Folder** `docs/manor-horror/plot-test/`, nothing outside it except your row and your line in the two status pages.

Read first: [small-plots.md](small-plots.md) ("In one minute", the three rules, the three plots), `games/toomany/src/puppets.js`, and `legend()` in `games/toomany/src/acts.js` for how the film uses the puppets.

## What to make

| File | What |
| --- | --- |
| `index.html` | the page, complete in one file. Script and pictures inside it. Only Google Fonts from outside: Crimson Pro, Noto Serif SC, Ma Shan Zheng |
| `sheet-1.png`, `sheet-2.png`, `sheet-3.png` | all six pictures of one plot side by side, with their lines, for the review |
| `README.md` | how to change a line or a picture, what was checked, what was not. Half a page |

There is no server and no link to send. Winner's side publishes the page after the review.

## How the page goes

1. **Start:** the title "Three small plots" / 三个小故事, three plots to choose from, and a switch between English and Chinese. Say here that the pictures come from a game about an old manor, no more.
2. **Question,** then **first bell,** then **midnight:** one picture and one line on each screen. Tap to go on. A small way back.
3. **A stop:** "What do you think happened? Say it aloud, then go on." / 你觉得发生了什么？先说出来，再往下看。
4. **Answer:** three pictures, one line each.
5. **For whoever shows it:** three questions to ask, and nothing to type in.
   - What happened in the house? Tell it in your own words. / 宅子里发生了什么？用自己的话讲讲。
   - Which picture stays with you? / 哪一幕你忘不掉？
   - Was there anything you did not understand? / 有哪里没看懂？
6. Below that, closed until it is opened: the five tasks of this plot, with thing, reason and last step from small-plots.md. Friends do not need them, Winner does. English and Chinese.

About two minutes for each plot. The spoiler stays hidden: the start page names the plots by title only, and never shows the answer.

## The look

- **The shadow play of the film.** Draw with the game's own puppets: copy what you need out of `puppets.js` into the page. **Do not change that file.** Caleb chose the look.
- Cloth 1000 × 840, ground at 745, as there. One warm lamp behind the cloth, hot in the middle and brown at the edges, darkness around it. Colors and fonts of the game page: `#0a0709`, `#F4EBD9`, `#D9A441`, `#B3261E`.
- New things to draw in the same cut leather: the door, a low table, dice, coins, a paper tag, a chair, a small empty stage, a bolt. Few and large. On a phone the cloth is only 9 cm wide.
- On an upright phone the cloth fills the width, the line stands below it at 22 px or more. Text is never part of a picture, except the tag 名.
- The lamp may flicker and pictures may fade in. No loud moment and no sound: this tests the story. With `prefers-reduced-motion` nothing moves.

**People:** never a guest's hat or lantern unless it says so below.

| Who | How |
| --- | --- |
| the master | `guest` in gold as in `legend()`, with `mask` (his hat and beard) |
| the actor | `guest` in grey as in `legend()`, no hat |
| nanny, eldest son, porter, steward | `guest`, each with one robe color of its own that stays the same |
| the boy | `guest` at about 0.6 of the size |
| it, after midnight | `headless`. Only where the table says so |

## The pictures and their exact lines

The lines are final. If one does not work, say so in the README and leave it.

### 1. The door that stayed shut 没开的门

The door is always seen **from the side,** as a thick upright line with a room on one side and the veranda on the other. Only the first picture shows it from the front. That is what makes the turn work.

| | Picture | English | Chinese |
| --- | --- | --- | --- |
| Question | a shut double door from the front, filling the cloth. Behind its paper the shadow of the master's hat | The master called at the nursery door. Why did nobody open? | 老爷在小少爷门外叫门，为什么没人开？ |
| First bell | inside. The door at the right edge, no bolt to be seen on it. The nanny has half risen, the boy behind her. Outside it is only dark | "Please open the door." | 「请开开门。」 |
| Midnight | the same door, now at the left edge, seen from outside. The master before it. **The bolt is on his side,** large, the brightest thing in the picture | The bolt was on his side. | 门闩，在他那一边。 |
| Answer 1 | inside again. The nanny one step nearer to the door, the boy holds her sleeve | The nanny got up. The boy held her sleeve. | 奶娘站起来，小少爷拉住她的袖子。 |
| Answer 2 | the boy large, looking at the door, the nanny only as a sleeve | "Father never says please." | 「爹从来不说『请』。」 |
| Answer 3 | morning, the lamp paler. The door stands open, the bolt is drawn. Nobody anywhere | At dawn the bolt was open. Nobody had come in. | 天亮时，门闩开了。没有人进来过。 |

### 2. The lesson 教戏

| | Picture | English | Chinese |
| --- | --- | --- | --- |
| Question | the actor and the master face each other, both with the same hand at the mouth | The actor coughed just like the master. Who taught him? | 那戏子咳得跟老爷一模一样。谁教他的？ |
| First bell | the actor copies a second figure, pose for pose. The teacher is only a black outline, so nobody can tell who it is | All afternoon they practised one cough. | 整整一个下午，就练一声咳嗽。 |
| Midnight | the black outline alone and small, from behind, before a large empty stage | The teacher was never allowed on a stage. | 教戏的人，自己从来不许上台。 |
| Answer 1 | the outline has its color now: the eldest son. He puts the master's hat and beard on the actor | The eldest son taught him, to save his father. | 是大少爷教的，他想救他爹。 |
| Answer 2 | the actor three times in a row, dressed as the master: walking, coughing, lifting his hand | The walk. The cough. The hands. | 走路，咳嗽，抬手，一样一样教。 |
| Answer 3 | the same place, dark. `headless`, with the hand where the mouth would be | It has not forgotten any of it. | 它一样也没忘。 |

### 3. The borrowed name 借来的名字

| | Picture | English | Chinese |
| --- | --- | --- | --- |
| Question | the actor alone. Above him hangs an empty paper tag, on a rod like a puppet | The actor had no name. What did the servants call him? | 那戏子没有名字。下人们叫他什么？ |
| First bell | a low table with a lamp and dice, the actor and three servants round it | Before the show he played dice with them. | 开戏以前，他跟下人们掷骰子。 |
| Midnight | close: three dice, coins pushed away, his open hand held out to the porter | He won three times. He did not want money. | 他连赢三把，却不要钱。 |
| Answer 1 | the porter with a tag that says 名, the actor reaches for it | "Lend me your name," he told the porter. "Just tonight." | 他对门房说：「名字借我，就一夜。」 |
| Answer 2 | the actor holds the tag 名. The porter leans back laughing | The porter laughed and said yes. | 门房笑着答应了。 |
| Answer 3 | morning. The steward in the middle calls. On the right the porter lifts his hand. On the left, half off the cloth, `headless` lifts its hand as well, the tag 名 round its neck | In the morning they called the porter. Two voices answered. | 第二天早上喊门房，有两个声音答应。 |

## Check before you push

1. Look at every picture yourself at 390 × 844 and at 360 × 640, in both languages. Can you tell who is who and what is happening **without the line?** If not, draw it again.
2. All 18 lines agree with the tables above, letter for letter. Do this by script.
3. Every screen can be reached and left again. No sideways scrolling, buttons at least 44 px, no error in the console, and it also works opened as a file.
4. Hands and sleeves: does a hand really reach the mouth, the sleeve, the tag? The arms of `guest` do not bend, so give these figures an arm of their own.
5. No child hurt, nothing hanging that looks like a person, no killer named, nothing about tonight's players.
6. `git diff --stat` shows only your folder and the two status pages.

**Not part of this:** game code, sounds, the other two versions of each plot, plots 4 to 12. Do not start on those, also if there is time left. Then stop with this piece and say in two lines what is finished, with the commit id.
