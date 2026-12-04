// Offertemodule VerduurzaamMatch (zelfde module als WarmtepompenMatch). Alleen gebouwd als er een actieve offertepartner is (zie leads.config.mjs).
// Nu: geen partner → geen pagina's, geen knoppen, geen formulieren. Slimster staat klaar in src/lib/leads.js (KLAAR): alleen productcodes + akkoord nodig.
import { SITE, esc } from './layout.mjs';
import { woningIcoon } from './lib/iconen.js';
import { CATEGORIEEN, WANNEER, categorieVan } from './lib/leads.js';
import { VRAGEN } from './lib/match.js';
import { LEADS, ROUTING, LEADS_AAN, LEADS_PREVIEW } from './leads.config.mjs';

const LABEL = `We krijgen een vergoeding per aanvraag van de offertepartner. Dat staat los van ons advies en verandert niets aan de volgorde in de ${SITE.name}.`;
const partnerVan = (cat) => (ROUTING[cat] ? LEADS[ROUTING[cat]] : null);

/** Offerteblok voor gidsen en merkpagina's (type: spouw | dak | vloer | glas | zon). Leeg zonder partner. */
export function leadCta(type, pos = 'gids') {
  const cat = categorieVan(type);
  const p = cat && partnerVan(cat);
  if (!p) return '';
  const c = CATEGORIEEN[cat];
  return `<aside class="leadcta" aria-label="Offertes aanvragen"><div><p class="fh">Offertes vergelijken voor ${esc(c.naam.toLowerCase())}</p><p>Gratis en vrijblijvend, van maximaal ${p.max} vakbedrijven bij jou in de buurt. Vijf korte vragen.</p></div><a class="btn" href="/offerte/?m=${cat}" data-lead="${cat}" data-pos="${pos}">Offertes aanvragen</a><p class="src">Via ${esc(p.type === 'voorbeeld' ? 'onze offertepartner' : p.naam)}.</p></aside>`;
}

const radios = (name, opts, req = true) => `<div class="opts">${Object.entries(opts).map(([k, v]) => `<label><input type="radio" name="${name}" value="${k}"${req ? ' required' : ''}><span>${name === 'woning' ? woningIcoon(k) : ''}${v}</span></label>`).join('')}</div>`;
const maatOpts = Object.fromEntries(Object.entries(CATEGORIEEN).filter(([k]) => ROUTING[k]).map(([k, c]) => [k, `${esc(c.naam)} <small>${esc(c.kort)}</small>`]));
const opts = (id) => VRAGEN[id].opties;

// Alleen de categorieën met een actieve partner noemen (4-12: isolatie en isolatieglas; zonnepanelen nog niet).
const lijstTekst = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} of ${xs.at(-1)}` : xs[0] || '');
const ACTIEF = lijstTekst(Object.keys(CATEGORIEEN).filter((k) => ROUTING[k]).map((k) => CATEGORIEEN[k].naam.toLowerCase()));
const pages = [];
if (LEADS_AAN) {
  pages.push({
    path: '/offerte/', title: `Offertes voor ${ACTIEF} | ${SITE.name}`, h1: 'Offertes aanvragen', crumb: 'Offertes aanvragen', og: 'home', noindex: true, noCta: true,
    description: `Vergelijk gratis offertes voor ${ACTIEF} van vakbedrijven bij jou in de buurt. Vijf korte vragen, daarna het formulier van de partner.`,
    scripts: ['/js/offerte.js'],
    body: `${LEADS_PREVIEW ? '<p class="alert"><strong>Preview, niet live.</strong> Het formulier van de offertepartner is hier een voorbeeld dat niets verstuurt of bewaart.</p>' : ''}<h1>Offertes aanvragen</h1>
