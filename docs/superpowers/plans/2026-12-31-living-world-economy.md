# Living world, part 1: goods and money

**Goal:** the people of a Song town make, carry, sell, buy and use up real goods for real coins, without players and without a server.

**Architecture:** `LivingTown` in `experiments/world/living.js` extends the `Town` of `experiments/daily-life` and overrides a few of its methods; no file of the daily life is changed. The economy is a class of its own (`economy.js`) on top of a double-entry book (`book.js`) and pure price rules (`prices.js`). What each job makes and earns is data (`trades.js`, `goods.js`), so that Antigravity's lists can replace it.

**Tech:** Node 22, ES modules, `node --test`, no packages. **Spec:** `docs/manor-horror/living-world.md` on `round-eleven-manor-horror`.

## Rules for every task
- Coins are whole numbers and only move between accounts. Only the account `outside` may be below zero.
- Goods appear only by harvest, catch, work or import, and vanish only by being eaten, used, worn out or exported.
- All state of the economy is plain JSON, because part 2 saves it.
- The same seed gives the same town.

## Tasks
1. `book.js`, `prices.js` with tests: `Book.pay(from, to, coins, why) -> bool`, `move(from, to, good, n) -> bool`, `make(to, good, n, why)`, `use(from, good, n, why) -> bool`, `check() -> string[]`; `scarcity(demand, supply)`, `ask`, `wholesale`.
2. `goods.js`, `trades.js` with tests: every job of the Song town has a way to earn, every good that is used has a source, every good that is sold has a buyer.
3. `economy.js`, `living.js`: households with a purse and a store, businesses with a till and stock, orders carried by porters, work that uses and makes goods, meals and shopping, wages, rent, tax.
4. `run.mjs`: lives a number of days and says what is wrong. Balance until 60 days pass for three seeds.
5. `ledger.html`: any day of a recorded run: prices, purses, shops, who went hungry and why.

## What could bite (each has a test)
- A person is swept into a procession while carrying a load: the goods stay with them and arrive later.
- A shop runs out of money: it orders less, and says so in the ledger.
- A family without anybody who earns.
- A good that nobody brings any more: its price rises to three times the value, no further.
- A town with a kind of shop missing.
