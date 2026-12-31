// Stands in the place of town-1910/town.js: a quarter calls run() with its list, and here the list is only kept. plan.js puts the ten lists together.
export const got = []; export const run = cfg => { got.push(cfg); return { another() {} }; };
