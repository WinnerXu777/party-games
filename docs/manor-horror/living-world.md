# The living world: work, money and a shared town

**Decided by Caleb, 31 December 2026; parts 1 to 3 and the first half of part 5 are built on `round-eleven-living-world` and run on a free test address.** Caleb wants the city to have a backend like [world-sim](https://github.com/WinnerXu777/world-sim), with occupations that matter.

## The idea

The daily life of the cities (`experiments/daily-life`, `claude/project-thread-5lecbg`) gives every person a home, a job, a day and a memory. It has no goods, no money and no way for a player to take a job, and `memory.js` saves memories only. world-sim has goods, stalls, prices, wages, loans, theft and law, for a small village in Python.

The way: rewrite world-sim's rules in JavaScript as their own module beside `town.js`, run both on a Node server, one saved world for each owner, and let the city pages draw what the server says. world-sim itself is not used as the server: its own reports measure 69 ms a step for 50 people, with a limit of 50 ms.

## Owned worlds, like Minecraft (Caleb, 31 December)

| | |
| --- | --- |
| Owner | Whoever creates a world. No accounts: the device keeps a secret key for each world, the server only its hash. A recovery code or QR code opens the world as its owner on another device |
| Friends | Invited with a code or link, up to eight people. Each keeps a character, purse and job in that world. The owner can remove somebody and change the code |
| Owner away | Friends can enter only if the owner has allowed it; off at first (picked for Caleb, who may change it) |
| Pause | The world stops when nobody is in it and catches up on at most three missed days |
| Saves | About half a megabyte packed for 460 people without goods. The last three are kept |
| Where | Decided by Caleb: a free Render server that sleeps, plus a free Neon database that does not expire (1 GB). Free plans only. The address of the database is a secret and stands only in the server's settings on Render |

Four worlds of 460 people together took 219 MB of memory in Node, with eight pages open; the free Render server has 512 MB and a tenth of a processor. There it was tried with one world at a time.

## What was measured (31 December, 3d97e90, plain test town, in the cloud)

| | |
| --- | --- |
| One town day, 460 people, steps of 1.5 s | about 5 s of computing |
| Same seed twice | the same town |
| Same seed, steps of 0.1 s in place of 1.5 s | a different town, so one side must own it: the server |
| Orders to walk somewhere | about 3 a second |
| Memories of 460 people | 4.5 MB after six days, 0.7 MB packed |

Not tried: a real city in place of the test town, and a real server.

## Rules to take over

| Rule | In world-sim |
| --- | --- |
| Prices from demand and supply, between 0.5 and 3 times the value; a shop sells at 1.25 and buys at 0.6 | `systems/market/book.py` |
| Day wages | `systems/labour/book.py` |
| Loans | `systems/credit/book.py` |
| Law: 1.5 times the value of what was stolen | `systems/justice/law.py`, `docket.py` |
| Hungry: own food, work, buy, swap, beg, borrow, steal, by conscience | `systems/actions/ladder.py` |
| Orders with payment held until collected | `systems/commission/` |

New here: goods used up and made by each job, other kinds of pay, learning a trade, saving a whole town. Nothing comes from nowhere: only harvests, boats and carts bring goods in.

## Steps

1. Goods and money for the Song jobs in the plain test town, with a ledger page. **Built, dcc4975.** In 60 days with 460 people, somebody went ten waking hours without a meal 87 times in 27,600 days lived, and coins and goods added up every night. Known weak points: one rice shop for the whole test town gets very rich, about a quarter of the families live from hand to mouth, sellers of fans, pots, incense and meat hardly live from their shops, and below about 200 people there are too few porters. Since 0e27c6f it has 51 goods and 31 of Antigravity's occupations: in 60 days a town of 460 people had 51 such days of hunger and one of 230 had 28, shops of pots, fans and incense live from their trade, and rice is sold at stalls too, though the big rice shop is still rich.
2. The world server: worlds with an owner, invites and saves, and a page with a map from above. **Built, ec0b8ea.** Tried with the real server and three browsers: a friend joined by link and both saw the same town; the server was stopped and started and the town went on at the same minute; the recovery code opened the world as its owner on another device. Four worlds of 460 people with eight pages: 8 % of one processor, 220 MB. It is on a free test address since 31 December: a world went on at the same minute across a new version of the server. Seen there: the picture of the town sometimes stops for up to nine seconds. Catching up on three missed days may take minutes there; not measured. How it works: `experiments/world/README.md`
3. Players lodge, get hired, work, get paid, buy, sell and order, on a simple map. **Built, 50bbbe1.** Two bots that use only the players' commands lived a week in each of three towns of 230 people: the shop helper went from 150 coins to between 930 and 993, the porter to between 588 and 645, neither went hungry, and everything added up. The rules and numbers are in `experiments/world/README.md`. Work is probably paid too well; with Antigravity's goods they end a week with 650 to 1,150 coins.
4. The Song city page shows the server's town. Needs small additions in `town.js`. Winner has handed the cities over; this step waits for Caleb's yes to the plan in step 4 of "Take over and finish the dynasty cities". **Nothing of it is built before that** (Caleb, 31 December).
5. Loans, theft and law, stalls of one's own, new occupations, then the other dynasties. **Built so far (d5d39d1): 31 occupations, a stall of one's own, and townspeople who speak.** Caleb left it to us to judge the flat map (31 December), so it was played on two phone-sized screens, as a new player and as an invited friend. What was wrong and is mended:
   - The map stood still for up to 15 seconds. The ways to all places are now worked out beforehand and saves are packed in pieces: the longest gap on the free server was 0.9 s.
   - A friend who did nothing held the time back for everybody. Four hours of work with a friend present now take about half a minute.
   - Nothing said what to do, and work was only found by opening shops one by one. There is now one red button with the next step, and lists of work, loads, meals and stall places.
   - Talking meant chasing people. They now wait, and say one of 230 lines from `ag/world-lines`, also in bubbles on the map.
   - Pay and prices: a helper earns 40 to 90 coins for four hours, a load pays 6 to 14. The poorest tenth has 42 to 56 coins a head (23 to 30 before), and the rice shop is no longer among the richest.
   - A stall costs 300 coins and 8 a day. With a well chosen stock it takes 700 to 1,600 coins a day after a week; with a bad one it stays poor or is cleared.

   Still open: loans, theft and law, houses and workshops of one's own, more occupations, the other dynasties.

New code goes into `experiments/world/` on a branch of its own. No file of Winner's side is changed before the handover.

## Open

- May friends enter while the owner is away? Only if the owner has allowed it, off at first. Picked for Caleb, who may change it.
- For Winner: is daily life finished, and from when may `town.js` be changed? Is anybody on Qin, Chunqiu, Six Dynasties or 1910? Was money, player jobs or a shared world already planned somewhere?
