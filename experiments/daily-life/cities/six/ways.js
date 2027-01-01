// The roads of the ox carriages, the riders and the droves of Jiankang: [x, y, how round the corner is]. Everybody keeps to the right. ../../../six-dynasties/tools/roads-test.js walks them all.
const SOUTH = [[5.3, -175], [5.3, -96, 4], [4.6, -62, 5]], OVER = [[1.3, -52, 4], [1.3, -44, 3], [1.3, -24, 3], [1.4, -8, 3]], BACK = [[-1.4, -8, 3], [-1.3, -24, 3], [-1.3, -44, 3], [-1.3, -52, 4]], OUT = [[-4.6, -62, 5], [-5.3, -96, 4], [-5.3, -175]];
/** from the road before the palace to the bridge over the canal in the west and out of the town */
const WEST = [[-66, 69.6, 4], [-76, 69.4, 4], [-81, 67, 3], [-81, 62.6, 2], [-83.6, 60.4, 2], [-83.6, 57.4, 2], [-81, 55, 1.6], [-81, 50.9, 1.4], [-88, 51, 2], [-98, 50.8, 3], [-119, 50.6, 4], [-176, 50]], LOOP = [[3, 2, 3], [3, 17, 3], [0, 20.4, 3], [-3, 17, 3], [-3, 2, 3]];
export const WAYS = {
  // from the south through the National Gate, over the river, up the avenue to the market and back: what the imperial road is there for
  avenue: [...SOUTH, ...OVER, ...LOOP, ...BACK, ...OUT],
  // a family of rank goes home: down the avenue, over the river, into the lane of the black coats, and round by the dyers
  rank: [...LOOP, ...BACK, [-4.6, -62, 5], [-4.4, -78, 5], [0, -87.4, 5], [19, -87.4, 3], [24, -89, 3], [59, -89, 3], [63, -89, 2], [63, -84, 2], [63, -66, 3], [60, -61, 4], [20, -59, 5], [4, -57, 4], ...OVER.slice(1), ...LOOP.slice(0, 2)],
  // rice from the barges: along the brick quay and past the palace to the other end of the town
  grain: [[-81.1, -7, 3], [-81.1, 60, 3], [-78, 65.6, 4], [-72, 65.6, 4], [-8, 65.6, 4], [98, 65.6, 4], [103, 66.5, 3], [119, 66.5, 4], [176, 66.4]],
  east: [[176, 69], [119, 68.7, 4], [103, 68.7, 3], [98, 69.6, 4], [8, 69.6, 4], ...WEST],
  // the empty carts come in by the western bridge, turn before the palace, and go out again
  west: [[-176, 51.4], [-119, 51.2, 4], [-98, 51, 3], [-88, 51, 2], [-81.1, 51, 1.6], [-81.1, 60, 3], [-77, 65.6, 4], [-10, 65.6, 3], [-7.6, 67.6, 2], [-10, 69.6, 3], ...WEST],
  // iron money from the mint to the palace: in by the gate on the right, out by the one on the left
  coins: [[-104.6, 69.6, 2], [-97.6, 69.4, 2], [-94.8, 67.6, 2], [-88.6, 67.6, 3], [-80, 67.6, 3], [-72, 65.6, 4], [-6, 65.6, 3], [1.3, 67, 3], [1.3, 79.4, 2], [5.3, 81.8, 2], [5.3, 92, 3], [0, 96.6, 3], [-5.3, 92, 3], [-5.3, 81.8, 2], [-1.3, 79.4, 2], [-1.15, 69.9, 2], [-5, 69.6, 1.6], ...WEST],
  // the guests from overseas come and go along their quay
  envoys: [[176, -18.6], [119, -18.5, 4], [102, -18.6, 4], [98, -20.8, 3], [90, -20.9, 3], [85, -18.5, 3], [67, -18.5, 2], [63.9, -19.4, 1.2], [63.9, -21.4, 1.2], [67, -22.3, 2], [85, -22.3, 3], [90, -21.1, 3], [98, -21.1, 3], [102, -22.3, 3], [119, -22.4, 4], [176, -23]],
  // the road on the south bank: cattle and pigs from the landing in the west, hay and rice straw from the fields
  bank: [[-176, -55], [-119, -55.1, 4], [-64, -55.1, 4], [-52, -59, 5], [-8, -59.4, 4], [56, -58.6, 4], [66, -51.6, 4], [84, -51.5, 4], [119, -51.6, 4], [176, -52]],
  home: [[176, -49.4], [119, -49.8, 4], [84, -49.9, 4], [65, -50.2, 4], [54, -56.4, 4], [0, -56.8, 4], [-52, -56.6, 5], [-62, -53.3, 4], [-119, -53.2, 4], [-176, -53]],
  // over the dike between the rice fields and out by the bamboo gate
  dike: [[93, -97, 3], [93, -65, 3], [90, -61, 3], [87, -56.6, 3], [87, -52.6, 2], [91, -51.5, 2], [119, -51.6, 4], [176, -52]]
};
