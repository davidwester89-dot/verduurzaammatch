// Subsidie per gemeente (6-12-2026): hub /subsidie-per-gemeente/ + één pagina per gemeente.
// Isolatie en warmtepomp op één pagina (VM), met kruislink naar WarmtepompenMatch: geen dubbele gemeentepagina's op twee sites.
// Data en bronnen: gemeenten-data.mjs. Gemeentewapens: src/assets/img/wapens/<slug>.png (transparant) (Wikimedia Commons, publiek domein).
import { existsSync } from 'node:fs';
import { AUTEUR } from './auteurs.mjs';
import { SITE, esc, ORG, AUTHOR, fmtDate } from './layout.mjs';
import { leadCta } from './offerte.mjs';
import { GEMEENTEN } from './gemeenten-data.mjs';

const PUB = '2026-12-06';
const UPD = '2026-12-29'; // alinea Warmtefonds zonder rentepercentage (dat wijzigt per maand)
const HUB = '/subsidie-per-gemeente/';
const eur = (n) => `€ ${n.toLocaleString('nl-NL')}`;
const AANVRAGEN = { vooraf: 'Vóór het werk', achteraf: 'Na het werk', beide: 'Vóór of na het werk' };
const wapen = (g, size = 72, lazy = false) => (existsSync(new URL(`./assets/img/wapens/${g.slug}.png`, import.meta.url))
  ? `<img class="wapen" src="/img/wapens/${g.slug}.png" width="${size}" height="${size}" alt="${lazy ? `Wapen van ${esc(g.naam)}` : ''}"${lazy ? ' loading="lazy"' : ''}>` : '');

const PDOK = ' https://api.pdok.nl';
const zoeker = (titel) => `<form class="pc-zoek" data-gemeenten='${JSON.stringify(Object.fromEntries(GEMEENTEN.map((g) => [g.slug, g.naam]))).replace(/'/g, '&#39;')}'>
<label for="pc-${titel ? 'hub' : 'gem'}"><strong>${titel || 'Andere gemeente? Zoek op postcode'}</strong></label>
<div class="pc-rij"><input id="pc-${titel ? 'hub' : 'gem'}" name="pc" inputmode="text" autocomplete="postal-code" placeholder="1234 AB" maxlength="7" required><button class="btn" type="submit">Zoek mijn gemeente</button></div>
<p class="pc-uit" role="status" aria-live="polite"></p>
<p class="pc-noot">We zoeken je gemeente op bij PDOK, de kaartdienst van de overheid. Alleen je postcode gaat daarheen.</p>
</form>`;

const regelingKaart = (r) => `<div class="card regeling"><h3>${esc(r.naam)}</h3>
<p><strong>Bedrag:</strong> ${esc(r.bedrag)}</p>
<ul>${r.voor.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>
${r.aanvragen ? `<p><strong>Aanvragen:</strong> ${AANVRAGEN[r.aanvragen]}, ${/^\d/.test(r.tot) ? `tot en met ${esc(r.tot)}` : esc(r.tot)}.</p>` : ''}
<p><a href="${esc(r.url)}" rel="noopener" target="_blank">Bekijk de regeling: ${esc(r.link)}</a></p></div>`;

const WARMTEFONDS = `<p>Met de <a href="/blog/energiebespaarlening-warmtefonds/">Energiebespaarlening van het Nationaal Warmtefonds</a> leen je € 1.000 tot € 29.000 voor isolatie, een warmtepomp of zonnepanelen. Is het inkomen van je huishouden lager dan € 60.000 bruto per jaar, dan betaal je 0% rente. Is het hoger, dan betaal je het gewone tarief; de actuele percentages staan in die gids.</p>`;

const ISDE_WP = `<p>Voor een lucht-waterwarmtepomp of hybride warmtepomp krijg je altijd de ISDE van het Rijk. Koop je in 2026, dan is dat € 1.025 + € 225 per kW + € 200 bij een A+++-label, met een minimum van € 500. Vanaf 2027 wordt het € 120 per kW. Reken het verschil uit met de <a href="https://warmtepompenmatch.nl/isde-subsidie-berekenen/">ISDE-rekentool op WarmtepompenMatch</a>.</p>`;

