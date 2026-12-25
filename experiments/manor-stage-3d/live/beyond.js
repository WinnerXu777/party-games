// What lies round the Opera Stage: the garden with its ponds, bridges and trees (web/garden), and in the east, behind a round gate, the Ancestral Hall (web/hall). The tour (manor.js) and One Too Many (games/toomany/src/yard.js) join them to the courtyard the same way.
// The ground to walk on there is in beyond.json (tools/toomany-ground.js), which knows the same shut and open doors.
import { planted, watered } from './garden.js';

export const BRIDGES = [[11, 0.67, 17.7, 2.93], [-17.7, 0.67, -11, 2.93]];      // the garden brings the whole bridges, the courtyard's own files only have a coarse half ("instead" in live/garden.json)
export const GATE = { x: 30.2, y0: 0.58, y1: 3.02, top: 2.45, wall: 3.4 }, WALL = [[29.45, -5.4, 31.2, 9.0, [71]]];      // the round gate to the Ancestral Hall, and the stretch of the garden's wall that the hall brings itself
export const GROUND = [[0, 0, 1], 31, 20];      // where the moon throws shadows once the garden is there
const PONDS = [[10.95, -13.5, 24.6, 9], [-24.6, -13.5, -10.95, 9]];

/* The garden. trees: its two files without their endings; far: [[picture, [x, y, z], how bright its brightest part is], ...]; opens: the courtyard was loaded with cut: BRIDGES and gives them up now. Afterwards the look needs sky: 1, because each far picture has its own brightness */
export async function joinGarden(room, { base, basis, look, trees, far, width = 720, opens = false, progress }) {
  const [, garden] = await Promise.all([room.join({ base, light: look.light, keep: true, progress, cut: WALL, opens }), planted(room, { url: `${base}${trees}.ktx2`, list: `${base}${trees}.json`, basis, keep: true, bare: [[30.2, -6, 48, 10]] }), room.surroundings(far.map(([f, at, top]) => ({ url: `${base}${f}.webp`, at, top })), 36)]);
  return { garden, pond: watered(room, { height: -0.62, areas: PONDS, width }) };
}
/* The Ancestral Hall. Until it is there, the wall of the garden is shut. */
export async function joinHall(room, { base, look }) {
  await room.join({ base, light: look.light, keep: true, add: base + 'add/', gate: GATE, opens: true, sky: { url: base + look.picture, at: [32.4, 1.65, -1.8], top: look.sky } });
  room.set('hall.sideDoor', 'shut'); for (const d of ['hall.passageDoor2', 'hall.passageDoor3']) room.set(d, 'open');      // no way to the grotto yet; and a way round behind the altar, so that nobody is trapped there
}
