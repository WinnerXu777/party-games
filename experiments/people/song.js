// Song, about 1100. Quiet, washed colours; officials purple, red, green or blue by rank, common people white, black and undyed, by law.
const plain = ['#cfc6b0', '#b8ad95', '#a29881', '#d4ccb8'], dull = ['#6b6a5a', '#7a6248', '#5a6872', '#8a7450', '#4f5a50'], dark = ['#25211f', '#2c2c33'], soft = ['#a8b5a0', '#c8a88a', '#b89aa0', '#9ab0b8', '#c9b98a', '#8a9ab0'];
export const SONG = {
  pattern: 6,
  kinds: {
    official: { dyes: [['#5a2f5f', '#8f2a24', '#8f2a24', '#3f6048', '#2f4a68'], plain, dark] }, scholar: { dyes: [[...plain, '#8a9698', '#7a8a90'], plain, dark] }, elder: { dyes: [[...dull, ...plain], plain, dark] }, shopman: { dyes: [[...dull, ...dark, '#8a7a60'], plain, plain] }, monk: { dyes: [['#8a8272', '#6a645a'], plain, ['#7a4a28', '#8a5a2a']] },
    porter: { dyes: [plain, [...plain, ...dull], dull], skin: 'sun' }, farmer: { dyes: [[...plain, ...dull], plain, dull], skin: 'sun' }, cook: { dyes: [[...plain, ...dull], plain, [...dull, ...dark]] }, boatman: { dyes: [[...dull, ...plain], [...plain, ...dull], [...dark, ...dull]], skin: 'sun' }, guard: { dyes: [['#8f2a24', '#7f3a2a'], [...dark, ...dull], dark], skin: 'sun' },
    lady: { dyes: [soft, ['#d8d0c0', '#c8b0a0', '#a8b0b8', '#d0c090'], ['#8a5a3a', '#4f5a78', '#6a3a48', '#3f5a4c']], skin: 'fair' }, woman: { dyes: [[...soft, ...dull], [...plain, ...soft], [...dark, '#6a3a30', '#4a5a50']] }, workwoman: { dyes: [[...plain, ...dull], dull, [...dull, ...dark]], skin: 'sun' }, maid: { dyes: [soft, ['#a05040', '#5a7a70', '#8a6a9a', '#b08a4a'], ['#7a2f2a', '#3f5a68']] }, granny: { dyes: [dull, [...plain, ...dull], dark] },
    boy: { dyes: [[...soft, ...plain], plain, ['#8f2a24', '#3f5a4c']] }, girl: { dyes: [['#c87a6a', '#c9b070', '#9ab8a8', '#b89ab0'], plain, ['#8f2a24', '#4f5a78']] },
  },
  groups: { worker: { M: ['porter', 'boatman', 'farmer'], F: ['workwoman'] }, craft: { M: ['cook', 'shopman', 'porter'], F: ['workwoman', 'maid'] }, home: { M: ['shopman', 'shopman', 'scholar'], F: ['woman'] }, old: { M: ['elder'], F: ['granny'] }, child: { M: ['boy'], F: ['girl'] }, rank: { M: ['official', 'scholar', 'scholar'], F: ['lady'] }, guard: { M: ['guard'], F: ['maid'] }, monk: { M: ['monk'], F: ['woman'] } },
  special: ['guard', 'monk'],
};
