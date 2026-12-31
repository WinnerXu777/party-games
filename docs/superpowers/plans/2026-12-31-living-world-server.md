# Living world, part 2: the world server

**Goal:** a player creates a world, invites friends with a code, leaves, and comes back to the same town, also from another device.

**Architecture:** `save.js` turns a `LivingTown` into plain data and back. `server/worlds.js` holds the rules (owner, members, codes, who may enter, pause, catching up) and knows nothing of HTTP. `server/store.js` keeps saves in files behind three functions, so that a database can take its place. `server/server.mjs` is a plain Node http server. `server/page/` is one page: my worlds, a map of the town, the owner's settings.

**Tech:** Node 22, no packages. **Spec:** "Owned worlds" in `docs/manor-horror/living-world.md` on `round-eleven-manor-horror`.

## Rules
- Keys and recovery codes are shown once and stored only as hashes. They travel in headers or bodies, never in an address.
- A friend may enter while the owner is away only if the owner has allowed it. Off at first.
- At most eight members in a world. Names from players are text, never markup.
- One town day passes for each day everybody was away, three at most.
- The last three saves are kept. A save is written to a new file first and then moved into place.
- Waking and catching up never block the other worlds for more than a moment.

## Tasks
1. `save.js`: `pack(T) -> data`, `unpack(city, data) -> LivingTown`. Test: everybody, their memories, goods, coins and loads are the same afterwards; the town lives on and adds up. What a person was just about to do is chosen anew.
2. `store.js`: `put(id, world)`, `get(id)`, `list()`, `remove(id)`. Test: a broken newest save falls back to the one before.
3. `worlds.js`: `create`, `join`, `recover`, `enter`, `leave`, `settings`, `remove member`, `tick`. Tests for every rule above.
4. `server.mjs` and the page. Tried in two browsers, on a second device by recovery code, and across a restart.

## What could bite
- The server is stopped in the middle of a day: everything since the last save is lost, so it also saves when it is told to stop.
- Somebody guesses invite codes: few tries for each address, long codes.
- The owner's connection drops for a moment: friends are not thrown out at once.
- Two devices of the same player are open together: both count as one person.
- A world saved by an older version of the code.