function stappen(g) {
  const vooraf = [...g.isolatie, ...g.warmtepomp].some((r) => r.aanvragen === 'vooraf');
  if (!g.isolatie.length) return `<ol class="steps"><li>Kies welke maatregelen je binnen 24 maanden laat doen: twee isolatiemaatregelen, of isolatie plus een warmtepomp, verdubbelt de ISDE.</li><li>Vraag offertes aan bij twee of drie bedrijven, met m², Rd- of U-waarde en meldcode erop.</li><li>Laat het werk uitvoeren en bewaar factuur, betaalbewijs en foto’s.</li><li>Vraag binnen 24 maanden de ISDE aan bij RVO.</li></ol>`;
  const items = vooraf ? [
    'Check met de voorwaarden hierboven of je woning in aanmerking komt: WOZ-waarde, bouwjaar of energielabel.',
    'Vraag offertes aan bij twee of drie bedrijven. Laat het aantal m², de Rd- of U-waarde en de meldcode op de offerte zetten.',
    `Vraag de subsidie van de gemeente ${esc(g.naam)} aan vóór je opdracht geeft. Begin je eerder, dan kan de gemeente afwijzen.`,
    'Laat het werk uitvoeren en lever factuur, betaalbewijs en foto’s aan bij de gemeente.',
    'Vraag binnen 24 maanden na het werk de ISDE aan bij RVO, met dezelfde factuur.',
  ] : [
    'Check met de voorwaarden hierboven of je woning in aanmerking komt: WOZ-waarde, bouwjaar of energielabel.',
    'Vraag offertes aan bij twee of drie bedrijven. Laat het aantal m², de Rd- of U-waarde en de meldcode op de offerte zetten.',
    'Laat het werk uitvoeren en bewaar factuur, betaalbewijs en foto’s van het werk op je adres.',
    `Vraag de subsidie van de gemeente ${esc(g.naam)} aan met de factuur, binnen de termijn van de regeling.`,
    'Vraag binnen 24 maanden na het werk de ISDE aan bij RVO, met dezelfde factuur.',
  ];
  return `<ol class="steps">${items.map((x) => `<li>${x}</li>`).join('')}</ol>`;
}

function faqVan(g) {
  const vooraf = [...g.isolatie, ...g.warmtepomp].some((r) => r.aanvragen === 'vooraf');
  const lening = g.lening
    ? ['Kan ik in ' + g.naam + ' lenen voor isolatie of een warmtepomp?', `Ja. De gemeente heeft de ${g.lening.naam}. Daarnaast kan iedere woningeigenaar de Energiebespaarlening van het Nationaal Warmtefonds aanvragen: € 1.000 tot € 29.000, met 0% rente bij een huishoudinkomen onder € 60.000.`]
    : ['Kan ik in ' + g.naam + ' lenen voor isolatie of een warmtepomp?', `Een eigen duurzaamheidslening van de gemeente ${g.naam} vonden we niet. Je kunt wel de Energiebespaarlening van het Nationaal Warmtefonds aanvragen: € 1.000 tot € 29.000, met 0% rente bij een huishoudinkomen onder € 60.000.`];
  return [
    ...g.faq,
    ['Kan ik de subsidie van de gemeente combineren met de ISDE?', `Meestal wel: de ISDE is een landelijke regeling die je apart aanvraagt bij RVO, na het werk. Sommige gemeentelijke regelingen bepalen dat alle subsidies samen niet hoger mogen zijn dan de kosten. Voor de ISDE moet een bedrijf het werk uitvoeren.`],
    g.isolatie.length ? ['Moet ik eerst aanvragen of eerst laten isoleren?', vooraf ? `Bij de gemeente ${g.naam} vraag je (een deel van) de regelingen vóór het werk aan. Teken dus geen opdracht voordat je aanvraag binnen is. De ISDE vraag je pas na het werk aan.` : `Bij de gemeente ${g.naam} vraag je aan na het werk, met de factuur. De ISDE vraag je ook na het werk aan, binnen 24 maanden.`] : ['Wanneer vraag ik de ISDE aan?', 'Na het werk, binnen 24 maanden, bij RVO met DigiD. Je hebt de factuur, het betaalbewijs, de meldcode en een foto van het werk nodig.'],
    lening,
  ];
}

