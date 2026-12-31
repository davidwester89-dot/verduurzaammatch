import { ISDE_BUDGET_NOTE } from './isde-budget.mjs';
import { SITE, esc, BRAND, ORG, AUTHOR, fmtDate, GA_ID } from './layout.mjs';
import { AUTEUR } from './auteurs.mjs';
import { MAATREGELEN, SOURCES, WONINGEN, CHECKED, terugverdien } from './lib/maatregelen.js';
import { VRAGEN } from './lib/match.js';
import { icoon, woningIcoon } from './lib/iconen.js';
import { toolLinks } from './tools.mjs';
import { WP_2027, isdeJaar, perM2 } from './lib/isde-jaar.js';
import { PRIVACY_UPDATED, cookieTabel, partnerNetwerk, grondslag, doorgifte, bewaartermijnen, rechten } from './privacy-avg.mjs';
import { PARTNERLINKS, AANBIEDERS, partnerUrl, uitgaand, metNoot } from './lib/partnerlinks.js';
import { amazonBlok } from './amazon.mjs';
import { leadCta, privacyOffertes } from './offerte.mjs';
import { homeBody } from './home.mjs';
import { ISDE_ISOLATIE, ISDE_WP, jaarTekst } from './lib/rekenen.js';
const ICOON_VRAAG = { woning: 'huis', bouwjaar: 'kalender', label: 'label', budget: 'euro', doel: 'doel' };

const eur = (n) => '€ ' + n.toLocaleString('nl-NL');
const srcOp = (datum, ...keys) => `<p class="src bronregel">Bron: ${keys.map((k) => `<a href="${SOURCES[k].url}" rel="noopener">${esc(SOURCES[k].title)}</a>`).join(' · ')}. Gecontroleerd op ${fmtDate(datum)}.</p>`;
const src = (...keys) => srcOp(CHECKED, ...keys);
const jaren = (t) => (t ? `${t.join('–')} jaar` : '–');

const img = (slug, alt) => `<div class="hero-img"><img src="/img/${slug}-1200.webp" srcset="/img/${slug}-600.webp 600w, /img/${slug}-1200.webp 1200w" sizes="(max-width:760px) 100vw, 740px" width="1200" height="630" alt="${esc(alt)}" fetchpriority="high"></div>`;
const matchCta = `<div class="offerte"><h3>Welke stap past bij jouw huis?</h3><p>Vijf vragen, direct advies met kosten en terugverdientijd.</p><a class="btn sun" href="/verduurzaam-match/">Doe de VerduurzaamMatch</a></div>`;

function tabel(id) {
  const m = MAATREGELEN[id];
  const rows = Object.entries(WONINGEN).filter(([w]) => w !== 'app')
    .map(([w, n]) => `<tr><td>${n}</td><td>${eur(m.kosten[w])}</td><td>${m.subsidie[w] ? eur(m.subsidie[w]) : '–'}</td><td>${eur(m.besparing[w])}</td><td>${jaren(terugverdien(m, w))}</td></tr>`).join('');
  return `<div class="tbl"><table><thead><tr><th>Woning</th><th>Kosten</th><th>Subsidie</th><th>Besparing per jaar</th><th>Terugverdientijd</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

// ---- Gidsen ----
// Veelgestelde vragen (optioneel per gids): zichtbaar op de pagina en als FAQPage-schema.
const faqHtml = (faq) => (faq && faq.length ? `<h2>Veelgestelde vragen</h2>${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}` : '');
const GIDSEN_FAQ = {};
// Home: dezelfde vragen als uitklapbare FAQ (details/summary).
const faqAcc = (faq) => `<h2>Veelgestelde vragen</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}`;
// Spouwmuur-deep-dive (29-10-2026): kosten, subsidie en besparing per woningtype van Milieu Centraal (MAATREGELEN.spouw);
// gasbesparing in m³ per woningtype van dezelfde MC-pagina. Netto en terugverdientijd = onze rekensom.
const SPOUW_M3 = { tussen: 180, hoek: 400, twee: 400, vrij: 600 };
const WON4 = () => Object.entries(WONINGEN).filter(([w]) => w !== 'app');
const spouwKosten = () => { const m = MAATREGELEN.spouw; return `<div class="tbl"><table><thead><tr><th>Woning</th><th>Kosten</th><th>ISDE-subsidie</th><th>Je betaalt netto</th></tr></thead><tbody>${WON4().map(([w, n]) => `<tr><td>${n}</td><td>${eur(m.kosten[w])}</td><td>${eur(m.subsidie[w])}</td><td>${eur(m.kosten[w] - m.subsidie[w])}</td></tr>`).join('')}</tbody></table></div>`; };
const spouwTerug = () => { const m = MAATREGELEN.spouw; return `<div class="tbl"><table><thead><tr><th>Woning</th><th>Minder gas per jaar</th><th>Besparing per jaar</th><th>Terugverdientijd met subsidie</th><th>Zonder subsidie</th></tr></thead><tbody>${WON4().map(([w, n]) => `<tr><td>${n}</td><td>${SPOUW_M3[w]} m³</td><td>${eur(m.besparing[w])}</td><td>${jaarTekst((m.kosten[w] - m.subsidie[w]) / m.besparing[w])}</td><td>${jaarTekst(m.kosten[w] / m.besparing[w])}</td></tr>`).join('')}</tbody></table></div>`; };
const SPOUW_FAQ = [
  ['Kan ik mijn spouwmuur zelf isoleren?', 'Nee. Volgens Milieu Centraal laat je dit altijd doen door een gespecialiseerd isolatiebedrijf. Voor de ISDE moet een bouwbedrijf ook het volledige werk uitvoeren.'],
  ['Mag ik nog UF-schuim laten gebruiken?', 'GGD\'en en Milieu Centraal raden UF-schuim voorlopig af. Sinds 1 april 2026 krijg je er geen ISDE-subsidie meer voor. Alternatieven zijn bijvoorbeeld EPS-parels of inblaasglaswol.'],
  ['Hoeveel beter isoleert een gevulde spouw?', 'Een niet-geïsoleerde spouwmuur heeft volgens Milieu Centraal vaak een isolatiewaarde van 0,35. Met 5 cm isolatie komt daar gemiddeld Rd 1,2 bij, en dan is de Rc-waarde van de gevel 1,55.'],
  ['Kan een geïsoleerde spouwmuur nog beter?', 'Ja. Je kunt spouwmuurisolatie combineren met isolatie aan de binnen- of buitenkant van de gevel. Voor een energieneutraal huis noemt Milieu Centraal minimaal Rc 5, en dat haal je niet met alleen spouwmuurisolatie.'],
];
// Dak-deep-dive (05-11-2026): alle bedragen van Milieu Centraal (dakisolatie, gecontroleerd 02-11-2026); ISDE en SVVE van RVO.
// Schuin dak = MAATREGELEN.dak; plat dak, zoldervloer en gasbesparing in m³ letterlijk van dezelfde MC-pagina. Rekensommen staan als 'onze rekensom' in de tekst.
const DAK_M3 = { tussen: 320, hoek: 340, twee: 360, vrij: 550 };
const PLAT = { tussen: [51, 17000, 800], hoek: [55, 19000, 900], twee: [59, 20000, 1000], vrij: [127, 40000, 2100] };
const PLAT_BESP = { tussen: [340, 490], hoek: [370, 520], twee: [390, 550], vrij: [900, 1200] };
const ZOLDER = { tussen: [3100, 150], hoek: [3200, 160], twee: [3400, 170], vrij: [5500, 260] };
const ZOLDER_BESP = { tussen: [140, 190], hoek: [150, 200], twee: [150, 210], vrij: [240, 320] };
const dakKosten = () => { const m = MAATREGELEN.dak; return `<div class="tbl"><table><thead><tr><th>Woning</th><th>Schuin dak</th><th>Plat dak (nieuwe dakbedekking)</th><th>Zoldervloer</th></tr></thead><tbody>${WON4().map(([w, n]) => `<tr><td>${n}</td><td>${eur(m.kosten[w])} (subsidie ${eur(m.subsidie[w])})</td><td>${eur(PLAT[w][1])} voor ${PLAT[w][0]} m² (subsidie ${eur(PLAT[w][2])})</td><td>${eur(ZOLDER[w][0])} (subsidie ${eur(ZOLDER[w][1])})</td></tr>`).join('')}</tbody></table></div>`; };
const dakBesparing = () => { const m = MAATREGELEN.dak; return `<div class="tbl"><table><thead><tr><th>Woning</th><th>Schuin dak</th><th>Plat dak boven de woonkamer</th><th>Zoldervloer</th></tr></thead><tbody>${WON4().map(([w, n]) => `<tr><td>${n}</td><td>${DAK_M3[w]} m³ · ${eur(m.besparing[w])}</td><td>${PLAT_BESP[w][0]} m³ · ${eur(PLAT_BESP[w][1])}</td><td>${ZOLDER_BESP[w][0]} m³ · ${eur(ZOLDER_BESP[w][1])}</td></tr>`).join('')}</tbody></table></div>`; };
const DAK_FAQ = [
  ['Moet ik dakisolatie melden of een vergunning aanvragen?', 'Volgens Milieu Centraal heb je alleen een vergunning nodig bij isolatie aan de buitenzijde van het dak, waardoor het dak hoger wordt of de goten aangepast moeten worden. Bij isolatie van binnenuit geldt een meldplicht via het Omgevingsloket, omdat er mogelijk vleermuizen of vogels in het dak zitten.'],
  ['Kan ik een plat dak van binnenuit isoleren?', 'Milieu Centraal raadt dat af. Het risico op vochtproblemen en rottend dakhout of schimmel is bij een plat dak heel groot, en van binnenuit nog veel groter. Een plat dak laat je aan de buitenkant isoleren door een bedrijf.'],
  ['Hoe dik moet de isolatie in mijn schuine dak zijn?', 'Milieu Centraal adviseert Rd 3,8 of meer. Daarvoor heb je ongeveer 14 cm glaswol, steenwol, EPS of XPS nodig, 15 cm vlas, houtvezel of cellulose, 9 cm PIR- of PUR-platen of 8 cm resolplaten. Voor de ISDE is minimaal Rd 3,5 nodig.'],
  ['Heeft het zin om matige dakisolatie te verbeteren?', 'Ja, volgens Milieu Centraal. Het kost ongeveer net zoveel als een dak zonder isolatie isoleren en je bespaart ongeveer een vijfde. Bij een hoekwoning met 5 cm isolatie is dat zo\'n 70 m³ gas en € 100 per jaar. Met matige isolatie krijg je je huis straks niet warm met een warmtepomp of warmtenet op lage temperatuur.'],
  ['Krijgt een VvE subsidie voor dakisolatie?', 'Voor een VvE is er de SVVE van RVO. Die vraag je aan voordat het werk begint. Voor dakisolatie is dat € 16,25 per m² bij één maatregel en € 32,50 per m² bij twee maatregelen of meer.'],
];
// Vloer-deep-dive (30-11-2026): kosten, subsidie, netto en gasbesparing per woningtype van Milieu Centraal (vloerisolatie).
// Kosten en subsidie = MAATREGELEN.vloer. Netto staat op dezelfde MC-pagina. Terugverdientijd = onze rekensom. ISDE van RVO.
const VLOER_M3 = { tussen: 80, hoek: 130, twee: 170, vrij: 250 };
const VLOER_NET = { tussen: 1890, hoek: 1960, twee: 2550, vrij: 3700 };
const vloerKosten = () => { const m = MAATREGELEN.vloer; return `<div class="tbl"><table><thead><tr><th>Woning</th><th>Kosten</th><th>ISDE-subsidie</th><th>Je betaalt netto</th></tr></thead><tbody>${WON4().map(([w, n]) => `<tr><td>${n}</td><td>${eur(m.kosten[w])}</td><td>${eur(m.subsidie[w])}</td><td>${eur(VLOER_NET[w])}</td></tr>`).join('')}</tbody></table></div>`; };
// Vierkante meters volgen uit het ISDE-bedrag van Milieu Centraal gedeeld door het RVO-tarief per m².
const vloerPerM2 = () => { const m = MAATREGELEN.vloer; const tarief = ISDE_ISOLATIE.vloer.perM2; return `<div class="tbl"><table><thead><tr><th>Woning</th><th>Vloer</th><th>Kosten</th><th>Per m²</th></tr></thead><tbody>${WON4().map(([w, n]) => { const m2 = m.subsidie[w] / tarief; return `<tr><td>${n}</td><td>${Math.round(m2)}&nbsp;m²</td><td>${eur(m.kosten[w]).replace(' ', '&nbsp;')}</td><td>${eur(Math.round(m.kosten[w] / m2))}</td></tr>`; }).join('')}</tbody></table></div>`; };
const vloerBesparing = () => { const m = MAATREGELEN.vloer; return `<div class="tbl"><table><thead><tr><th>Woning</th><th>Minder gas per jaar</th><th>Besparing per jaar</th></tr></thead><tbody>${WON4().map(([w, n]) => `<tr><td>${n}</td><td>${VLOER_M3[w]} m³</td><td>${eur(m.besparing[w])}</td></tr>`).join('')}</tbody></table></div>`; };
const vloerTerug = () => { const m = MAATREGELEN.vloer; return WON4().map(([w, n]) => `<li>${n}: (${eur(m.kosten[w])} − ${eur(m.subsidie[w])}) / ${eur(m.besparing[w])} = ${jaarTekst((m.kosten[w] - m.subsidie[w]) / m.besparing[w])}, zonder subsidie ${jaarTekst(m.kosten[w] / m.besparing[w])}.</li>`).join(''); };
const VLOER_FAQ = [
  ['Wat kost vloerisolatie per m²?', 'Ongeveer € 45 per m² als je het laat doen. Dat is onze rekensom met de gemiddelden van Milieu Centraal en de ISDE van € 5,50 per m². Een tussenwoning komt uit op € 2.150, een vrijstaand huis op € 4.200.'],
  ['Wat is de terugverdientijd van vloerisolatie?', 'Ongeveer 11 jaar bij een hoekwoning, 2-onder-1-kap of vrijstaand huis en ruim 17 jaar bij een tussenwoning, met ISDE-subsidie. Dat is onze rekensom: de prijs min de subsidie, gedeeld door de besparing per jaar.'],
  ['Kan ik vloerisolatie zelf doen?', 'Ja, als je handig bent. Materiaal voor een gemiddelde hoekwoning kost volgens Milieu Centraal € 1.100. Voor de ISDE moet een bouwbedrijf het volledige werk doen. Zelf doen telt niet.'],
  ['Hoe hoog moet de kruipruimte zijn?', 'Minstens 35 cm onder de balken, met een luik waar je door kunt. Isolatiebedrijven verschillen in hun eisen voor hoogte en toegang. Vraag daarom meer dan één offerte.'],
  ['Wat als de kruipruimte te laag is?', 'Dan kun je de kruipruimte laten vullen of isolatie boven op de vloer leggen. Volledig vullen adviseert Milieu Centraal alleen als isolatie aan de onderkant echt niet kan. Boven op de vloer komt de vloer hoger te liggen. Dat raakt drempels, deuren en plinten.'],
  ['Hoeveel ISDE krijg ik per m² vloer?', '€ 5,50 per m², minimaal 20 m² en maximaal 130 m². Het nieuwe materiaal heeft minimaal Rd 3,5. Met een tweede maatregel binnen 24 maanden verdubbelt het bedrag. De biobased bonus van € 2 per m² verdubbelt niet.'],
];
export const GIDSEN = [
  {
    slug: 'spouwmuurisolatie-kosten', updated: '2026-12-09', checked: '2026-10-29', id: 'spouw', crumb: 'Spouwmuurisolatie',
    title: 'Spouwmuurisolatie kosten 2027: per woningtype en m²',
    h1: 'Spouwmuurisolatie kosten 2027: per woningtype en m²',
    description: 'Wat kost spouwmuurisolatie in 2027? Kosten per woningtype en per m², ISDE-subsidie, terugverdientijd en wanneer je een vleermuizenonderzoek nodig hebt.',
    alt: 'Doorsnede van een spouwmuur die wordt gevuld met isolatiemateriaal',
    faq: SPOUW_FAQ,
    body: () => `<p class="lead">Spouwmuurisolatie kost volgens Milieu Centraal € 800 tot € 2.700, afhankelijk van je woningtype. De ISDE-subsidie is in 2027 € 6 per m², dubbel bij een tweede maatregel. Je bespaart € 240 tot € 800 per jaar en hebt het met subsidie in ongeveer 2,5 jaar terugverdiend.</p>
