# Needs: Laser Tag Maze (`lasermaze`) — POC

Uses 20 Hz Server-Authoritative State Sync (`sim.js` + `net-loop.js`). Ready to wire into a future `server/ws.js` room tick loop (see `docs/realtime-sync-design.md`).

## Look refresh (look/prototypes)

- **Spawn protection (sim change, not done).** The doc saw "TAGGED" on every frame; that was mostly the old overlay text sitting over the whole view. Measured in `sim.js` with bots, a player who stands still is tagged about 3 times in 60 s, but 2 of those 3 come within 1.25 s of respawning, and in the browser you are often tagged in the first 3 s. Please add about 2 s of invulnerability after a respawn (skip targets with `spawnT > 0` in the hit check) and send `spawnT` in the snapshot; the page would then draw a blinking shield outline. Respawning at `SPAWNS[(i + tick) % 4]` can also put you next to a rival: picking the spawn farthest from other players would help.
- The canvas is now sharp (`devicePixelRatio`) at about 55dvh, with the ray count scaled to the width. The latency picker moved into the settings sheet.
- Tags are detected in the page from `respawnT` and score changes. A `tagged {by, target}` event in the snapshot would let the page show who tagged you.
- A refresh starts a new match (the loopback session lives in the page).

## Done (Claude)

- Respawns come back at the spawn point farthest from the other players with a 2 s shield (`spawnT` in the snapshot; firing drops it). The page could draw a blinking outline while `spawnT > 0`.
