# Light Mobile FPS Ideas (Competitive Co-op & Compete)

Brainstorm of **8 lightweight first-person games** designed for 360 px phones (no clunky dual-stick vertical aiming) and zero-dependency HTML5 `<canvas>` rendering (procedural 2.5D perspective galleries or classic Doom/Wolfenstein-style 2.5D raycasters — zero images required).

## Why Graphics Are Not the Bottleneck (Sync Is)

- **Rendering is cheap:** A 2.5D perspective gallery, isometric dungeon (`games/torchkeep/`), or 2.5D raycaster renders at 60 fps on mobile `<canvas>` in ~2–4 ms/frame with zero libraries and zero art files.
- **Sync is the real constraint:** Live shared-world real-time play across 4–8 phones on casual Wi-Fi / 4G requires 20 Hz Server-Authoritative State Sync (WebSockets + Client-Side Prediction + Reconciliation + Entity Interpolation, see `docs/realtime-sync-design.md`).
- **Design beats raw latency:** Visible projectiles (paintballs, energy discs), cover-peek timing, and generous PvE co-op hitboxes make 80–180 ms mobile Wi-Fi feel fair — whereas twitchy hitscan PvP does not.

## Matrix

| # | Game | Mode | Pitch | Phone Controls | Render | Netcode Fit |
|---|---|---|---|---|---|---|
| 1 | **Ghost Gallery** | Competitive Co-op (2–4p) | Ride a haunted minecart together through 3 rooms; blast ghosts for combos, and focus fire with teammates to crack giant boss shields. | Tap/drag crosshair + Reload | 2.5D perspective rail-shooter | 20 Hz State Sync |
| 2 | **Bunker Breach** | Competitive Co-op (2–4p) | Guard a 180° bunker window against 3 waves of charging neon bots; cover a teammate's lane when they overheat; ranked by eliminations & saves. | Swipe to pan + tap bots | 2.5D depth-lane gallery | 20 Hz State Sync |
| 3 | **Bounty Corridor** | Competitive Co-op (2–4p) | Doom-lite 2.5D raycast dungeon: clear 3 neon floors and revive downed teammates while racing for dropped coins & boss takedowns. | Stick (move/turn) + Fire & Dash | 2.5D Raycaster | 20 Hz State Sync |
| 4 | **Skyline Spotter** | Competitive Co-op (2–6p) | Rooftop scope over a bustling stylized plaza; everyone hunts the same 60s target list ("Red Hat near Fountain"), first to tag claims the bounty. | Drag scope + Zoom + Tap | Layered 2.5D zoomable canvas | 20 Hz State Sync (or Arcade Race) |
| 5 | **Paintball Peek** | Compete PvP (2–6p) | Cover-to-cover arena duel (*Time Crisis* vibe). Hold to duck & reload, release to pop up and tap peeking rivals; slow visible paintballs mask Wi-Fi lag. | Hold to duck + tap windows | 2.5D perspective arena | 20 Hz State Sync |
| 6 | **Laser Tag Maze** | Compete PvP (2–6p) | 90-second free-for-all in a glowing neon laser-tag maze; instant 2s respawn when tagged, generous hit-cones, most tags wins. | Left move/strafe + right turn/Fire | 2.5D Raycaster | 20 Hz State Sync |
| 7 | **Ricochet Hall** | Compete PvP (2–4p) | First-person duel down a mirrored neon corridor firing slow energy discs that bounce off walls 3 times; strafe to dodge and line up bank shots. | Left/Right strafe + drag aim + Fire | 2.5D corridor perspective | 20 Hz State Sync |
| 8 | **Balloon Blitz** | Compete Range (1–8p) | 60-second first-person carnival shooting range with moving ducks, golden bonus balloons, wind sway, and bomb decoys on one shared seed. | Direct tap-to-shoot | 2.5D parallax gallery | **Arcade Race** (works today, zero WebSockets) |

## Top 3 Picks to Prototype

1. **Paintball Peek (Compete):** One-thumb mobile native, tiny authoritative state (`{ coverSlot, peeking, hp, paintballs[] }`), and visible flying paintballs make 100–180 ms Wi-Fi feel fair.
2. **Ghost Gallery (Competitive Co-op):** On-rails means zero camera-control friction on phones; shared boss weak-points create genuine sofa shouting while individual combo scores feed series `ranking(state)`.
3. **Laser Tag Maze / Bounty Corridor (2.5D Raycaster):** Classic ~150-line `<canvas>` raycaster proving our 20 Hz State Sync handles true first-person 3D-feeling movement.

## Next Step (if approved)

Prototype **Paintball Peek** or **Ghost Gallery** using the same `sim.js` + `net-loop.js` loopback State-Sync harness proven in `games/torchkeep/`, ready to plug into a future ~100-line `server/ws.js`.
