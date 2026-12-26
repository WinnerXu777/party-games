// What lies round the Opera Stage: the garden with its ponds, bridges and trees (web/garden), and in the east, behind a round gate, the Ancestral Hall (web/hall). The tour (manor.js) and One Too Many (games/toomany/src/yard.js) join them to the courtyard the same way.
// The ground to walk on there is in beyond.json (tools/toomany-ground.js), which knows the same shut and open doors.
import { planted, watered } from './garden.js';
import { stare, weep } from './eyes.js';

export const BRIDGES = [[11, 0.67, 17.7, 2.93], [-17.7, 0.67, -11, 2.93]];      // the garden brings the whole bridges, the courtyard's own files only have a coarse half ("instead" in live/garden.json)
export const GATE = { x: 30.2, y0: 0.58, y1: 3.02, top: 2.45, wall: 3.4 }, WALL = [[29.45, -5.4, 31.2, 9.0, [71]]];      // the round gate to the Ancestral Hall, and the stretch of the garden's wall that the hall brings itself
export const GROUND = [[0, 0, 1], 31, 20];      // where the moon throws shadows once the garden is there
export const CUT = [...BRIDGES, ...[-2.85, 2.85].map(x => [x - 0.56, 10.86, x + 0.56, 11.02, { only: [10], top: 3.36 }, 'house'])];      // for loadRoom: the bridges, and the boards behind the two stage doors
const NORTHWALL = [[-15.3, 23.4, 15.3, 24.7, [71], 'house']];      // where the family house stands, the wall round the garden goes
const EVERY = Array.from({ length: 256 }, (_, i) => i), FRONT = [42.4, 9.12, 47.98, 9.7];      // the north wall of the side lane: the hall brings one, and the Counting House its own front
const PONDS = [[10.95, -13.5, 24.6, 9], [-24.6, -13.5, -10.95, 9]];

/* The garden. trees: its two files without their endings; far: [[picture, [x, y, z], how bright its brightest part is], ...]; opens: the courtyard was loaded with cut: BRIDGES and gives them up now. Afterwards the look needs sky: 1, because each far picture has its own brightness */
export async function joinGarden(room, { base, basis, look, trees, far, width = 720, opens = false, progress }) {
  const [, garden] = await Promise.all([room.join({ base, light: look.light, keep: true, progress, cut: [...WALL, ...NORTHWALL], opens }), planted(room, { url: `${base}${trees}.ktx2`, list: `${base}${trees}.json`, basis, keep: true, bare: [[30.2, -6, 48, 10], [-15.5, 21, 15.5, 33], [-4.6, 11, 4.6, 22]] }), room.surroundings(far.map(([f, at, top]) => ({ url: `${base}${f}.webp`, at, top })), 36)]);
  return { garden, pond: watered(room, { height: -0.62, areas: PONDS, width }) };
}
/* The Ancestral Hall. Until it is there, the wall of the garden is shut. */
export async function joinHall(room, { base, look }) {
  await room.join({ base, light: look.light, keep: true, add: base + 'add/', gate: GATE, opens: true, cut: [[...FRONT, { only: EVERY, from: 0.4 }, 'counting']], sky: { url: base + look.picture, at: [32.4, 1.65, -1.8], top: look.sky } });
  room.set('hall.sideDoor', 'shut'); for (const d of ['hall.passageDoor2', 'hall.passageDoor3']) room.set(d, 'open');      // the way to the grotto is shut until joinGrotto's open(); and a way round behind the altar, so that nobody is trapped there
}
/* The family house behind the stage (web/house), through the two stage doors. Its files are in axes of their own, PLACE moves them. Shut until open() is called.
   Gives back: open(), the doors give way; step(eye, ms), in every frame before room.step: the curtains part for whoever comes near, and the portraits look at them; weep(ms), with the time since a portrait began to weep. */
