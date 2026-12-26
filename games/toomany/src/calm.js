// The screen clears itself. After a while without a tap the task, the names, the map and the buttons at the top fade, and at once when the ghost is near. A tap, or anything new to read, brings them back.
// The small map and the notebook at the top left only grow dim: two people who played a whole night never found out about the tap (Winner, 26 December).
// Something new stays longer (READ), so that there is time to read it: the task is how people find their way.
// Only the class is set here (body.calm, see index.html). The stick, the lantern button and the buttons for what lies in front of you stay.
const LONG = 6000, READ = 11000, NEAR = 4000, TAP = 400, SLIP = 12;
export function createCalm({ body, now }) {
  let shown = now(), long = LONG, byHand = -1e9, close = false, was = ''; const hand = () => { shown = byHand = now(); long = LONG; };
  let down = null;      // a tap is short and stays where it is. Walking and looking round are not taps
  addEventListener('pointerdown', e => { down = e.target.closest && e.target.closest('#stick, #raise') ? null : { id: e.pointerId, t: now(), x: e.clientX, y: e.clientY }; }, true);
  addEventListener('pointerup', e => { if (down && e.pointerId === down.id && now() - down.t < TAP && Math.hypot(e.clientX - down.x, e.clientY - down.y) < SLIP) hand(); down = null; }, true);
  addEventListener('keydown', e => { if (e.key === 'Tab') hand(); }, true);
  return { get on() { return body.classList.contains('calm'); },
    /* may: the screen may be cleared at all now. stay: a step is being done, so what it asks for stays in sight unless the ghost is near. near: how near the ghost is, 0 to 1. news: a text that changes when there is something new to read */
    step({ may, near, news, stay }) {
      if (news !== was) { was = news; shown = now(); long = READ; } const t = now(); if (stay) shown = Math.max(shown, t - long + 1000); if (near > 0.2) close = true; else if (near < 0.08) close = false;
      body.classList.toggle('calm', !!may && (close ? t - byHand > NEAR : t - shown > long));
    } };
}
