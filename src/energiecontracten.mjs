// Server-side only (niet in js/lib): energiecontract-kaarten voor de blog.
// Energiecontracten (dynamisch), media 438420, goedgekeurd in Daisycon (5-12-2026). Deeplink naar de productpagina van het dynamische contract.
// Alleen in de blog over energiecontracten; niet in PARTNERLINKS (geen invloed op advies of volgorde van de match).
export const ENERGIE_CONTRACTEN = [
  { id: 'delta', naam: 'DELTA Energie', url: 'https://lt45.net/c/?si=12110&li=1910982&wi=438420&ws=&dl=stroom-gas%2Fdynamisch-energiecontract%2F', usp: 'Dynamisch contract met groene stroom uit Nederland' },
  { id: 'energiedirect', naam: 'energiedirect', url: 'https://lt45.net/c/?si=924&li=55221&wi=438420&ws=&dl=energie%2Fenergiecontract%2Fdynamisch', usp: 'Dynamisch, vast of variabel stroomcontract' },
  { id: 'essent', naam: 'Essent', url: 'https://lt45.net/c/?si=9787&li=1437653&wi=438420&ws=&dl=energie%2Fenergiecontract%2Fdynamisch', usp: 'Dynamisch contract met app en prijzen per kwartier' },
];
const PTAG_E = '<span class="ptag">Partner<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 10.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
/** Kaarten met partnertag, alfabetisch op naam, plus de korte partnerzin. */
export const energieKaarten = (pos) => `<div class="ekaarten">${ENERGIE_CONTRACTEN.map((p) => `<div class="ekaart"><p class="ekaart-naam"><strong>${p.naam}</strong>${PTAG_E}</p><p class="ekaart-usp">${p.usp}</p><a class="btn" href="${p.url.replace(/&/g, '&amp;')}" rel="sponsored nofollow noopener" target="_blank" data-vendor="${p.id}" data-pos="${pos}" data-cta="outbound">Bekijk ${p.naam}</a></div>`).join('')}</div>`;
