// The light of the Qin city on the living people: how it works stands in ../floorlight.js. This city keeps the shadows of its people in a map of their own (uFolk).
import { COMMON, LIGHT } from './look.js'; import { painter as paint } from '../floorlight.js';
export { FloorLight } from '../floorlight.js'; export const painter = (U, floor) => paint({ COMMON, LIGHT, more: ['uFolk', 'uFolkM', 'uFolkOn', 'uFolkT'], key: 'qin' }, U, floor);
