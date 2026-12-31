# The living world: goods, money and worlds of your own

Winner's people (`../daily-life`, 3d97e90, unchanged) with purses, stores, shops, orders and prices. Parts 1 to 3 of [living-world.md](https://github.com/WinnerXu777/party-games/blob/round-eleven-manor-horror/docs/manor-horror/living-world.md), in the plain test town. Players own a world, invite friends, and live in it: lodge, work, carry, buy, sell and order. Parts 1 to 3.

| File | What it does |
| --- | --- |
| `book.js` | Who owns which coins and goods. Nothing moves except through here, and `check()` adds everything up |
| `prices.js` | The price rules of world-sim, with one change that is explained at the top |
| `goods.js`, `trades.js` | What there is to buy, and what each job makes and earns. 51 goods, 7 dishes and drinks, 8 services. Names and recipes after Antigravity's lists, values our own |
| `newjobs.js` | 31 of Antigravity's occupations, added to the tables of the daily life while the program runs |
| `economy.js` | Families, businesses, orders, porters, wages, rent, tax and the end of each day |
| `living.js` | `LivingTown`: steps into `Town` where a person eats, shops, works or carries |
| `run.mjs` | `node run.mjs 10 1 460`: ten days, seed 1, 460 people, one line for each day |
| `players.js` | Players as people of the town: every command they have, and what their page shows |
| `bots.mjs` | `node bots.mjs 7 1 230`: two players who use only those commands live a week. One helps in a shop, one carries loads |
| `save.js` | A whole town as plain data, and back |
| `server/` | `worlds.js`: who may do what, pausing and catching up. `store.js`: the saves. `server.mjs`: the web part. `view.js`: what a page may see. `page/`: the page |
| `ledger/` | The account book as a page. `node ledger/record.mjs 60 1 460` lives a town and writes `town.json`; then serve the folder and open it |

Tests: `node --test test/*.mjs` (about half a minute).

## Try it

`node server/server.mjs`, then open http://localhost:4300. Settings: `PORT`, `DATA` (folder of the saves, `worlds/` here) or `DATABASE_URL` (Postgres; the driver `pg` is the only package), `PEOPLE` in a new town (460), `PROXY=1` behind a proxy that names the caller.

## Worlds of your own

- Whoever makes a world owns it. There are no accounts: the device keeps a key, the server only its hash. A recovery code, shown once, opens the world as the same person elsewhere.
- Friends join with an invite code, eight members at most. The owner can remove somebody (which also changes the code), make a new code and delete the world. Friends may enter while the owner is away only if the owner allows it; off at first. When the owner goes, friends have two minutes before the world pauses, so a short loss of connection does no harm.
- The world runs only while somebody is in it. It is saved every three minutes, when the last one leaves and when the server is told to stop; the last three saves are kept. If the server is killed, up to three minutes are lost.
- Whoever comes back after days away finds the town living one day for each, three at most. A day costs about 6 seconds of a whole processor, so on a small server this takes minutes; the owner can skip it.
- What a person was about to do next is not saved. They stand where they were and choose anew; a porter still has the load.
- Measured: four worlds of 460 people with eight open pages take 8 % of one processor and 220 MB. A new world is ready in 0.6 s and its save is 0.5 MB packed; a page gets about 5 kB a second.
- `store.js` writes files, `pgstore.js` writes to Postgres, for a server whose disk is wiped when it sleeps. Two servers are up for a moment when a new version takes over; the new one lets nobody in until the old one has saved and let go of its lease, and one without the lease cannot write.
- `npm ci` also makes eight new towns (`server/seeds.mjs`), because a small server needs half a minute for one. From the first moment each world goes its own way.

## Living in the town

- A newcomer has 150 coins and a free mat in the temple. A bed with a family is 12 coins a night, with meals at their table.
- A helper in a business earns 50 coins for four hours, up to 110 when the trade is learned (40 hours of work), at most ten hours a day. The work is real: a potter's helper uses up charcoal and makes pots, and without charcoal there is no work. One helper for each business.
- Loads pay the porter's 14 coins, less when the shop is short of money. Players take them from the same list as the porters.
- Boats at the quay and carts at the gate sell cheaply in the daytime; shops buy what they lack at 0.8 of the day's price. A bag holds one and a half porter's loads.
- Orders are paid at once, the coins are held back, and finished work goes to those who ordered first.
- Nobody dies. A player too hungry or too tired cannot work. Whoever has no food and hardly any money gets rice from the temple at night.
- The clock runs 40 times faster while everybody who is here sleeps, 15 times while they work, 6 while they eat and 3 while they walk, always at the pace of the slowest.
- A player whose page is closed is nowhere: no hunger, no rent, nothing lost. A load they carry waits with them.
- Tried with `bots.mjs`: in three towns of 230 people, seven days each, the helper went from 150 to 930 to 993 coins and the porter to 588 to 645, never too hungry, and all coins added up.

## How it works

- A family has one purse and one store; a business has a till, stock and helpers. The owner's family gets what is left over at night.
- A business that runs low places an order with a workshop, a farmer or the outside. A porter fetches it, really walking there, and is paid for the load. No porter, no goods.
- A finished piece of work uses ingredients and makes goods. Without ingredients, or with full shelves, nothing is made.
- Cooked food is made when somebody orders it, from what the kitchen has.
- The streets of the town are a small part of a city. `outside` stands for the rest: it pays salaries and buys crafts, sells what the town lacks, and takes rent and tax. It is the only account that may be below zero.
- Rich families pay a land tax on what they have above 400 coins a head. Without it money piles up in a few purses.

## Goods and occupations from Antigravity's lists

- Taken over: 28 more goods and 31 of the 56 new occupations that Antigravity marks for the Song, those with a place of work in our town. Left out: trades that need loans, law or a new building (pawnbroker, moneychanger, accountant, courier, martial instructor), and trades whose goods nobody here would use yet.
- Chains now run through several hands: hides, charcoal, ink, book; oilseed, oil, candle; cloth, robe; timber, charcoal, tile.
- Scribes, tinkers, matchmakers, sedan carriers, acupuncturists, painters, geomancers and latrine men are paid for a service. The family that has waited longest pays; nobody is seen walking to them.
- Finished goods also come by boat at 0.85 of their value, a little dearer than from our own makers, so a small town without a candle maker still has light.
- 60 days in a town of 460 and one of 230 people: every coin and good added up; ten waking hours without a meal happened 51 and 28 times; half the people had 397 and 259 coins a head or more at the end.
- A world made before 31 December, 11:40 Toronto time, keeps its old occupations but gets the new kitchens and prices.

## Not there yet

- Loans, theft and law, festivals that change what people buy.
- Players cannot own a stall or a house, hire people, borrow or steal.
- A save from an older version is refused, not converted; there is only version 1 so far.
- With fewer than about 200 people there are too few porters for all the shops of the test town, and heavy goods get dear.
- Not tried in the real Song city.
