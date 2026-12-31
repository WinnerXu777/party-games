# The living world: goods and money

Winner's people (`../daily-life`, 3d97e90, unchanged) with purses, stores, shops, orders and prices. Part 1 of [living-world.md](https://github.com/WinnerXu777/party-games/blob/round-eleven-manor-horror/docs/manor-horror/living-world.md): no player, no server, the plain test town.

| File | What it does |
| --- | --- |
| `book.js` | Who owns which coins and goods. Nothing moves except through here, and `check()` adds everything up |
| `prices.js` | The price rules of world-sim, with one change that is explained at the top |
| `goods.js`, `trades.js` | What there is to buy, and what each job makes and earns. Small lists of our own until Antigravity's are taken over |
| `economy.js` | Families, businesses, orders, porters, wages, rent, tax and the end of each day |
| `living.js` | `LivingTown`: steps into `Town` where a person eats, shops, works or carries |
| `run.mjs` | `node run.mjs 10 1 460`: ten days, seed 1, 460 people, one line for each day |
| `ledger/` | The account book as a page. `node ledger/record.mjs 60 1 460` lives a town and writes `town.json`; then serve the folder and open it |

Tests: `node --test test/*.mjs` (about a minute).

## How it works

- A family has one purse and one store; a business has a till, stock and helpers. The owner's family gets what is left over at night.
- A business that runs low places an order with a workshop, a farmer or the outside. A porter fetches it, really walking there, and is paid for the load. No porter, no goods.
- A finished piece of work uses ingredients and makes goods. Without ingredients, or with full shelves, nothing is made.
- Cooked food is made when somebody orders it, from what the kitchen has.
- The streets of the town are a small part of a city. `outside` stands for the rest: it pays salaries and buys crafts, sells what the town lacks, and takes rent and tax. It is the only account that may be below zero.
- Rich families pay a land tax on what they have above 400 coins a head. Without it money piles up in a few purses.

## Not there yet

- Loans, theft and law, learning a trade, orders by players, festivals that change what people buy.
- Saving is prepared (`eco.s` is plain data), but the people of `Town` are not saved yet. That is part 2.
- With fewer than about 200 people there are too few porters for all the shops of the test town, and heavy goods get dear.
- Not tried in the real Song city.
