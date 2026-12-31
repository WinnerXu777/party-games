# The living world: goods, money and worlds of your own

Winner's people (`../daily-life`, 3d97e90, unchanged) with purses, stores, shops, orders and prices. Parts 1 to 3 of [living-world.md](https://github.com/WinnerXu777/party-games/blob/round-eleven-manor-horror/docs/manor-horror/living-world.md), in the plain test town. Players own a world, invite friends, and live in it: lodge, work, carry, buy, sell, order and keep a stall of their own. Of part 5 the stall, spoken lines and 31 occupations are in.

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
| `stall.js` | A player's own stall: where it can stand, what goes on its shelves, the asking price, the helper and the evening |
| `talk.js`, `lines-song.js` | What the townspeople say, and names people would use for places. 230 of Antigravity's 284 lines (`ag/world-lines`), those that fit the Song and can be true here |
| `bots.mjs` | `node bots.mjs 7 1 230`: two players who use only those commands live a week. One helps in a shop, one carries loads |
| `save.js` | A whole town as plain data, and back. Version 2 writes each memory once; version 1 can still be read |
| `server/` | `worlds.js`: who may do what, pausing and catching up. `store.js`: the saves. `server.mjs`: the web part. `view.js`: what a page may see. `ways.js`: the ways to every place, worked out beforehand. `squeeze.js`: packing in small pieces. `page/`: the page |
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
- It also works out the ways to every place (`towns/ways.gz`). Before that they were found the first time somebody went there, and the map stood still for up to 15 seconds on the free server. Saves are packed in pieces with rests between them. On the free server, with two pages open, the longest gap between two pictures of the town was 0.9 s.

## Living in the town

- A newcomer has 150 coins and a free mat in the temple. A bed with a family is 12 coins a night, with meals at their table.
- A helper in a business earns 40 coins for four hours, up to 90 when the trade is learned (40 hours of work), at most eight hours a day. The work is real: a potter's helper uses up charcoal and makes pots, and without charcoal there is no work. One helper for each business.
- Loads pay 6 to 14 coins by their size, less when the shop is short of money. Players take them from the same list as the porters.
- Boats at the quay and carts at the gate sell cheaply in the daytime; shops buy what they lack at 0.8 of the day's price. A bag holds one and a half porter's loads.
- Orders are paid at once, the coins are held back, and finished work goes to those who ordered first.
- Nobody dies. A player too hungry or too tired cannot work. Whoever has no food and fewer than 12 coins gets a bowl of rice from the monks, once a day.
- The clock runs 60 times faster while everybody who is here sleeps, 24 times while they work or wait, 8 while they eat, 3 while they walk and 2 while they talk. The slowest decides, but never below 4 times while somebody waits for something, and whoever has done nothing for 20 seconds no longer counts. The page says who holds the time back.
- The page has one red button with the next sensible step and a line that says why. Work, loads, meals and stall places come as lists; one tap goes there and does it.
- Townspeople say what they think of the weather, prices, their work and what they saw or heard, in bubbles on the map and when one talks to them.
- A player whose page is closed is nowhere: no hunger, no rent, nothing lost. A load they carry waits with them.
- Tried with `bots.mjs`, before pay was lowered: in three towns of 230 people, seven days each, the helper went from 150 to 930 to 993 coins and the porter to 588 to 645, never too hungry, and all coins added up.

## A stall of one's own

- It costs 300 coins, and 8 a day for the ground, at the market, in a square, on the quay, at a gate or by a bridge. Each place draws a different number of people.
- Up to six kinds of goods. The list puts first what sells best for the money it needs. The stall orders again by itself from its till, porters bring the goods, and the owner's bag can fill it too.
- The asking price is cheap, usual or dear. Somebody must be there to sell: the owner, a friend, or a hired helper for 45 coins a day, who is a poor person of the town and gets the old job back when let go.
- Three days without paying and the place is cleared.
- Tried with players who only use these commands: 100 coins of candles, buns and tofu grew to 718 taken on the eighth day, the most promising goods to between 1,036 and 1,616, six odd goods with a helper only to between 158 and 296. With 40 coins of goods it fails.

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
- Since the evening of 31 December porters are paid by the size of the load, rice comes in cheaper but gets dearer when the town is short, children eat less, and most of the wealth tax goes to families with fewer than 60 coins a head. 14 days of 460 people with two seeds and 40 days of 230: ten waking hours without a meal happened 2, 2 and 1 times, the poorest tenth has 42 to 56 coins a head (23 to 30 before), the middle 176 to 246, and the rice shop is no longer among the richest.
- Before that, 60 days in a town of 460 and one of 230 people: every coin and good added up; ten waking hours without a meal happened 51 and 28 times; half the people had 397 and 259 coins a head or more at the end.
- A world made before 31 December, 11:40 Toronto time, keeps its old occupations but gets the new kitchens and prices.

## Not there yet

- Loans, theft and law, festivals that change what people buy.
- Players cannot own a house or a workshop, borrow or steal.
- The free server sleeps after 15 minutes without visitors. The first visit then sees Render's own waiting page for about 11 seconds.
- Every stall is called "a stall", whoever owns it. Cloth and furniture need more money than a new player has.
- With fewer than about 200 people there are too few porters for all the shops of the test town, and heavy goods get dear.
- Not tried in the real Song city, on a real phone, or with many worlds at once.
