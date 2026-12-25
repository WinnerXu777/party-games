# Picks from Winner's side

25 December 2026. Winner decides on the same level as Caleb, and this side drives the work nobody has claimed. What Caleb's threads have claimed stays theirs. So this page **decides** what is free and only **recommends** where a claimed page is touched. Everything here can be changed again.

| Question | Result | Kind |
| --- | --- | --- |
| The best of Antigravity's 126 task ideas | the twelve below | recommendation, the task list belongs to the game thread |
| How a night ends | Antigravity's "Hold the Bar" 替人开门, with four repairs | **decided by Winner,** who took this question over on 25 December, after Caleb's ideas and Antigravity's review were in. For about three minutes this page said "Do not look back". That no longer counts. Building it stays with the game thread |
| A 3D room by Antigravity | yes, the cellar and well, plan first | decided, it was free to claim |
| The rooms upstairs | plan them now, build them later | decided |

## Twelve of the 126 task ideas

Picked from [review-of-antigravity-tasks.md](review-of-antigravity-tasks.md) by four questions: does it frighten by itself, is it clear from one picture, does it feel different from the other eleven, and is its room built already?

| | Task | Room | Ideas it uses | Why |
| --- | --- | --- | --- | --- |
| 1 | The judge's case | stage | T3-S1, T2-S2, T1-S2 | searching, carrying and one loud end. Shows everything a long task can be |
| 2 | Tea for the dead | stage | T1-S1, T2-S4, T3-X6 | slow walking with something that can spill, and somebody drinks |
| 3 | The actor's costume | stage | T3-S3 | you dress an empty robe and turn your back on it |
| 4 | The wrong lanterns | stage | T2-S8 | you make the dark yourself |
| 5 | The ghost doors together | stage | T2-S5 | the first big one: two people, three seconds, quick to build |
| 6 | Inside the blue vase | stage | T1-S7 | short. A good single step |
| 7 | The bronze bowl bell | hall | T1-H6 | short. Strike once, then seven seconds without moving |
| 8 | The paper child | hall | T3-H3, T2-H7 | the head that turns is the best picture in the hall |
| 9 | The four corners | hall | T4-2 | the big one for the hall |
| 10 | The message from the coffin | hall | T3-H2 | one lies inside and only knocks |
| 11 | Behind the counter | Counting House | T2-C1, T2-C2 | you lock yourself in to reach the drawer |
| 12 | The stone lantern | grotto | T2-G8 | you put out your only light to look inside |

Seven of them are long tasks for one person (1 to 4, 8, 11, 12), so even four players get different ones. **Build first:** 1, 2, 3 and 5, all on the stage. The cellar takes the idea of hearing and seeing your friends above you, and the family house gets its own tasks from Antigravity's list.

## How a night ends: "Hold the Bar" 替人开门

Winner's choice. It is Antigravity's idea, from part II of `antigravity-gate-review.md` on `ag/round-eleven-gate-review`. The scene and the staging there still hold. Where the rules differ, this page counts.

> 1. **The bar of the gate is heavy and falls as soon as you let go. Only a living hand can lift it, and only for somebody else.**
> 2. **Choose the friend you lift it for. If they are human, and a living friend lifts it for you, you go home.**
> 3. **If the one you lift it for is no longer human, they go home in your place, and you stay.**
> 4. **If you trust nobody, run into the dark alone and hold still while the ghost looks for you.**

大门的闩很重，一松手就落。只有活人的手抬得动，也只能替别人抬。选一个朋友，替他抬。他是人，又有活人替你抬，你就回家。他已经不是人，他就替你回家，你留下。谁都不信，就一个人跑进黑里，别动。

Everybody chooses at the same moment and only once. Then the bar rises, and each phone shows its own ending.

| You | What happens |
| --- | --- |
| lift for a human, and a living hand lifts for you | you go home. Two hands for you are no better than one |
| lift for a human, and no living hand lifts for you | you stand at a shut gate. The ghost comes, but not for long |
| lift for a converted player | they leave, you stay |
| trust nobody and run | the ghost comes and stays long. If no other human is left in the house, it does not stay long |
| have not finished your task | you cannot go home, but you still lift for somebody. Whoever lifts for you is not punished |
| are converted | you leave only if a living hand lifts for you and your own task is finished. Your own hand lifts nothing, and nobody sees that before the end. If your task is not finished, the bar still falls on whoever trusted you |

**Four repairs to Antigravity's version**

1. **One choice, no backup.** A second choice is hard to explain in the last minute. It was there because several people often choose the same friend, and then somebody is left over who did nothing wrong. Now that person faces the ghost only briefly.
2. **Converted players cannot open for each other.** Caleb ruled that out, and it goes against the first sentence: dead hands cannot lift the bar.
3. **Nobody slips out behind somebody who fell.** Running is already bad enough: with two or more humans in the house, only about 2 of 10 get home that way.
4. **At least two humans are always left when 3 or more play.** So at most one is converted with 3 players, two with 4, and half with more. If the ghost touches somebody beyond that, it looks and feels the same, but they stay human.

Times with the ghost: about 7 of 10 people should manage the short one and 2 of 10 the long one. Phones that feel no movement use the finger on the ring that the game already has.

**What was tried.** `sim/bar.js`, 20,000 rounds each. First number: how often a human gets home. Second: how often a converted player leaves in somebody's place.

| Players, converted | Choose blindly | Everybody runs | Know a quarter of the others | Know half |
| --- | --- | --- | --- | --- |
| 2, 1 | 0 / 100 % | 70 / 0 % | 17 / 75 % | 34 / 50 % |
| 3, 1 | 42 / 75 % | 20 / 0 % | 66 / 48 % | 84 / 23 % |
| 4, 0 | 91 % | 20 % | 91 % | 91 % |
| 4, 1 | 58 / 70 % | 20 / 0 % | 77 / 37 % | 88 / 12 % |
| 4, 2 | 26 / 56 % | 20 / 0 % | 50 / 38 % | 74 / 20 % |
| 6, 3 | 33 / 49 % | 20 / 0 % | 62 / 26 % | 82 / 9 % |

- With 3 or more players watching your friends is always the best plan, and running is always the worst.
- **With 2 players** running is right when your friend is converted, and trusting is right when not. It is a fair question only if somebody is converted in about every second night.
- **The weak spot: it gets hard for the converted.** Once people know half of the others for sure, only about 1 in 8 gets out with 4 players, and hardly any with more. In the simulation nobody lies, so real nights will be kinder to them. If they still win too rarely, make the signs of the night rarer or weaker first.
- Not tried: real people, real phones, and the ways to make the choice on a phone.

**The signs of the night** stay as proposed in [the-gate.md](the-gate.md): when the ghost is near, the light of a living flame shivers on the ground, and that of a dead one stands still.

## The cellar and well

Antigravity models it as its first 3D room, after its plan has been reviewed. It starts with a rough version and one finished corner. Only if that holds up next to the Counting House does it go on.

## Upstairs

Antigravity plans the daughter's room, the eldest son's room and the sheet loft in detail. Nobody models them yet: the game knows one floor, and downstairs comes first.
