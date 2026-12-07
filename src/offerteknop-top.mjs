// Offerteknop bovenaan de VM-pagina's met de meeste Google-vertoningen (GSC 90d, Dave 8-12).
// Knop zonder partnernaam/logo/tag (Slimster pas onder het formulier). Meting: data-lead → D1 slimster, k = top_<pagina>.
// Niet: /zonneboiler-kosten/ (geen offertepartner voor zonneboilers), / (home heeft de match-knop), /hybride-warmtepomp-kosten/ (doorverwijzing naar WPM).
import { ROUTING } from './leads.config.mjs';

export const OFFERTEKNOP_UPD = '2026-12-08';
export const OFFERTEKNOP_TOP = {
  '/spouwmuurisolatie-kosten/': 'isolatie',
  '/vloerisolatie-kosten/': 'isolatie',
  '/subsidie-isde/': 'isolatie',
  '/blog/huis-isoleren-kosten/': 'isolatie',
  '/blog/huis-verduurzamen-waar-beginnen/': 'isolatie',
  '/blog/energiebespaarlening-warmtefonds/': 'isolatie',
  '/rekentools/': 'isolatie',
  '/blog/energiebelasting-2027-isoleren/': 'isolatie',
  '/isde-subsidie-berekenen/': 'isolatie',
  '/dakisolatie-kosten/': 'isolatie',
};

const posVan = (pad) => `top_${pad.replace(/^\/|\/$/g, '').replace(/\//g, '_')}`;

// Datumlift (L7): lastmod, zichtbare bijgewerkt-datum en dateModified.
export const tilOfferteknop = (pg) => (!OFFERTEKNOP_TOP[pg.path] ? pg : {
  ...pg, lastmod: OFFERTEKNOP_UPD,
  ...(pg.stamp ? { stamp: { ...pg.stamp, updated: OFFERTEKNOP_UPD } } : {}),
  ...(pg.article ? { article: { ...pg.article, updated: OFFERTEKNOP_UPD } } : {}),
  ...(pg.schema ? { schema: pg.schema.map((x) => (x && 'dateModified' in x ? { ...x, dateModified: OFFERTEKNOP_UPD } : x)) } : {}),
});

/** Zet de knop in de gerenderde pagina direct onder titel + datumregel. */
export function offerteknopHtml(path, html) {
  const m = OFFERTEKNOP_TOP[path];
  if (!m || !ROUTING[m]) return html;
  const knop = `<p class="topofferte"><a class="btn" href="/offerte/?m=${m}" data-lead="${m}" data-pos="${posVan(path)}">Ontvang offerte</a></p>`;
  if (/<p class="stamp">[\s\S]*?<\/p>/.test(html)) return html.replace(/(<p class="stamp">[\s\S]*?<\/p>)/, `$1${knop}`);
  return html.replace(/(<\/h1>(?:<div class="hero-img">[\s\S]*?<\/div>)?(?:<p class="src">[\s\S]*?<\/p>)?)/, `$1${knop}`);
}
