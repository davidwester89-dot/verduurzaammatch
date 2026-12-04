// Offertemodule VerduurzaamMatch (zelfde module als WarmtepompenMatch en ThuisaccuMatch; drie categorieën).
// Regels:
// - LEADPARTNERS: alleen goedgekeurde partners. Leeg = geen offertepagina, geen offerteknoppen, geen formulieren.
//   Klaargezet: Slimster (KLAAR, onderaan). Zelfde partneraccount en script als WarmtepompenMatch (contract 3-12-2026).
// - Elke aanvraag gaat naar precies één partner.
// - Contactgegevens vult de bezoeker in het formulier van de partner in (iframe, embed of doorverwijzing). Wij ontvangen en bewaren ze niet.
// - De VerduurzaamMatch-check (match.js, quiz.js) leest dit bestand NOOIT: offertepartners hebben geen invloed op advies of volgorde.
// - Naar Analytics gaan alleen type, termijn en partner-id. Nooit postcode of andere invoer.

export const CATEGORIEEN = {
  isolatie: { naam: 'Isolatie', kort: 'spouwmuur, dak of vloer', maatregelen: ['spouw', 'dak', 'vloer'], gids: '/spouwmuurisolatie-kosten/' },
  glas: { naam: 'Isolatieglas', kort: 'hr++ of triple glas', maatregelen: ['glas'], gids: '/glasisolatie-kosten/' },
  zonnepanelen: { naam: 'Zonnepanelen', kort: 'op je eigen dak', maatregelen: ['zon'], gids: '/zonnepanelen-na-2027/' },
};
export const WANNEER = { direct: 'Binnen 3 maanden', half: 'Over 3 tot 6 maanden', later: 'Later dan 6 maanden', orienteren: 'Ik oriënteer me nog' };
export const POSTCODE_RE = /^[1-9][0-9]{3} ?[A-Za-z]{2}$/;

/**
 * Goedgekeurde offertepartners. Volgorde = voorkeur per categorie.
 * type 'iframe': formulier van de partner op onze pagina (url + origin verplicht; prefill: ons veld -> hun parameter).
 * type 'redirect': trackinglink naar het formulier op de site van de partner.
 * type 'embed': script van de partner dat het formulier in een container zet (script = https-url, origins = https-origins voor de CSP,
 *   producten = productcode van de partner per categorie; alleen categorieën met een code staan in voor). Laadt pas na het toestemmingsvinkje en een klik.
 * Voorbeeld (pas invullen na goedkeuring en akkoord):
 * quatt: { naam: 'Quatt', type: 'redirect', url: 'https://…', privacy: 'https://www.quatt.io/privacy', voor: ['hybride', 'allelectric'], max: 1 },
 */

/**
 * Klaargezet, nog NIET actief: Slimster. Activeren:
 * 1. Productcodes per categorie invullen (Mijn Slimster > Embedcode; warmtepomp is 'HeatPump'), na akkoord van Slimster op categorie en tarief.
 * 2. In LEADPARTNERS zetten: slimster: metProducten(KLAAR.slimster).
 */
export const KLAAR = {
  slimster: {
    naam: 'Slimster', type: 'embed',
    script: 'https://slimster.nl/embed/01a23ca8-7bd6-800f-813b-233c7179ae26/embed.js',
    origins: ['https://slimster.nl', 'https://*.slimster.nl'],
    producten: { isolatie: 'Isolation', glas: 'Glazier', zonnepanelen: '' }, // Pascal 4-12: Isolation €20, Glazier €6; zonnepanelen voorlopig niet
    privacy: 'https://slimster.nl/over/privacy-en-cookiebeleid/',
    max: 4,
  },
};
/** voor = de categorieën waarvoor een productcode is ingevuld. */
export const metProducten = (p) => ({ ...p, voor: Object.keys(p.producten).filter((c) => p.producten[c]) });

/** Alleen voor een preview-build (LEADS_PREVIEW=1): nepformulier dat niets verstuurt of bewaart. */
export const VOORBEELD = {
  voorbeeld: { naam: 'Voorbeeldpartner', type: 'voorbeeld', privacy: '/privacy/#offertes', voor: Object.keys(CATEGORIEEN), max: 4 },
};

