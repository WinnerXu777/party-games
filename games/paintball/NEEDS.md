# Needs: Paintball Peek (`paintball`) — POC

Uses 20 Hz Server-Authoritative State Sync (`sim.js` + `net-loop.js`). To host across real phones, wire `PaintballSim` into the shared `server/ws.js` WebSocket tick loop described in `docs/realtime-sync-design.md`.

## Look refresh (look/prototypes)

- **Bots can never be hit (sim balance, not done).** `botInput` ducks whenever a ball aimed at it is more than 52% of the way there, and the ball only lands at 100%, so every shot at a bot misses. Measured: 60 s in `sim.js` with seat 0 firing every 0.4 s, all three bots finish with `hitsTaken: 0`; in the browser "You" ends on 0 every match. Suggest a reaction chance (for example duck with probability 0.6, or only after a random 150–400 ms) so a well-timed shot can land.
- The canvas is now sharp (`devicePixelRatio`) at about 50dvh; slot positions are fractions of the canvas. The latency picker moved into the settings sheet.
- Splats are worked out in the page: when a ball disappears, a target whose `stunT` just started was hit (splat on the player, or screen-edge splats on you), otherwise the ball hit the cover (a splat that stays on that hay bale or on your plywood, up to 14 per bale). A `landed {ballId, hit}` event in the snapshot would make this exact.
- A refresh starts a new match (the loopback session lives in the page).

## Done (Claude)

- Bots now spot about 55% of incoming balls, each at its own reaction point, so a well-timed shot lands (test: 26 hits from 65 pop-up shots, before 0).
