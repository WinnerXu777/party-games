// What lies over the picture during the opening and the endings: the lines, the skip button with one dot for each player, the three moves the player makes, and the title in blood.
import { blood, clamp, ss } from './puppets.js';
import { PAGE } from './theatre.js';

const CSS = `#tale { position: fixed; inset: 0; z-index: 8; pointer-events: none; } #tale > * { position: absolute; }
  #tale canvas { inset: 0; width: 100%; height: 100%; }
  #tale .line { left: 0; right: 0; bottom: 23.5%; text-align: center; white-space: pre; font-weight: 600; font-size: clamp(1.1rem, 6.3vw, 1.9rem); line-height: 1.18; text-shadow: 0 0 9px #000, 0 0 9px #000, 0 1px 3px #000; opacity: 0; transition: opacity .35s; } #tale .line.on { opacity: 1; } #tale .line.free { white-space: normal; text-wrap: balance; padding: 0 16px; } #tale .line.mid { bottom: 47%; }
  #tale .skip { pointer-events: auto; right: calc(10px + env(safe-area-inset-right)); top: calc(54px + env(safe-area-inset-top)); min-height: 44px; border-radius: 22px; padding: 0 16px; font: inherit; font-weight: 600; color: var(--ink); background: rgba(16,10,12,.66); border: 1px solid rgba(217,164,65,.45); display: flex; align-items: center; gap: 9px; cursor: pointer; touch-action: manipulation; } #tale .skip[disabled] { cursor: default; font-weight: 400; }
  #tale .skip i { width: 8px; height: 8px; border-radius: 50%; border: 1px solid var(--gold); margin-left: -4px; } #tale .skip i:first-of-type { margin-left: 0; } #tale .skip i.on { background: var(--gold); }
  #tale .move { opacity: 0; transition: opacity .3s; } #tale .move.on { opacity: 1; } #tale .tip { font-weight: 600; font-size: 1.12rem; color: #7FE0A6; text-shadow: 0 0 7px #000, 0 1px 3px #000; text-align: center; text-wrap: balance; }
  #tale .walk { left: calc(16px + env(safe-area-inset-left)); bottom: calc(26px + env(safe-area-inset-bottom)); width: 122px; height: 122px; border-radius: 50%; border: 2px solid var(--line); background: radial-gradient(circle, rgba(217,164,65,.10), rgba(16,10,12,.6) 70%); } #tale .walk b { position: absolute; left: 34px; top: 34px; width: 50px; height: 50px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #cfa964, #8a6426 60%, #4b340f); box-shadow: 0 3px 10px #000; } #tale .walk .tip { position: absolute; left: 136px; top: 0; bottom: 0; width: 9rem; display: grid; align-items: center; text-align: left; }
  #tale .lift { right: calc(16px + env(safe-area-inset-right)); bottom: calc(38px + env(safe-area-inset-bottom)); width: 96px; height: 96px; border-radius: 50%; border: 2px solid var(--line); background: rgba(140,66,18,.75); display: grid; place-items: center; font-weight: 600; } #tale .lift svg { position: absolute; left: -10px; top: -10px; width: 112px; height: 112px; transform: rotate(-90deg); } #tale .lift circle { fill: none; stroke: #7FE0A6; stroke-width: 5; stroke-dasharray: 1; stroke-linecap: round; } #tale .lift .tip { position: absolute; right: 112px; top: 0; bottom: 0; width: min(11rem, 46vw); display: grid; align-items: center; text-align: right; } #tale .lift.down { background: rgba(200,104,30,.85); }
  #tale .turn { left: 0; right: 0; bottom: 11%; } #tale .turn svg { display: block; width: 150px; height: 26px; margin: 8px auto 0; fill: none; stroke: rgba(217,164,65,.8); stroke-width: 2.5; }
  #tale .finger { position: absolute; width: 52px; height: 52px; margin: -26px 0 0 -26px; border-radius: 50%; border: 3px solid rgba(244,235,217,.75); background: rgba(244,235,217,.22); transition: opacity .25s; }
  @media (orientation: landscape) and (max-height: 520px) { #tale .line { font-size: 1.15rem; bottom: 14%; } #tale .line.free { white-space: normal; text-wrap: balance; padding: 0 16px; } #tale .line.mid { bottom: 44%; } #tale .turn { left: auto; right: calc(16px + env(safe-area-inset-right)); width: 200px; bottom: 12%; } }`;