<p class="note"><strong>Direct checken:</strong> is spouwmuurisolatie de beste eerste stap voor jouw huis? <a href="/verduurzaam-match/">Doe de VerduurzaamMatch</a> of reken je subsidie uit met <a href="/isde-subsidie-berekenen/">ISDE-subsidie berekenen</a>.</p>
<p>Een isolatiebedrijf blaast via kleine gaatjes in de voegen isolatie in de spouw. Klaar in één dag, zonder rommel binnen.</p>
<h2>Kosten per woningtype</h2>${spouwKosten()}
<p>Milieu Centraal geeft gemiddelden voor uitbesteed werk in een standaardsituatie, zonder meerwerk, en baseert de prijs op een kostenoverzicht van RVO (stand 1 januari 2026). Per woningtype hoort daar een gemiddelde gevelgrootte bij. Voor een appartement is er geen apart bedrag.</p><p>Verbeterjehuis legt de spouwmuurisolatie bij een appartement bij de VvE.</p>
<p>De subsidie in de tabel komt van Milieu Centraal en gaat uit van het bedrag van 2026, € 5,25 per m². In 2027 is het € 6 per m². Bij een hoekwoning scheelt dat ongeveer € 65 (onze rekensom).</p>
<p>De tabel geldt voor één maatregel; wat meerdere maatregelen samen kosten, zie je bij <a href="/blog/huis-isoleren-kosten/">huis isoleren kosten</a>. Laat je binnen 24 maanden ook je <a href="/vloerisolatie-kosten/">vloer</a> of <a href="/dakisolatie-kosten/">dak</a> isoleren, dan verdubbelt hij: bij een hoekwoning € 900 in plaats van € 450 (onze rekensom).</p>
<p><strong>Niet in de prijs:</strong> natuurvriendelijk isoleren. Daarvoor noemt Milieu Centraal € 300 tot € 1.000, afhankelijk van je huis. Verbeterjehuis noemt voor een eDNA-test op vleermuizen rond de € 350 exclusief btw.</p>
<h2>Prijs per m²</h2>
<p>Milieu Centraal en Verbeterjehuis noemen geen vaste prijs per m², en ook niet hoeveel m² gevel ze per woningtype rekenen. Wat wel per m² vastligt, is de ISDE-subsidie van RVO:</p>
<ul><li>€ 6 per m² bij één maatregel in 2027, dubbel bij een tweede maatregel binnen 24 maanden. In 2026 was het € 5,25.</li><li>€ 1,50 per m² extra voor biobased materiaal. Die bonus verdubbelt niet.</li><li>Minimaal 10 m², subsidie over maximaal 170 m².</li><li>Het nieuwe materiaal heeft minimaal Rd 1,1.</li></ul>
<p><strong>Voorbeeld (onze rekensom):</strong> je laat 50 m² spouwmuur isoleren. Dat geeft in 2027 50 × € 6 = € 300 subsidie, of € 600 met een tweede maatregel. Met biobased materiaal komt er 50 × € 1,50 = € 75 bij.</p>
<p>Offertes vergelijken? Deel de prijs door het aantal m² op de offerte. Laat dat aantal ook op de factuur zetten; dat raadt RVO aan. Alle bedragen staan op <a href="/isde-2027/">ISDE-subsidie 2027</a>.</p>
<h2>Terugverdientijd per woningtype</h2>${spouwTerug()}
<p>Gasbesparing en besparing per jaar: Milieu Centraal, voor een huis met een hr-combiketel en een gasprijs van € 1,37 per m³ (de verwachte prijs voor 2026–2040). De terugverdientijd is onze rekensom: prijs na subsidie en volle prijs, gedeeld door de besparing per jaar, afgerond op één decimaal.</p>
<p>Betaal je ook voor natuurvriendelijk isoleren, dan duurt het langer. <strong>Voorbeeld (onze rekensom):</strong> hoekwoning € 1.800 + € 1.000 − € 450 subsidie = € 2.350. Gedeeld door € 575 per jaar is dat ruim 4 jaar. Je bespaart ook minder als je weinig stookt of als er al wat isolatie in de spouw zat.</p>
<p>Milieu Centraal vergelijkt de winst over 25 jaar met 11 procent rente op een spaarrekening. Reken je eigen offerte door met <a href="/terugverdientijd-berekenen/?m=spouw">terugverdientijd berekenen</a>, of tel meerdere maatregelen op met <a href="/besparing-berekenen/">besparing berekenen</a>.</p>
<h2>Kan het bij jou?</h2>
<ul><li>Je hebt een spouw van 4 tot 6 cm. Huizen van voor 1920 hebben vaak alleen enkelsteensmuren, zonder spouw. Dan kun je de gevel aan de binnen- of buitenkant isoleren; zie <a href="/blog/gevelisolatie-kosten/">gevelisolatie kosten</a>.</li><li>Zit er al oude isolatie in die is gezakt, dan kan bijvullen soms. Soms is het beter de spouw eerst te laten schoonmaken.</li><li>Houtskeletbouw: de dunne luchtspouw van ongeveer 2 cm hoef je niet te laten vullen.</li><li>Laat de muur vooraf inspecteren, bijvoorbeeld met een camera.</li></ul>
<h2>Vleermuizen: wanneer heb je een onderzoek nodig?</h2>
<p>Voor spouwmuurisolatie heb je geen omgevingsvergunning nodig. Maar in je spouw kunnen vleermuizen zitten, en ook gierzwaluwen en huismussen nestelen er soms. Die zijn beschermd. Volgens de Omgevingswet moet je vóór het isoleren zeker weten dat er geen dieren in je spouw verblijven.</p>
<p>Daarvoor is er sinds maart 2025 de eDNA-test. Een gecertificeerd bedrijf neemt met een spons een monster af bij de gaten in je spouwmuur. Een laboratorium zoekt daarin naar sporen van vleermuizen.</p>
<ul><li><strong>Geen sporen:</strong> je mag direct isoleren, zonder extra maatregelen.</li><li><strong>Wel sporen:</strong> meld je bij de provincie. Je hebt dan een omgevingsvergunning nodig en meestal een ecologisch onderzoek. Je kunt ook wachten tot je gemeente een soortenmanagementplan heeft.</li></ul>
<p>Of natuurvriendelijk isoleren in jouw provincie nog kan, verschilt per provincie. De overheid maakt ook nieuwe afspraken over deze aanpak. Vraag daarom bij het Omgevingsloket van je provincie welke regels voor jouw huis gelden.</p>
<h2>Subsidie aanvragen</h2><p>Je vraagt de ISDE aan nadat het werk klaar is, binnen 24 maanden. Je hebt de meldcode van het materiaal nodig en een foto van het werk op je adres. Kies geen UF-schuim: daarvoor krijg je sinds 1 april 2026 geen subsidie meer. Elke stap staat in <a href="/blog/isde-isolatie-aanvragen/">ISDE-subsidie voor isolatie aanvragen</a>.</p>
<h2>Offertes</h2><ol class="steps"><li>Vraag minstens 2 bedrijven om advies bij je thuis, het liefst met een certificaat van Insula of SKG-IKOB.</li><li>Heb je vochtplekken in huis? Meld dat vóór het onderzoek.</li><li>Laat meldcode, m², dikte en isolatiewaarde op de factuur zetten.</li></ol>
<p>Liever één aanspreekpunt met advies aan huis? Lees hoe <a href="/blog/spouwmuurisolatie-essent/">spouwmuurisolatie via Essent</a> werkt en wat het kost.</p>
<p>Denk je na het isoleren aan een warmtepomp? Een geïsoleerde spouwmuur is een van de punten die Milieu Centraal noemt voor all-electric. Op WarmtepompenMatch lees je <a href="https://warmtepompenmatch.nl/is-mijn-huis-geschikt-voor-een-warmtepomp/">of je huis geschikt is voor een warmtepomp</a>.</p>
${matchCta}${faqHtml(SPOUW_FAQ)}
<h2>Bronnen</h2>
<ul class="src"><li><a href="${SOURCES.spouw.url}" rel="noopener">${esc(SOURCES.spouw.title)}</a></li>
<li><a href="${SOURCES.isdeIsolatie.url}" rel="noopener">${esc(SOURCES.isdeIsolatie.title)}</a></li>
<li><a href="https://www.verbeterjehuis.nl/eigen-huis/isoleren-ventileren-en-zon-weren/gevelisolatie" rel="noopener">Verbeterjehuis – Gevelisolatie</a></li>
<li><a href="https://www.verbeterjehuis.nl/eigen-huis/isoleren-ventileren-en-zon-weren/isoleren-en-natuurbescherming" rel="noopener">Verbeterjehuis – Isoleren en natuurbescherming</a></li>
<li><a href="https://www.volkshuisvestingnederland.nl/actueel/nieuws/2025/07/21/meer-duidelijkheid-over-isoleren-spouwmuren-door-afspraken-rijk-provincies-en-gemeenten" rel="noopener">Rijksoverheid (Volkshuisvesting Nederland) – Meer duidelijkheid over isoleren spouwmuren</a></li></ul>`,
  },
  {
    slug: 'dakisolatie-kosten', updated: '2026-12-06', checked: '2026-11-02', id: 'dak', crumb: 'Dakisolatie',
    title: 'Dakisolatie kosten 2027: schuin dak, plat dak, zoldervloer',
    h1: 'Dakisolatie kosten: prijzen, subsidie en terugverdientijd',
    description: 'Dakisolatie kosten per woningtype: schuin dak, plat dak en zoldervloer. Met ISDE-subsidie, besparing en terugverdientijd. Bron: Milieu Centraal en RVO.',
    alt: 'Schuin dak met een dikke laag isolatie onder de pannen',
    faq: DAK_FAQ,
    body: () => `<p class="lead">Een schuin dak isoleren kost volgens Milieu Centraal € 6.000 tot € 10.000, een zoldervloer € 3.100 tot € 5.500 en een plat dak met nieuwe dakbedekking € 17.000 tot € 40.000. De ISDE is € 16,25 per m² dak. Een schuin dak bespaart € 460 tot € 750 per jaar, met subsidie terug in 11 tot 12 jaar.</p>
