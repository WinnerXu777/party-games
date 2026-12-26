// The Opera Stage as the game uses it: 29 of the tour's viewpoints (without the bridges), its depth maps and its walkable ground. x east, y north, metres.
const at = (id, x, y, cz = 1.65) => ({ id, p: [x, y], cz }), TOUR = '../../experiments/manor-stage-3d/';
export const operaStage = {
  start: 'gate', walk: TOUR + 'walk.json',
  pics: id => `panos/v1/even_${id}.webp`, depths: id => `${TOUR}panos/v2/depth_${id}.webp`, lit: id => `${TOUR}panos/v2/pano_${id}.webp`,
  room: { base: TOUR + 'web/stage/v1/', tex: TOUR + 'web/tex/v1/', basis: TOUR + 'web/basis/' },      // the same place as real 3D (yard.js). The pictures above are for ?look=pictures and for phones that cannot load it
  nodes: [at('gate', 0, -15.2), at('n20', 0, -12.4), at('path', 0, -9.5), at('courtyard', 0, -3), at('court_w', -6, -3), at('court_e', 6, -3), at('front', 0, 2.4), at('front_w', -7, 2.4), at('front_e', 7, 2.4),
    at('stage', 0, 7, 2.64), at('wing_w', -5.9, 8.3, 2.12), at('wing_e', 5.9, 8.5, 2.12), at('n03', -9, -8), at('n04', 9, -8), at('n05', -5, -10), at('n06', 5, -10), at('n07', -9, -1), at('n08', 9, -1), at('n09', 9, 6, 2.12),
    at('n10', -3, -6), at('n11', 3, -6), at('n12', -4, 4), at('n13', 4, 4), at('n14', -3, 10, 2.64), at('n15', 2, 10, 2.64), at('n16', -9, 8, 2.12), at('n17', -9, -5), at('n18', -8, 5, 1.93), at('n19', 9, -5)],
  beyond: { walk: TOUR + 'beyond.json', garden: TOUR + 'web/garden/v1/', hall: TOUR + 'web/hall/v1/', house: TOUR + 'web/house/v1/', houseWalk: TOUR + 'house.json', grotto: TOUR + 'web/grotto/v1/', grottoPhone: TOUR + 'web/grotto-phone/v1/', grottoWalk: TOUR + 'grotto.json', roomsWalk: TOUR + 'rooms.json', counting: TOUR + 'web/counting/v1/', apothecary: TOUR + 'web/apothecary/v1/', cellar: TOUR + 'web/cellar/v1/' }      // over the east bridge, behind the stage, and beyond the hall. Loaded while the night is already on (yard.js further). Only as real 3D
};
