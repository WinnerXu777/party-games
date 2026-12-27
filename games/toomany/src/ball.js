// The child's ball: a silk ball of red and gold that rolls away from a light, along the floor and round everything that stands there (the step horse_ball).
import * as THREE from 'three';
import { cloth } from './cast.js';
const R = 0.11;
/* toward(a, b): the next corner on the way. floorZ(x, y): how high the floor is there */
export function createBall({ toward, floorZ }) {
  const sc = new THREE.Scene(), turn = new THREE.Group(), geo = new THREE.TorusGeometry(R * 0.99, 0.013, 6, 28), red = new THREE.Mesh(new THREE.SphereGeometry(R, 20, 14), cloth('#a3281c')); turn.add(red); sc.add(turn); sc.visible = false;
  for (const a of [0, 1, 2]) { const m = new THREE.Mesh(geo, cloth(a ? '#e0a654' : '#e9dcbb')); m.rotation.y = a * Math.PI / 3; turn.add(m); } { const m = new THREE.Mesh(geo, cloth('#2f6a5c')); m.rotation.x = Math.PI / 2; turn.add(m); }
  const p = { x: 0, y: 0 }, axis = new THREE.Vector3(), q = new THREE.Quaternion(); let goal = null, on = false, corner = null;
  return { sc, p, get rolls() { return !!goal; },
    /* it lies at x, y, or it rolls there. null: there is none */
    set(at) { if (!at) { on = sc.visible = false; goal = null; return; } if (goal && goal.x === at.x && goal.y === at.y || on && !goal && p.x === at.x && p.y === at.y) return; if (!on || Math.hypot(at.x - p.x, at.y - p.y) > 25) { p.x = at.x; p.y = at.y; goal = null; } else { goal = at; corner = null; } on = sc.visible = true; },
    /* gives back how far it has rolled in this picture */
    step(dt) {
      if (!on) return 0; let way = 0; if (goal) { const left = Math.hypot(goal.x - p.x, goal.y - p.y), n = corner = corner && Math.hypot(corner.x - p.x, corner.y - p.y) > 0.05 ? corner : left > 0.05 && toward(p, goal) || goal, d = Math.hypot(n.x - p.x, n.y - p.y), v = Math.min(3.4, 0.5 + left * 1.6) * dt; way = Math.min(v, d); if (d > 1e-4) { const dx = (n.x - p.x) / d, dy = (n.y - p.y) / d; p.x += dx * way; p.y += dy * way; turn.quaternion.premultiply(q.setFromAxisAngle(axis.set(-dy, 0, -dx), way / R)); } if (left <= 0.05 || left <= way) { p.x = goal.x; p.y = goal.y; goal = corner = null; } }
      turn.position.set(p.x, floorZ(p.x, p.y) + R, -p.y); return way;
    } };
}
