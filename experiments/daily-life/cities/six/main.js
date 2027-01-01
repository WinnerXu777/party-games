import './page.js';
// the names that ../../panel.js knows a city by; the rest is for trying things out (?still)
import { ready, eye, live, herds, lost } from './crowd.js';
const wait = setInterval(() => { const T = window.trial; if (!T) return; clearInterval(wait);
  window.city = { lost: () => lost, herds: () => herds?.H, ready: () => ready, camera: eye, time: async m => T.mood(m), info: () => ({ moodName: T.L.mood, ...T.info() }), free: (x, y, z) => T.walk.free(x, y, z), three: T.L.renderer, go: k => { T.go(k); T.draw(); }, live: dt => live(dt, T.walk.me), step: () => {}, draw: () => { live(.0001, T.walk.me); T.redraw(); }, pose: (x, y, z, yaw, pitch) => { const c = Math.cos(pitch); T.walk.me.x = x; T.walk.me.y = y; T.walk.me.z = z - 1.6; T.pose(x, y, z, x + Math.sin(yaw) * c, y + Math.cos(yaw) * c, z + Math.sin(pitch), T.walk.where(x, y, z - 1.6)[1]); } };
}, 100);
import '../../panel.js';