const faqHtml = (faq) => `<h2>Veelgestelde vragen</h2>${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}`;
const faqSchema = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const article = (path, headline, d, upd = UPD) => ({ '@context': 'https://schema.org', '@type': 'Article', headline, mainEntityOfPage: SITE.domain + path, image: `${SITE.domain}/og/subsidie-isde.png`, datePublished: d, dateModified: upd, author: AUTHOR, publisher: ORG, inLanguage: 'nl' });

function leadZin(g) {
  if (!g.isolatie.length) return `In ${esc(g.naam)} vonden we geen stadsbrede isolatiesubsidie van de gemeente voor eigenaar-bewoners. Je krijgt wel altijd de ISDE van het Rijk, en lenen kan via het Warmtefonds. Hieronder wat er wél is, hoe je het meeste uit de ISDE haalt en een rekenvoorbeeld, gecontroleerd op ${fmtDate(g.checked)}.`;
  const kort = g.kort.charAt(0).toLowerCase() + g.kort.slice(1);
  return `In ${esc(g.naam)} geeft de gemeente woningeigenaren ${esc(kort)}. ${g.warmtepomp.length ? '' : 'Een eigen warmtepompsubsidie is er niet. '}De ISDE van het Rijk komt er altijd bij${g.lening ? `, en lenen kan via de ${esc(g.lening.naam)}` : ''}. Hieronder per regeling de voorwaarden, hoe je aanvraagt en een rekenvoorbeeld, gecontroleerd op ${fmtDate(g.checked)}.`;
}

function beschrijving(g) {
  const basis = `Subsidie voor isolatie en warmtepomp in ${g.naam}: ${g.kort.charAt(0).toLowerCase() + g.kort.slice(1)}.`;
  return [' Voorwaarden, aanvragen en ISDE.', ' Voorwaarden en aanvragen.', ''].map((x) => basis + x).find((x) => x.length <= 155) || basis;
}

// Eerst gemeenten uit dezelfde provincie (lokale relevantie), aangevuld met de grootste; elke pagina krijgt zo andere buren.
const andere = (g) => {
  const rest = GEMEENTEN.filter((x) => x.slug !== g.slug);
  return [...rest.filter((x) => x.provincie === g.provincie), ...rest.filter((x) => x.provincie !== g.provincie)].slice(0, 6);
};

// Title max 60 tekens: kortste variant die past.
const titelVan = (g) => [
  `Subsidie isolatie ${g.naam} 2026: gemeente, ISDE en lening`,
  `Subsidie isolatie ${g.naam}: gemeente, ISDE en lening`,
  `Subsidie isolatie ${g.naam} 2026: gemeente en ISDE`,
].find((t) => t.length <= 60) || `Subsidie isolatie ${g.naam} 2026`;

