import './page.js';
// the names that ../../panel.js knows a city by; the rest is for trying things out (?still)
import { ready, live, lost, herds } from './crowd.js';
const T = window.trial, now = () => T.pos(); window.city = { lost: () => lost, herds: () => herds?.H, ready: () => T.ready && ready, camera: T.camera, three: T.three, time: T.mood, free: (x, y, z) => T.ways().free(x, y, z), info: () => ({ moodName: T.moodName(), ...T.facts, at: now().map(v => +v.toFixed(1)) }), go: T.go, pose: (x, y, z, a, b) => T.pose(x, y, z - 1.62, a, b), live: dt => live(dt, now()), step: () => {}, draw: () => { live(0.0001, now()); T.draw(); } };
import '../../panel.js';