<p class="note"><strong>Direct rekenen of kiezen:</strong> reken je subsidie uit met <a href="/isde-subsidie-berekenen/">ISDE-subsidie berekenen</a>, of kijk met de <a href="/verduurzaam-match/">VerduurzaamMatch</a> of het dak de beste eerste stap is voor jouw huis.</p>
<p>Warmte stijgt op. Zonder goede dakisolatie verdwijnt een groot deel via het dak.</p>
<h2>Kosten per soort dak</h2>${dakKosten()}
<p>Gemiddelden van Milieu Centraal voor uitbesteed werk in een standaardsituatie, zonder meerwerk. Milieu Centraal rekent per woningtype met een gemiddelde grootte en baseert de kosten per m² op een kostenoverzicht van RVO (stand 1 januari 2026). De subsidie geldt voor één maatregel; wat dak, spouw, vloer en glas samen kosten, zie je bij <a href="/blog/huis-isoleren-kosten/">huis isoleren kosten</a>. Bij een plat dak zitten de kosten vooral in het nieuwe dak: het isolatiemateriaal aanbrengen is maar 25 procent van het totaal. Een plat dak van 16 m² boven een leefruimte, vaak een uitbouw, kost € 5.500.</p>
<p><strong>Niet in de prijs:</strong> natuurvriendelijk isoleren. Daarvoor noemt Milieu Centraal € 300 tot € 1.000, afhankelijk van je huis.</p>
<h3>Binnenkant of buitenkant</h3>
<ul><li><strong>Schuin dak, binnenkant:</strong> isolatie tegen de binnenkant van het dak. Dit kun je zelf doen of laten doen.</li><li><strong>Schuin dak, buitenkant:</strong> de pannen gaan eraf, de isolatie komt op het dakbeschot. Dat isoleert zeer goed en is vooral handig als je toch nieuwe pannen nodig hebt. Altijd een klus voor een bedrijf; je dak wordt waarschijnlijk wat hoger.</li><li><strong>Plat dak:</strong> altijd aan de buitenkant, door een bedrijf. Isoleren aan de binnenzijde is geen goed idee vanwege de kans op vocht en houtrot.</li><li><strong>Zolder alleen voor opslag:</strong> isoleer de zoldervloer. Dat bespaart ongeveer net zoveel als het dak en kost minder.</li></ul>
<p>Milieu Centraal geeft geen aparte prijs voor binnen- of buitenkant van een schuin dak, en ook geen dakoppervlak voor het schuine dak. Een prijs per m² is er dus alleen voor het platte dak. <strong>Voorbeeld (onze rekensom):</strong> plat dak hoekwoning € 19.000 / 55 m² = € 345,45 per m², inclusief nieuwe dakbedekking.</p>
<h2>Terugverdientijd en besparing per m²</h2>
<p>Milieu Centraal berekent deze besparing per jaar van geen naar goede isolatie (Rd 3,8):</p>${dakBesparing()}
<p>Voor een huis met een hr-combiketel en een gasprijs van € 1,37 per m³ (de verwachte prijs voor 2026–2040). Milieu Centraal gaat bij het schuine dak uit van een zolder, niet een woonkamer. Ligt het platte dak niet boven de woonkamer, dan is de besparing ongeveer een derde lager. Bij de zoldervloer rekent Milieu Centraal met een afgesloten, onverwarmde zolder; daarom is die besparing lager dan bij het dak.</p>
<p><strong>Voorbeeld (onze rekensom), schuin dak:</strong> prijs min subsidie, gedeeld door de besparing per jaar.</p>
<ul><li>Tussenwoning: (€ 6.000 − € 850) / € 460 = 11,2 jaar, zonder subsidie 13,0 jaar.</li><li>Hoekwoning: (€ 6.500 − € 900) / € 480 = 11,7 jaar, zonder subsidie 13,5 jaar.</li><li>2-onder-1-kap: (€ 6.500 − € 950) / € 510 = 10,9 jaar, zonder subsidie 12,7 jaar.</li><li>Vrijstaand: (€ 10.000 − € 1.500) / € 750 = 11,3 jaar, zonder subsidie 13,3 jaar.</li></ul>
<p><strong>Voorbeeld (onze rekensom), per m²:</strong> een plat dak van 55 m² boven de woonkamer van een hoekwoning bespaart € 520 / 55 m² = € 9,45 per m² per jaar. De ISDE is 55 × € 16,25 = € 893,75; Milieu Centraal rondt af op € 900.</p>
<p>Milieu Centraal vergelijkt het rendement van dakisolatie met 5 procent rente op een spaarrekening. Reken je eigen offerte door met <a href="/terugverdientijd-berekenen/?m=dak">terugverdientijd berekenen</a>, of tel meerdere maatregelen op met <a href="/besparing-berekenen/">besparing berekenen</a>.</p>
<h2>Subsidie voor dakisolatie</h2>
<ul><li>€ 16,25 per m² dak, minimaal 20 m², subsidie over maximaal 200 m². Het materiaal heeft minimaal Rd 3,5.</li><li>€ 4 per m² zoldervloer, alleen als de zolder onverwarmd is.</li><li>Dak en zoldervloer boven elkaar: subsidie voor één van de twee.</li><li>Biobased bonus: € 5 per m² dak. Die bonus verdubbelt niet.</li><li>Geen subsidie voor een nieuwe dakkapel of aanbouw.</li></ul>
<p>Laat je binnen 24 maanden ook je <a href="/spouwmuurisolatie-kosten/">spouwmuur</a>, <a href="/vloerisolatie-kosten/">vloer</a> of <a href="/blog/gevelisolatie-kosten/">gevel</a> isoleren, dan verdubbelt het bedrag per m². Reken je bedrag uit met <a href="/isde-subsidie-berekenen/">ISDE-subsidie berekenen</a>; alle bedragen staan op <a href="/isde-2027/">ISDE-subsidie 2027</a> en de stappen in <a href="/blog/isde-isolatie-aanvragen/">ISDE-subsidie voor isolatie aanvragen</a>.</p>
<h2>Zelf doen of laten doen</h2>
<p>Milieu Centraal noemt een schuin dak aan de binnenkant geschikt om zelf te isoleren als je handig bent. Bij een hoekwoning ben je dan zo'n € 1.700 kwijt aan materiaal, tegen zo'n € 6.500 via een bedrijf. Een zoldervloer zelf isoleren kost bij een hoekwoning zo'n € 1.500 aan materiaal.</p>
<ul><li>De buitenkant van een schuin dak, een plat dak en een dakkapel laat je door een bedrijf doen. Bij een plat dak is de kans op vocht, rottend hout en schimmel groot als het verkeerd gaat.</li><li>Kijk eerst onder de pannen wat er in je dak zit; daarvan hangt af welke folie je nodig hebt.</li><li>Ook als je zelf isoleert, meld je het werk bij het Omgevingsloket.</li><li>Huur je? Overleg dan vooraf met de verhuurder.</li></ul>
<p>Zelf doen betekent wel: geen ISDE. RVO vraagt dat een bouwbedrijf het volledige werk uitvoert.</p>
<p>Eerst isoleren, dan een warmtepomp? Voor all-electric noemt Milieu Centraal minimaal Rc 2,5 in het dak. Hoe je daarna <a href="https://warmtepompenmatch.nl/hybride-of-all-electric/">kiest tussen een hybride en een volledig elektrische warmtepomp</a>, lees je op WarmtepompenMatch.</p>
${matchCta}${faqHtml(DAK_FAQ)}
<h2>Bronnen</h2>
<ul class="src"><li><a href="${SOURCES.dak.url}" rel="noopener">${esc(SOURCES.dak.title)}</a></li>
<li><a href="https://www.milieucentraal.nl/energie-besparen/isoleren-en-besparen/zelf-dak-isoleren/" rel="noopener">Milieu Centraal – Zelf je dak isoleren</a></li>
<li><a href="${SOURCES.isdeIsolatie.url}" rel="noopener">${esc(SOURCES.isdeIsolatie.title)}</a></li>
<li><a href="https://www.rvo.nl/subsidies-financiering/svve/verduurzamingsmaatregelen" rel="noopener">RVO – SVVE: verduurzamingsmaatregelen voor VvE's</a></li></ul>`,
  },
  {
    slug: 'vloerisolatie-kosten', updated: '2026-12-06', checked: '2026-11-30', id: 'vloer', crumb: 'Vloerisolatie',
    title: 'Vloerisolatie kosten per m² en per woning in 2027',
    h1: 'Vloerisolatie kosten: per m² en per woning',
    description: 'Vloerisolatie kost ongeveer € 45 per m²: € 2.150 voor een tussenwoning tot € 4.200 voor een vrijstaand huis. Met ISDE, besparing en terugverdientijd.',
    alt: 'Kruipruimte met isolatieplaten tegen de onderkant van de vloer',
    faq: VLOER_FAQ,
    body: () => `<p class="lead">Isolatie tegen de onderkant van de vloer houdt kou en vocht uit de kruipruimte tegen.</p>
<p><strong>Kort gezegd:</strong> Milieu Centraal rekent voor vloerisolatie laten doen € 2.150 tot € 4.200, afhankelijk van je woning. Dat is ongeveer € 45 per m² (onze rekensom). Zelf doen kost bij een hoekwoning € 1.100 aan materiaal. De ISDE is € 5,50 per m².</p>
<h2>Kosten per woningtype</h2>${vloerKosten()}
<p>Gemiddelden van Milieu Centraal voor uitbesteed werk in een standaardsituatie, zonder meerwerk. Per woningtype hoort daar een gemiddelde grootte bij. De kosten per m² komen uit een kostenoverzicht van RVO (stand 1 januari 2026). De subsidie geldt voor één maatregel; wat dak, spouw, vloer en glas samen kosten, zie je bij <a href="/blog/huis-isoleren-kosten/">huis isoleren kosten</a>.</p>
<p><strong>Niet in de prijs:</strong> natuurvriendelijk isoleren. Daarvoor noemt Milieu Centraal € 300 tot € 1.000, afhankelijk van je huis.</p>
<h2>Vloerisolatie kosten per m²</h2>
<p>Reken op ongeveer € 45 per m² om je vloer te laten isoleren. Milieu Centraal noemt zelf geen vaste prijs per m², maar je kunt hem terugrekenen. De ISDE is € 5,50 per m², dus uit het subsidiebedrag volgt met hoeveel vierkante meter vloer er is gerekend (onze rekensom, afgerond):</p>${vloerPerM2()}
<p>Voor je eigen huis vermenigvuldig je het aantal m² vloer met € 45. Een vloer van 60 m² komt zo op ongeveer € 2.700, en na € 330 ISDE op zo'n € 2.370.</p>
<h2>Besparing per jaar</h2>
<p>Milieu Centraal berekent deze besparing van geen naar goede vloerisolatie (Rd 3,5):</p>${vloerBesparing()}
<p>Voor een huis met een hr-combiketel en een gasprijs van € 1,37 per m³ (de verwachte prijs voor 2026–2040). Zit er al wat isolatie, dan is de besparing kleiner dan in deze tabel.</p>
<h2>Terugverdientijd vloerisolatie</h2>
<p>Vloerisolatie verdien je in 11 tot 17 jaar terug. Bij een hoekwoning, 2-onder-1-kap of vrijstaand huis is dat ongeveer 11 jaar, bij een tussenwoning ruim 17 jaar. Dat komt uit onze rekensom met de bedragen hierboven: prijs min ISDE, gedeeld door de besparing per jaar. Zonder subsidie duurt het 1,5 tot 2,3 jaar langer.</p>
<p><strong>Rekenvoorbeeld per woningtype:</strong> prijs min subsidie, gedeeld door de besparing per jaar.</p>
<ul>${vloerTerug()}</ul>
<p>Milieu Centraal vergelijkt de winst met 5 procent rente op een spaarrekening. Reken je eigen offerte door met <a href="/terugverdientijd-berekenen/?m=vloer">terugverdientijd berekenen</a>, of tel meerdere maatregelen op met <a href="/besparing-berekenen/">besparing berekenen</a>.</p>
<h2>Wat zit er in de prijs, en wanneer kan het niet?</h2>
<p>De tabel is de prijs om het werk te laten doen. Zelf doen is bij een hoekwoning € 1.100 aan materiaal. Voor de onderkant van de vloer noemt Milieu Centraal thermoskussens, platen van kurk, hout, vlas of EPS, schuim, en glas- of steenwol. Kies minimaal Rd 3,5. Bij vloerverwarming, of als je het huis energieneutraal wilt maken, minimaal Rd 5. Heb je vloerverwarming op een nog niet geïsoleerde vloer, dan bespaar je met goede isolatie volgens Milieu Centraal 190 m³ gas, € 270 per jaar.</p>
<p>Schapenwol raadt Milieu Centraal af: de milieubelasting is veel hoger, door methaan en ammoniak uit de schapenhouderij.</p>
<ul><li>Zorg voor een kruipruimte van minstens 35 cm hoog onder de balken, met een luik waar je door kunt. Dan komt het materiaal tegen de onderkant van de vloer. Dat is de manier die Milieu Centraal als eerste noemt.</li><li>Laat de ventilatiegaten van de kruipruimte open. Zonder ventilatie waarschuwt Milieu Centraal voor radongas, schimmel en houtrot.</li><li>Leg op de bodem een dampremmende folie van kunststof, het liefst PE. Staat er water, dan noemt Milieu Centraal luchtkussenfolie die kan drijven, of een laag EPS-chips.</li><li>Te laag of geen kruipruimte: de ruimte laten vullen, of isolatie boven op de vloer. Volledig vullen is alleen zinvol als isolatie aan de onderkant echt niet kan. Bij normale bodemisolatie blijft er lucht tussen het materiaal en de vloer, en dan verlies je alsnog warmte.</li><li>Boven op een betonnen vloer: dun materiaal, bijvoorbeeld 5 cm met Rd 2,1, plus 2 cm plaatmateriaal. De vloer komt hoger te liggen. Milieu Centraal raadt dit alleen aan als je niet in de kruipruimte kunt en de vloer niet vernieuwt.</li><li>Vloer en bodem direct boven elkaar: RVO geeft subsidie voor één van de twee. In aparte ruimtes kunnen beide, samen minimaal 20 m², in dezelfde aanvraag.</li></ul>${amazonBlok(['B0DND3T6KN'], 'vloer_bodemfolie', 'PE-folie voor de bodem van de kruipruimte, te koop bij Amazon.nl')}
<h2>ISDE voor vloerisolatie</h2>
<ul><li>€ 5,50 per m² vloer, minimaal 20 m², subsidie over maximaal 130 m². Het nieuwe materiaal heeft minimaal Rd 3,5 en zit tegen de onderkant of op de bovenkant van een bestaande vloer.</li><li>Bodemisolatie: € 3 per m², dezelfde oppervlaktegrenzen, minimale Rd of Rbf 3,5, op de bodem van de kruipruimte.</li><li>Biobased bonus: € 2 per m² vloer of € 1 per m² bodem. Die bonus verdubbelt niet.</li><li>Gespoten PIR of PUR alleen met HFK-vrije blaasmiddelen.</li></ul>
<p><strong>Voorbeeld (onze rekensom):</strong> je laat 40 m² vloer isoleren. Dat geeft 40 × € 5,50 = € 220 subsidie, of € 440 met een tweede maatregel binnen 24 maanden. Met biobased materiaal komt er 40 × € 2 = € 80 bij.</p>
<p>Laat je binnen 24 maanden ook je <a href="/spouwmuurisolatie-kosten/">spouwmuur</a> of <a href="/dakisolatie-kosten/">dak</a> isoleren, of een warmtepomp, zonneboiler of warmtenet plaatsen, dan verdubbelt het bedrag per m². Alle bedragen staan op <a href="/isde-2027/">ISDE-subsidie 2027</a>. De stappen staan in <a href="/blog/isde-isolatie-aanvragen/">ISDE-subsidie voor isolatie aanvragen</a>. Zelf doen betekent geen ISDE: RVO vraagt dat een bouwbedrijf het volledige werk uitvoert.</p>
<h2>Offertes</h2><ol class="steps"><li>Nodig minstens twee bedrijven uit. Het energieloket van je gemeente kan je in contact brengen met bedrijven. Waar je offertes op vergelijkt, staat in <a href="/blog/isolatie-offertes-vergelijken/">isolatie-offertes vergelijken</a>.</li><li>Veert de vloer, of zie je vocht of verkleuring? Meld dat vóór het onderzoek. Reparatie vooraf kan nodig zijn.</li><li>Laat meldcode, m² en isolatiewaarde op de factuur zetten.</li></ol>
<p>Ook voor de vloer noemt Milieu Centraal Rc 2,5 als minimum voor een all-electric warmtepomp. Is je huis nog matig geïsoleerd, dan kan een hybride warmtepomp wel. Zie <a href="https://warmtepompenmatch.nl/hybride-of-all-electric/">hybride of all-electric: wat past na het isoleren</a> op WarmtepompenMatch.</p>
${matchCta}${faqHtml(VLOER_FAQ)}
<h2>Bronnen</h2>
<ul class="src"><li><a href="${SOURCES.vloer.url}" rel="noopener">${esc(SOURCES.vloer.title)}</a></li>
<li><a href="${SOURCES.isdeIsolatie.url}" rel="noopener">${esc(SOURCES.isdeIsolatie.title)}</a></li></ul>`,
  },
  {
    slug: 'zonnepanelen-na-2027', updated: '2026-12-10', id: 'zon', crumb: 'Zonnepanelen na 2027',
    title: 'Zonnepanelen na 2027: lonen ze zonder saldering?',
    h1: 'Zonnepanelen na 2027: lonen ze zonder saldering?',
    description: 'De salderingsregeling is op 1 januari 2027 gestopt. Wat leveren zonnepanelen nu op en hoe snel verdien je ze terug? Cijfers van Milieu Centraal.',
    alt: 'Zonnepanelen op een schuin dak met de zon erboven',
    body: () => `<p class="lead">Vanaf 1 januari 2027 mag je niet meer salderen. Teruggeleverde stroom levert dan weinig op; zelf verbruiken loont.</p>
<h2>Kosten en opbrengst vanaf 2027</h2>
<div class="tbl"><table><thead><tr><th>Panelen</th><th>Kosten</th><th>Opwek per jaar</th><th>Besparing per jaar</th><th>Terugverdientijd</th></tr></thead><tbody>
<tr><td>6</td><td>€ 2.500</td><td>2.300 kWh</td><td>€ 170</td><td>15 jaar</td></tr>
<tr><td>8</td><td>€ 3.200</td><td>3.000 kWh</td><td>€ 190</td><td>17 jaar</td></tr>
<tr><td>10</td><td>€ 3.800</td><td>3.800 kWh</td><td>€ 260</td><td>15 jaar</td></tr>
</tbody></table></div>
<p>Bij 30% eigen verbruik en panelen van 435 Wp (Milieu Centraal, huidige voorbeelden). Zonnepanelen gaan zo'n 25 jaar mee. Er is geen subsidie; je betaalt 0% btw. Op ThuisaccuMatch zie je ook een ouder Milieu Centraal-voorbeeld met ongeveer 3.500 kWh voor 10 panelen; beide voorbeelden zijn geldig, met ander wattpiek.</p>
<p>Ook de energiebelasting telt mee in wat zelf verbruikte stroom je bespaart. Die op stroom gaat in 2027 iets omlaag en die op gas iets omhoog. Lees meer in <a href="/blog/energiebelasting-2027-isoleren/">energiebelasting 2027: wat het betekent</a>.</p>
<p>Wat een installatie nu kost, per paneel en per wattpiek, lees je in <a href="/blog/zonnepanelen-kosten-2026/">zonnepanelen kosten in 2027</a>. Panelen kopen kan ook via je energieleverancier, bijvoorbeeld <a href="/blog/zonnepanelen-energiedirect/">zonnepanelen via energiedirect</a>.</p>
<h2>Zo haal je er meer uit</h2>
<ol class="steps"><li>Leg panelen oost-west: meer stroom in de ochtend en avond.</li><li>Verschuif verbruik naar de middag (wasmachine, vaatwasser, auto laden). Met een <a href="/blog/homewizard-p1-meter/">HomeWizard P1 Meter</a> zie je live wanneer je teruglevert.</li><li>Kijk naar je contract: terugleververgoeding en terugleverkosten verschillen sterk. Meer daarover lees je bij <a href="https://thuisaccumatch.nl/salderingsregeling-stopt-2027/">het einde van salderen</a>, de <a href="https://thuisaccumatch.nl/einde-salderen-berekenen/">rekentool einde salderen</a> en <a href="https://thuisaccumatch.nl/terugleverkosten/">terugleverkosten</a> op ThuisaccuMatch.</li></ol>
${matchCta}${src('zon', 'saldering')}`,
  },
];