export function actievePartners({ preview = false, partners = LEADPARTNERS } = {}) {
  const p = Object.keys(partners).length ? partners : preview ? VOORBEELD : {};
  for (const [id, x] of Object.entries(p)) {
    if (!x.naam || !Array.isArray(x.voor) || !x.voor.every((c) => c in CATEGORIEEN)) throw new Error(`Leadpartner ${id}: naam/voor ongeldig`);
    if (x.type === 'iframe' && !(/^https:\/\//.test(x.url) && /^https:\/\/[^/]+$/.test(x.origin) && x.url.startsWith(x.origin))) throw new Error(`Leadpartner ${id}: iframe vraagt https-url binnen origin`);
    if (x.type === 'redirect' && !/^https:\/\//.test(x.url)) throw new Error(`Leadpartner ${id}: redirect vraagt https-url`);
    if (x.type === 'embed' && !(/^https:\/\/[^/]+\/.+\.js$/.test(x.script) && Array.isArray(x.origins) && x.origins.length && x.origins.every((o) => /^https:\/\/(\*\.)?[a-z0-9.-]+$/.test(o)) && x.origins.some((o) => x.script.startsWith(o + '/')) && x.voor.length && x.voor.every((c) => /^[A-Za-z]+$/.test(x.producten?.[c] || x.product || '')))) throw new Error(`Leadpartner ${id}: embed vraagt https-script binnen origins en een productcode per categorie`);
    if (!['iframe', 'redirect', 'embed', 'voorbeeld'].includes(x.type)) throw new Error(`Leadpartner ${id}: onbekend type ${x.type}`);
  }
  return p;
}

/** Per categorie precies één partner: de eerste in de lijst. */
export function routing(partners) {
  const r = {};
  for (const [id, x] of Object.entries(partners)) for (const c of x.voor) if (!r[c]) r[c] = id;
  return r;
}

export const categorieVan = (type) => Object.keys(CATEGORIEEN).find((c) => CATEGORIEEN[c].maatregelen.includes(type)) || null;

export function valideer(a, woningen, bouwjaren) {
  const fout = {};
  if (!(a.maatregel in CATEGORIEEN)) fout.maatregel = 'Kies wat je wilt laten doen.';
  if (!POSTCODE_RE.test(String(a.postcode || '').trim())) fout.postcode = 'Vul een postcode in zoals 1234 AB.';
  if (!(a.woning in woningen)) fout.woning = 'Kies je woningtype.';
  if (!(a.bouwjaar in bouwjaren)) fout.bouwjaar = 'Kies het bouwjaar.';
  if (!(a.wanneer in WANNEER)) fout.wanneer = 'Kies wanneer je wilt beginnen.';
  return fout;
}

export const normPostcode = (s) => String(s || '').trim().toUpperCase().replace(/^(\d{4}) ?([A-Z]{2})$/, '$1 $2');

/** Iframe-URL met alleen de velden die de partner wil (prefill) en een sub-id. Geen contactgegevens. */
export function iframeUrl(partner, a, subid = 'vm') {
  const u = new URL(partner.url);
  for (const [ons, hun] of Object.entries(partner.prefill || {})) {
    if (!['maatregel', 'postcode', 'woning', 'bouwjaar', 'wanneer'].includes(ons)) continue;
    const v = ons === 'postcode' ? normPostcode(a.postcode) : a[ons];
    if (v) u.searchParams.set(hun, v);
  }
  if (partner.subidParam) u.searchParams.set(partner.subidParam, `${subid}_${a.maatregel}`);
  return u.toString();
}

/** Parameters voor GA4. Bewust zonder postcode, woning of bouwjaar. */
export const analytics = (a, partnerId) => ({ maatregel: a.maatregel in CATEGORIEEN ? a.maatregel : 'onbekend', termijn: a.wanneer in WANNEER ? a.wanneer : 'onbekend', partner: partnerId || 'geen' });

/** Origins voor frame-src in de CSP (iframe- en embed-partners). */
export const frameOrigins = (partners) => [...new Set(Object.values(partners).flatMap((x) => (x.type === 'iframe' ? [x.origin] : x.type === 'embed' ? x.origins : [])))];
/** Origins voor script-, connect-, img- en form-action in de CSP (alleen embed-partners: hun script bouwt het formulier). */
export const embedOrigins = (partners) => [...new Set(Object.values(partners).filter((x) => x.type === 'embed').flatMap((x) => x.origins))];

// Actief sinds 4-12-2026 (akkoord Slimster: isolatie en glas).
export const LEADPARTNERS = { slimster: metProducten(KLAAR.slimster) };
