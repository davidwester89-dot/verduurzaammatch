import { ISDE_BUDGET_NOTE } from './isde-budget.mjs';
// Ronde 2: rekentools + vergelijkingsoverzicht. Alleen cijfers uit maatregelen.js (Milieu Centraal) en rekenen.js (RVO).
import { SITE, esc, ORG } from './layout.mjs';
import { MAATREGELEN, SOURCES, WONINGEN, CHECKED } from './lib/maatregelen.js';
import { ISDE_ISOLATIE, ISDE_WP, ISDE_CHECKED, MET_CIJFERS, besparing, terugverdientijd, overzicht, jaarTekst as jr } from './lib/rekenen.js';
import { WP_2027 as WP2027, isdeJaar, perM2 } from './lib/isde-jaar.js';
import { icoon } from './lib/iconen.js';
import { fmtDate } from './layout.mjs';

export const ICOON_MAATREGEL = { spouw: 'muur', dak: 'dak', vloer: 'vloer', glas: 'glas', hybride: 'warmtepomp', allelectric: 'stekker', zon: 'zon', batterij: 'batterij' };
const eur = (n) => '€ ' + Math.round(n).toLocaleString('nl-NL');
const bron = (keys, datum, extra = []) => `<p class="src bronregel">Bron: ${[...keys.map((k) => `<a href="${SOURCES[k].url}" rel="noopener">${esc(SOURCES[k].title)}</a>`), ...extra.map((s) => `<a href="${s.url}" rel="noopener">${esc(s.title)}</a>`)].join(' · ')}. Gecontroleerd op <time datetime="${datum}">${fmtDate(datum)}</time>.</p>`;
const ISDE_2026_BRON = { title: 'RVO – ISDE: wat is er gewijzigd vanaf 2026?', url: 'https://www.rvo.nl/subsidies-financiering/isde/isde-wat-wijzigt-er-2026' };
const UPDATED = '2026-10-19';
const woningSelect = (id, def = 'tussen') => `<label class="fld"><span>${icoon('huis')} Woningtype</span><select id="${id}" name="woning">${Object.entries(WONINGEN).map(([k, v]) => `<option value="${k}"${k === def ? ' selected' : ''}>${v}</option>`).join('')}</select></label>`;
const app = (name, path, description) => ({ '@context': 'https://schema.org', '@type': 'WebPage', name, description, url: SITE.domain + path, inLanguage: 'nl', isAccessibleForFree: true, publisher: ORG });
const base = (p) => ({ parents: [['/rekentools/', 'Rekentools']], navPath: '/rekentools/', lastmod: UPDATED, stamp: { checked: p.checked || CHECKED, updated: UPDATED }, schema: [app(p.h1, p.path, p.description)], ...p });

export const TOOLS = [
  { path: '/besparing-berekenen/', og: 'besparing-berekenen', icon: 'euro', crumb: 'Besparing berekenen', h1: 'Besparing berekenen', kort: 'Tel kosten, subsidie en besparing per jaar op voor de stappen die je overweegt.' },
  { path: '/terugverdientijd-berekenen/', og: 'terugverdientijd-berekenen', icon: 'klok', crumb: 'Terugverdientijd berekenen', h1: 'Terugverdientijd berekenen', kort: 'Hoe snel verdien je een maatregel terug, met jouw offerteprijs of het gemiddelde.' },
  { path: '/isde-subsidie-berekenen/', og: 'isde-subsidie-berekenen', icon: 'rekenmachine', crumb: 'ISDE-subsidie berekenen', h1: 'ISDE-subsidie berekenen', kort: 'Vul je m² of het vermogen van je warmtepomp in en zie de ISDE-indicatie voor 2027 of 2026.' },
];
/** Blok met links naar de rekentools, voor in de gidsen. */
export function toolLinks(id) {
  const t = id === 'batterij' ? [] : id === 'isde' ? [TOOLS[2]] : TOOLS.filter((x) => !(x.path === '/isde-subsidie-berekenen/' && id === 'zon'));
  return `<div class="tools"><p class="fh">${icoon('rekenmachine')} Zelf rekenen</p><ul>${t.map((x) => `<li><a href="${x.path}${id && id !== 'isde' && x.path !== '/isde-subsidie-berekenen/' ? `?m=${id}` : ''}">${esc(x.crumb)}</a></li>`).join('')}<li><a href="/vergelijken/">Alle maatregelen vergelijken</a></li></ul></div>`;
}

