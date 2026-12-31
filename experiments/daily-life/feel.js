// The feel of a town in one place. 1 is how it is planned; change a number here, with the Street button of the page, or in the address: ?feel=people:0.6,talk:2
export const FEEL = {
  people: 1,      // how full the streets are, share of the people who live here
  hour: 3,        // minutes of real time for one hour of the town
  talk: 1,        // how often people stop for a word
  out: 1,         // how much they like tea houses, shops, walks and visits compared with staying where they are
  work: 1,        // how strongly work holds them
  feast: 1,       // how strongly feasts and shows draw them
  lamps: 0.65,    // share of the people who carry a light after dark
  legs: 1.3       // how much quicker than recorded a walk may be played before the person has to go slower
};
/** what the page offers to change: [name, words, least, most, step] */
export const KNOBS = [['people', 'People in the streets', 0.2, 1, 0.05], ['hour', 'Minutes for one hour', 0.5, 12, 0.5], ['talk', 'Stopping to talk', 0, 3, 0.1], ['out', 'Going out', 0.4, 1.8, 0.1], ['feast', 'Pull of feasts and shows', 0, 2, 0.1], ['lamps', 'Lanterns after dark', 0, 1, 0.05]];
const given = typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('feel');
if (given) for (const s of given.split(',')) { const [k, v] = s.split(':'); if (k in FEEL && Number.isFinite(+v)) FEEL[k] = +v; }
export const said = () => KNOBS.filter(([k]) => FEEL[k] !== PLAN[k]).map(([k]) => `${k}:${+FEEL[k].toFixed(2)}`).join(','); export const PLAN = { people: 1, hour: 3, talk: 1, out: 1, feast: 1, lamps: 0.65 };
