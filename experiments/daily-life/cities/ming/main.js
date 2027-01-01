import './page.js';
// the names that ../../panel.js knows a city by; the rest is for trying things out (?still)
import { ready, herds } from './crowd.js';
import * as look from './look.js';
import * as walk from './walk.js';
const T = window.trial; window.city = { herds: () => herds?.H, ready: () => T.ready() && ready, camera: look.camera, three: look.three, time: T.mood, info: () => ({ ...T.info(), moodName: T.info().mood }), free: (x, y, z) => !walk.blocked(x, y, z, 0.22), go: T.go, live: T.live, step: () => {}, draw: T.draw, pose: (x, y, z, yaw, pitch) => { const c = Math.cos(pitch); T.pose(x, y, z, x + Math.sin(yaw) * c, y + Math.cos(yaw) * c, z + Math.sin(pitch)); } };
import '../../panel.js';
