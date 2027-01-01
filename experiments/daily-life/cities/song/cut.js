// What the living Song city leaves out because nobody can see it. Each can be switched while the city runs, so that the speed test can compare; ?before switches all of them off.
const on = typeof location === 'undefined' || !new URLSearchParams(location.search).has('before');
export const CUT = {
  shade: on,     // a thing goes into the near or the far half of the shadow picture only if its shadow can fall there; the far half gets the simple form
  mirror: on,    // the river and the pond are mirrored only while they are in view
  plain: on,     // in the mirror there are simple forms, and no small things or people far away
  order: on,     // what is near is drawn first and the sky last, so that hidden points are not painted
  corners: on,   // the shade in corners is worked out for every second point each way, and laid on along the edges of things
  wide: on,      // of the city wall and the houses beyond only the part in view is drawn, and what is far away in its simple form
  hold: on,      // the shadows of what stands still are kept for a few pictures; the far half of the shadow picture is drawn every seventh time
  spread: on,    // choosing what is shown in which form is spread over some pictures
  rest: false    // the light of the city is being measured: draw everything
};
export const cut = v => { for (const k of ['shade', 'mirror', 'plain', 'order', 'corners', 'wide', 'hold', 'spread']) CUT[k] = v; };
