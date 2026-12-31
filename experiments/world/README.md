# The living world: goods, money and worlds of your own

Winner's people (`../daily-life`, 3d97e90, unchanged) with purses, stores, shops, orders and prices. Parts 1 and 2 of [living-world.md](https://github.com/WinnerXu777/party-games/blob/round-eleven-manor-horror/docs/manor-horror/living-world.md), in the plain test town. Players can own a world, invite friends and watch; they cannot work or trade yet.

| File | What it does |
| --- | --- |
| `book.js` | Who owns which coins and goods. Nothing moves except through here, and `check()` adds everything up |
| `prices.js` | The price rules of world-sim, with one change that is explained at the top |
| `goods.js`, `trades.js` | What there is to buy, and what each job makes and earns. Small lists of our own until Antigravity's are taken over |
| `economy.js` | Families, businesses, orders, porters, wages, rent, tax and the end of each day |
| `living.js` | `LivingTown`: steps into `Town` where a person eats, shops, works or carries |
| `run.mjs` | `node run.mjs 10 1 460`: ten days, seed 1, 460 people, one line for each day |
| `save.js` | A whole town as plain data, and back |
| `server/` | `worlds.js`: who may do what, pausing and catching up. `store.js`: the saves. `server.mjs`: the web part. `view.js`: what a page may see. `page/`: the page |
| `ledger/` | The account book as a page. `node ledger/record.mjs 60 1 460` lives a town and writes `town.json`; then serve the folder and open it |

Tests: `node --test test/*.mjs` (about half a minute).

## Try it

`node server/server.mjs`, then open http://localhost:4300. Settings: `PORT`, `DATA` (folder of the saves, `worlds/` here), `PEOPLE` in a new town (460), `PROXY=1` behind a proxy that names the caller.

## Worlds of your own

- Whoever makes a world owns it. There are no accounts: the device keeps a key, the server only its hash. A recovery code, shown once, opens the world as the same person elsewhere.
- Friends join with an invite code, eight members at most. The owner can remove somebody (which also changes the code), make a new code and delete the world. Friends may enter while the owner is away only if the owner allows it; off at first. When the owner goes, friends have two minutes before the world pauses, so a short loss of connection does no harm.
- The world runs only while somebody is in it. It is saved every three minutes, when the last one leaves and when the server is told to stop; the last three saves are kept. If the server is killed, up to three minutes are lost.
- Whoever comes back after days away finds the town living one day for each, three at most. A day costs about 6 seconds of a whole processor, so on a small server this takes minutes; the owner can skip it.
- What a person was about to do next is not saved. They stand where they were and choose anew; a porter still has the load.
- Measured: four worlds of 460 people with eight open pages take 8 % of one processor and 220 MB. A new world is ready in 0.6 s and its save is 0.5 MB packed; a page gets about 5 kB a second.
- `store.js` writes files. A server whose disk is wiped when it sleeps needs a database behind the same six functions.

## How it works

- A family has one purse and one store; a business has a till, stock and helpers. The owner's family gets what is left over at night.
- A business that runs low places an order with a workshop, a farmer or the outside. A porter fetches it, really walking there, and is paid for the load. No porter, no goods.
- A finished piece of work uses ingredients and makes goods. Without ingredients, or with full shelves, nothing is made.
- Cooked food is made when somebody orders it, from what the kitchen has.
- The streets of the town are a small part of a city. `outside` stands for the rest: it pays salaries and buys crafts, sells what the town lacks, and takes rent and tax. It is the only account that may be below zero.
- Rich families pay a land tax on what they have above 400 coins a head. Without it money piles up in a few purses.

## Not there yet

- Loans, theft and law, learning a trade, orders by players, festivals that change what people buy.
- Players have no body, purse or job in the town yet. That is part 3.
- A save from an older version is refused, not converted; there is only version 1 so far.
- With fewer than about 200 people there are too few porters for all the shops of the test town, and heavy goods get dear.
- Not tried in the real Song city.