// ---- Besparing ----
const defB = ['spouw', 'dak'];
const besDef = besparing(defB, 'tussen');
export const besparingPage = base({
  path: TOOLS[0].path, og: TOOLS[0].og, crumb: TOOLS[0].crumb, h1: TOOLS[0].h1,
  title: 'Besparing verduurzamen berekenen: wat levert het op?',
  description: 'Kies je woningtype en de maatregelen die je overweegt. Je ziet kosten, ISDE-subsidie en besparing per jaar, met cijfers van Milieu Centraal.',
  scripts: ['/js/rekentools.js'],
  body: `<article><h1>${icoon('euro', 'ico h')} Besparing berekenen</h1><p class="lead">Welke isolatie levert nu écht het meeste op? Kies je woningtype en de stappen die je overweegt.</p>
<form class="calc" data-tool="besparing" novalidate>${woningSelect('b-woning')}
<fieldset><legend>Maatregelen</legend><div class="checks">${MET_CIJFERS.map((id) => `<label><input type="checkbox" name="m" value="${id}"${defB.includes(id) ? ' checked' : ''}><span>${icoon(ICOON_MAATREGEL[id])} ${esc(MAATREGELEN[id].naam)}</span></label>`).join('')}</div>
<p class="src">Hybride en volledig elektrisch sluiten elkaar uit; kies er één.</p></fieldset></form>
<div class="out" id="out" aria-live="polite"><div class="nums"><div><b>${eur(besDef.kosten)}</b><span>kosten</span></div><div><b>${eur(besDef.subsidie)}</b><span>subsidie</span></div><div><b>${eur(besDef.besparing)}</b><span>besparing per jaar</span></div></div><p class="src">Voorbeeld: tussenwoning, spouwmuur- en dakisolatie.</p></div>
<h2>Zo rekenen we</h2><ul><li>Kosten, subsidie en besparing zijn de gemiddelden van Milieu Centraal per woningtype; appartement = tussenwoning.</li><li>Besparing bij een gasprijs van € 1,37 per m³ (verwachting Milieu Centraal 2026-2040).</li><li>Glas en warmtepompen: cijfers voor een hoekwoning. Hr++-glas bespaart € 90 vanaf dubbel glas, tot € 350 vanaf enkel glas.</li><li>Stappen versterken elkaar soms: na isoleren bespaart een warmtepomp minder gas. De optelsom is dus een bovengrens.</li></ul>
<p>Wat je bespaart, hangt ook af van de energiebelasting. Het kabinet wil die in 2027 op gas verhogen en op stroom verlagen. Wat dat voorstel betekent voor je besparing, lees je in <a href="/blog/energiebelasting-2027-isoleren/">energiebelasting 2027 en isoleren</a>.</p>
<p>Wil je weten welke stap eerst? <a href="/verduurzaam-match/">Doe de check</a> of <a href="/vergelijken/">vergelijk alle maatregelen</a>.</p>
${bron(['spouw', 'dak', 'vloer', 'glas', 'hybride', 'allelectric', 'zon'], CHECKED)}</article>`,
});

