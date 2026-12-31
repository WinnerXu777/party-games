// What there is to buy in the Song town. A small list to begin with; Antigravity's list (experiments/world-data/goods) will take its place.
// value: coins for one piece on an ordinary day. A meal's rice costs 6, so one day's rice for a grown-up is 18; that is `base_value` 1 in Antigravity's list.
// markup: what a shop adds, 1.25 if nothing is said; food is dear to nobody's profit. spoils: the share of a shop's or family's store that goes bad in a night.
// lot: what one porter carries. from: where it arrives when nobody in town makes it ('quay' by boat, 'edge' by road). ship: outside traders buy it.
const g = (id, name, zh, value, lot, o = {}) => [id, { id, name, zh, value, lot, from: null, ship: false, markup: 1.25, landed: 0.7, spoils: 0, ...o }];
export const GOODS = Object.fromEntries([
  g('rice', 'rice', '米', 6, 60, { from: 'quay', food: true, markup: 1.05, landed: 0.88 }), g('vegetable', 'vegetables', '菜', 2, 50, { from: 'edge', food: true, spoils: 0.12 }), g('fish', 'fish', '魚', 6, 20, { from: 'quay', food: true, landed: 0.85, spoils: 0.2 }), g('meat', 'pork', '豬肉', 9, 16, { from: 'edge', food: true, spoils: 0.15 }),
  g('charcoal', 'charcoal', '炭', 1, 120, { from: 'edge' }), g('tea', 'tea leaves', '茶', 2, 80, { from: 'quay' }), g('wine', 'wine', '酒', 8, 30, { ship: true }),
  g('hemp', 'hemp', '麻', 8, 24, { from: 'edge' }), g('dye', 'dye', '染料', 6, 24, { from: 'quay' }), g('cloth', 'cloth', '布', 60, 8, { ship: true }), g('fine_cloth', 'dyed cloth', '彩帛', 95, 8, { ship: true }),
  g('iron', 'iron', '鐵', 15, 16, { from: 'quay' }), g('tool', 'iron tools', '鐵器', 60, 8, { ship: true }), g('timber', 'timber', '木料', 15, 12, { from: 'quay' }), g('furniture', 'furniture', '家具', 90, 3, { ship: true }), g('pot', 'pots', '陶器', 10, 24, { ship: true }),
  g('herb', 'herbs', '藥材', 8, 24, { from: 'quay' }), g('medicine', 'medicine', '藥', 24, 12), g('paper', 'paper', '紙', 3, 60, { from: 'quay' }), g('book', 'books', '書', 60, 10, { ship: true }),
  g('incense', 'incense', '香', 3, 60, { from: 'quay' }), g('fan', 'fans', '扇', 20, 24, { from: 'quay' }), g('trinket', 'combs, flowers and toys', '雜貨', 8, 40, { from: 'quay' })
]);
/** cooked when somebody orders it. price: what the pieces cost over the counter, and `work` coins on top */
export const DISHES = {
  tea: { name: 'a cup of tea', zh: '點茶', of: { tea: 1, charcoal: 1 }, work: 2 }, wine: { name: 'a cup of wine', zh: '酒', of: { wine: 1 }, work: 2 },
  bowl: { name: 'rice with greens', zh: '菜飯', of: { rice: 1, vegetable: 1, charcoal: 1 }, work: 3, meal: true }, fish_bowl: { name: 'fish soup and rice', zh: '魚羹', of: { rice: 1, vegetable: 1, fish: 1, charcoal: 1 }, work: 6, meal: true }, meat_bowl: { name: 'roast pork and rice', zh: '爊肉', of: { rice: 1, vegetable: 1, meat: 1, charcoal: 1 }, work: 8, meal: true }
};
/** what a household wears out: pieces for each person in a day when money is neither short nor plenty */
export const WEAR = { cloth: 1 / 45, fine_cloth: 1 / 130, pot: 1 / 18, tool: 1 / 110, furniture: 1 / 220, medicine: 1 / 22, incense: 1 / 5, fan: 1 / 40, trinket: 1 / 10, book: 1 / 200 };
