import './page.js';
import { ready } from './crowd.js';
import '../../panel.js';
const T = window.song;
window.city = { ready: () => T.ready() && ready, camera: T.camera, three: T.three, time: T.time, free: (x, y, z) => T.free(x, y, z), info: () => ({ mood: T.info().moodName, ...T.info() }), go: k => T.go(k), pose: (x, y, z, yaw, pitch) => { const c = Math.cos(pitch); T.look(x, y, z, x + Math.sin(yaw) * c, y + Math.cos(yaw) * c, z + Math.sin(pitch)); }, live: dt => { T.tick(dt); T.stroll(dt); }, step: () => {}, draw: T.draw, liveOnly: dt => T.stroll(dt) };
