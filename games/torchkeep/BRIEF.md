# Torchkeep (`torchkeep`) — 2.5D Co-op 闯关 State-Sync Prototype

**Players:** 1–4 (human + 3 AI co-op teammates locally; ready for 2–4 phones over WebSocket)
**Architecture:** Server-Authoritative State Sync (20 Hz) + Client-Side Prediction + Server Reconciliation + Entity Interpolation (100 ms buffer)
**Art:** Zero images required — procedural 2.5D isometric `<canvas>` dungeon.

## Stages

1. **Stage 1 · Outer Courtyard** — Clear 2 slimes and stand on the rune plate to unlock the gate.
2. **Stage 2 · Twin-Plate Vault** — Hold both rune plates simultaneously (co-op teammates help) to open the vault.
3. **Stage 3 · Ember Golem Sanctum** — Dodge the Ember Golem's telegraphed crimson shockwave (Dash!) and defeat it to win.

## Controls

- **Mobile (360 px portrait):** Left-thumb virtual joystick pad + right-thumb **Slash** & **Dash** buttons (`>= 56 px`).
- **Desktop:** `WASD` or Arrow keys to move, `Space` to Slash, `Shift` to Dash.
- **Netcode Lab bar:** Switch simulated network conditions live between **LAN (0 ms)**, **Wi-Fi (80 ms)**, and **Flaky 4G (180 ms + 8% loss)** and toggle the **Server Ghost** outline to see Client-Side Prediction & Reconciliation in real time.
