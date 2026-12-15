# Boomhill: design

Branch `arcade-games`. Third game of the shared-plan family (after Bump Island and Bullseye Breeze), and the artillery game the owner first asked for ("tank fight, aim an angle and shoot, take turns"). The owner approved building it ("Yes sir") after the earlier proposal: tanks on destructible hills with wind, in **Turns** mode and a simultaneous **Volley** mode.

## Intent, goals, non-goals

A game for 2 to 8 phones where each player is a little tank on a hill: pick angle and power, fire, craters change the hill, last tank standing wins. Goals: the ordinary turn contract (no server clock, no endpoints), one shared deterministic `sim.js` used by phones, engine and bots, two modes picked by the host (`options.mode`: `turns` default, `volley`), computer players, Series via `ranking`, pass-the-phone and room. Non-goals: tank movement, real-time aiming, networked physics, power-ups beyond one heavy weapon. Anti-goals: any plan visible before it is fired in Volley; floating-point functions that differ between devices; a game that cannot end.

## Rules

- A hill 160 columns wide; ground height per column (integers, 20 to 80) from the seed. Tanks sit at evenly spaced columns (seat to slot order shuffled by the seed). A tank always rests on the ground at its column, so craters under it lower it. 100 hit points each.
- **Fire:** an angle (whole degrees 0 to 180: 0 right, 90 up, 180 left), a power (whole 10 to 100) and a weapon: **shell** (crater radius 9, up to 45 damage, unlimited) or **boulder** (radius 15, up to 70 damage, 3 per tank per game).
- **Flight** (fixed steps, + - * / only): start 5 above the tank; speed = power * 0.023; gravity 0.035 per step; wind (-5 to 5, public) adds `wind * 0.0015` sideways acceleration per step. The shell explodes on touching the ground, on touching a tank (radius 5, not the shooter for the first 10 steps) or when it leaves the sides or falls to the bottom (a miss).
- **Explosion:** every tank within `radius + 4` of the blast takes `maxDamage * (R2 - d2) / R2` (R2 = (radius+4)^2, integer division down, at least 1 inside); shooting yourself hurts. Then the ground loses the part of every column inside the blast circle (integer circle table, no square roots).
- **Turns:** alive tanks fire in seat order, one shot each turn; the wind changes after every shot. **Volley:** every alive tank aims in secret at the same time; when the last has locked in, all shells fly together step by step (ties in a step go in seat order, craters apply as they happen), then the wind changes. A tank at 0 hit points is out at the end of the shot (Turns) or volley.
- **Ending:** last tank standing wins. Everyone left destroyed in the same volley ties. After 12 shots per tank (Turns: 12 * players shots in all; Volley: 12 volleys) the game ends and survivors rank by hit points. Places: survivors by hit points (ties share), then the dead, later deaths better, equal times share.

## Engine contract (`games/boomhill/engine.js`, `sim.js`)

`id "boomhill"`, 2 to 8 players, `onlineOptions ["mode"]`, bots easy/medium/hard. One phase `aim` until `over`. Action `{type:"fire", angle, power, weapon}`. `view`: terrain heights, tanks `{seat,x,y,hp,alive,boulders}`, wind, `mode`, `turn` (Turns mode only), `planned` and `mine` (Volley), `last` (the previous shot or volley with the terrain before, per-shell sampled paths, impacts, damage), `winner`, `ranking`. No acknowledgement phase: clients finish animating `last` before showing controls. `waitingOn`: the turn seat (Turns) or alive seats that have not fired (Volley). `autoplay`: a 60-power shell toward the nearest tank.

Bots: easy aims roughly toward the nearest rival with random power; medium picks the best of 40 random shots by simulation; hard searches all angles in steps of 3 and powers in steps of 5 for both weapons, scoring rival damage, kills and self damage, assuming nobody else's shell lands first.

## Approaches considered

1. **Heightmap terrain, one shared sim (chosen).** Small state, exact integer craters, cheap bot search; one code path for Turns and Volley.
2. **Bitmap terrain.** Prettier caves but large state and sync; unnecessary.
3. **Real-time volley with a server clock.** Needs the race protocol and tolerates no pause to aim; the secret simultaneous lock-in gives the same drama.

## Deliverables

`games/boomhill/{BRIEF.md, sim.js, engine.js, test-engine.js, index.html}`, `assets/games/boomhill/manifest.json`, registration through the scaffold (with a `mode` room option), a Series test in `server/test-arcade.js`, `tools/boom-ui.js` (390 px browser check), and a note in `docs/arcade-contract.md`.