const PLACE = [0, 0.2, -22.6], NORTH = 22.6, BACK = 10.9, DOORS = [['stage.doorOut', -2.85, 'house.yard.stageDoorW', 'house.stop.stageW'], ['stage.doorIn', 2.85, 'house.yard.stageDoorE', 'house.stop.stageE']], ROOMS = ['servants', 'lady', 'living', 'master', 'child'];
const AREA = { outside: [-14.6, 10.95, 14.6, 31.6], servants: [-14.5, 23.1, -9.4, 29.4], lady: [-9.2, 23.1, -4.1, 29.4], living: [-3.9, 23.1, 3.9, 29.4], master: [4.1, 23.1, 9.2, 29.4], child: [9.4, 23.1, 14.5, 29.4] };
export async function joinHouse(room, { base, look }) {
  const Z = {}, common = { light: look.light, keep: true, place: PLACE, sharp: 128 };
  Z.outside = await room.join({ ...common, base: base + 'outside/', area: AREA.outside, opens: 'house' }); Z.upper = await room.join({ ...common, base: base + 'upper/' });
  for (const k of ROOMS) Z[k] = await room.join({ ...common, base: `${base}${k}/`, area: AREA[k], moonSize: 512, add: `${base}${k}/add/` });
  const objects = await fetch(base + 'living/objects.json').then(r => r.json()); for (const o of objects.objects) for (const p of o.parts) if (p.gaze) p.gaze.at = [p.gaze.at[0], p.gaze.at[1] + NORTH, p.gaze.at[2] + PLACE[1]];
  const eyes = stare(room, objects), cry = weep(room, objects), curtains = DOORS.map(([id, x]) => ({ id, x, open: false })), house = Object.values(Z), rest = room.zones.filter(z => !house.includes(z)); let open = false, wept = false;
  const DOORWAY = DOORS.map(([, x]) => ({ y: BACK, x0: x - 0.62, x1: x + 0.62, top: 3.75 })), roomAt = p => { for (const k in AREA) if (k !== 'outside') { const [a, b, c, d] = AREA[k]; if (p.x > a && p.x < c && -p.z > b && -p.z < d) return k; } return null; };
  /* What hides what. South of the back wall of the stage only an open curtain shows the yard. In the yard the rest of the manor is what rises over the walls. In a room there is only the room, and the yard before it */
  room.sights.push(p => {
    const south = -p.z < BACK, ways = open ? DOORWAY.filter((g, i) => curtains[i].open).map(g => room.behind(g, p)) : [], through = b => ways.some(f => f(b)), at = south ? null : roomAt(p), box = b => b.userData.reach || b.userData.box;
    for (const z of rest) for (const b of z.blocks) if (b.visible && !south) b.visible = !at && (box(b).max.y > 3 || through(box(b)));
    for (const k in Z) for (const b of Z[k].blocks) b.visible = south ? through(box(b)) : !at || k === at || k === 'outside';
    if (south && !open) return; for (const b of Z.upper.blocks) if (!south && at) b.visible = false;
  });
  return {
    open() { if (open) return; open = true; for (const [, , leaf, stop] of DOORS) { room.set(leaf, 'open', 900); const s = room.part(stop); if (s) s.show(false); } for (const k of ROOMS) for (const d of ['front', 'back']) room.set(`house.${k}.${d}Door`, 'open'); },
    get isOpen() { return open; },
    step(eye, ms) {
      const x = eye.x, y = -eye.z; for (const c of curtains) { const near = open && Math.hypot(x - c.x, y - 10.6) < 2.4; if (near !== c.open) { c.open = near; room.part(c.id).turn(near ? -1.4 : 0, 600); } }
      if (Math.abs(x) < 6 && y > 21 && y < 31) eyes([x, y, eye.y], ms);
    },
    weep(ms) { if (!wept) wept = !cry('living.portrait2', ms); }
  };
}

/* The Counting House (web/counting), north of the side lane of the Ancestral Hall. The lane is shut until open() is called; the grotto at its end stays shut then. */
const DESK = [38.1, 9.4, 48.3, 21], SHOP = { y: 9.4, x0: 46.6, x1: 47.6, top: 2.6 };
export async function joinCounting(room, { base, look }) {
  const before = room.zones.slice(), Z = await room.join({ base, light: look.light, keep: true, place: [43, 0.45, -9.4], area: DESK, add: base + 'add/', sharp: 128, moonSize: 512, opens: 'counting' }); let open = false; room.set('counting.front_door', 'shut');
  room.sights.push(p => {
    const north = -p.z, inside = p.x > DESK[0] && p.x < DESK[2] && north > DESK[1] && north < DESK[3], yard = inside && north > 17.1, box = b => b.userData.reach || b.userData.box, see = open && p.x > 38 && (inside || north > 7.2) ? room.behind(SHOP, p) : () => false;
    for (const b of Z.blocks) b.visible = inside || p.x > 30.2 && (see(box(b)) || box(b).max.y > 3.2 || north > 7.2 && north < 9.6 && box(b).min.z > -10.2);      // from outside: its front on the lane, what the open door shows, and the roof
    if (inside) for (const z of before) for (const b of z.blocks) if (b.visible) b.visible = !yard && -box(b).max.z < SHOP.y && see(box(b)) || yard && box(b).max.y > 3.2;
  });
  return { zone: Z, inside: p => p.x > DESK[0] && p.x < DESK[2] && -p.z > DESK[1] && -p.z < DESK[3], get isOpen() { return open; }, open() { if (open) return; open = true; room.set('hall.sideDoor', 'open', 900); room.set('counting.front_door', 'open', 900); for (const d of ['counting.counter_gate', 'counting.back_door']) room.set(d, 'open'); } };
}