// ---- Terugverdientijd ----
const tvDef = terugverdientijd({ kosten: MAATREGELEN.spouw.kosten.tussen, subsidie: MAATREGELEN.spouw.subsidie.tussen, besparing: MAATREGELEN.spouw.besparing.tussen });
export const terugverdienPage = base({
  path: TOOLS[1].path, og: TOOLS[1].og, crumb: TOOLS[1].crumb, h1: TOOLS[1].h1,
  title: 'Terugverdientijd verduurzamen berekenen',
  description: 'Bereken hoe snel je isolatie, een (hybride) warmtepomp of zonnepanelen terugverdient. Met je eigen offerteprijs of het gemiddelde van Milieu Centraal.',
  scripts: ['/js/rekentools.js'],
  body: `<article><h1>${icoon('klok', 'ico h')} Terugverdientijd berekenen</h1><p class="lead">Ben je bang dat je te veel betaalt? Vul je offerteprijs in en zie hoe snel je hem terugverdient.</p>
<form class="calc" data-tool="terugverdien" novalidate>
<label class="fld"><span>${icoon('doel')} Maatregel</span><select name="m">${MET_CIJFERS.map((id) => `<option value="${id}"${id === 'spouw' ? ' selected' : ''}>${esc(MAATREGELEN[id].naam)}</option>`).join('')}</select></label>
${woningSelect('t-woning')}
<label class="fld"><span>${icoon('factuur')} Jouw offerteprijs (optioneel)</span><input name="kosten" inputmode="decimal" placeholder="Gemiddelde: € ${MAATREGELEN.spouw.kosten.tussen.toLocaleString('nl-NL')}" autocomplete="off"></label>
<label class="fld"><span>${icoon('euro')} Subsidie (optioneel)</span><input name="subsidie" inputmode="decimal" placeholder="Gemiddelde: € ${MAATREGELEN.spouw.subsidie.tussen.toLocaleString('nl-NL')}" autocomplete="off"></label>
</form>
<div class="out" id="out" aria-live="polite"><div class="nums"><div><b>${jr(tvDef.met)}</b><span>met subsidie</span></div><div><b>${jr(tvDef.zonder)}</b><span>zonder subsidie</span></div><div><b>${eur(MAATREGELEN.spouw.besparing.tussen)}</b><span>besparing per jaar</span></div></div><p class="src">Voorbeeld: spouwmuurisolatie, tussenwoning, gemiddelde prijs.</p></div>
<h2>Zo rekenen we</h2><ul><li>Terugverdientijd = (kosten − subsidie) ÷ besparing per jaar.</li><li>De besparing per jaar is altijd het gemiddelde van Milieu Centraal (gasprijs € 1,37 per m³). Een duurdere offerte bespaart niet meer.</li><li>Laat je subsidie leeg, dan rekenen we met het gemiddelde ISDE-bedrag. Precies uitrekenen? Gebruik de <a href="/isde-subsidie-berekenen/">ISDE-rekenhulp</a>.</li></ul>
<p>De energiebelasting op gas bepaalt mee hoe snel je isolatie terugverdient. Wat het kabinet daarvoor in 2027 voorstelt, lees je in <a href="/blog/energiebelasting-2027-isoleren/">energiebelasting 2027: gas duurder, stroom goedkoper</a>.</p>
<p>Nog geen offerte voor zonnepanelen? In <a href="/blog/zonnepanelen-kosten-2026/">zonnepanelen kosten in 2026</a> zie je wat een installatie nu kost.</p>
<p>Alleen een warmtepomp? Reken met je eigen gasverbruik in de <a href="https://warmtepompenmatch.nl/terugverdientijd-berekenen/">terugverdientijd-rekenhulp voor warmtepompen</a> op WarmtepompenMatch.</p>
${bron(['spouw', 'dak', 'vloer', 'glas', 'hybride', 'allelectric', 'zon'], CHECKED)}</article>`,
});