export const gemeentePages = GEMEENTEN.map((g) => {
  const path = `${HUB}${g.slug}/`;
  const faq = faqVan(g);
  const h1 = `Subsidie isolatie en warmtepomp in ${g.naam}`;
  return {
    path, title: titelVan(g),
    h1, crumb: g.naam, parents: [[HUB, 'Subsidie per gemeente']], navPath: '/subsidie-isde/', og: 'subsidie-isde', ogType: 'article', lastmod: UPD, scripts: ['/js/gemeentezoeker.js'], connect: PDOK,
    description: beschrijving(g),
    article: { date: PUB, updated: UPD }, stamp: { checked: g.checked, updated: UPD },
    schema: [article(path, h1, PUB), faqSchema(faq)],
    body: `<article><h1 class="gem-kop">${wapen(g)}<span>${esc(h1)}</span></h1><p class="src">Door ${AUTEUR}</p>
<p class="lead">${leadZin(g)}</p>
${leadCta('spouw', `gemeente_${g.slug}`)}
<p class="note"><strong>Warmtepomp in ${esc(g.naam)}?</strong> Vergelijk offertes voor een hybride of all-electric warmtepomp via <a href="https://warmtepompenmatch.nl/offerte/?m=hybride" data-cta="gemeente_wp_offerte">WarmtepompenMatch</a>.</p>
<h2>Isolatiesubsidie van de gemeente ${esc(g.naam)}</h2>
${g.isolatie.length ? g.isolatie.map(regelingKaart).join('') : `<p>In de subsidieregelingen van de gemeente ${esc(g.naam)} vonden we geen stadsbrede isolatiesubsidie voor eigenaar-bewoners (stand ${fmtDate(g.checked)}).</p>`}${g.vve ? `<div class="card regeling"><h3>${esc(g.vve.naam)}</h3><p>${esc(g.vve.tekst)}</p><p><a href="${esc(g.vve.url)}" rel="noopener" target="_blank">Bekijk de regeling: ${esc(g.vve.link)}</a></p></div>` : ''}
<h2>Subsidie voor een warmtepomp in ${esc(g.naam)}</h2>
${g.warmtepomp.length ? g.warmtepomp.map(regelingKaart).join('') : `<p>Op de subsidiepagina’s van de gemeente ${esc(g.naam)} en in de lokale regelgeving vonden we geen eigen subsidie voor een warmtepomp (stand ${fmtDate(g.checked)}).</p>`}
${ISDE_WP}
<h2>Lenen voor verduurzamen in ${esc(g.naam)}</h2>
${g.lening ? `<div class="card regeling"><h3>${esc(g.lening.naam)}</h3><p>${esc(g.lening.tekst)}</p><p><a href="${esc(g.lening.url)}" rel="noopener" target="_blank">Bekijk de lening: ${esc(g.lening.link)}</a></p></div><p>Kom je wel in aanmerking voor het Warmtefonds, dan is dat vaak de eerste stap.</p>` : `<p>Een eigen duurzaamheidslening van de gemeente ${esc(g.naam)} voor woningeigenaren vonden we niet (stand ${fmtDate(g.checked)}). Twijfel je, kijk dan in de <a href="https://www.svn.nl/leningzoeker/" rel="noopener" target="_blank">leningzoeker van SVn</a>, die gemeentelijke leningen per gemeente toont.</p>`}
${WARMTEFONDS}
<h2>Rekenvoorbeeld voor ${esc(g.naam)}</h2>
${g.voorbeeld}
<h2>Goed om te weten in ${esc(g.naam)}</h2>
<p>${esc(g.tip)}</p>
${g.provincie === 'Utrecht' ? '<p>Woon je in de provincie Utrecht? Lees ook over de <a href="/blog/subsidie-isolatie-provincie-utrecht/">isolatiesubsidie van de provincie Utrecht</a>: tot € 1.250 extra bij een tweede maatregel.</p>' : ''}
<h2>Zo vraag je het aan</h2>
${stappen(g)}
<p>Welke maatregel levert in jouw huis het meeste op? Doe de <a href="/verduurzaam-match/">VerduurzaamMatch</a>, of reken je landelijke subsidie uit met <a href="/isde-subsidie-berekenen/">ISDE-subsidie berekenen</a>. Alle ISDE-bedragen staan op <a href="/subsidie-isde/">ISDE-subsidie isolatie 2026</a>.</p>
${faqHtml(faq)}
<h2>Andere gemeenten</h2>
<p class="gem-links">${andere(g).map((x) => `<a href="${HUB}${x.slug}/">${esc(x.naam)}</a>`).join(' · ')} · <a href="${HUB}">alle gemeenten</a></p>
${zoeker()}
</article>`,
  };
});