/* The Rockery Grotto (web/grotto), at the end of the side lane beside the Ancestral Hall. It was built looking north and stands looking east. Shut until open() is called. */
export const ROCK = [48.75, 10.62, 50.65, 13.6], VAULT = [48.1, 13.55, 51.6, 17.65], MOUTH = [48.95, 9.95, 50.45, 10.65];      // the Apothecary's stair and its room: the grotto's rock gives way there (its own files know nothing of that room)
const CAVE = [48, -9, 73, 25], LANE = { x: 48, y0: 7.75, y1: 9.25, top: 2.6 };
export async function joinGrotto(room, { base, look }) {
  const before = room.zones.slice(), Z = await room.join({ base, light: look.light, keep: true, place: [48, 0.31, -8.5], turn: true, area: CAVE, add: base + 'add/', sharp: 128, cut: [[40, 9.2, 47.95, 21.5, { only: EVERY }, 'apothecary'], [...MOUTH, { only: EVERY, top: 2.66, from: 0.36 }, 'apothecary'], [...ROCK, { only: EVERY, top: 2.66 }, 'apothecary'], [...VAULT, { only: EVERY, top: 1.66 }, 'apothecary']] }); let open = false; room.set('grotto.gateWest', 'shut'); room.part('beyond.west').show(false);
  room.sights.push(p => {
    const north = -p.z, inside = p.x > 48 && north > CAVE[1] && north < CAVE[3], lane = !inside && p.x > 42 && north > 7.4 && north < 9.6, see = open && (inside || lane) ? room.behind(LANE, p) : () => false, box = b => b.userData.reach || b.userData.box;
    for (const b of Z.blocks) b.visible = inside || see(box(b)); if (inside) for (const z of before) for (const b of z.blocks) if (b.visible) b.visible = see(box(b)) || p.x < 53.5 && box(b).max.y > 3.2;
  });
  return { get isOpen() { return open; }, open() { if (open) return; open = true; room.set('hall.sideDoor', 'open', 900); room.set('grotto.gateWest', 'open', 900); room.part('side_lane_end').show(false); } };
}

/* The Apothecary (web/apothecary), half under the rock of the grotto: a stair leads down from its forecourt. Its second door, to the grotto's tunnel, stays barred: the last metre between the two is not modelled. Join it after the grotto. */
const CURE = [48.1, 10.65, 52.3, 17.5], STAIR = { y: 10.65, x0: 49.2, x1: 50.2, top: 2.5, base: -0.9 };
export async function joinApothecary(room, { base, look }) {
  const before = room.zones.slice(), Z = await room.join({ base, light: look.light, keep: true, place: [48.46, -0.84, -13.55], area: CURE, add: base + 'add/', sharp: 128, moonSize: 512, opens: 'apothecary', drop: [7] });      // 7: the box of earth it was baked in
  room.part('apothecary.stop.lane').show(false); room.set('apothecary.tunnel_door.bar', '1'); let open = false;
  room.sights.push(p => {
    const north = -p.z, stair = p.x > 48.75 && p.x < 50.65 && north > CURE[1] && north < 13.6, inside = stair || p.x > CURE[0] && p.x < 51.2 && north >= 13.4 && north < CURE[3], near = p.x > 48 && north > -9 && north < 25, box = b => b.userData.reach || b.userData.box;
    const see = open && (inside || near && north < STAIR.y) ? room.behind(STAIR, p) : () => false;
    for (const b of Z.blocks) b.visible = inside || see(box(b)) || near && !inside && -box(b).max.z < 11 && north > 8;
    if (inside) for (const z of before) for (const b of z.blocks) if (b.visible) b.visible = -box(b).max.z < STAIR.y && see(box(b));
  });
  return { zone: Z, get isOpen() { return open; }, open() { if (open) return; open = true; room.set('apothecary.lane_door', 'open', 900); room.set('apothecary.curtain', 'open'); } };
}

/* The cellar under the stage (web/cellar). It is not joined to the stage above it: it lies 60 metres further north, by itself, and whoever goes through the trapdoor is put there. So nothing of it is ever seen from outside, nor the other way round. */
export async function joinCellar(room, { base, look }) {
  const NORTH = 60, before = room.zones.slice(), Z = await room.join({ base, light: look.light, keep: true, place: [0, 0, -NORTH], area: [-4.4, NORTH + 5, 4.4, NORTH + 11], add: base + 'add/', sharp: 128, moonSize: 512 });
  room.sights.push(p => { const inside = -p.z > NORTH; for (const b of Z.blocks) b.visible = inside; if (inside) for (const z of before) for (const b of z.blocks) b.visible = false; });
  return { zone: Z };
}
