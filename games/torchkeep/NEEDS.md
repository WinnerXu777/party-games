# Needs: Torchkeep (`torchkeep`) — Real-Time State-Sync Prototype

Prototype built to demonstrate **Server-Authoritative State Sync (20 Hz)** for 2.5D co-op 闯关 games without editing `server/`, `platform/`, `lobby/`, or `tools/`.

## What Claude would add to run this across 4 real phones

1. **Dependency-free WebSocket endpoint (`server/ws.js`, ~100 lines RFC 6455):**
   - Route: `GET /ws/realtime/:code?token=...`
   - Per room: holds `TorchkeepSim.createWorld(...)`, ticks at 20 Hz (`setInterval(..., 50)`), consumes `{ t: "in", seq, dx, dy, atk, dash }` messages, and broadcasts `TorchkeepSim.makeSnapshot(world, ack)` at 20 Hz.
2. **Client transport swap:** `games/torchkeep/net-loop.js` isolates all packet queueing cleanly — replacing `c2sQueue`/`s2cQueue` with `new WebSocket(...)` requires zero changes to `sim.js` or the 2.5D renderer.
3. **Registry:** Not registered in `games.json` yet (prototype); also skipped by `tools/test-engines.js` because it uses `sim.js` rather than turn-based `engine.js`. See `docs/realtime-sync-design.md` for full wire spec.

## Look refresh (look/prototypes, 2026-12-18)

- **Doc vs code:** the refine doc says the view is "about 170 px tall" with 6–8 px characters; in the code the canvas was a fixed 520x360 drawn at `height:auto`, so it was about 250 px tall at 390 px wide. Heroes were 16x22 canvas px, shown at about 11x15 px. The page now uses a sharp, DPR-scaled canvas with an iso projection fitted to its size. Heroes are about 25 px tall at 390 px wide.
- **View height:** the 10x8 map is wider than it is tall, so on a phone the width sets the zoom. A full 55dvh box left about half of it empty. The box is `min(55dvh, 0.9 × width)` (min 290 px), and the solid-wall left and right tips may crop by about half a tile.
- **Refresh:** the loopback "server" lives in the page, so a refresh starts a new run at stage 1. Keeping a run across a refresh needs the real WebSocket server described above.
- **Engine request (small):** the snapshot has no event list, so the page works out hits, defeats, plate presses and the gate by diffing render state. A per-tick `events` array in `makeSnapshot` (slash hit, enemy defeated, hero down or revived, shockwave) would let the page drop that guesswork and stay correct when packets are lost.
- **Balance note:** with three bots the run usually clears in 8–12 s. The bots stand on plates and kill the slimes before a human player has done much (in test plays "You" ended with 0–1 slimes). That is fine for a netcode demo, but a real game needs slower or less helpful bots.
