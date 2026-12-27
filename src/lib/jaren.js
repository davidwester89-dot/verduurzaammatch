// Terugverdientijd per maatregel als balkenlijst op de homepage. Gebruikt door de build (src/home.mjs) en in de browser (js/home.js).
import { MAATREGELEN, terugverdien } from './maatregelen.js';

export const geld = (n) => `€\u00a0${n.toLocaleString('nl-NL')}`;
export const jaarBereik = (t) => `${t.join('–')}\u00a0jaar`;
const MET_KOSTEN = Object.keys(MAATREGELEN).filter((id) => MAATREGELEN[id].kosten);

/** Rijen voor een woningtype, snelst terugverdiend eerst. lo/hi: balkbreedte in procenten (met en zonder subsidie). */
export function jaarRijen(woning) {
  const r = MET_KOSTEN.map((id) => ({ id, m: MAATREGELEN[id], t: terugverdien(MAATREGELEN[id], woning) }))
    .sort((a, b) => a.t[0] - b.t[0] || a.t.at(-1) - b.t.at(-1));
  const max = Math.max(...r.map((x) => x.t.at(-1)));
  const pct = (n) => Math.round((n / max) * 1000) / 10;
  return r.map((x) => ({ ...x, lo: pct(x.t[0]), hi: pct(x.t.at(-1)) }));
}

/** HTML van de lijst. vorige: { id: [lo, hi] } laat de balken vanaf de oude stand schuiven. */
export function jarenHtml(woning, vorige) {
  return jaarRijen(woning).map(({ id, m, t, lo, hi }) => {
    const [v0, v1] = vorige ? vorige[id] || [0, 0] : [lo, hi];
    const bespaart = m.besparingMax ? `${geld(m.besparing[woning])} tot ${geld(m.besparingMax)}` : geld(m.besparing[woning]);
    const subsidie = m.subsidie[woning] ? `subsidie ${geld(m.subsidie[woning])}` : 'geen subsidie';
    return `<li data-id="${id}" data-lo="${lo}" data-hi="${hi}"><a href="${m.gids}"><b>${m.naam.replace(' (schuin dak)', '')}</b><strong>${jaarBereik(t)}</strong><span class="jb"><u style="width:${v1}%"></u><i style="width:${v0}%"></i></span><span>Kosten ${geld(m.kosten[woning])}, ${subsidie}, bespaart ${bespaart} per jaar</span></a></li>`;
  }).join('');
}
