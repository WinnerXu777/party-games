import './page.js';
// the names that ../../panel.js knows a city by; the rest is for trying things out (?still)
import { ready, live, herd } from './crowd.js';
const T = window.trial, L = T.L; window.city = { ready: () => T.ready() && ready, herds: herd, camera: L.camera, three: L.three, time: T.mood, free: (x, y, z) => T.free(x, y, z), info: () => ({ moodName: L.mood, ...L.work(), ...T.info() }), go: T.go, pose: T.pose, live: dt => live(dt, ...T.eye()), step: () => {}, draw: () => { live(0.0001, ...T.eye()); L.draw(); } };
import '../../panel.js';