const HUB_FAQ = [
  ['Welke subsidie is er voor isolatie naast de ISDE?', 'Veel gemeenten hebben een eigen isolatiesubsidie, vaak van € 750 tot € 4.000 per woning, soms hoger bij een laag inkomen of in bepaalde wijken. Je kunt die meestal naast de ISDE van het Rijk krijgen.'],
  ['Geeft mijn gemeente subsidie voor een warmtepomp?', 'Zelden. Van de grote gemeenten hier hebben alleen Amsterdam (€ 2.500 voor een hybride warmtepomp), Amstelveen (30% van de factuur, tot € 2.000) en Alkmaar (tot € 1.350, tot eind 2026) een eigen bedrag. Overal krijg je wel de ISDE van het Rijk.'],
  ['Wat is een duurzaamheidslening van de gemeente?', 'Een lening met lage rente die de gemeente via SVn aanbiedt, bijvoorbeeld in Rotterdam, Groningen en Almere. Vaak geldt die pas als het Nationaal Warmtefonds je geen Energiebespaarlening geeft.'],
  ['Moet ik de subsidie van de gemeente vóór of na het werk aanvragen?', 'Dat verschilt per gemeente. In Amsterdam, Den Haag, Tilburg en Almere vraag je vooraf aan, in Utrecht, Eindhoven, Breda en Nijmegen achteraf. In Rotterdam mag allebei.'],
];

export const gemeenteHub = {
  path: HUB, title: 'Subsidie isolatie per gemeente 2026: regelingen en leningen', h1: 'Subsidie voor isolatie en warmtepomp per gemeente', crumb: 'Subsidie per gemeente',
  navPath: '/subsidie-isde/', og: 'subsidie-isde', lastmod: UPD, stamp: { checked: PUB, updated: UPD }, scripts: ['/js/gemeentezoeker.js'], connect: PDOK,
  description: 'Subsidie voor isolatie en warmtepomp per gemeente: bedragen, voorwaarden en leningen van de grootste gemeenten, naast de ISDE en het Warmtefonds.',
  schema: [article(HUB, 'Subsidie voor isolatie en warmtepomp per gemeente', PUB), faqSchema(HUB_FAQ)],
  body: `<article><h1>Subsidie voor isolatie en warmtepomp per gemeente</h1><p class="src">Door ${AUTEUR}</p>
<p class="lead">Naast de landelijke ISDE geven de meeste grote gemeenten een eigen isolatiesubsidie, meestal € 750 tot € 4.000 per woning. Een paar hebben ook een duurzaamheidslening of, zoals Amsterdam, subsidie voor een hybride warmtepomp. Kies je gemeente voor de bedragen, voorwaarden en de link naar de regeling.</p>
${zoeker('Zoek je gemeente op postcode')}
${leadCta('spouw', 'gemeente_hub')}
<div class="tbl"><table><thead><tr><th>Gemeente</th><th>Isolatie (gemeente)</th><th>Warmtepomp (gemeente)</th><th>Lening gemeente</th></tr></thead><tbody>
${GEMEENTEN.map((g) => `<tr><td><a href="${HUB}${g.slug}/">${esc(g.naam)}</a></td><td>${g.isolatie.length ? `tot ${eur(g.isolatie[0].max)}` : '–'}</td><td>${g.warmtepomp.length ? eur(g.warmtepomp[0].max) : '–'}</td><td>${g.lening ? 'ja' : '–'}</td></tr>`).join('')}
</tbody></table></div>
<p>De hoogste bedragen gelden vaak alleen bij een laag inkomen, in een bepaalde wijk of voor een groot pakket. Op elke gemeentepagina staat precies voor wie welk bedrag geldt.</p>
<div class="gem-grid">${GEMEENTEN.map((g) => `<a class="card link gem-kaart" href="${HUB}${g.slug}/">${wapen(g, 48, true)}<span><strong>${esc(g.naam)}</strong><br>${esc(g.kort)}</span></a>`).join('')}</div>
<h2>Altijd: ISDE van het Rijk</h2>
<p>Woon je in je eigen huis, dan krijg je voor isolatie de ISDE: bijvoorbeeld € 16,25 per m² dak en € 5,50 per m² vloer, dubbel bij twee maatregelen binnen 24 maanden. Alle bedragen staan op <a href="/subsidie-isde/">ISDE-subsidie isolatie 2026</a>; wat er per 1 januari verandert, lees je bij <a href="/isde-2027/">ISDE 2027</a>.</p>
${ISDE_WP}
<h2>Lenen als je gemeente niets heeft</h2>
${WARMTEFONDS}
${faqHtml(HUB_FAQ)}
<p>Welke stap past het best bij jouw huis? <a href="/verduurzaam-match/">Doe de VerduurzaamMatch</a>.</p>
</article>`,
};
