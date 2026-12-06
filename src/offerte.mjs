// Offertemodule VerduurzaamMatch (zelfde module als WarmtepompenMatch). Alleen gebouwd als er een actieve offertepartner is (zie leads.config.mjs).
// Nu: geen partner → geen pagina's, geen knoppen, geen formulieren. Slimster staat klaar in src/lib/leads.js (KLAAR): alleen productcodes + akkoord nodig.
import { SITE, esc } from './layout.mjs';
import { woningIcoon } from './lib/iconen.js';
import { CATEGORIEEN, WANNEER, categorieVan } from './lib/leads.js';
import { VRAGEN } from './lib/match.js';
import { LEADS, ROUTING, LEADS_AAN, LEADS_PREVIEW } from './leads.config.mjs';

const LABEL = 'Wij kunnen mogelijk een vergoeding krijgen.';
const partnerVan = (cat) => (ROUTING[cat] ? LEADS[ROUTING[cat]] : null);

/** Offerteblok voor gidsen en merkpagina's (type: spouw | dak | vloer | glas | zon). Leeg zonder partner. */
export function leadCta(type, pos = 'gids') {
  const cat = categorieVan(type);
  const p = cat && partnerVan(cat);
  if (!p) return '';
  const c = CATEGORIEEN[cat];
  return `<aside class="leadcta" aria-label="Offertes aanvragen"><div><p class="fh">Offertes vergelijken voor ${esc(c.naam.toLowerCase())}</p><p>Gratis en vrijblijvend, van maximaal ${p.max} vakbedrijven bij jou in de buurt.</p></div><a class="btn" href="/offerte/?m=${cat}" data-lead="${cat}" data-pos="${pos}">Offertes aanvragen</a><p class="src">Via ${esc(p.type === 'voorbeeld' ? 'onze offertepartner' : p.naam)}.</p></aside>`;
}

const radios = (name, opts, req = true) => `<div class="opts">${Object.entries(opts).map(([k, v]) => `<label><input type="radio" name="${name}" value="${k}"${req ? ' required' : ''}><span>${name === 'woning' ? woningIcoon(k) : ''}${v}</span></label>`).join('')}</div>`;
const maatOpts = Object.fromEntries(Object.entries(CATEGORIEEN).filter(([k]) => ROUTING[k]).map(([k, c]) => [k, `${esc(c.naam)} <small>${esc(c.kort)}</small>`]));
const opts = (id) => VRAGEN[id].opties;

// Korte route (6-12): alleen een keuze als die de partner of het product bepaalt; anders direct toestemming + formulier.
const ROUTED = Object.keys(CATEGORIEEN).filter((k) => ROUTING[k]);
const sleutel = (k) => { const p = partnerVan(k); return `${ROUTING[k]}:${(p.producten && p.producten[k]) || p.product || ''}`; };
export const KIES = new Set(ROUTED.map(sleutel)).size > 1;
const P0 = ROUTED.length ? partnerVan(ROUTED[0]) : null;

// Alleen de categorieën met een actieve partner noemen (4-12: isolatie en isolatieglas; zonnepanelen nog niet).
const lijstTekst = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} of ${xs.at(-1)}` : xs[0] || '');
const ACTIEF = lijstTekst(Object.keys(CATEGORIEEN).filter((k) => ROUTING[k]).map((k) => CATEGORIEEN[k].naam.toLowerCase()));
const pages = [];
if (LEADS_AAN) {
  pages.push({
    path: '/offerte/', title: `Offertes voor ${ACTIEF} | ${SITE.name}`, h1: 'Offertes aanvragen', crumb: 'Offertes aanvragen', og: 'home', noindex: true, noCta: true,
    description: `Vergelijk gratis offertes voor ${ACTIEF} van vakbedrijven bij jou in de buurt. Eén formulier bij onze offertepartner.`,
    scripts: ['/js/offerte.js'],
    body: `${LEADS_PREVIEW ? '<p class="alert"><strong>Preview, niet live.</strong> Het formulier van de offertepartner is hier een voorbeeld dat niets verstuurt of bewaart.</p>' : ''}<h1>Offertes aanvragen</h1>
