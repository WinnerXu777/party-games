# Needs: Torchkeep (`torchkeep`) — Real-Time State-Sync Prototype

Prototype built to demonstrate **Server-Authoritative State Sync (20 Hz)** for 2.5D co-op 闯关 games without editing `server/`, `platform/`, `lobby/`, or `tools/`.

## What Claude would add to run this across 4 real phones

1. **Dependency-free WebSocket endpoint (`server/ws.js`, ~100 lines RFC 6455):**
   - Route: `GET /ws/realtime/:code?token=...`
   - Per room: holds `TorchkeepSim.createWorld(...)`, ticks at 20 Hz (`setInterval(..., 50)`), consumes `{ t: "in", seq, dx, dy, atk, dash }` messages, and broadcasts `TorchkeepSim.makeSnapshot(world, ack)` at 20 Hz.
2. **Client transport swap:** `games/torchkeep/net-loop.js` isolates all packet queueing cleanly — replacing `c2sQueue`/`s2cQueue` with `new WebSocket(...)` requires zero changes to `sim.js` or the 2.5D renderer.
3. **Registry:** Not registered in `games.json` yet (prototype); also skipped by `tools/test-engines.js` because it uses `sim.js` rather than turn-based `engine.js`. See `docs/realtime-sync-design.md` for full wire spec.
