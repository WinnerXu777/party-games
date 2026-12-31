import './page.js';
// the names that ../../panel.js knows a city by
const T = window.trial; window.city = { ...T, ready: () => T.ready() && ready, time: T.mood, info: () => { const i = T.info(); return { ...i, moodName: i.mood }; } };
import { ready } from './crowd.js';
import '../../panel.js';
