/* The drawn signs of the page. guest(): somebody as the others see them, a cloth in their colour over the face and the headdress of the night, with a sign on the cloth for whoever cannot tell the colours apart.
   It stands for a person wherever the page means one: who is here, the choice at the gate, the last page. o: an outfit (outfits.js); lamp: with the lantern beside them, true while it burns, false when it is out */
const SIGN = { red: '<circle cx="22" cy="28" r="4.4"/>', yellow: '<path d="M22 22.6l5.6 9.8H16.4z"/>', green: '<path d="M17.7 23.7h8.6v8.6h-8.6z"/>', purple: '<path d="M20 22.6h4v3.5h3.5v4H24v3.5h-4v-3.5h-3.5v-4H20z"/>' };
const HAT = {
  feathers: '<path d="M19 14C17 2 7 1 2.5 11M25 14C27 2 37 1 41.5 11" fill="none" stroke="#E0A654" stroke-width="2.4" stroke-linecap="round"/><path d="M14.5 17.5l-.5-7 4.5 3.5L22 7l3.5 7 4.5-3.5-.5 7z" fill="#E0A654"/>',
  wings: '<g fill="#2B1D18" stroke="#E0A654" stroke-width="1.7"><ellipse cx="8" cy="13.5" rx="7" ry="3"/><ellipse cx="36" cy="13.5" rx="7" ry="3"/><path d="M14.5 17.5v-6.5h3.5V6h8v5h3.5v6.5z"/></g>'
};
export function guest(o, { lamp, size = 32 } = {}) {
  const c = o.ui, out = lamp === false; return `<svg class="guest" width="${size}" height="${size}" viewBox="0 0 44 44" aria-hidden="true">${HAT[o.hat] || ''}<path d="M14.5 17.5h15l2.3 21.5c-6 2.6-13.6 2.6-19.6 0z" fill="${c}"${out ? ' fill-opacity=".5"' : ''}/><g fill="#140b0c">${SIGN[o.id]}</g>${lamp === undefined ? '' : `<ellipse cx="37" cy="35" rx="5" ry="6" fill="${out ? '#1a1112' : '#FFB45E'}" stroke="${out ? '#9a8d80' : '#140b0c'}" stroke-width="1.6"/>${out ? '<path d="M32 41l10-12" stroke="#9a8d80" stroke-width="1.6"/>' : ''}`}</svg>`;
}
const line = (d, box = 24) => `<svg viewBox="0 0 ${box} ${box}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICONS = {
  raise: line('<path d="M12 2.5v3.2M8.6 5.7h6.8M8.6 17.7h6.8M12 17.7v3.8"/><ellipse cx="12" cy="11.7" rx="7.6" ry="6"/><path d="M10 6c-1.6 3.6-1.6 7.8 0 11.4M14 6c1.6 3.6 1.6 7.8 0 11.4"/>'),
  ask: line('<path d="M6 16.5c1.5-1.7 1.4-3.6 1.5-6A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 4.5 4.5c.1 2.4 0 4.3 1.5 6zM10.3 19.5a1.9 1.9 0 0 0 3.4 0M12 6V3.8"/><path d="M3.5 9.5a8 8 0 0 1 2-4.2M20.5 9.5a8 8 0 0 0-2-4.2"/>'),
  sound: line('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="on" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/>'),
  tilt: line('<path d="M8.2 4.5h7.6v15H8.2z"/><path d="M4.8 8.5 2.5 12l2.3 3.5M19.2 8.5 21.5 12l-2.3 3.5"/>'),
  alone: line('<circle cx="12" cy="7" r="3"/><path d="M6.5 20.5c0-5 2-8 5.5-8s5.5 3 5.5 8"/>'),
  note: line('<path d="M6 3.8h11.5v16.4H6zM9 3.8v16.4M11.8 8.3h3.4M11.8 11.8h3.4"/>'),
  gear: line('<path d="M4 7h8M18 7h2M4 17h2M12 17h8"/><circle cx="15" cy="7" r="2.6"/><circle cx="9" cy="17" r="2.6"/>'),
  shut: line('<path d="M6 6l12 12M18 6 6 18"/>')
};
