// The Six Dynasties, about 450. White and pale cloth in fashion with the learned, vermilion for officials; striped skirts for women; undyed hemp and dark greens for the people.
const white = ['#d8d0bd', '#cfc8b8', '#c2c6bd', '#d6c9ac'], hemp = ['#b5a88c', '#a39678', '#8f8266'], dull = ['#5a6652', '#6b5a48', '#566470', '#7a6a4a'], dark = ['#2a2524', '#262a30'], bright = ['#a8402c', '#b8602f', '#4f7a78', '#8a4a5a', '#6a8a5a'];
export const SIX = {
  pattern: 5,
  kinds: {
    official: { dyes: [['#8f3022', '#9a3a28', '#2a2524', '#5a5f78'], white, dark] }, recluse: { dyes: [[...white, '#9aa89a', '#a8a0a8'], white, [...dark, ...dull]] }, elder: { dyes: [[...hemp, ...white], hemp, [...dull, ...dark]] }, traveller: { dyes: [['#6a7a5a', '#8a5a3a', '#4f6470', '#a8895a'], [...white, ...hemp], dark] }, monk: { dyes: [['#6a5f52', '#5a5650'], hemp, ['#6b3f28', '#7a4a2a']] },
    farmer: { dyes: [hemp, hemp, dull], skin: 'sun' }, boatman: { dyes: [[...hemp, ...white, '#8f4a34'], [...white, ...hemp], dull], skin: 'sun' }, potter: { dyes: [[...hemp, ...dull, '#8f4a34'], [...white, ...hemp], dull], skin: 'sun' }, guard: { dyes: [['#8f3022', '#7a4a3a'], white, dark], skin: 'sun' },
    lady: { dyes: [[...white, '#c9a86a', '#8a9ab0'], [...bright], [...bright, ...dark]], skin: 'fair' }, woman: { dyes: [[...white, '#9a3a28', '#c0a088'], [...white], ['#8f3022', '#9a3a28', '#7a4a3a']] }, workwoman: { dyes: [hemp, dull, [...dull, ...hemp]], skin: 'sun' }, maid: { dyes: [['#c9b88a', '#a8b8a8', '#c8a090'], [...bright, '#5a6a88'], ['#8f3022', '#3a4a5a']] }, granny: { dyes: [[...dull, ...hemp], dull, dark] },
    boy: { dyes: [[...hemp, '#8a9a7a'], hemp, ['#8f3022', '#4f6470']] }, girl: { dyes: [['#c87a5a', '#c9b070', '#8aa8a0'], white, ['#8f3022', '#4f7a78']] },
  },
  groups: { worker: { M: ['boatman', 'farmer', 'potter'], F: ['workwoman'] }, craft: { M: ['potter', 'potter', 'boatman'], F: ['workwoman', 'maid'] }, home: { M: ['traveller', 'potter'], F: ['woman', 'maid'] }, old: { M: ['elder'], F: ['granny'] }, child: { M: ['boy'], F: ['girl'] }, rank: { M: ['official', 'recluse', 'recluse'], F: ['lady'] }, guard: { M: ['guard'], F: ['maid'] }, monk: { M: ['monk'], F: ['woman'] } },
  special: ['guard', 'monk'],
};