// Offerteblok op kostengidsen (3-12-2026, optimalisatieronde): de gidsen met het meeste zoekverkeer hadden geen partnerknop.
// Alle aanbieders met een goedgekeurde partnerlink voor deze maatregel, in vaste AANBIEDERS-volgorde. Geen partner = geen blok.
const OFFERTE_GIDSEN = ['spouw', 'dak', 'vloer'];
const offerteGids = (mid, crumb) => {
  if (!OFFERTE_GIDSEN.includes(mid)) return '';
  const ps = Object.keys(AANBIEDERS).filter((a) => AANBIEDERS[a].voor.includes(mid) && partnerUrl(a, mid));
  if (!ps.length) return '';
  const knop = (a) => { const l = uitgaand(a, PARTNERLINKS, mid); return `<a class="btn" href="${l.href}" rel="${l.rel}" target="_blank" data-vendor="${a}" data-cta="gids_offerte">Offerte bij ${esc(l.naam)}</a>`; };
  return `<div class="note offerteblok gids-offerte"><p><strong>${esc(crumb)} laten doen?</strong> Vraag offertes aan en vergelijk de prijs per m² met de bedragen hierboven.</p><p class="gids-knoppen">${ps.map(knop).join(' ')}</p></div>`;
};
for (const g of GIDSEN) if (g.faq) GIDSEN_FAQ[g.id] = g.faq;
export const gidsPages = GIDSEN.map((g) => ({
  path: `/${g.slug}/`, title: g.title, h1: g.h1, crumb: g.crumb, description: g.description, og: g.slug, parents: [['/gidsen/', 'Gidsen']], navPath: '/gidsen/', ogType: 'article', ogAlt: g.alt, lastmod: g.updated,
  article: { date: '2026-10-15', updated: g.updated }, stamp: { checked: g.checked || CHECKED, updated: g.updated },
  schema: [{ '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, image: `${SITE.domain}/og/${g.slug}.png`, datePublished: '2026-10-15', dateModified: g.updated, author: AUTHOR, publisher: ORG, inLanguage: 'nl' }]
    .concat(g.faq ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : []),
  body: `<article><h1>${esc(g.h1)}</h1>${img(g.slug, g.alt)}<p class="src">Door ${AUTEUR} · 15 oktober 2026</p>${g.body()}${leadCta(g.id, `gids_${g.id}`)}${offerteGids(g.id, g.crumb)}<p>Weet je nog niet welke stap eerst? Lees <a href="/blog/huis-verduurzamen-waar-beginnen/">Huis verduurzamen: welke maatregel eerst?</a></p>${toolLinks(g.id)}</article>`,
}));

export const gidsHub = {
  // Hubdatum volgt alleen de eigen body (bodyOnlyHubs, zoals /blog/): een latere update van een gids tilt /gidsen/ niet. Laatste eigen bodywijziging: 2026-11-05.
  path: '/gidsen/', title: 'Gidsen verduurzamen: isolatie, glas en zonnepanelen', h1: 'Gidsen', crumb: 'Gidsen', og: 'home', lastmod: '2026-11-05', stamp: { updated: '2026-11-05' },
  description: 'Korte gidsen over spouw-, dak-, vloer- en glasisolatie en zonnepanelen na 2027, met verwijzingen naar warmtepomp- en thuisaccugidsen.',
  body: `<h1>Gidsen</h1><div class="grid">${GIDSEN.map((g, i) => `<a class="card link" href="/${g.slug}/"><img src="/img/${g.slug}-600.webp" width="600" height="315" alt="${esc(g.alt)}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}><h2 class="h3">${esc(g.crumb)}</h2><p>${esc(MAATREGELEN[g.id].kort)}</p></a>`).join('')}</div>
<p class="src">Verdieping: <a href="https://warmtepompenmatch.nl/warmtepomp-keuzehulp/">warmtepomp kiezen op WarmtepompenMatch</a> · <a href="https://thuisaccumatch.nl/thuisaccu-keuzehulp/">thuisaccu kiezen op ThuisaccuMatch</a></p>
<h2>Meer gidsen</h2>
<ul><li><a href="/blog/huis-verduurzamen-waar-beginnen/">Huis verduurzamen: welke maatregel eerst?</a></li><li><a href="/glasisolatie-kosten/">Glasisolatie kosten: hr++ of triple glas?</a></li><li><a href="/blog/zonnepanelen-kosten-2026/">Zonnepanelen kosten in 2027: prijs per paneel en installatie</a></li><li><a href="/isde-2027/">ISDE 2027: dit verandert er</a></li><li><a href="/subsidie-isde/">ISDE-subsidie in 2026</a></li><li><a href="/blog/energiebespaarlening-warmtefonds/">Energiebespaarlening van het Warmtefonds</a></li></ul>`,
};

// ---- Home ----
// Home: controledatum van de bronnen in de hometekst (Milieu Centraal, RVO, Warmtefonds, Rijksoverheid).
const HOME_CHECKED = '2026-10-20';
const HOME_UPD = '2027-01-01'; // jaarwissel 2027 (nieuwe opbouw en stijl: 27-12-2026)
const homeFaq = [
  ['Hoe verduurzaam je je huis?', 'Begin bij de basis: isoleren, ventileren en zon weren. Daarna kijk je naar je verwarming en, als je dak geschikt is, naar zonnepanelen. De volgorde staat volgens Milieu Centraal niet vast: je kunt ook instappen als je toch gaat verbouwen of als je cv-ketel aan vervanging toe is.'],
  ['Welke subsidies zijn er voor verduurzaming?', 'Landelijk is er de ISDE van RVO. Daarmee krijg je geld terug voor een (hybride) warmtepomp, een zonneboiler, isolatie of een aansluiting op een warmtenet, en sinds 2026 ook voor ventilatie als je die combineert met isolatie. Wil je lenen, dan is er de Energiebespaarlening van het Warmtefonds, met 0% rente als je gezamenlijke verzamelinkomen lager is dan € 60.000.'],
  ['Wat kost huis verduurzamen?', 'Dat hangt af van de maatregel en van je woningtype, dus één totaalbedrag is er niet. In onze gidsen zie je per maatregel de kosten, de subsidie, de besparing per jaar en de terugverdientijd per woningtype, met cijfers van Milieu Centraal.'],
  ['Hoe verduurzaam je een oud huis?', 'Volgens Milieu Centraal geldt: hoe ouder je huis, hoe slechter het bij de bouw is geïsoleerd. Kijk dus eerst wat er al geïsoleerd is en pak de rest aan, samen met goede ventilatie. Is je huis in 2000 of later gebouwd, dan is het al goed geïsoleerd en kun je meteen door naar je ventilatie.'],
];
export const home = {
  path: '/', title: 'Huis verduurzamen: wat eerst? | VerduurzaamMatch', og: 'home', lastmod: HOME_UPD,
  description: 'Huis verduurzamen in 2027: welke stap eerst, wat het kost en welke subsidie of lening je krijgt. Doe de gratis match en zie besparing en terugverdientijd.',
  // Organization en WebSite staan op elke pagina (layout.mjs, siteGraph). FAQPage hoort bij de zichtbare vragen hieronder.
  // 14-12 taalronde: "Is jullie" -> "Is je" verzamelinkomen (Warmtefonds-alinea), bodywijziging (L7).
  // L7 30-11: de ISDE-2027-alinea noemt de bedragen zelf. dateModified hoort bij die tekstwijziging.
  schema: [{ '@context': 'https://schema.org', '@type': 'FAQPage', dateModified: HOME_UPD, mainEntity: homeFaq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
  full: true, noCta: true, scripts: ['/js/home.js'],
  // Opbouw en teksten: src/home.mjs.
  body: homeBody({ faq: homeFaq, tagline: SITE.tagline, bijgewerkt: HOME_UPD, bronnen: srcOp(HOME_CHECKED, 'stappenplan', 'verbeterjehuis', 'isde', 'isde2027', 'warmtefondsNul', 'warmtefondsVoorwaarden', 'saldering') }),
};

// ---- Quiz ----
const optSpan = (k, ok, ol) => (k === 'woning' ? `<span class="woning-opt">${woningIcoon(ok)}${esc(ol)}</span>` : `<span>${esc(ol)}</span>`);
const fs = Object.entries(VRAGEN).map(([k, v], i) => `<fieldset data-q="${k}"${i === 0 ? ' class="nu"' : ''}><legend>${icoon(ICOON_VRAAG[k])}${esc(v.label)}</legend><div class="opts">${(v.volgorde ? v.volgorde.map((ok) => [ok, v.opties[ok]]) : Object.entries(v.opties)).map(([ok, ol]) => `<label><input type="radio" name="${k}" value="${ok}" required>${optSpan(k, ok, ol)}</label>`).join('')}</div></fieldset>`).join('');
export const quiz = {
  path: '/verduurzaam-match/', title: 'VerduurzaamMatch: welke stap eerst voor jouw huis?', h1: 'VerduurzaamMatch', crumb: 'VerduurzaamMatch', og: 'match',
  description: 'Vijf vragen over je woning. Direct advies welke verduurzaming eerst, met kosten, ISDE-subsidie en terugverdientijd.',
  // L7: partnerlinks in quiz.js en woningpictogrammen. dateModified = lastmod = stempel. 3-12-2026: partnerlinks naar productpagina. 6-12: Slimster bovenaan in het offerteblok, partnerzin herschreven. 7-12: knop 'Ontvang offerte' zonder partnernaam (Slimster pas onder het formulier).
  lastmod: '2026-12-07', stamp: { updated: '2026-12-07' },
  scripts: ['/js/quiz.js'],
  schema: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'VerduurzaamMatch', isAccessibleForFree: true, url: SITE.domain + '/verduurzaam-match/', dateModified: '2026-12-06' }],
  body: `<h1>VerduurzaamMatch</h1><p class="lead">Welke stap levert in jouw huis het meeste op?</p>
<form class="quiz stap" id="form" novalidate>
<div class="qprog"><p id="q-prog">0 van ${Object.keys(VRAGEN).length} vragen beantwoord</p><div class="qbar" role="progressbar" aria-label="Voortgang" aria-valuemin="0" aria-valuemax="${Object.keys(VRAGEN).length}" aria-valuenow="0"><span id="q-bar"></span></div></div>
<p class="resume" id="q-resume" hidden>Je vorige antwoorden staan er weer (alleen bewaard op dit apparaat). <button type="button" class="linkbtn" data-reset>Opnieuw beginnen</button></p>
<div class="tussen" id="q-tussen" aria-live="polite" hidden></div>
${fs}<div class="stapnav" id="q-nav" hidden><button type="button" class="btn ghost" id="q-terug">Vorige vraag</button></div><button class="btn" type="submit" id="q-submit" hidden>Toon mijn advies</button></form>
<noscript><style>.quiz.stap fieldset{display:block}.quiz .btn[hidden]{display:inline-flex}</style></noscript>
<div class="result" id="result" aria-live="polite"></div>
<div class="share" id="share" hidden><button type="button" class="btn ghost" id="share-btn">Deel of bewaar: kopieer de link</button> <button type="button" class="linkbtn" data-reset>Opnieuw beginnen</button> <span id="share-ok" class="src" role="status"></span>
<p class="src">Je antwoorden staan in de link en blijven alleen op dit apparaat bewaard. Geen account, geen e-mail.</p></div>
<noscript><p class="note">Zet JavaScript aan voor het advies, of lees de <a href="/gidsen/">gidsen</a>.</p></noscript>
<p>Alles naast elkaar zien? <a href="/vergelijken/">Vergelijk alle maatregelen</a> of gebruik de <a href="/rekentools/">rekentools</a>.</p>
${src('spouw', 'dak', 'vloer', 'glas', 'hybride', 'allelectric', 'zon', 'batterij')}`,
};

// ---- Subsidie ----
/** Article-schema met de auteursnaam van de pagina (src/auteurs.mjs). */
const redactieArticle = (path, headline, og, datePublished, dateModified) => ({ '@context': 'https://schema.org', '@type': 'Article', headline, mainEntityOfPage: SITE.domain + path, image: `${SITE.domain}/og/${og}.png`, datePublished, dateModified, author: AUTHOR, publisher: ORG, inLanguage: 'nl' });
const BYLINE = `<p class="src">Door ${AUTEUR}</p>`;
export const subsidie = {
  schema: [redactieArticle('/subsidie-isde/', 'ISDE-subsidie isolatie 2026', 'subsidie-isde', '2026-10-15', '2026-12-06')],
  path: '/subsidie-isde/', title: 'ISDE-subsidie isolatie 2026: bedragen en voorwaarden', h1: 'ISDE-subsidie isolatie 2026', crumb: 'ISDE-subsidie', og: 'subsidie-isde', lastmod: '2026-12-06', stamp: { checked: '2026-10-26', updated: '2026-12-06' },
  description: 'ISDE-subsidie 2026 voor isolatie en glas: bedragen per m², de verdubbeling bij twee maatregelen, voorwaarden en hoe je aanvraagt. Bron: RVO.',
  body: `<article><h1>ISDE-subsidie isolatie 2026</h1>${img('subsidie-isde', 'Huis met een euroteken en een vinkje voor subsidie')}${BYLINE}
<p class="lead">Met de ISDE krijg je als eigenaar-bewoner geld terug voor isolatie, een warmtepomp of een zonneboiler. Je vraagt het aan ná de installatie, binnen 24 maanden.</p>
${ISDE_BUDGET_NOTE}
<p><strong>Kort gezegd:</strong> in 2026 krijg je voor isolatie een bedrag per m², bijvoorbeeld € 16,25 voor je dak en € 5,50 voor je vloer. Doe je binnen 24 maanden twee maatregelen, dan verdubbelt het isolatiebedrag. Een lucht-waterwarmtepomp levert minimaal € 500 op, een zonneboiler gemiddeld € 300 tot € 1.750. Alle bedragen komen van RVO.</p>
<p><strong>Ook subsidie van je gemeente?</strong> Veel gemeenten geven er een eigen bedrag of lening bij. Zie <a href="/subsidie-per-gemeente/">subsidie voor isolatie en warmtepomp per gemeente</a>.</p>
<h2>Isolatie</h2>
<p>Dit zijn de ISDE-bedragen van RVO voor isolatie die je in 2025 of later laat uitvoeren, dus ook in 2026.</p>
<div class="tbl"><table><thead><tr><th>Maatregel</th><th>Per m²</th><th>Biobased bonus per m²</th><th>Oppervlak</th></tr></thead><tbody>
<tr><td>Spouwmuur</td><td>€ 5,25</td><td>€ 1,50</td><td>10 – 170 m²</td></tr>
<tr><td>Gevel (binnen of buiten)</td><td>€ 20,25</td><td>€ 6</td><td>10 – 170 m²</td></tr>
<tr><td>Dak</td><td>€ 16,25</td><td>€ 5</td><td>20 – 200 m²</td></tr>
<tr><td>Zolder- of vlieringvloer</td><td>€ 4</td><td>€ 1,50</td><td>20 – 130 m²</td></tr>
<tr><td>Vloer</td><td>€ 5,50</td><td>€ 2</td><td>20 – 130 m²</td></tr>
<tr><td>Bodem</td><td>€ 3</td><td>€ 1</td><td>20 – 130 m²</td></tr>
<tr><td><a href="/glasisolatie-kosten/">Hr++-glas</a></td><td>€ 25</td><td>–</td><td>3 – 45 m²</td></tr>
<tr><td>Triple- of vacuümglas met nieuwe kozijnen</td><td>€ 111</td><td>–</td><td>3 – 45 m²</td></tr>
</tbody></table></div>
<p><strong>Twee maatregelen = dubbel.</strong> Voer je binnen 24 maanden een tweede isolatiemaatregel uit, of combineer je met een warmtepomp, zonneboiler of warmtenet, dan verdubbelt het isolatiebedrag. De biobased bonus verdubbelt niet. Combineer je isolatie alleen met ventilatie, dan verdubbelt er ook niets.</p>
<p><strong>Rekenvoorbeeld van RVO.</strong> Je laat 36 m² dak isoleren met biobased materiaal. Dat geeft 36 × € 16,25 = € 585, plus 36 × € 5 = € 180 bonus. Laat je binnen 24 maanden ook een warmtepomp installeren, dan verdubbelt alleen de € 585. Voor het dak krijg je dan € 1.170 + € 180 = € 1.350.</p>
<h2>Nieuw in 2026: ventilatie</h2>
<p>Combineer je ventilatie met een of meer isolatiemaatregelen, dan krijg je sinds 2026 eenmalig € 400 voor energiezuinige ventilatie. Voorbeelden van RVO: een afzuigventilator met minimaal 2 CO₂-sensoren, of een wtw-unit die warmte terugwint uit de afgevoerde lucht. Je vraagt het aan binnen 24 maanden na de isolatie, of tegelijk met de isolatie-aanvraag.</p>
<h2>Warmtepomp</h2>
<p>Lucht-waterwarmtepomp in 2026: € 1.025 + € 225 per kW + € 200 bij een A+++-label. Een hybride van 4 kW met A+++-label levert zo € 2.125 op. Je krijgt altijd minimaal € 500. Het startbedrag was in 2025 nog € 1.250. Plaats je een tweede lucht-waterwarmtepomp, dan krijg je daarvoor alleen € 225 per kW, zonder startbedrag en labelbonus: bij 4 kW is dat € 900. Split-warmtepompen met minder dan 3 kg koudemiddel en een GWP boven 750 krijgen sinds 2026 geen subsidie meer. Alleen de warmtepomp? Zie <a href="https://warmtepompenmatch.nl/isde-subsidie-warmtepomp-2026/">ISDE-subsidie warmtepomp 2026</a> op WarmtepompenMatch.</p>
<h2>Zonneboiler</h2>
<p>RVO geeft voor een zonneboiler gemiddeld € 300 tot € 1.750 ISDE. Het bedrag hangt af van het collectoroppervlak en de inhoud van het boilervat; staat je zonneboiler op de meldcodelijst, dan zie je daar het bedrag. Wat een zonneboiler kost en hoe snel je hem terugverdient, lees je in <a href="/blog/zonneboiler-kosten/">zonneboiler kosten in 2027</a>.</p>
<p class="src bronregel">Bedragen per m², minimale en maximale oppervlakken en de biobased bonus: RVO, <a href="https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren/isolatiemaatregelen" rel="noopener">ISDE isolatiemaatregelen</a> ("Subsidiebedrag voor uitvoering in 2025 of later"). Warmtepomp (€ 225 per kW en € 200 A+++-bonus in 2026, vast deel € 1.025 in het rekenvoorbeeld) en alle 2027-bedragen: RVO, <a href="https://www.rvo.nl/subsidies-financiering/isde/isde-wat-wijzigt-er-2027" rel="noopener">ISDE: wat wijzigt er vanaf 2027?</a>. Minimaal € 500: RVO, <a href="https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren/warmtepomp" rel="noopener">ISDE warmtepomp</a>. Ventilatie, startbedrag 2025, tweede warmtepomp en split-warmtepompen: RVO, <a href="https://www.rvo.nl/subsidies-financiering/isde/isde-wat-wijzigt-er-2026" rel="noopener">ISDE: wat is er gewijzigd vanaf 2026?</a>. Zonneboiler: RVO, <a href="https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren/zonneboiler" rel="noopener">ISDE zonneboiler</a>. Gecontroleerd op 26 oktober 2026.</p>
<h2>Wat verandert er in 2027?</h2>
<p>Vanaf 2027 gaat de ISDE voor lucht-waterwarmtepompen en triple glas omlaag en voor hr++-glas omhoog. Die wijzigingen zijn definitief. Alle bedragen, rekenvoorbeelden en de overgangsregeling staan op <a href="/isde-2027/">ISDE-subsidie 2027: alle bedragen</a>.</p>
<h2>Zonnepanelen en thuisbatterij</h2><p>Geen ISDE. Zonnepanelen hebben 0% btw. De salderingsregeling is op 1 januari 2027 gestopt.</p>
<h2>Zo vraag je het aan</h2><ol class="steps"><li>Check de meldcodelijst vóór je koopt.</li><li>Laat meldcode en m² op de factuur zetten en maak een foto van het werk.</li><li>Vraag aan via rvo.nl met DigiD, binnen 24 maanden.</li></ol>
<p>Elke stap uitgewerkt, met de eisen per maatregel en de fouten waardoor RVO een aanvraag afwijst: <a href="/blog/isde-isolatie-aanvragen/">ISDE-subsidie voor isolatie aanvragen</a>.</p>
<h2>Veelgestelde vragen</h2><h3>Hoe lang blijft de ISDE-subsidie?</h3><p>De ISDE loopt ook in 2027. Aanvragen voor 2027 kan vanaf dinsdag 5 januari 2027, 12:00 uur. Een aantal bedragen verandert dan; zie <a href="/isde-2027/">ISDE 2027</a>.</p><h3>Wanneer vraag ik de ISDE aan?</h3><p>Na de installatie. Je vraagt uiterlijk binnen 24 maanden na de installatie aan, via rvo.nl met DigiD (de app of DigiD met sms-controle).</p><h3>Mag ik zelf isoleren en dan subsidie krijgen?</h3><p>Nee. Voor isolatie moet een bouw- of installatiebedrijf het volledige werk uitvoeren. Ook een warmtepomp mag je niet zelf installeren.</p><h3>Wie kan ISDE aanvragen?</h3><p>Eigenaar-bewoners: je bent eigenaar van de woning en woont er zelf. Voor isolatie moet de woning gebouwd zijn vóór 1 januari 2019.</p><h3>Hoe lang duurt de beoordeling?</h3><p>RVO probeert binnen 8 weken te beslissen. Lukt dat niet, dan krijg je na ongeveer 7 weken een brief dat de termijn wordt verlengd.</p><h3>Wat heb ik nodig bij de aanvraag?</h3><p>De meldcode van het product, een factuur en betaalbewijs, en bij isolatie een foto van het werk op je adres en het aantal m² op de factuur.</p>
${matchCta}${src('isde', 'isdeIsolatie', 'isdeWp', 'isde2027', 'saldering')}${toolLinks('isde')}</article>`,
};


// FAQPage-schema uit de zichtbare vragen (XXL AEO-ronde 17-12-2026): zelfde tekst als op de pagina, alleen in <head>.
const faqUitBody = (body) => {
  const blok = (body.split('<h2>Veelgestelde vragen</h2>')[1] || '').split(/<h2|\$\{|<\/article>/)[0];
  const items = [...blok.matchAll(/<h3>(.*?)<\/h3><p>(.*?)<\/p>/g)].map(([, q, a]) => [q, a.replace(/<[^>]+>/g, '')]);
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
};
subsidie.schema.push(faqUitBody(subsidie.body));

// ---- ISDE 2027 (30-12-2026: volledig overzicht van alle bedragen, was alleen de wijzigingen) ----
// Bronnen: RVO 'ISDE: wat wijzigt er vanaf 2027?', RVO-pagina's per maatregel en Staatscourant 2026, 40906 (art. 4.5.3 en 4.5.4). Dak, gevel, vloer, bodem
// en zolder staan niet in de wijziging en houden dus het bedrag van 2026. Bedragen en voorbeelden komen uit src/lib/isde-jaar.js, net als in de rekentool.
const STCRT_2027 = { title: 'Staatscourant 2026, 40906', url: 'https://zoek.officielebekendmakingen.nl/stcrt-2026-40906.html' };
const m2Bedrag = (n) => '€\u00a0' + (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ','));
const euroHeel = (n) => '€\u00a0' + n.toLocaleString('nl-NL');
const ISDE27_NAAM = { triple: 'Triple- of vacuümglas in nieuwe kozijnen' };
const isde27Rij = ([id, t]) => `<tr><td>${ISDE27_NAAM[id] || t.naam}</td><td>${m2Bedrag(perM2(id, '2026'))}</td><td>${m2Bedrag(perM2(id, '2027'))}</td><td>${t.min} tot ${t.max}\u00a0m²</td></tr>`;
const ISDE27_VB = [
  ['50 m² spouwmuur', { m2: { spouw: 50 } }],
  ['50 m² spouwmuur en 45 m² vloer', { m2: { spouw: 50, vloer: 45 } }],
  ['60 m² dak en 22 m² hr++-glas', { m2: { dak: 60, hrglas: 22 } }],
  ['Slimme warmtepomp van 4 kW met A+++', { wp: { kw: 4, aplus: true, slim: true } }],
  ['60 m² dak en slimme warmtepomp van 4 kW met A+++', { m2: { dak: 60 }, wp: { kw: 4, aplus: true, slim: true } }],
].map(([naam, inv]) => [naam, isdeJaar({ ...inv, jaar: '2027' })]);
const ISDE27_FAQ = [
  ['Wanneer kan ik ISDE-subsidie voor 2027 aanvragen?', 'Vanaf dinsdag 5 januari 2027, 12:00 uur, via rvo.nl. RVO behandelt de aanvragen op volgorde van binnenkomst. Je hebt na de installatie 24 maanden de tijd.'],
  ['Hoeveel ISDE-subsidie is er in 2027?', 'Voor woningeigenaren is er € 544 miljoen. In 2026 was het budget vóór het einde van het jaar op.'],
  ['Ik heb in 2026 geïsoleerd en vraag in 2027 aan. Welk bedrag krijg ik?', `Het bedrag van het jaar waarin het werk is gedaan. Voor een spouwmuur die in 2026 is geïsoleerd, is dat ${m2Bedrag(perM2('spouw', '2026'))} per m², ook als je de aanvraag in 2027 doet.`],
  ['Mijn aanvraag is in 2026 afgewezen omdat het budget op was. Wat nu?', 'Vraag opnieuw aan in 2027. RVO bewaart afgewezen aanvragen niet. Is de installatie korter dan 24 maanden geleden, dan kan dat gewoon vanaf 5 januari.'],
  ['Hoeveel subsidie krijg ik voor een warmtepomp in 2027?', `Voor een lucht-waterwarmtepomp ${euroHeel(WP_2027.vast)} plus € ${WP_2027.perKw} per kW, plus € ${WP_2027.aplus} bij label A+++ en € ${WP_2027.slim} als hij slim aan te sturen is. Een slimme warmtepomp van 4 kW met A+++ komt op ${euroHeel(ISDE27_VB[3][1].totaal)}.`],
  ['Krijg ik in 2027 subsidie voor zonnepanelen of een thuisbatterij?', 'Nee, daarvoor is er geen ISDE. Ook voor een elektrische kookplaat die je vanaf 2027 koopt, krijg je niets meer.'],
];
export const isde2027 = {
  schema: [redactieArticle('/isde-2027/', 'ISDE-subsidie 2027: alle bedragen', 'subsidie-isde', '2026-10-16', '2026-12-31'), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: ISDE27_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
  path: '/isde-2027/', title: 'ISDE-subsidie 2027: alle bedragen en zo vraag je aan', h1: 'ISDE-subsidie 2027', crumb: 'ISDE 2027', og: 'subsidie-isde', lastmod: '2026-12-31', stamp: { checked: '2026-12-31', updated: '2026-12-31' },
  parents: [['/subsidie-isde/', 'ISDE-subsidie']],
  description: 'Alle ISDE-bedragen voor 2027: isolatie en glas per m², warmtepomp, zonneboiler en ventilatie. Aanvragen kan vanaf 5 januari 2027, 12:00 uur.',
  body: `<article><h1>ISDE-subsidie 2027: alle bedragen</h1>${BYLINE}
<p class="lead">Aanvragen kan vanaf <strong>dinsdag 5 januari 2027, 12:00 uur</strong>. Er is € 544 miljoen voor woningeigenaren. Hieronder staan alle bedragen voor 2027, naast die van 2026.</p>
<p><strong>Kort gezegd:</strong> voor hr++-glas en spouwmuurisolatie krijg je in 2027 meer, voor triple glas en lucht-waterwarmtepompen minder. Dak, gevel, vloer en bodem blijven gelijk. Doe je binnen 24 maanden twee maatregelen, dan verdubbelt het isolatiebedrag. Je eigen bedrag weet je meteen met <a href="/isde-subsidie-berekenen/">ISDE-subsidie berekenen</a>.</p>
<h2>Isolatie en glas: bedragen per m²</h2>
<div class="tbl"><table><thead><tr><th>Maatregel</th><th>2026</th><th>2027</th><th>Oppervlak</th></tr></thead><tbody>
${Object.entries(ISDE_ISOLATIE).map(isde27Rij).join('\n')}
</tbody></table></div>
<ul><li><strong>Het jaar van het werk telt</strong>, niet het jaar waarin je aanvraagt. Is je spouwmuur in 2026 geïsoleerd, dan krijg je het bedrag van 2026.</li><li><strong>Deuren en panelen</strong> tellen mee als je tegelijk glas vervangt. Je krijgt er in 2027 hetzelfde bedrag per m² voor als voor het glas.</li><li><strong>Spouwmuur:</strong> in het hogere bedrag zit een vergoeding voor nestkasten voor vleermuizen en gierzwaluwen.</li><li><strong>Biobased:</strong> voor isolatie van natuurlijk materiaal krijg je een bonus per m²: € 6 voor de gevel, € 5 voor het dak, € 2 voor de vloer, € 1,50 voor spouwmuur of zoldervloer en € 1 voor de bodem. Die verdubbelt niet mee.</li></ul>
<h2>Warmtepomp: bedragen in 2027</h2>
<div class="tbl"><table><thead><tr><th>Lucht-waterwarmtepomp</th><th>2026</th><th>2027</th></tr></thead><tbody>
<tr><td>Vast bedrag</td><td>${euroHeel(ISDE_WP.vast)}</td><td>${euroHeel(WP_2027.vast)}</td></tr>
<tr><td>Per kW</td><td>€ ${ISDE_WP.perKw}</td><td>€ ${WP_2027.perKw}</td></tr>
<tr><td>Bonus A+++-label</td><td>€ ${ISDE_WP.aplus}</td><td>€ ${WP_2027.aplus}</td></tr>
<tr><td>Bonus slimme warmtepomp (EEBus, S2 of Matter)</td><td>–</td><td>€ ${WP_2027.slim}</td></tr>
</tbody></table></div>
<p>Het rekenvoorbeeld van RVO: een slimme warmtepomp van 4 kW met A+++-label geeft in 2027 ${euroHeel(WP_2027.vast)} + 4 × € ${WP_2027.perKw} + € ${WP_2027.aplus} + € ${WP_2027.slim} = <strong>${euroHeel(ISDE27_VB[3][1].totaal)}</strong>. Met de bedragen van 2026 was dat € 2.125. De slimme bonus krijg je één keer. Voor andere soorten warmtepompen blijft het bedrag per kW gelijk.</p>
<p>Alles over de warmtepomp: <a href="https://warmtepompenmatch.nl/isde-subsidie-warmtepomp-2026/">ISDE-subsidie warmtepomp</a> op WarmtepompenMatch. Daar lees je ook wat een <a href="https://warmtepompenmatch.nl/hybride-warmtepomp-kosten/">hybride warmtepomp kost</a>.</p>
<h2>Zonneboiler, warmtenet en ventilatie</h2>
<ul><li><strong>Zonneboiler:</strong> gemiddeld € 300 tot € 1.750, afhankelijk van de collector en het vat. Zie <a href="/blog/zonneboiler-kosten/">zonneboiler kosten</a>.</li><li><strong>Aansluiting op een warmtenet:</strong> € 3.775. Je woning moet daarna helemaal van het gas af zijn.</li><li><strong>Ventilatie:</strong> eenmalig € 400, alleen samen met isolatie.</li><li><strong>Elektrisch koken:</strong> geen subsidie meer. Kocht je de kookplaat vóór 1 januari 2027, dan kun je nog aanvragen, binnen 24 maanden na aanschaf.</li></ul>
<h2>Zoveel krijg je in 2027: vijf voorbeelden</h2>
<div class="tbl"><table><thead><tr><th>Wat je laat doen</th><th>Isolatie</th><th>Warmtepomp</th><th>Samen</th></tr></thead><tbody>
${ISDE27_VB.map(([naam, r]) => `<tr><td>${naam}</td><td>${r.isolatie ? euroHeel(r.isolatie) + (r.dubbel ? ' (dubbel)' : '') : '–'}</td><td>${r.warmtepomp ? euroHeel(r.warmtepomp) : '–'}</td><td><strong>${euroHeel(r.totaal)}</strong></td></tr>`).join('\n')}
</tbody></table></div>
<p>Dubbel wordt het isolatiebedrag bij een tweede isolatiemaatregel, een warmtepomp, een zonneboiler of een warmtenet binnen 24 maanden. Alleen ventilatie erbij verdubbelt niets.</p>
<h2>In 2026 gekocht, in 2027 geplaatst</h2>
<ul><li><strong>Warmtepomp:</strong> kocht je hem uiterlijk 31 december 2026, dan krijg je nog € ${ISDE_WP.perKw} per kW. De slimme bonus en de hogere A+++-bonus krijg je dan niet.</li><li><strong>Triple- of vacuümglas in nieuwe kozijnen:</strong> ook dan geldt nog ${m2Bedrag(perM2('triple', '2026'))} per m² in plaats van ${m2Bedrag(perM2('triple', '2027'))}.</li><li><strong>Bewijs:</strong> stuur een getekende offerte of opdrachtbevestiging uit 2026 mee.</li></ul>
<p>Voor hr++-glas en de spouwmuur geldt dit niet, want daarvoor is het bedrag in 2027 juist hoger. Meer over glas lees je in <a href="/glasisolatie-kosten/">glasisolatie kosten</a>.</p>
<h2>Zo vraag je de ISDE aan op 5 januari</h2>
<ol class="steps"><li><strong>Controleer de datum.</strong> Het werk is klaar en niet langer dan 24 maanden geleden uitgevoerd.</li><li><strong>Leg je papieren klaar.</strong> De factuur met meldcode, datum en aantal m², het betaalbewijs en bij isolatie een foto van het werk aan je woning.</li><li><strong>Test je DigiD.</strong> Je hebt de app of DigiD met sms-controle nodig.</li><li><strong>Vraag aan via rvo.nl</strong>, vanaf 12:00 uur. Een concept klaarzetten kan vooraf niet. RVO behandelt aanvragen op volgorde van binnenkomst.</li><li><strong>Wacht op de beslissing.</strong> RVO probeert die binnen 8 weken te nemen.</li></ol>
<p>De eisen per maatregel en de fouten waardoor RVO een aanvraag afwijst, staan in <a href="/blog/isde-isolatie-aanvragen/">ISDE voor isolatie aanvragen</a>.</p>
<h2>Wie krijgt ISDE?</h2>
<ul><li>Je bent eigenaar van de woning en woont er zelf.</li><li>De woning is van vóór 1 januari 2019.</li><li>Een bedrijf doet het hele werk. Zelf isoleren of installeren telt niet.</li><li>Woon je in Groningen of in Aa en Hunze, Noordenveld of Tynaarlo? Dan loopt de subsidie voor isolatie en ventilatie niet via de ISDE, maar via een eigen regeling van SNN.</li></ul>
<p>Veel gemeenten geven er nog iets bij. Kijk bij <a href="/subsidie-per-gemeente/">subsidie per gemeente</a>.</p>
<h2>Alvast vooruitkijken: 2028</h2>
<p>Vanaf 2028 krijg je geen subsidie meer voor monoblock-warmtepompen tot 50 kW en split-warmtepompen tot 12 kW met een koudemiddel dat een GWP boven 150 heeft. Die mogen dan ook niet meer worden verkocht. Vraag de installateur dus welk koudemiddel erin zit.</p>
${matchCta}${faqHtml(ISDE27_FAQ)}<p class="src bronregel">Bron: <a href="${SOURCES.isde2027.url}" rel="noopener">${esc(SOURCES.isde2027.title)}</a>, <a href="${SOURCES.isdeIsolatie.url}" rel="noopener">${esc(SOURCES.isdeIsolatie.title)}</a>, <a href="${STCRT_2027.url}" rel="noopener">${STCRT_2027.title}</a>.</p>${toolLinks('isde')}</article>`,
};

// ---- Glasisolatie ----
// Deep-dive (30-11-2026): kosten, subsidie en besparing per woningtype van Milieu Centraal (hr++ in bestaande kozijnen, triple in nieuwe kozijnen).
// Terugverdientijd = onze rekensom. ISDE-tarieven van RVO. datePublished blijft 2026-10-16.
const GLAS_WON = [['tussen', 'Tussenwoning'], ['hoek', 'Hoekwoning'], ['twee', '2-onder-1-kap'], ['vrij', 'Vrijstaand']];
// Subsidie 2027 (1-1-2027): bedragen van Milieu Centraal (gerekend met de ISDE van 2026) omgerekend naar € 30 (hr++) en € 55 (triple) per m²; hoekwoning = 22 m².
const HR_KOST = { tussen: [4400, 600], hoek: [4700, 660], twee: [5500, 720], vrij: [7000, 900] };
const HR_DUBBEL = { tussen: [65, 90], hoek: [70, 90], twee: [75, 100], vrij: [100, 130] };
const HR_ENKEL = { tussen: [250, 350], hoek: [260, 350], twee: [290, 400], vrij: [370, 500] };
const TR_KOST = { tussen: [19000, 1140], hoek: [20000, 1210], twee: [22000, 1340], vrij: [28000, 1680] };
const TR_DUBBEL = { tussen: [100, 145], hoek: [110, 155], twee: [120, 170], vrij: [160, 210] };
const TR_ENKEL = { tussen: [280, 390], hoek: [300, 400], twee: [340, 450], vrij: [450, 600] };
const glasTabel = (kop, cel) => `<div class="tbl"><table><thead><tr><th>Woning</th>${kop}</tr></thead><tbody>${GLAS_WON.map(([w, n]) => `<tr><td>${n}</td>${cel(w)}</tr>`).join('')}</tbody></table></div>`;
const glasKost = (tabel) => glasTabel('<th>Kosten</th><th>ISDE-subsidie</th><th>Je betaalt netto</th>', (w) => { const [k, s] = tabel[w]; return `<td>${eur(k)}</td><td>${eur(s)}</td><td>${eur(k - s)}</td>`; });
const glasBes = (tabel) => glasTabel('<th>Minder gas per jaar</th><th>Besparing per jaar</th>', (w) => `<td>${tabel[w][0]} m³</td><td>${eur(tabel[w][1])}</td>`);
const glasTv = (kosten, besp) => glasTabel('<th>Vanaf dubbel glas</th><th>Vanaf enkel glas</th>', (w) => { const [k, s] = kosten[w]; const d = besp === 'hr' ? HR_DUBBEL[w][1] : TR_DUBBEL[w][1]; const e = besp === 'hr' ? HR_ENKEL[w][1] : TR_ENKEL[w][1]; return `<td>${jaarTekst((k - s) / d)} (zonder ${jaarTekst(k / d)})</td><td>${jaarTekst((k - s) / e)} (zonder ${jaarTekst(k / e)})</td>`; });
const GLAS_FAQ = [
  ['Wat kost hr++-glas?', 'In bestaande kozijnen, voor alle ramen: € 4.400 bij een tussenwoning tot € 7.000 bij een vrijstaand huis. Een hoekwoning met 22 m² kost ongeveer € 4.700. Na subsidie blijft daar ongeveer € 4.040 van over. Kosten van Milieu Centraal, subsidie 2027 voor één maatregel.'],
  ['Wanneer past hr++-glas niet in het kozijn?', 'Als het kozijn te smal is, vooral in een draaiend raam. Dan kun je dat kozijn vervangen, of vacuümglas nemen: ongeveer 8 mm dik en volgens Milieu Centraal ongeveer € 550 per m² inclusief plaatsing. Hr- of hr+-glas in het draaiende deel isoleert minder en krijgt geen ISDE.'],
  ['Krijg ik het triple-bedrag zonder nieuwe kozijnen?', 'Nee. RVO geeft dan het bedrag van hr++-glas, in 2027 € 30 per m². Met nieuwe kozijnen is triple- of vacuümglas € 55 per m² in 2027. De U-waarde van dat glas is maximaal 0,7.'],
  ['Moet ik enkel glas altijd vervangen?', 'Milieu Centraal adviseert enkel glas te vervangen, ook in een onverwarmde ruimte die aan een verwarmde kamer grenst. Uitzondering: een onverwarmde serre die je kunt afsluiten, die grotendeels uit glas bestaat en aan de zonkant ligt. Daar blijft enkel glas; tussen huis en serre komt wel hr++-glas.'],
];
const glasFaqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: GLAS_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
export const glasisolatie = {
  schema: [redactieArticle('/glasisolatie-kosten/', 'Glasisolatie kosten: hr++ of triple glas?', 'glasisolatie-kosten', '2026-10-16', '2026-12-06'), glasFaqSchema],
  path: '/glasisolatie-kosten/', title: 'Glasisolatie kosten 2027: hr++ of triple glas?', h1: 'Glasisolatie kosten: hr++ of triple glas?', crumb: 'Glasisolatie', og: 'glasisolatie-kosten', lastmod: '2026-12-06', stamp: { checked: '2026-11-30', updated: '2026-12-06' },
  description: 'Hr++-glas kost € 4.400 tot € 7.000 per woningtype. Triple glas in nieuwe kozijnen € 19.000 tot € 28.000. Met ISDE. Bron: Milieu Centraal en RVO.',
  body: `<article><h1>Glasisolatie kosten: hr++ of triple glas?</h1>${BYLINE}
<p class="lead">Hr++-glas vervangt het glas in kozijnen die nog goed zijn. Triple glas hoort bij nieuwe kozijnen.</p>
<p><strong>Kort gezegd:</strong> hr++-glas in bestaande kozijnen kost € 4.400 tot € 7.000, afhankelijk van je woning. Een hoekwoning met 22 m² kost ongeveer € 4.700, na subsidie ongeveer € 4.040. Triple glas in nieuwe isolerende kozijnen kost € 19.000 tot € 28.000.</p>
<h2>Kosten hr++-glas per woningtype</h2>${glasKost(HR_KOST)}
<p>Gemiddelden van Milieu Centraal voor alle ramen in bestaande kozijnen, uitbesteed, in een standaardsituatie zonder meerwerk. Per woningtype hoort een gemiddelde glasoppervlakte. Alleen voor de hoekwoning noemt Milieu Centraal die oppervlakte: 22 m². De kosten per m² komen uit een kostenoverzicht van RVO (stand 1 januari 2026). De subsidie is die van 2027 voor één maatregel (onze rekensom); wat dak, spouw, vloer en glas samen kosten, zie je bij <a href="/blog/huis-isoleren-kosten/">huis isoleren kosten</a>.</p>
<p>Hr++-glas is net zo duur als gewoon dubbel glas. Er is geen reden om nieuw dubbel glas te nemen.</p>
<p><strong>Niet in de prijs:</strong> natuurvriendelijk isoleren. Daarvoor noemt Milieu Centraal € 300 tot € 1.000, afhankelijk van je huis. Zwaarder glas betekent vaak ook nieuwe scharnieren. Dat staat niet als apart bedrag bij Milieu Centraal.</p>
<p>De rekentool op deze site rekent hr++-glas met de hoekwoning: € 4.700, de subsidie van 2026 (€ 550) en € 90 besparing per jaar vanaf dubbel glas.</p>
<h2>Besparing hr++-glas</h2>
<p>Van dubbel glas naar hr++-glas, voor het hele huis, bij een gasprijs van € 1,37 per m³ (verwachting 2026–2040):</p>${glasBes(HR_DUBBEL)}
<p>Van enkel glas naar hr++-glas:</p>${glasBes(HR_ENKEL)}
<p>Vervang je niet alle ramen, bijvoorbeeld alleen de woonkamer en een deel van de slaapkamers, dan zijn kosten en subsidie volgens Milieu Centraal ongeveer de helft. De besparing is niet precies de helft, omdat de woonkamer vaker verwarmd wordt.</p>
<p><strong>Terugverdientijd (onze rekensom):</strong> prijs min subsidie, gedeeld door de besparing per jaar. Tussen haakjes de tijd zonder subsidie.</p>${glasTv(HR_KOST, 'hr')}
<p>Vanaf dubbel glas duurt het lang. Milieu Centraal noemt vervangen in verwarmde ruimtes toch zinvol, vanwege comfort en een lagere energierekening. In onverwarmde ruimtes is dubbel glas vervangen financieel alleen de moeite als je de kozijnen toch vernieuwt.</p>
<h2>Wanneer de ruit of het kozijn niet past</h2>
<ul><li><strong>Kozijnen nog goed en van hout:</strong> hr++-glas. Sponningen uitfrezen en glaslatten plaatsen kan vaak. Hr++-glas is ongeveer 24 mm dik, enkel glas 5 mm, gewoon dubbel glas 18 mm.</li><li><strong>Draaiend deel te dun:</strong> hr++ waar het past, en in het draaiende deel hr+ of hr. Die laatste twee krijgen geen ISDE en isoleren minder. Milieu Centraal raadt aan dat te beperken. Je kunt ook het kozijn vervangen van het raam dat open kan.</li><li><strong>Kunststof, aluminium of staal:</strong> laat adviseren. Dubbel glas in kunststof of aluminium kan soms naar hr+ of hr++. Stalen kozijnen zijn soms te karakteristiek om te vervangen.</li><li><strong>Nergens hr++:</strong> kozijnen in verwarmde ruimtes vervangen, zeker als ze binnen 10 jaar toch aan de beurt zijn. Triple glas in nieuwe kozijnen krijgt een hogere subsidie per m².</li><li><strong>Monument of smal kozijn:</strong> vacuümglas is ongeveer 8 mm dik en isoleert volgens Milieu Centraal als triple (U-waarde 0,4 tot 0,7). Het kost ongeveer € 550 per m², inclusief plaatsing en btw. Voorzetramen, raamfolie of monumentenglas adviseert Milieu Centraal alleen als hr++ echt niet kan, bijvoorbeeld in een monument of een huurwoning. De besparing daarvan is vergelijkbaar met gewoon dubbel glas.</li><li><strong>Onverwarmde serre</strong> die je kunt afsluiten, grotendeels van glas, aan de zonkant: laat daar enkel glas zitten. Tussen huis en serre wel hr++. Verwarm je de serre, dan het enkele glas wel vervangen.</li><li><strong>Enkel glas</strong> in de rest van het huis, ook in een onverwarmde ruimte die aan een verwarmde kamer grenst: vervangen.</li></ul>
<p>Per m² raam bespaar je ten opzichte van enkel glas volgens Milieu Centraal gemiddeld 14 m³ gas met vacuümglas in een bestaand kozijn of met triple glas in een nieuw kozijn, 12 m³ met hr++-glas in een bestaand kozijn en 9 m³ met gewoon dubbel glas. Dat is een gemiddelde van verwarmde en onverwarmde ruimtes. De U-waarde: hoe lager, hoe beter. Enkel glas is 5,8. Triple glas noemt Milieu Centraal 0,4 tot 0,9. Voor het hogere ISDE-bedrag eist RVO maximaal 0,7.</p>
<h2>Triple glas in nieuwe kozijnen</h2>${glasKost(TR_KOST)}
<p>In deze prijs zitten de nieuwe isolerende kozijnen. Die zijn volgens Milieu Centraal ongeveer 4,5 procent duurder met triple glas dan met hr++. De subsidie op triple glas in nieuwe kozijnen is in 2027 bijna twee keer zo hoog als die op hr++: € 55 tegen € 30 per m². In 2026 was dat verschil veel groter.</p>
<p>Besparing als het hele huis nu dubbel glas heeft:</p>${glasBes(TR_DUBBEL)}
<p>En als het hele huis nu enkel glas heeft:</p>${glasBes(TR_ENKEL)}
<p><strong>Voorbeeld (onze rekensom), hoekwoning:</strong> (€ 20.000 − € 1.210) / € 155 = ${jaarTekst((20000 - 1210) / 155)} vanaf dubbel glas, en (€ 20.000 − € 1.210) / € 400 = ${jaarTekst((20000 - 1210) / 400)} vanaf enkel glas. De nieuwe kozijnen zitten in die € 20.000. Kies kozijnen met dubbele kierdichting en een U-waarde van maximaal 1,3. Bij aluminium of staal hoort een thermische onderbreking.</p>
<p>Op het noorden is triple glas volgens Milieu Centraal de betere keuze: daar komt weinig zon binnen. Op oost, west en zuid laat hr++-glas iets meer zonnewarmte binnen in het voor- en naseizoen. In de zomer is buitenzonwering bij beide nodig.</p>
<h2>ISDE-subsidie voor glas</h2>
<div class="tbl"><table><thead><tr><th>Glas</th><th>2026</th><th>2027</th></tr></thead><tbody>
<tr><td>Hr++-glas, of triple/vacuüm zonder nieuwe kozijnen</td><td>€ 25 per m²</td><td>€ 30 per m²</td></tr>
<tr><td>Triple- of vacuümglas in nieuwe kozijnen</td><td>€ 111 per m²</td><td>€ 55 per m²</td></tr>
</tbody></table></div>
<ul><li>Minimaal 3 m², subsidie over maximaal 45 m². Meet aan de binnenkant, inclusief het kozijn. Tel eerst op en rond het totaal vanaf 0,5 m² naar boven af.</li><li>Hr++: U-waarde maximaal 1,2. Triple en vacuüm voor het hogere bedrag: maximaal 0,7, én nieuwe kozijnen. Zonder nieuwe kozijnen geldt het bedrag van hr++.</li><li>Vacuümglas mét nieuwe kozijnen: het bedrag van triple, met meldcode overig.</li><li>Alleen glas dat oud glas, een oud paneel of een oude deur vervangt. Een nieuwe opening telt niet.</li><li>Je mag twee keer subsidie voor glas aanvragen, binnen 24 maanden na het eerste glas. De tweede keer moet er weer hr++, triple of vacuüm bij zitten.</li><li>Triple of vacuüm in nieuwe kozijnen uiterlijk 31 december 2026 gekocht en in 2027 geplaatst? Dan krijg je nog € 111 per m². Zie <a href="/isde-2027/">ISDE 2027</a>.</li><li>Een tweede isolatiemaatregel, of een warmtepomp, zonneboiler of warmtenet, binnen 24 maanden verdubbelt het bedrag. Alleen ventileren ernaast verdubbelt niets.</li></ul>
<p><strong>Voorbeeld (onze rekensom), hoekwoning, 22 m² hr++:</strong> 22 × € 30 = € 660. Met een tweede maatregel: 2 × € 660 = € 1.320.</p>
<p>Alle bedragen staan op <a href="/isde-2027/">ISDE-subsidie 2027</a>. Reken een andere oppervlakte uit met <a href="/isde-subsidie-berekenen/">ISDE-subsidie berekenen</a>.</p>
<h2>Offertes</h2><ol class="steps"><li>Nodig minstens twee bedrijven uit voor advies bij je thuis.</li><li>Vraag of de kozijnen het dikkere glas aankunnen, of de scharnieren vervangen moeten, en of er ventilatieroosters nodig zijn. Die zijn niet nodig bij balansventilatie.</li><li>Vraag glas met KIWA- of KOMO-keurmerk. Laat meldcode en m² op de factuur zetten (zie de <a href="/subsidie-isde/">ISDE-voorwaarden</a>).</li></ol>
<p>Hr++-glas hoort bij het minimum dat Milieu Centraal noemt voor een all-electric warmtepomp, samen met dak-, vloer- en spouwisolatie. Op WarmtepompenMatch staan <a href="https://warmtepompenmatch.nl/is-mijn-huis-geschikt-voor-een-warmtepomp/">de isolatie-eisen voor een warmtepomp per bouwjaar</a>.</p>
${matchCta}${faqHtml(GLAS_FAQ)}
<h2>Bronnen</h2>
<ul class="src"><li><a href="${SOURCES.glas.url}" rel="noopener">${esc(SOURCES.glas.title)}</a></li>
<li><a href="${SOURCES.isdeIsolatie.url}" rel="noopener">${esc(SOURCES.isdeIsolatie.title)}</a></li>
<li><a href="${SOURCES.isde2027.url}" rel="noopener">${esc(SOURCES.isde2027.title)}</a></li></ul>
${toolLinks('glas')}</article>`,
};

// ---- Statisch ----
export const over = {
  path: '/over/', title: 'Over VerduurzaamMatch: wie we zijn en hoe we werken', h1: 'Over ons', crumb: 'Over ons', og: 'home',
  description: 'Wie achter VerduurzaamMatch zit, hoe we bronnen (RVO, Milieu Centraal) controleren en hoe we onafhankelijk blijven.',
  schema: [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Over VerduurzaamMatch', about: ORG }],
  body: `<article><h1>Over ons</h1><p class="lead">VerduurzaamMatch helpt huiseigenaren kiezen welke verduurzaming eerst. Ons team werkt daar elke week aan.</p>
<h2>Wat we elke week doen</h2><ul><li><strong>Cijfers checken</strong> bij Milieu Centraal en RVO: kosten, besparing en subsidiebedragen.</li><li><strong>Nieuwe regels volgen</strong>, zoals het einde van de saldering en de ISDE-wijzigingen voor 2027.</li><li><strong>Gidsen bijwerken</strong> zodra er iets verandert.</li><li><strong>De match testen</strong>, zodat het advies klopt met de bronnen.</li></ul>
<h2>Hoe we werken</h2><ul><li><strong>Alleen officiële bronnen</strong>, met link en controledatum.</li><li><strong>Niets zelf verzonnen.</strong> Is er geen cijfer, dan zeggen we dat.</li><li><strong>Onafhankelijk.</strong> We zijn geen installateur of energiebedrijf.</li><li><strong>Partnerlinks tellen nooit mee</strong> in het advies of de volgorde. Ze worden bij de knoppen vermeld met één zin per blok.</li></ul>
<p>Fout gezien? Mail naar <a href="mailto:${SITE.email}">${SITE.email}</a>.</p></article>`,
};

// Bronnen: controledatum (zichtbaar 'Gecontroleerd op') en sitemap-lastmod uit dezelfde constante.
export const BRONNEN_CHECKED = '2026-10-16';
export const bronnen = {
  path: '/bronnen/', title: 'Bronnen en cijfers | VerduurzaamMatch', h1: 'Bronnen en cijfers', crumb: 'Bronnen', og: 'home', lastmod: BRONNEN_CHECKED, stamp: { checked: BRONNEN_CHECKED },
  description: 'Alle bronnen achter de cijfers op VerduurzaamMatch: Milieu Centraal, RVO, Rijksoverheid en het Nationaal Warmtefonds.',
  body: `<article><h1>Bronnen en cijfers</h1><p>Alle kosten, besparingen en subsidies komen van deze pagina's.</p>
<ul>${Object.values(SOURCES).map((s) => `<li><a href="${s.url}" rel="noopener">${esc(s.title)}</a></li>`).join('')}</ul>
<h2>Uitgangspunten</h2><ul><li>Besparing bij een gasprijs van € 1,37 per m³ (verwachting Milieu Centraal voor 2026-2040). WarmtepompenMatch rekent met dezelfde prijs van Milieu Centraal (€ 1,37 per m³).</li><li>Terugverdientijd = kosten gedeeld door besparing per jaar, met en zonder subsidie.</li><li>Warmtepomp en hr++-glas: cijfers voor een hoekwoning. Appartement: cijfers van een tussenwoning.</li></ul></article>`,
};

export const privacy = {
  path: '/privacy/', title: 'Privacy en cookies | VerduurzaamMatch', h1: 'Privacy en cookies', crumb: 'Privacy', og: 'home', lastmod: PRIVACY_UPDATED, stamp: { updated: PRIVACY_UPDATED },
  schema: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'Privacy en cookies', url: SITE.domain + '/privacy/', dateModified: PRIVACY_UPDATED, inLanguage: 'nl-NL', publisher: { '@id': SITE.domain + '/#org' } }],
  description: 'Hoe VerduurzaamMatch met je gegevens omgaat: geen account, Google Analytics alleen na jouw toestemming en altijd in te trekken.',
  body: `<article><h1>Privacy en cookies</h1>
<p>Vragen? Mail naar <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
<h2>Wie is verantwoordelijk?</h2><p>Verantwoordelijk voor de verwerking van persoonsgegevens op deze site: VerduurzaamMatch.nl, <a href="mailto:info@verduurzaammatch.nl">info@verduurzaammatch.nl</a>.</p>
<h2>Welke gegevens?</h2><p>Je antwoorden in de VerduurzaamMatch blijven in je browser. We slaan ze niet op en sturen ze nergens heen. Zodat je later verder kunt, bewaart je browser ze in de lokale opslag (<code>verduurzaammatch-check-v1</code>, maximaal 90 dagen); wij kunnen daar niet bij. “Opnieuw beginnen” wist ze.</p>
<h2 id="cookies">Cookies en statistieken</h2><p>We gebruiken geen advertentiecookies. Voor statistieken gebruiken we Google Analytics 4 (meet-ID G-RE5YBMSK4D), maar alleen als je in de cookiemelding op "Accepteren" klikt. Kies je "Alleen essentieel", dan laden we Google Analytics niet en gaat er niets naar Google.</p>
<p>Geef je toestemming, dan plaatst Google Analytics cookies (zoals <code>_ga</code>) en meten we welke pagina's bezocht worden en op welke knoppen en partnerlinks wordt geklikt. Google Analytics 4 slaat geen IP-adressen op; die worden alleen gebruikt om een globale locatie te bepalen en daarna weggegooid. We gebruiken de gegevens alleen voor statistieken, niet voor advertenties (zie <a href="#bewaren">bewaartermijnen</a>). Google verwerkt de gegevens als verwerker; zie het <a href="https://policies.google.com/privacy" rel="noopener">privacybeleid van Google</a>.</p>
<p>Je keuze bewaren we 12 maanden in de lokale opslag van je browser en in een cookie van deze site (beide <code>vm-consent</code>). Je kunt die keuze altijd wijzigen via <a href="/privacy/#cookies" data-consent-open>Cookie-instellingen</a> (ook onderaan elke pagina). Kies je dan "Alleen essentieel", dan stoppen we Google Analytics en wissen we de <code>_ga</code>-cookies.</p>
<h3>Welke cookies en opslag?</h3>${cookieTabel(GA_ID || 'G-RE5YBMSK4D', 'vm-consent')}
<h2>Links naar aanbieders</h2><p>Klik je door naar een aanbieder of vraag je daar een offerte aan, dan geldt de privacyverklaring van die aanbieder.</p>
${partnerNetwerk(SITE.name, PARTNERLINKS)}
${privacyOffertes()}
${grondslag()}
${doorgifte()}
${bewaartermijnen(14)}
<h2>Hosting</h2><p>De site draait op GitHub Pages. GitHub verwerkt technische gegevens zoals je IP-adres om de site te leveren (zie het <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">privacybeleid van GitHub</a>).</p>
${rechten(SITE.email)}</article>`,
};

export const disclaimer = {
  path: '/disclaimer/', title: 'Disclaimer: zo lees je de cijfers op VerduurzaamMatch', h1: 'Disclaimer', crumb: 'Disclaimer', og: 'home', lastmod: '2026-10-26',
  description: 'Uitkomsten op VerduurzaamMatch zijn een indicatie op basis van gemiddelden.',
  body: `<article><h1>Disclaimer</h1><p>Kosten, besparingen en terugverdientijden zijn gemiddelden van Milieu Centraal. Jouw huis en energieprijs kunnen anders uitvallen. Subsidiebedragen kunnen wijzigen; check altijd rvo.nl vóór je koopt.</p>
<p>VerduurzaamMatch is geen installateur en geeft geen persoonlijk advies. Laat je woning beoordelen door een vakbedrijf.</p>
<p>Partnerlinks worden bij de knoppen vermeld en hebben nooit invloed op het advies of de volgorde.</p>
<h2 id="auteursrecht">Auteursrecht en hergebruik</h2><p>Alle rechten voorbehouden. De teksten, tabellen, rekentools, afbeeldingen en het ontwerp van VerduurzaamMatch mag je niet zonder onze schriftelijke toestemming kopiëren, verspreiden of hergebruiken. Wil je iets overnemen? Mail naar <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
<p>De gemiddelde kosten, besparingen en terugverdientijden in onze tabellen komen van Milieu Centraal en de subsidiebedragen van RVO. Die cijfers zelf vind je bij de bron; onze bewerking en presentatie ervan vallen onder dit voorbehoud.</p></article>`,
};

export const notfound = {
  path: '/404.html', title: 'Pagina niet gevonden | VerduurzaamMatch', h1: 'Niet gevonden', noindex: true, og: 'home',
  description: 'Deze pagina bestaat niet.',
  body: `<h1>Deze pagina bestaat niet</h1><div class="actions"><a class="btn sun" href="/verduurzaam-match/">Doe de match</a><a class="btn ghost" href="/gidsen/">Naar de gidsen</a><a class="btn ghost" href="/">Homepage</a></div>`,
};
// Offerteblok (offertemodule) op de glasgids; leeg zolang er geen offertepartner actief is.
glasisolatie.body = glasisolatie.body.replace(/<\/article>$/, `${leadCta('glas', 'gids_glas')}</article>`);
