# Needs: Ghost Gallery (`ghostgallery`) — POC

Uses 20 Hz Server-Authoritative State Sync (`sim.js` + `net-loop.js`). Ready to wire into a future `server/ws.js` room tick loop (see `docs/realtime-sync-design.md`).

## Look refresh (look/prototypes)

- The canvas now sizes to its box at `devicePixelRatio` (sharp) and fills about 60dvh. The sim's coordinates are 0–1, so the taller box needs no sim change; the hit radius is a little taller than wide on a phone.
- The latency picker moved into the settings sheet (gear) under "Network test".
- Hits are detected in the page from the snapshot: a target whose hp drops flashes, and a target that disappears makes a poof. A `hit {targetId, by}` and `killed {targetId, by}` event in the snapshot would make the hit marker exact (today it shows when your score goes up).
- A refresh starts a new ride: the loopback session lives in the page and has no save. Fine for a prototype; a real room would resume from the server.
