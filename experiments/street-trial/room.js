// Where there is room: circles against the boxes of walls and things. And the world of the physics, built from the same boxes.
import { GROUP } from './ragdoll.js';
export const FIELD = [-6, -7.6, 15.5, -.32];                                        // the part of the street one can walk in
export class Room {
  constructor(walls) { this.walls = walls.filter(b => b[5] > .5); }
  hits(x, y, r) { const [a, b, c, d] = FIELD; if (x < a + r || x > c - r || y < b + r || y > d) return true; return this.walls.some(w => { const dx = x - Math.min(w[3], Math.max(w[0], x)), dy = y - Math.min(w[4], Math.max(w[1], y)); return dx * dx + dy * dy < r * r; }); }
  free(x, y, dx, dy, far) { for (let s = .1; s <= far; s += .1) if (this.hits(x + dx * s, y + dy * s, s < .5 ? .26 : .5)) return s - .1; return far; }
  out(x, y, r) { for (let k = 0; k < 4; k++) { const [a, b, c, d] = FIELD; x = Math.min(c - r, Math.max(a + r, x)); y = Math.min(d - r * .4, Math.max(b + r, y)); for (const w of this.walls) { let px = Math.min(w[3], Math.max(w[0], x)), py = Math.min(w[4], Math.max(w[1], y)), ex = x - px, ey = y - py, l = Math.hypot(ex, ey); if (l >= r) continue; if (l < 1e-6) { const s = [[x - w[0], -1, 0], [w[3] - x, 1, 0], [y - w[1], 0, -1], [w[4] - y, 0, 1]].sort((p, q) => p[0] - q[0])[0]; x += s[1] * (s[0] + r); y += s[2] * (s[0] + r); } else { x = px + ex / l * r; y = py + ey / l * r; } } } return [x, y]; }
}
export const STEP = 1 / 120;
export function physics(R, walls) {
  const world = new R.World({ x: 0, y: 0, z: -9.81 }); world.timestep = STEP; world.integrationParameters.numSolverIterations = 8; const box = (a, b, c, d, e, f) => world.createCollider(R.ColliderDesc.cuboid((d - a) / 2, (e - b) / 2, (f - c) / 2).setTranslation((a + d) / 2, (b + e) / 2, (c + f) / 2).setFriction(.9).setCollisionGroups(GROUP.world));
  box(-40, -40, -2, 40, 40, 0); for (const w of walls) box(...w); return world;
}
