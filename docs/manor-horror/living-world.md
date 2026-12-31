# The living world: work, money and a shared town

**Proposed, 31 December 2026. Waits for Caleb. Nothing is built.** Caleb wants the city to have a backend like [world-sim](https://github.com/WinnerXu777/world-sim), with occupations that matter.

## The idea

The daily life of the cities (`experiments/daily-life`, `claude/project-thread-5lecbg`) gives every person a home, a job, a day and a memory. It has no goods, no money and no way for a player to take a job, and `memory.js` saves memories only. world-sim has goods, stalls, prices, wages, loans, theft and law, for a small village in Python.

Recommended: rewrite world-sim's rules in JavaScript as their own module beside `town.js`, run both on a Node server, one town for each group of friends, and let the city pages draw what the server says. world-sim itself is not used as the server: its own reports measure 69 ms a step for 50 people, with a limit of 50 ms.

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

1. Goods and money for the Song jobs in the plain test town, with a ledger page. 30 town days must run without a shop that stays empty for good or a hungry person nobody can explain.
2. The world server: one town for each group, saved and continued.
3. Players lodge, get hired, work, get paid, buy, sell and order, on a simple map.
4. The Song city page shows the server's town. Needs small additions in `town.js`, so it waits for Winner's handover.
5. Loans, theft and law, stalls of one's own, new occupations, then the other dynasties.

New code goes into `experiments/world/` on a branch of its own. No file of Winner's side is changed before the handover.

## Open

- One town for each group of friends (recommended), one world for everybody, or one's own device only? Caleb decides.
- For Winner: is daily life finished, and from when may `town.js` be changed? Is anybody on Qin, Chunqiu, Six Dynasties or 1910? Was money, player jobs or a shared world already planned somewhere?
