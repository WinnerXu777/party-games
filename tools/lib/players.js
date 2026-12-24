/* For the page tests: who is playing on the shared picker (platform/crew.js).
     await people(ctxOrPage, ['Ann', 'Bo'])     before the page opens: these people are saved on the phone and picked
     await seats(page, 4)                       on a setup screen: press − or + until four are playing */
const ANIMALS = ['fox', 'panda', 'frog', 'rabbit', 'cat', 'penguin', 'dog', 'owl', 'pig', 'lion', 'duck', 'elephant'], COLORS = ['#EE4F3C', '#3E9BF3', '#F6C318', '#22A56C', '#8B57E8', '#FF9430', '#FF86A6', '#16B4BA', '#8CCB3F', '#3C55CF', '#DB4FBE', '#A56E48'];
const people = (c, names) => c.addInitScript(v => { if (!localStorage.getItem('party-games.crew.v1')) localStorage.setItem('party-games.crew.v1', v); }, JSON.stringify({ list: names.map((name, i) => ({ id: 'p' + i, name, animal: ANIMALS[i % 12], color: COLORS[i % 12] })), last: names.map((_, i) => 'p' + i), mine: null }));
const seats = async (p, n) => { for (let g = 0; g < 24; g++) { const now = +await p.innerText('.pgc-step output'); if (now === n) return; await p.click(`.pgc-step [data-k="${now < n ? 'more' : '-'}"]`); } throw new Error('the picker never reached ' + n + ' players'); };
module.exports = { people, seats };
