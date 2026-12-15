# Needs: round six

## 1. Registry & room wiring for the four new games

Each game folder has a `NEEDS.md` with its proposed `games.json` entry, `onlineOptions`, `tools/room-play.js` `MOVES` shape, and deferred tier-1 art list:

- `games/lonely/NEEDS.md` — **Lonely Number** (`lonely`), 3–8p, `onlineOptions: ["rounds"]` (5/8/12, default 8).
- `games/claim/NEEDS.md` — **Claimstake** (`claim`), 2–6p, `onlineOptions: ["size"]` (`auto`/`small`/`large`).
- `games/lantern/NEEDS.md` — **Lantern Hunt** (`lantern`), 3–6p, `onlineOptions: []`.
- `games/chain/NEEDS.md` — **Once Upon a Chain** (`chain`), 3–8p, `onlineOptions: ["rounds"]` (3/5/8, default 5).

Notes:
- `tools/room-play.js` does not yet have `MOVES` entries for `lonely`, `claim`, `lantern`, or `chain` (and they are not yet registered in `games.json`), so room-play was not run against them yet.
- `chain` has no built-in profanity filter per instructions; desired shared moderation hook is described in `games/chain/NEEDS.md`.
- Image quota is still exhausted until ~17:20 PST; zero images were generated and all four games render cleanly with pure CSS / SVG.

## 2. Older pages audit (list only, no edits made)

Pages among our older games that still have items to bring in line with the "For every game" checklist:

- `bank`: `font-size < 12px`
- `bluff`: `font-size < 12px`
- `caption`: `font-size < 12px`
- `char`: missing `platform/ui.css`, missing `#btnStart`, `font-size < 12px`
- `deepsea`: `font-size < 12px`
- `dial`: `font-size < 12px`
- `drop`: `font-size < 12px`
- `eights`: `font-size < 12px`
- `fleet`: `font-size < 12px`
- `hottake`: `font-size < 12px`
- `likely`: `font-size < 12px`
- `manor`: missing `platform/ui.css`, missing `#btnStart`, `font-size < 12px`
- `minigolf`: `font-size < 12px`
- `odd`: `font-size < 12px`
- `potato`: `font-size < 12px`
- `skull`: `font-size < 12px`
- `timeline`: `font-size < 12px`
