import 'QUARTER';
// the names that ../../panel.js knows a city by; the rest is for trying things out (?still)
import { ready, live, herds } from './crowd.js';
let mood = 'day'; const wait = setInterval(() => { const T = window.trial; if (!T) return; clearInterval(wait);
  window.city = { ready: () => ready, herds: () => herds?.H, camera: T.camera, time: m => T.mood(mood = m), info: () => ({ moodName: mood, ...T.info() }), free: (x, y, z) => T.stand(x, y, z) !== null, three: T.three, go: k => { T.go(k); T.eye(); }, live, step: () => {}, draw: () => { T.eye(); T.shade(); T.draw(); }, pose: (x, y, z, yaw, pitch) => { T.at(x, y, yaw, pitch, z - 1.6); T.eye(); } };
  import('../../panel.js');                                                            // it looks for the canvas, which the town makes late
}, 100);
