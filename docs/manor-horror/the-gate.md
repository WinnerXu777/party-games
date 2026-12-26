# The gate: how a night ends

> **Replaced (Winner, 25 December 2026, 23:29).** The night now ends with **Trust or Mistrust**. How it works is in [one-long-night.md](one-long-night.md), and it is built on `claude/project-thread-hbl56k`. "Hold the Bar" and everything below is history.

> **Decided by Winner, 25 December 2026: "Hold the Bar" 替人开门,** Antigravity's idea from `antigravity-gate-review.md` on `ag/round-eleven-gate-review`, with four repairs. Winner took this question over from Caleb once Caleb's ideas and Antigravity's review were in. **Caleb: if you disagree, write it under "Asks" in the row of Winner's Antigravity review thread in [under_implementation.md](under_implementation.md).** Not built. It replaces "The gate" in [one-long-night.md](one-long-night.md). For a few minutes this page said "Do not look back". That no longer counts.
>
> 1. The bar of the gate is heavy and falls as soon as you let go. Only a living hand can lift it, and only for somebody else.
> 2. Choose the friend you lift it for. If they are human, and a living friend lifts it for you, you go home.
> 3. If the one you lift it for is no longer human, they go home in your place, and you stay.
> 4. If you trust nobody, run into the dark alone and hold still while the ghost looks for you.
>
> The repairs to Antigravity's version: one choice without a backup, and whoever is left over without a hand faces the ghost only briefly. Converted players cannot open for each other. Nobody slips out behind somebody who fell. With 3 or more players at least two humans are always left.
>
> All rules, the reasons and the simulation: `docs/manor-horror/picks-from-winners-side.md` and `sim/bar.js` on `claude/project-thread-8shasj`. The signs of the night below (the flame) stay. The numbers have to be tried on real phones.

Brainstorm of 25 December 2026. What follows is the older text. "Do not look back" and "Borrowed fire" were not chosen.

**Settled by Caleb:** one task each, nothing to count. More than one person can be converted. Everybody decides about one person, or trusts nobody. **Whoever trusts nobody has to face the ghost alone and hold still.** It must not feel like luck. No converted player may choose themselves, or two of them each other. It must also work with more than four people later, so no pairs.

## Do not look back 别回头 (not chosen)

Old people say it: if you walk at night and something behind you calls your name, do not turn round.

> 1. **At midnight everybody walks in a circle round the incense burner, each behind somebody's back.**
> 2. **If you trust the one behind you, do not look back: a friend brings you home, but something that is no longer a friend goes home in your place.**
> 3. **If you do not trust them, look back: then you stand alone before the ghost and have to hold still.**

| Behind you | You trust them | You look back |
| --- | --- | --- |
| a friend | you go home | you broke the circle. The ghost comes for you and stays long. Few people hold still that long |
| a converted player | it goes home in your place, you stay | it is caught in the light and stays. The ghost comes, but not for long |

So looking back is never free, and never hopeless. You also need your finished task to go home. Without it you can still keep the thing behind you inside.

**A scene.** Five lanterns go round the burner. Behind you is Bo. An hour ago the ghost came past the drum and everybody froze. Your flame shivered, and Cy's. You are almost sure that Bo's stood still. Almost. Second time round, the lanterns are turned down, and you hear your name, very quietly. If you turn your head now, you will be alone with it.

### How you can know: the flame

**When the ghost is near, a living flame shivers. A dead one stands still.** It is there all night, and nobody is told when somebody changes.

- To see it you have to look at your friends at the very moment when you want to look at nothing but the ghost. Turning round is not allowed then, so you see only those who stand before you.
- A converted player can keep away from others, keep walking so that the lantern swings, or hold it behind a pillar. All of that looks a little odd, and scared friends do it too.
- What you saw is old an hour later. Somebody who was alive at the second bell may not be alive at the third.
- The other signs that name a person (blood, ash, the green light when the ghost is called) go. This one takes their place.
- On a phone the flame itself is too small from a few metres away. The light it throws on the ground and on the face has to do it. **To be tried on a real phone,** the strength decides whether it is too easy.

### How the circle forms

For about twenty seconds everybody walks freely. Whoever is behind you when the drum stops stays behind you. You want somebody there about whom you are sure. A converted player wants the back of somebody who trusts them.

### Played through, for 2 to 8 people

| Who | What happens |
| --- | --- |
| A clever converted player | needs the back of a person who believes them. Their own look does nothing |
| Choosing yourself | impossible, nobody walks behind themselves |
| Two or more converted together | whoever walks behind another converted player has no living person to replace, and stays. They have to split up, and may fight for the same back |
| Three converted and one friend | only one of them can stand behind that friend |
| A selfish human | has nobody to betray. The only question is who is behind them |
| Two friends who stayed together all night | with more than two people only one of them can have the other behind them. You have to know more than one person |
| Everybody agrees on one safe person | only one can have that person behind them |
| Always trusting | fine when nobody is converted, very bad when many are |
| Always looking back | about a coin with one or two converted. It wins only when nearly everybody is converted, and nobody knows that |
| Everybody is human | fear alone can lose the night |

`sim/circle.js`: somebody without any idea gets home about half of the time or a little more, with 2 to 8 people and any number converted. Somebody who knows the truth about most people gets home 8 or 9 times out of 10. It assumes that 35 of 100 people manage the long time with the ghost, and 85 the short one. Both can be set.

### Still weak

- Twenty seconds of jostling can become silly instead of frightening.
- Holding still is a real test only on a phone that can feel movement. A computer, or a phone that does not allow it, needs another one, for example keeping a finger on a flame that drifts.
- With 8 people the circle needs more room than there is round the burner. One circle through the whole courtyard would do.
- The game takes 4 people today. More than 4 is not possible yet, and nothing of this has been tried with real people.

## The other one: Borrowed fire 借火

> **At midnight the wind blows out your light. Take fire from one friend: living fire brings you home, dead fire turns green halfway, and its owner goes home in your place. If you trust nobody, you walk in the dark, alone with the ghost, and have to hold still.**

**A scene.** You hold your wick to Dee's flame. It burns. On the bridge you look down, and your hand is green.

- Works for any number of people. The flame sign above belongs to this idea of the project chat, and I took it into the first one.
- **As it was, it breaks:** any number may take fire from the same person. So everybody goes to the one friend all are sure of, and the more people play, the safer it gets. With 4 people or more nearly everybody got home as soon as they talked.
- **Repair: a flame can be taken only once.** Then the good ones run out, and a converted player can take a living flame away from you. That is good and nasty. But then somebody who did everything right can be left without fire, as often as there are converted players. It feels like musical chairs.
- Several people at one dead flame: one is replaced, all of them stay.
- Fire from somebody without a finished task is still living fire. It carries you, not them.

## Dropped

| Idea | Why |
| --- | --- |
| Two hands, one heartbeat | pairs. Somebody is left over with an odd number, and Caleb wants more than four later |
| The offered hand | being sure of one person is enough |
| Everybody sees the choices and may change them for thirty seconds | whoever changes in the last second knows most |
| Whoever finished may see one true face | seeing one human makes you completely safe |
| Accusing | feels like luck, and with several converted any finger is often right |
| Two lanterns hold somebody inside | counting |
