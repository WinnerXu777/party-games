# Needs: Paintball Peek (`paintball`) — POC

Uses 20 Hz Server-Authoritative State Sync (`sim.js` + `net-loop.js`). To host across real phones, wire `PaintballSim` into the shared `server/ws.js` WebSocket tick loop described in `docs/realtime-sync-design.md`.
