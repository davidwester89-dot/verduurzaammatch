// ISDE-indicatie per jaar, voor /isde-subsidie-berekenen/. Bedragen 2026 en rekenregels: rekenen.js. Bedragen 2027: RVO 'ISDE: wat wijzigt er vanaf 2027?'
// en Staatscourant 2026, 40906 (gecontroleerd 29-12-2026).
// 'koop26' = in 2027 geplaatst, maar warmtepomp of triple glas gekocht uiterlijk 31-12-2026: daarvoor blijven de bedragen van 2026 gelden.
// Spouwmuur en hr++-glas volgen altijd de datum waarop het werk is gedaan.
import { ISDE_ISOLATIE, ISDE_WP, isde } from './rekenen.js';

export const WP_2027 = { vast: 1025, perKw: 120, aplus: 250, slim: 200, minimaal: 500 };
const M2_2027 = { spouw: 6, hrglas: 30, triple: 55 };

export const JAREN = ['2027', 'koop26', '2026'];
export const perM2 = (id, jaar) => {
  if (jaar === '2026' || (jaar === 'koop26' && id === 'triple')) return ISDE_ISOLATIE[id].perM2;
  return M2_2027[id] ?? ISDE_ISOLATIE[id].perM2;
};
export const wpTarief = (jaar) => (jaar === '2027' ? WP_2027 : { ...ISDE_WP, slim: 0 });

/** Zelfde invoer als isde(), plus jaar en wp.slim. */
export function isdeJaar({ m2 = {}, wp = null, samen = false, jaar = '2027' } = {}) {
  const basis = isde({ m2, wp, samen }); // minimum, maximum en verdubbeling zijn in beide jaren gelijk
  const regels = basis.regels.map((r) => ({ ...r, bedrag: r.teKlein ? 0 : Math.round(r.telt * perM2(r.id, jaar) * 100) / 100 }));
  const kw = wp ? Number(String(wp.kw ?? '').replace(',', '.')) || 0 : 0;
  const t = wpTarief(jaar);
  const wpBedrag = kw > 0 ? Math.max(t.minimaal, t.vast + t.perKw * kw + (wp.aplus ? t.aplus : 0) + (wp.slim ? t.slim : 0)) : 0;
  const iso = regels.reduce((s, r) => s + r.bedrag, 0) * (basis.dubbel ? 2 : 1);
  return { regels, dubbel: basis.dubbel, isolatie: Math.round(iso), warmtepomp: Math.round(wpBedrag), totaal: Math.round(iso + wpBedrag) };
}