// ---- ISDE ----
// Wk47-upgrade (L7 24-11): H2 'Subsidie warmtepomp berekenen'. Bedragen alleen van rvo.nl (warmtepomp- en 2027-pagina, 16-11).
const ISDE_UPD = '2026-12-03'; // prijzencheck 3-12: ISDE 2027 definitief (was 2026-11-24)
const ISDE_GECHECKT = '2026-12-29'; // 2027-bedragen bij RVO en in Staatscourant 2026, 40906
const m2Tekst = (n) => '€ ' + (Number.isInteger(n) ? String(n) : n.toFixed(2)).replace('.', ',');
const HK_WP2026 = ISDE_WP.vast + 5 * ISDE_WP.perKw + ISDE_WP.aplus;
const HK_WP2026_RVO = ISDE_WP.vast + 4 * ISDE_WP.perKw + ISDE_WP.aplus; // officieel 4 kW-voorbeeld op de RVO-pagina 2026
const HK_WP2027 = WP2027.vast + 5 * WP2027.perKw + WP2027.aplus;
const HK_WP2027_RVO = WP2027.vast + 4 * WP2027.perKw + WP2027.aplus + WP2027.slim; // officieel voorbeeld op de RVO-pagina 2027
// Vragen uit Search Console (26-12): zelfde bedragen als in de rekentool en de tekst hierboven.
const ISDE_FAQ = [
  ['Hoe bereken je de ISDE-subsidie voor isolatie?', `Vermenigvuldig het aantal m² met het bedrag per m². In 2027 is dat ${m2Tekst(perM2('spouw', '2027'))} voor de spouwmuur, ${m2Tekst(perM2('dak', '2027'))} voor het dak, ${m2Tekst(perM2('vloer', '2027'))} voor de vloer, ${m2Tekst(perM2('hrglas', '2027'))} voor hr++-glas en ${m2Tekst(perM2('triple', '2027'))} voor triple glas met nieuwe kozijnen. Doe je binnen 24 maanden een tweede isolatiemaatregel of een warmtepomp, dan verdubbelt het isolatiebedrag. 50 m² spouwmuur en 45 m² vloer geeft samen ${eur(isdeJaar({ m2: { spouw: 50, vloer: 45 } }).totaal)}.`],
  ['Hoe bereken je de subsidie voor een warmtepomp?', `In 2027 krijg je voor een lucht-waterwarmtepomp € ${ISDE_WP.vast.toLocaleString('nl-NL')} plus € ${WP2027.perKw} per kW, plus € ${WP2027.aplus} bij energielabel A+++ en € ${WP2027.slim} voor slimme aansturing. Een slimme warmtepomp van 4 kW met A+++ komt zo op ${eur(HK_WP2027_RVO)}. Kocht je hem uiterlijk 31 december 2026, dan is het € ${ISDE_WP.vast.toLocaleString('nl-NL')} plus € ${ISDE_WP.perKw} per kW, plus € ${ISDE_WP.aplus} bij A+++.`],
  ['Hoeveel ISDE-subsidie kan ik krijgen?', 'Dat hangt af van de m², het soort maatregel en het vermogen van je warmtepomp. Per maatregel geldt een minimum en een maximum: voor dak bijvoorbeeld 20 tot 200 m², voor vloer 20 tot 130 m². Vul je m² in de rekentool in, dan zie je het bedrag meteen.'],
  ['Wanneer kan ik weer ISDE aanvragen?', 'Vanaf dinsdag 5 januari 2027, 12:00 uur. Het budget voor 2026 is op. Je hebt na de installatie 24 maanden de tijd om aan te vragen, dus wachten tot januari kan meestal (RVO).'],
];
const isdeDef = isdeJaar({ m2: { spouw: 50, vloer: 45 } });
const ISDE_DESC = 'Bereken je ISDE-subsidie voor 2027 of 2026: spouw-, dak- en vloerisolatie, glas en warmtepomp, met verdubbeling bij twee maatregelen. Tarieven van RVO.';
export const isdePage = base({
  path: TOOLS[2].path, og: TOOLS[2].og, crumb: TOOLS[2].crumb, h1: TOOLS[2].h1, checked: ISDE_GECHECKT,
  title: 'ISDE subsidie berekenen 2027: isolatie en warmtepomp',
  description: ISDE_DESC,
  scripts: ['/js/isde-tool.js'],
  body: `<article><h1>${icoon('rekenmachine', 'ico h')} ISDE-subsidie berekenen</h1><p class="lead">Vul de m² in per maatregel. Je ziet direct de ISDE-indicatie voor 2027 of 2026, met de verdubbeling bij twee maatregelen.</p>
${ISDE_BUDGET_NOTE}
<form class="calc" data-tool="isde" novalidate>
<label class="fld"><span>Wanneer laat je het doen?</span><select name="jaar"><option value="2027" selected>In 2027</option><option value="koop26">In 2027, warmtepomp of triple glas gekocht in 2026</option><option value="2026">In 2026</option></select></label>
<fieldset><legend>Isolatie en glas (m²)</legend><div class="m2">${Object.entries(ISDE_ISOLATIE).map(([id, t]) => `<label class="fld"><span>${esc(t.naam)} <small><span data-m2="${id}" style="font-weight:400">${m2Tekst(perM2(id, '2027'))}</span>/m², ${t.min}–${t.max} m²</small></span><input name="${id}" inputmode="decimal" autocomplete="off"${id === 'spouw' ? ' value="50"' : id === 'vloer' ? ' value="45"' : ''}></label>`).join('')}</div></fieldset>
<fieldset><legend>${icoon('warmtepomp')} Lucht-waterwarmtepomp</legend><div class="m2"><label class="fld"><span>Vermogen (kW) <small>leeg = geen warmtepomp</small></span><input name="kw" inputmode="decimal" autocomplete="off"></label><label class="chk"><input type="checkbox" name="aplus"> Energielabel A+++</label><label class="chk" id="slim-rij"><input type="checkbox" name="slim"> Slimme aansturing (EEBus, S2 of Matter)</label></div></fieldset>
<label class="chk"><input type="checkbox" name="samen"> Ik doe binnen 24 maanden nog een tweede isolatiemaatregel of een warmtepomp</label>
</form>
<div class="out" id="out" aria-live="polite"><div class="nums"><div><b>${eur(isdeDef.isolatie)}</b><span>isolatie${isdeDef.dubbel ? ' (verdubbeld)' : ''}</span></div><div><b>${eur(isdeDef.warmtepomp)}</b><span>warmtepomp</span></div><div><b>${eur(isdeDef.totaal)}</b><span>totaal ISDE</span></div></div><p class="src">Voorbeeld: 50 m² spouwmuur en 45 m² vloer.</p></div>
<h2>Zo rekenen we</h2><ul><li>Bedragen per m² en minimale en maximale oppervlakken van RVO, voor uitvoering in 2025 of later. Boven het maximum telt het maximum.</li><li>Vloer en bodem samen minimaal 20 m².</li><li>Twee of meer isolatiemaatregelen, of isolatie met een warmtepomp, binnen 24 maanden: het isolatiebedrag verdubbelt.</li><li>Spouwmuur en hr++-glas: het bedrag van het jaar waarin het werk wordt gedaan. Dat is in 2027 hoger dan in 2026.</li><li>Warmtepomp 2027: € ${ISDE_WP.vast.toLocaleString('nl-NL')} + € ${WP2027.perKw} per kW + € ${WP2027.aplus} bij A+++ + € ${WP2027.slim} bij slimme aansturing. Het rekenvoorbeeld van RVO: € ${ISDE_WP.vast.toLocaleString('nl-NL')} + 4 × € ${WP2027.perKw} + € ${WP2027.aplus} + € ${WP2027.slim} = ${eur(HK_WP2027_RVO)}.</li><li>Warmtepomp of triple glas gekocht uiterlijk 31 december 2026: je houdt de bedragen van 2026, ook als het werk in 2027 gebeurt. Bewaar het bewijs van aankoop.</li><li>Warmtepomp 2026: € ${ISDE_WP.vast.toLocaleString('nl-NL')} + € ${ISDE_WP.perKw} per kW + € ${ISDE_WP.aplus} bij A+++, minimaal € ${ISDE_WP.minimaal}. Het rekenvoorbeeld van RVO voor 2026: € ${ISDE_WP.vast.toLocaleString('nl-NL')} + 4 × € ${ISDE_WP.perKw} + € ${ISDE_WP.aplus} = ${eur(HK_WP2026_RVO)}. De biobased bonus en meldcode-eisen tellen we niet mee.</li><li>Alle voorwaarden staan op <a href="/subsidie-isde/">ISDE-subsidie</a>. Alleen de warmtepomp: <a href="https://warmtepompenmatch.nl/isde-subsidie-warmtepomp-2026/">ISDE warmtepomp 2026</a> op WarmtepompenMatch.</li></ul>
<p class="note">Dit is een indicatie. RVO beslist over je aanvraag; check de meldcodelijst vóór je koopt.</p>
<p>Wat je vóór, tijdens en na het werk regelt om dit bedrag ook echt te krijgen, lees je in <a href="/blog/isde-isolatie-aanvragen/">ISDE voor isolatie aanvragen: stappen en eisen</a>.</p>
<h2>Subsidie warmtepomp berekenen</h2>
<p>Voor een lucht-waterwarmtepomp bestaat het ISDE-bedrag uit een paar delen. Je krijgt in 2027 een vast bedrag van € ${ISDE_WP.vast.toLocaleString('nl-NL')}, plus € ${WP2027.perKw} per kW vermogen. Heeft de warmtepomp een A+++-label, dan komt er € ${WP2027.aplus} bij. Kan hij slim worden aangestuurd, dan krijg je eenmalig nog € ${WP2027.slim}. Voor een warmtepomp die je in 2026 kocht, is het € ${ISDE_WP.perKw} per kW en € ${ISDE_WP.aplus} bij A+++. Voor een (hybride) warmtepomp krijg je altijd minimaal € ${ISDE_WP.minimaal}.</p>
<ul><li><strong>Meldcode.</strong> Je warmtepomp moet op de meldcodelijst van RVO staan. Op die lijst zie je ook een indicatie van het subsidiebedrag per type.</li><li><strong>Tweede warmtepomp.</strong> Installeer je in 2026 een tweede of volgende lucht-waterwarmtepomp, dan krijg je daarvoor een lager bedrag. De bonus voor slimme aansturing geldt maar één keer.</li><li><strong>Split-warmtepompen.</strong> Vanaf 2026 is er geen subsidie meer voor split lucht-waterwarmtepompen met een vulgewicht onder de 3 kilogram en een GWP hoger dan 750.</li><li><strong>Samen met isolatie.</strong> Isoleer je binnen 24 maanden ook, dan verdubbelt het subsidiebedrag voor de isolatie. Vul dat hierboven in.</li></ul>
<p><strong>Rekenvoorbeeld van VerduurzaamMatch</strong>, met de bedragen van RVO: een lucht-waterwarmtepomp van 5 kW met A+++-label in 2026 geeft € ${ISDE_WP.vast.toLocaleString('nl-NL')} + 5 × € ${ISDE_WP.perKw} + € ${ISDE_WP.aplus} = <strong>${eur(HK_WP2026)}</strong>.</p>
<p>Vanaf 2027 geldt een lager bedrag (definitief): € ${WP2027.perKw} per kW, met een A+++-bonus van € ${WP2027.aplus} en een bonus van € ${WP2027.slim} voor slimme aansturing. Dezelfde warmtepomp zonder slimme aansturing geeft dan € ${ISDE_WP.vast.toLocaleString('nl-NL')} + 5 × € ${WP2027.perKw} + € ${WP2027.aplus} = ${eur(HK_WP2027)}. Koop je de warmtepomp vóór of op 31 december 2026 en laat je die in 2027 installeren, dan geldt het bedrag per kW van 2026. De bonus voor slimme aansturing en de hogere A+++-bonus van 2027 krijg je dan niet. Meer in <a href="/isde-2027/">ISDE 2027</a> en <a href="/subsidie-isde/">ISDE-subsidie</a>.</p>
<p>RVO heeft ook een eigen <a href="https://www.rvo.nl/onderwerpen/isde/woningeigenaren/rekentool" rel="noopener">ISDE-rekentool</a>. Weet je nog niet of een warmtepomp of isolatie de beste eerste stap is? <a href="/verduurzaam-match/">Doe de check</a> of bekijk alle <a href="/rekentools/">rekentools</a>.</p>
<p><strong>Ook van ons:</strong> alles over de warmtepomp-ISDE lees je in <a href="https://warmtepompenmatch.nl/isde-subsidie-warmtepomp-2026/">ISDE-subsidie warmtepomp 2026</a> op WarmtepompenMatch.</p>
<h2>Veelgestelde vragen</h2>${ISDE_FAQ.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
${bron(['isdeIsolatie', 'isdeWp', 'isde2027'], ISDE_GECHECKT, [ISDE_2026_BRON])}</article>`,
  lastmod: ISDE_UPD, stamp: { checked: ISDE_GECHECKT, updated: ISDE_UPD },
  schema: [{ ...app(TOOLS[2].h1, TOOLS[2].path, ISDE_DESC), dateModified: ISDE_UPD }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: ISDE_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
});

export const toolsHub = {
  path: '/rekentools/', title: 'Rekentools verduurzamen: besparing, terugverdientijd, ISDE', h1: 'Rekentools', crumb: 'Rekentools', og: 'rekentools', lastmod: '2026-10-16', stamp: { checked: CHECKED, updated: '2026-10-16' },
  description: 'Gratis rekentools: bereken je besparing, de terugverdientijd en je ISDE-subsidie. Met cijfers van Milieu Centraal en RVO, zonder account.',
  body: `<h1>Rekentools</h1><p class="lead">Rekenen met de cijfers van Milieu Centraal en RVO. Gratis, zonder account; je invoer blijft in je browser.</p>
<div class="grid">${TOOLS.map((t) => `<a class="card link" href="${t.path}">${icoon(t.icon, 'ico big')}<h2 class="h3">${esc(t.crumb)}</h2><p>${esc(t.kort)}</p></a>`).join('')}<a class="card link" href="/vergelijken/">${icoon('tabel', 'ico big')}<h2 class="h3">Alle maatregelen vergelijken</h2><p>Kosten, subsidie, besparing en terugverdientijd naast elkaar, per woningtype.</p></a></div>
${bron(['spouw', 'hybride', 'zon', 'isdeIsolatie', 'isdeWp'], CHECKED)}`,
};

// ---- Vergelijkingsoverzicht ----
const KOL = [['naam', 'Maatregel'], ['kosten', 'Kosten'], ['subsidie', 'Subsidie'], ['besparing', 'Besparing per jaar'], ['tvMet', 'Terugverdientijd met subsidie'], ['tvZonder', 'Zonder subsidie']];
export function overzichtRijen(woning) {
  return overzicht(woning).map((r) => `<tr><th scope="row"><a href="${r.gids}">${icoon(ICOON_MAATREGEL[r.id])} ${esc(r.naam)}</a>${r.hoek ? '<sup>*</sup>' : ''}</th>${r.kosten == null ? '<td colspan="5">Geen gemiddelde: Milieu Centraal verwacht dat je hem nu hoogstwaarschijnlijk niet terugverdient.</td>' : `<td data-v="${r.kosten}">${eur(r.kosten)}</td><td data-v="${r.subsidie}">${r.subsidie ? eur(r.subsidie) : '–'}</td><td data-v="${r.besparing}">${eur(r.besparing)}${r.id === 'glas' ? '–350' : ''}</td><td data-v="${r.tvMet}">${jr(r.tvMet)}</td><td data-v="${r.tvZonder}">${jr(r.tvZonder)}</td>`}</tr>`).join('');
}
export const vergelijkPage = {
  path: '/vergelijken/', title: 'Verduurzamen vergelijken: kosten en terugverdientijd', h1: 'Alle maatregelen vergelijken', crumb: 'Vergelijken', og: 'vergelijken', lastmod: UPDATED, stamp: { checked: CHECKED, updated: UPDATED },
  description: 'Isolatie, warmtepomp, zonnepanelen en thuisbatterij naast elkaar: kosten, ISDE-subsidie, besparing en terugverdientijd per woningtype. Sorteerbaar.',
  scripts: ['/js/vergelijk.js'],
  schema: [{ '@context': 'https://schema.org', '@type': 'Dataset', name: 'Kosten en terugverdientijd van verduurzamingsmaatregelen per woningtype', description: 'Gemiddelden van Milieu Centraal; ISDE-bedragen van RVO.', url: SITE.domain + '/vergelijken/', isBasedOn: Object.values(SOURCES).slice(0, 8).map((s) => s.url), creator: ORG, dateModified: UPDATED, inLanguage: 'nl', isAccessibleForFree: true, license: SITE.domain + '/disclaimer/#auteursrecht' }],
  body: `<h1>${icoon('tabel', 'ico h')} Alle maatregelen vergelijken</h1><p class="lead">Welke stap levert in jouw woning het meeste op? Kies je woningtype en sorteer op wat jij belangrijk vindt.</p>
<form class="calc row" id="vf" novalidate>${woningSelect('v-woning')}</form>
<div class="tbl"><table class="sort" id="vt"><caption class="sr">Vergelijking per maatregel, sorteerbaar</caption><thead><tr>${KOL.map(([k, t]) => `<th scope="col"><button type="button" data-k="${k}">${t}</button></th>`).join('')}</tr></thead><tbody>${overzichtRijen('tussen')}</tbody></table></div>
<p class="src">* Cijfers voor een hoekwoning (glas en warmtepompen geeft Milieu Centraal niet per woningtype). Appartement: cijfers van een tussenwoning. Terugverdientijd = (kosten − subsidie) ÷ besparing per jaar, gasprijs € 1,37 per m³ (Milieu Centraal, verwachting 2026-2040). Op WarmtepompenMatch komt all-electric met dezelfde gas- en stroomprijs ook uit op ongeveer 9,0 jaar in het voorbeeld van Milieu Centraal (goed geïsoleerde hoekwoning, 950 m³ gas per jaar) (rekensom WarmtepompenMatch). Klik op een kolomkop om te sorteren.</p>
<p>Verdieping: <a href="https://warmtepompenmatch.nl/vergelijken/">warmtepompen vergelijken</a> op WarmtepompenMatch · <a href="https://thuisaccumatch.nl/thuisaccu-terugverdientijd/">thuisaccu terugverdienen</a> op ThuisaccuMatch.</p>
<noscript><p class="note">Zonder JavaScript zie je de tussenwoning. Per woningtype staan de cijfers ook in de <a href="/gidsen/">gidsen</a>.</p></noscript>
<div class="offerte"><h2 class="h3">Welke stap eerst?</h2><p>Goedkoopst is niet altijd slimst. De check kijkt ook naar je bouwjaar, label, budget en doel.</p><a class="btn sun" href="/verduurzaam-match/">Doe de check in 2 minuten</a></div>
<p>${TOOLS.map((t) => `<a href="${t.path}">${esc(t.crumb)}</a>`).join(' · ')}</p>
${bron(['spouw', 'dak', 'vloer', 'glas', 'hybride', 'allelectric', 'zon', 'batterij', 'isdeIsolatie', 'isdeWp'], CHECKED)}`,
};
export const toolPages = [toolsHub, besparingPage, terugverdienPage, isdePage, vergelijkPage];
