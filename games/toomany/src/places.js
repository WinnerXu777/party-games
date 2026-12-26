// What each part of the manor sounds like when nothing happens. sound.js multiplies its wind, crickets, music and echo with these, and plays one of `small` now and then.
//   wind, cric, song   1: as loud as in the courtyard        echo   how much the walls give back        small   sounds of the place       gap   seconds from one to the next, [least, most]
// None of this means anything: it is never the ghost. So all of it is quiet, and all of it stops when the house holds its breath.
const YARD = { wind: 1, cric: 1, song: 1, echo: 0.7, small: ['board'], gap: [16, 34] };
const ROOM = { wind: 0.35, cric: 0, song: 0.55, echo: 0.55, small: ['board', 'board', 'tick'], gap: [7, 17] };
export const PLACES = {
  stage: YARD, garden: { wind: 1.35, cric: 1, song: 0.7, echo: 0.35, small: ['water'], gap: [3, 8] },
  forecourt: { ...YARD, wind: 1.1, cric: 0.5, song: 0.5 }, hall: { wind: 0.06, cric: 0, song: 0, echo: 1.3, small: ['tick'], gap: [18, 40] },      // the dead of the house: nothing at all, and then wood on wood
  backyard: { ...YARD, cric: 0.4, song: 0.6, small: ['drip', 'board'], gap: [9, 20] }, house: ROOM, counting: { ...ROOM, small: ['bead', 'board'], gap: [9, 22] }, apothecary: { ...ROOM, small: ['tick', 'board', 'drip'], gap: [8, 18] },
  grotto: { wind: 0.8, cric: 0, song: 0.25, echo: 1.7, small: ['drip'], gap: [2, 7] }, cellar: { wind: 0.12, cric: 0, song: 0.2, echo: 1.5, small: ['drip', 'drip', 'board'], gap: [3, 9] }
};
/* region and area as tasks.js names them */
export const placeOf = (region, area) => (area === 'backyard' ? 'backyard' : region === 'hall' && area !== 'altar' && area !== 'behind' ? 'forecourt' : PLACES[region] ? region : 'stage');
