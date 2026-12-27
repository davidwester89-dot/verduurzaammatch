// Gemeentetegels op de homepage: zonder zoektekst acht grote gemeenten, anders de treffers. Gebruikt door de build en in de browser.
const TOP = ['amsterdam', 'rotterdam', 'den-haag', 'utrecht', 'eindhoven', 'groningen', 'tilburg', 'almere'];
const plat = (s) => s.normalize('NFD').replace(/[\u0300-\u036f’'\s-]/g, '').toLowerCase();
const wapen = (slug) => `<img src="/img/wapens/${slug}.png" alt="" width="64" height="64" loading="lazy" decoding="async">`;
const naar = (slug) => `/subsidie-per-gemeente/${slug}/`;

/** gemeenten: [slug, naam, korte uitleg][]. Eén treffer: groot, met de uitleg erbij. */
export function gemeenteTreffers(gemeenten, tekst) {
  const z = plat(tekst.trim());
  if (!z) return TOP.map((s) => gemeenten.find((g) => g[0] === s)).filter(Boolean);
  const begin = gemeenten.filter(([slug, naam]) => plat(naam).startsWith(z) || plat(slug).startsWith(z));
  const precies = begin.filter(([slug, naam]) => plat(naam) === z || plat(slug) === z);
  return (begin.length > 1 && precies.length ? [...precies, ...begin.filter((g) => !precies.includes(g))] : begin).slice(0, 8);
}

export function gemeenteTegels(gemeenten, tekst) {
  const r = gemeenteTreffers(gemeenten, tekst);
  if (!r.length) return '<p>Deze gemeente hebben we nog niet. De landelijke ISDE-subsidie geldt overal.</p>';
  if (r.length === 1) { const [slug, naam, kort] = r[0]; return `<a class="een" href="${naar(slug)}">${wapen(slug)}<b>${naam}</b><span>${kort.replace(/€ /g, '€\u00a0')}</span></a>`; }
  return r.map(([slug, naam]) => `<a href="${naar(slug)}">${wapen(slug)}${naam}</a>`).join('');
}
