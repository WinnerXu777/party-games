import { own } from './page.js';
import { ready, herd } from './crowd.js';
import { choose, inside } from './stage.js';
import { draw } from './look.js';
import { cut, CUT } from './cut.js';
import '../../panel.js';
import { speed } from './speed.js';
const T = window.song;
window.city = { ready: () => T.ready() && ready, herds: herd, camera: T.camera, three: T.three, time: T.time, free: (x, y, z) => T.free(x, y, z), info: () => ({ mood: T.info().moodName, ...T.info() }), go: k => T.go(k), pose: (x, y, z, yaw, pitch) => { const c = Math.cos(pitch); T.look(x, y, z, x + Math.sin(yaw) * c, y + Math.cos(yaw) * c, z + Math.sin(pitch)); }, live: dt => { T.tick(dt); T.stroll(dt); }, step: () => {}, draw: T.draw, choose, inside, paint: draw, liveOnly: dt => T.stroll(dt),
  /** the savings of cut.js on or off, all of them or one by name */
  cut: (v, one) => { if (one) CUT[one] = v; else cut(v); choose(true); } };

if (window.SPEED_TEST) { own.held = true; (async () => { while (!window.city.ready()) await new Promise(r => setTimeout(r, 200)); await new Promise(r => setTimeout(r, 900)); await speed(T, own); })().catch(e => { console.error(e.stack || e); }); }