<p class="lead">Gratis en vrijblijvend, van maximaal ${P0.max} vakbedrijven bij jou in de buurt.</p>
<form class="quiz card leadstap lead kort" id="lead" novalidate>
${KIES ? `<fieldset data-q="maatregel" class="nu"><legend>Wat wil je laten doen?</legend>${radios('maatregel', maatOpts)}</fieldset>` : `<input type="hidden" name="maatregel" value="${ROUTED[0]}">`}
<label class="check toestemming"><input type="checkbox" id="l-ok"><span><span data-pnaam>${esc(P0.naam)}</span> en maximaal <span data-pmax>${P0.max}</span> vakbedrijven mogen mij over deze aanvraag bellen en mailen. Intrekken kan altijd.</span></label>
<p class="fout" id="l-fout" role="alert" hidden></p>
<div class="actions"><button type="submit" class="btn" id="l-door">Naar het offerteformulier</button></div>
<p class="src leadlabel">${LABEL} <a href="/privacy/#offertes">Privacy</a> · <a data-pprivacy href="${esc(P0.privacy)}" rel="noopener">privacy <span data-pnaam>${esc(P0.naam)}</span></a></p>
</form>
<div id="l-partner" aria-live="polite"></div>
<noscript><p class="alert">Zet JavaScript aan om offertes aan te vragen.</p></noscript>
<h2>Zo werkt het</h2>
<ol class="steps"><li>Zet het vinkje en open het formulier.</li><li>Vul je gegevens in bij ${esc(P0.naam)}.</li><li>Maximaal ${P0.max} vakbedrijven nemen contact op. Vergelijk prijs, aanpak en garantie.</li></ol>
<h2>Waar let je op bij offertes?</h2>
<ul><li>Vergelijk de prijs per m² met de bedragen in onze gidsen over <a href="/spouwmuurisolatie-kosten/">spouwmuur</a>, <a href="/dakisolatie-kosten/">dak</a> en <a href="/vloerisolatie-kosten/">vloer</a>.</li><li>Vraag of de Rc-waarde of U-waarde op de offerte staat (nodig voor de <a href="/subsidie-isde/">ISDE-subsidie</a>).</li><li>Twijfel je welke stap eerst? <a href="/verduurzaam-match/">Doe de VerduurzaamMatch-check</a>.</li></ul>`,
  });
  pages.push({
    path: '/offerte/bedankt/', title: `Aanvraag verstuurd | ${SITE.name}`, h1: 'Aanvraag verstuurd', crumb: 'Aanvraag verstuurd', parents: [['/offerte/', 'Offertes aanvragen']], og: 'home', noindex: true, noCta: true,
    description: 'Je offerteaanvraag is verstuurd. Dit gebeurt er nu, en zo vergelijk je de offertes die je krijgt.',
    scripts: ['/js/offerte-bedankt.js'],
    body: `<h1>Je aanvraag is verstuurd</h1>
<p class="lead" id="b-lead">Bedankt. Onze offertepartner heeft je aanvraag ontvangen.</p>
<h2>Wat gebeurt er nu?</h2>
<ol class="steps"><li>De offertepartner controleert je aanvraag.</li><li>Vakbedrijven bij jou in de buurt nemen contact op voor een afspraak of offerte.</li><li>Vergelijk de offertes rustig. Je zit nergens aan vast.</li></ol>
<h2>Handig bij het vergelijken</h2>
<ul><li><a href="/subsidie-isde/">ISDE-subsidie isolatie</a>: hoeveel je terugkrijgt en wat op de factuur moet.</li><li><a href="/glasisolatie-kosten/">Glasisolatie kosten</a>: hr++ of triple glas, en wat je per woning betaalt.</li></ul>`,
  });
}
export const offertePages = pages;

/** Extra privacytekst (alleen als de module actief is). */
export function privacyOffertes() {
  if (!LEADS_AAN) return '';
  const lijst = Object.values(LEADS).map((p) => `<li><strong>${esc(p.naam)}</strong>${p.type === 'voorbeeld' ? ' (voorbeeld in de preview)' : ''}: <a href="${esc(p.privacy)}" rel="noopener">privacyverklaring</a></li>`).join('');
  return `<h2 id="offertes">Offertes aanvragen</h2>
<p>Vraag je via ${SITE.name} offertes aan, dan gaat dat via een offertepartner.</p>
<ul><li><strong>Je keuze</strong> (welk type offerte) blijft in je browser. Wij bewaren die niet.</li>
<li><strong>Je naam en contactgegevens</strong> vul je in het formulier van de offertepartner in. ${SITE.name} ontvangt en bewaart die gegevens niet.</li>
<li><strong>De offertepartner is verantwoordelijk</strong> voor je aanvraag. Intrekken, inzien of verwijderen regel je bij de partner.</li>
<li><strong>Statistieken:</strong> heb je Google Analytics toegestaan, dan meten we alleen dat een aanvraag is gestart of verstuurd, voor welk type en via welke partner. Nooit je contactgegevens.</li>
<li><strong>Vergoeding:</strong> we krijgen een vergoeding per goedgekeurde aanvraag. Dat heeft geen invloed op het advies of de volgorde.</li></ul>
<p>Onze offertepartners:</p><ul>${lijst}</ul>`;
}
