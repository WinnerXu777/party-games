# Server-Authoritative State Sync: Design & Prototype

Prototype architecture for **live real-time shared-room 2D / 2.5D co-op 闯关 (stage-clearing) games** on this platform. Built in `games/torchkeep/` as a playable reference without modifying `server/`, `platform/`, `lobby/`, or `tools/`.

## 1. Why Server-Authoritative State Sync (20 Hz)

For 2 to 4 phones on casual Wi-Fi or 4G playing a shared real-time dungeon/platformer together:

- **Lockstep** freezes the whole room when one phone stalls.
- **Rollback (GGPO)** teleports everyone when one phone hits a 400 ms Wi-Fi spike.
- **Server-Authoritative State Sync** isolates latency: if one player lags, *only* that player's hero rubber-bands; everyone else keeps moving smoothly.

| Property | Choice | Why |
|---|---|---|
| Server tick rate | **20 Hz** (`dt = 50 ms`) | Light CPU (~0.1 ms/tick/room in Node), smooth enough for PvE co-op action |
| Client render rate | **60 fps** (`requestAnimationFrame`) | Smooth visuals via prediction + interpolation |
| Your hero | **Client-Side Prediction + Reconciliation** | Zero perceived input lag; replays unacked inputs on top of server snapshots |
| Teammates & enemies | **Entity Interpolation** (`100 ms` buffer) | Renders other entities between the two most recent snapshots so they glide |
| PvE hitboxes | **Generous server-side checks** | No complex PvP lag-compensation rewind needed for co-op monsters |
| Transport (for Claude) | **Dependency-free WebSocket** (`server/ws.js`, ~100 lines RFC 6455) | Low overhead at 20 Hz; falls back cleanly to local loopback for testing |

## 2. Shared Simulation Contract (`games/<id>/sim.js`)

The same pure module runs on the server (authoritative world) and on each phone (client-side prediction):

```js
Sim.TICK_HZ = 20;
Sim.DT = 0.05;

Sim.createWorld(config)                  // -> authoritative state (plain JSON)
Sim.stepWorld(state, inputsBySeat, dt)   // -> advances world by 1 tick (mutates clone or returns next)
Sim.predictPlayer(player, input, world, dt) // -> pure local step for CSP & reconciliation
Sim.makeSnapshot(state, ackSeqs)         // -> compact JSON snapshot (~300–500 bytes for 4p + 6 enemies)
Sim.botInput(state, seat)                // -> AI co-op teammate input { dx, dy, act }
```

## 3. Wire Protocol (for future `server/ws.js`)

Endpoint: `GET /ws/realtime/:code?token=...` (HTTP `101 Switching Protocols`, RFC 6455 text frames).

### Client → Server (sent at 20 Hz while input changes, or heartbeat every 100 ms)

```json
{ "t": "in", "seq": 42, "dx": 1, "dy": 0, "atk": 1, "dash": 0 }
```

### Server → Client (broadcast at 20 Hz, ~400 bytes)

```json
{
  "t": "snap",
  "tick": 180,
  "serverTime": 1797370000000,
  "stage": 1,
  "doorOpen": false,
  "ack": [42, 39, 41, 38],
  "players": [
    { "id": 0, "x": 4.2, "y": 3.8, "hp": 3, "atkCd": 0, "dashCd": 0, "down": false }
  ],
  "enemies": [
    { "id": 1, "kind": "slime", "x": 7.1, "y": 4.0, "hp": 2 }
  ],
  "plates": [true, false],
  "status": "play"
}
```

### Client-Side Prediction & Reconciliation Loop (`games/torchkeep/net-loop.js`)

1. Every 50 ms, sample joystick/keys, increment `seq`, push `{ seq, input }` to `pendingInputs[]`, send to server, and run `Sim.predictPlayer(localHero, input, world, DT)` immediately.
2. When snapshot `snap` arrives:
   - Store `snap` in a 16-entry `snapBuffer[]` timestamped with arrival time for **Entity Interpolation** (`renderTime = now - 100ms`).
   - Read authoritative `srvHero = snap.players[mySeat]` and `ackedSeq = snap.ack[mySeat]`.
   - Drop all `pendingInputs` with `seq <= ackedSeq`.
   - Start from `srvHero` and replay every remaining `pendingInputs` entry through `Sim.predictPlayer`.
   - Measure position delta between old predicted hero and reconciled hero; if `delta > 0.05` tiles, log a reconciliation event (and smoothly blend visual offset over 80 ms so small corrections never visibly snap).

## 4. Three 2D / 2.5D Co-op 闯关 Game Designs

1. **Torchkeep (Built prototype in `games/torchkeep/`) — 2.5D Isometric Co-op Dungeon**
   - 2–4 heroes clear **3 stages** (Courtyard → Twin-Plate Vault → Ember Golem Sanctum).
   - Stand on glowing floor pressure plates together to unlock the exit gate; slash patrolling slimes and dodge boss shockwaves; stand inside a downed teammate's golden circle to revive them.
   - Pure 2D tile physics in `sim.js`, rendered in **2.5D isometric projection** on `<canvas>` with zero image files.
2. **Skybridge (Design) — 2D Side-Scrolling Co-op Platformer**
   - 2–4 players cross 3 sky-island stages. One player holds a bridge lever while others leap across and drop a rope ladder; shared 3-heart team pool; server-authoritative gravity & moving platforms at 20 Hz.
3. **Slime Foundry (Design) — Top-Down 2.5D Wave & Conveyor Arena**
   - 2–4 players defend a foundry furnace through 3 waves + Boss, carrying fuel cells onto conveyor belts while dodging lava surges and splitting slimes.

## 5. Testing Under Flaky Mobile Wi-Fi

`games/torchkeep/index.html` runs the **real 20 Hz authoritative server + CSP + reconciliation + 100 ms interpolation** over an in-browser loopback network simulator with presets:
- **0 ms (LAN)**
- **80 ms ± 20 ms (Home Wi-Fi)**
- **180 ms ± 50 ms + 8% packet loss (Flaky 4G / busy Wi-Fi)**

Toggle the **Netcode HUD** to inspect live RTT, predicted vs authoritative ghost outline, and reconciliation count.