<p class="lead">Vergelijk vrijblijvend offertes van vakbedrijven bij jou in de buurt. Vijf korte vragen, daarna vul je je gegevens in bij onze offertepartner.</p>
<p class="src leadlabel">${LABEL}</p>
<form class="quiz card stap lead" id="lead" novalidate>
<div class="qprog"><p id="l-prog">Vraag 1 van 5</p><div class="qbar" role="progressbar" aria-label="Voortgang" aria-valuemin="0" aria-valuemax="5" aria-valuenow="0"><span id="l-bar"></span></div></div>
<fieldset data-q="maatregel" class="nu"><legend>Wat wil je laten doen?</legend>${radios('maatregel', maatOpts)}</fieldset>
<fieldset data-q="postcode"><legend>Wat is je postcode?</legend><div class="field"><label for="l-postcode">Postcode <span class="hint">zodat vakbedrijven uit je regio reageren</span></label><input type="text" name="postcode" id="l-postcode" inputmode="text" autocomplete="postal-code" maxlength="7" placeholder="1234 AB" required aria-describedby="l-postcode-fout"></div><p class="fout" id="l-postcode-fout" role="alert" hidden></p><button type="button" class="btn" data-volgende>Volgende vraag</button></fieldset>
<fieldset data-q="woning"><legend>${esc(VRAGEN.woning.label)}</legend>${radios('woning', opts('woning'))}</fieldset>
<fieldset data-q="bouwjaar"><legend>Wat is het bouwjaar van je woning?</legend>${radios('bouwjaar', opts('bouwjaar'))}</fieldset>
<fieldset data-q="wanneer"><legend>Wanneer wil je beginnen?</legend>${radios('wanneer', WANNEER)}</fieldset>
<div class="stapnav" id="l-nav" hidden><button type="button" class="btn ghost" id="l-terug">Vorige vraag</button></div>
</form>
<section class="leadstap card" id="l-gegevens" hidden aria-labelledby="l-gegevens-h">
<h2 id="l-gegevens-h">Je gegevens</h2>
<p id="l-samenvatting" class="src"></p>
<p>Je naam en contactgegevens vul je in bij <strong data-pnaam></strong>. Die partner stuurt je aanvraag naar maximaal <span data-pmax></span> vakbedrijven bij jou in de buurt. ${SITE.name} ontvangt en bewaart je gegevens niet.</p>
<ul class="gegevenslijst">
<li><strong>Blijft alleen in je browser:</strong> je antwoorden op de vijf vragen hierboven. ${SITE.name} slaat ze niet op.</li>
<li><strong>Gaat naar <span data-pnaam></span>:</strong> wat je in hun formulier invult of meestuurt, zoals je naam, adres, telefoonnummer, e-mailadres en je wensen voor de klus.</li>
<li><strong>Wie neemt contact op:</strong> <span data-pnaam></span> en maximaal <span data-pmax></span> vakbedrijven bij jou in de buurt, alleen over deze aanvraag.</li>
</ul>
<label class="check toestemming"><input type="checkbox" id="l-ok"><span>Ik geef <strong data-pnaam></strong> toestemming om mijn aanvraag te ontvangen en te delen met maximaal <span data-pmax></span> vakbedrijven. <span data-pnaam></span> en deze vakbedrijven mogen mij over deze offerte bellen en mailen. Ik kan deze toestemming altijd intrekken bij <span data-pnaam></span>.</span></label>
<p class="fout" id="l-ok-fout" role="alert" hidden>Zet een vinkje als je verder wilt. Zonder toestemming sturen we niets door.</p>
<div class="actions"><button type="button" class="btn" id="l-door">Verder naar het offerteformulier</button><button type="button" class="btn ghost" id="l-wijzig">Antwoorden wijzigen</button></div>
<p class="src">Meer over je gegevens: <a href="/privacy/#offertes">privacy bij offertes</a> en de <a data-pprivacy href="/privacy/#offertes" rel="noopener">privacyverklaring van de partner</a>.</p>
<div id="l-partner" aria-live="polite"></div>
</section>
<noscript><p class="alert">Zet JavaScript aan om offertes aan te vragen.</p></noscript>
<h2>Zo werkt het</h2>
<ol class="steps"><li>Beantwoord vijf vragen over je woning en je plannen.</li><li>Vul je gegevens in bij onze offertepartner.</li><li>Maximaal ${Math.max(...Object.values(LEADS).map((p) => p.max))} vakbedrijven nemen contact op. Vergelijk prijs, aanpak en garantie.</li></ol>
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
<ul><li><strong>Je vijf antwoorden</strong> (wat je wilt laten doen, postcode, woningtype, bouwjaar en wanneer je wilt beginnen) blijven in je browser tot je toestemming geeft. Wij bewaren ze niet.</li>
<li><strong>Je naam en contactgegevens</strong> vul je in het formulier van de offertepartner in. ${SITE.name} ontvangt en bewaart die gegevens niet.</li>
<li><strong>De offertepartner is verantwoordelijk</strong> voor je aanvraag. Intrekken, inzien of verwijderen regel je bij de partner.</li>
<li><strong>Statistieken:</strong> heb je Google Analytics toegestaan, dan meten we alleen dat een aanvraag is gestart of verstuurd, voor welk type, de termijn en via welke partner. Nooit je postcode of contactgegevens.</li>
<li><strong>Vergoeding:</strong> we krijgen een vergoeding per goedgekeurde aanvraag. Dat heeft geen invloed op het advies of de volgorde.</li></ul>
<p>Onze offertepartners:</p><ul>${lijst}</ul>`;
}