/* t(key, values): the words. n: how many may skip; mine: this phone's seat, or null when it only watches */
export function createPlaybill({ t, onSkip }) {
  if (!document.getElementById('tale-css')) { const s = document.createElement('style'); s.id = 'tale-css'; s.textContent = CSS; document.head.append(s); }
  const el = document.createElement('div'); el.id = 'tale'; el.innerHTML = `<canvas width="${PAGE.w}" height="${PAGE.h}" hidden></canvas><div class="line" role="status" aria-live="polite"></div>
    <div class="move walk"><b></b><span class="finger"></span><span class="tip"></span></div><div class="move lift"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" pathLength="1" stroke-dashoffset="1"/></svg><span class="word"></span><span class="finger" style="left:62%;top:70%"></span><span class="tip"></span></div>
    <div class="move turn"><div class="tip"></div><svg viewBox="0 0 150 26" aria-hidden="true"><path d="M148 13H4M16 3 4 13l12 10"/></svg><span class="finger" style="top:auto;bottom:-13px"></span></div><button class="skip" hidden></button>`;
  document.body.append(el); const $ = q => el.querySelector(q), cv = $('canvas'), ink = cv.getContext('2d'), line = $('.line'), skip = $('.skip'), walk = $('.walk'), lift = $('.lift'), turn = $('.turn'); let said = '', clear = 0, dots = '', shown = null;
  walk.querySelector('.tip').textContent = t('do_walk'); lift.querySelector('.tip').textContent = t('do_raise'); lift.querySelector('.word').textContent = t('raise'); turn.querySelector('.tip').textContent = t('do_look'); skip.onclick = () => onSkip && onSkip();
  return { el, ink,
    say(text, mid) { if (text === said) return; said = text; clearTimeout(clear); if (text) { line.textContent = text; line.classList.toggle('mid', !!mid); line.classList.toggle('free', !text.includes('\n')); line.classList.add('on'); } else { line.classList.remove('on'); clear = setTimeout(() => { line.textContent = ''; }, 400); } },
    /* list: true for each player who has skipped; mine: whether this phone has */
    skip(list, mine) { const k = list ? list.map(x => (x ? 1 : 0)).join('') + (mine ? 'm' : '') : ''; if (k === dots) return; dots = k; skip.hidden = !list; if (list) { skip.disabled = !!mine; skip.innerHTML = `<span></span>${list.map(x => `<i class="${x ? 'on' : ''}"></i>`).join('')}`; skip.firstChild.textContent = t(mine ? 'skipped' : 'skip'); } },
    hush(on) { skip.style.visibility = on ? 'hidden' : ''; },                       // nothing on the glass while it looks at you
    /* which: walk, lift, turn or null. p: how much of it is done. beat: seconds, moves the finger that shows how. touched: the player has begun */
    move(which, p = 0, beat = 0, touched = false) {
      if (which !== shown) { shown = which; for (const m of [walk, lift, turn]) m.classList.remove('on'); if (which) ({ walk, lift, turn })[which].classList.add('on'); } if (!which) return; const q = ss(0.1, 0.55, beat % 1.4 / 1.4);
      if (which === 'walk') { const x = touched ? p.x * 36 : 36 * q, y = touched ? p.y * 36 : 0; walk.querySelector('b').style.transform = `translate(${x}px,${y}px)`; const f = walk.querySelector('.finger'); f.style.left = 59 + x + 'px'; f.style.top = 59 + y + 'px'; f.style.opacity = touched ? 0 : 1; }
      if (which === 'lift') { lift.querySelector('circle').style.strokeDashoffset = 1 - clamp(p); lift.classList.toggle('down', touched); const f = lift.querySelector('.finger'); f.style.opacity = touched ? 0 : 1; f.style.transform = `scale(${1.15 - 0.3 * q})`; }
      if (which === 'turn') { const f = turn.querySelector('.finger'); f.style.left = `calc(50% + ${62 - 124 * (touched ? clamp(p) : q)}px)`; f.style.opacity = touched ? 0.45 : 1; }
    },
    /* the title: characters one under the other, written in blood; s: seconds since the first */
    title(s, big, name, night, fade = 1) {
      cv.hidden = !(s >= 0 && fade > 0); if (cv.hidden) return; ink.setTransform(1, 0, 0, 1, 0, 0); if (cv.width !== innerWidth * 2 || cv.height !== innerHeight * 2) { cv.width = innerWidth * 2; cv.height = innerHeight * 2; } ink.clearRect(0, 0, cv.width, cv.height); const k = Math.min(cv.width / PAGE.w, cv.height / PAGE.h); ink.setTransform(k, 0, 0, k, (cv.width - PAGE.w * k) / 2, (cv.height - PAGE.h * k) / 2);
      const a = ss(0, 0.12, s) * fade, list = [...big], top = list.length > 3 ? 330 : 420; ink.textAlign = 'center'; list.forEach((g, i) => { if (s > i * 0.22) { ink.globalAlpha = a; blood(ink, g, PAGE.w / 2, list.length > 3 ? top + i * 178 + (i === 1 ? -20 : i > 1 ? -46 : 0) : top + [0, 170, 370][i], list.length > 3 ? 190 : 200, 1, s - i * 0.22 - 0.3, { color: 'rgba(176,18,12,.98)' }); } });
      ink.textAlign = 'center'; ink.fillStyle = '#F4EBD9'; ink.font = '600 58px "Crimson Pro","Noto Serif SC",serif'; ink.globalAlpha = a * ss(1.1, 1.6, s); const y = list.length > 3 ? 1040 : 990; ink.fillText(name, PAGE.w / 2, y); ink.font = '400 36px "Crimson Pro","Noto Serif SC",serif'; ink.fillStyle = '#D9A441'; ink.fillText(night, PAGE.w / 2, y + 54);
    },
    untitle() { cv.hidden = true; }, remove() { clearTimeout(clear); el.remove(); }
  };
}
