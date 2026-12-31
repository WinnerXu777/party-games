// The light of the city of 450 on the living people: how it works stands in ../floorlight.js.
import { COMMON, LIGHT } from './look.js'; import { painter as paint } from '../floorlight.js';
export { FloorLight } from '../floorlight.js'; export const painter = (U, floor) => paint({ COMMON, LIGHT, key: 'six' }, U, floor);
