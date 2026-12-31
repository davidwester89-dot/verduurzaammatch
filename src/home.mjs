// Homepage in de rustige stijl (27-12-2026). Vormgeving: src/assets/css/home.css; match, warmtebeeld, balken en gemeentezoeker: src/assets/js/home.js.
// Zonder JavaScript werkt vraag 1 ook: elk antwoord is een link naar /verduurzaam-match/ met de keuze ingevuld.
// Beelden: src/assets/img/home/ (3D-huis; per onderdeel een warme laag boven het koude beeld, vlak.png zegt welk onderdeel waar zit).
import { esc, fmtDate } from './layout.mjs';
import { VRAGEN } from './lib/match.js';
import { woningIcoon } from './lib/iconen.js';
import { jarenHtml } from './lib/jaren.js';
import { PARTNERLINKS, PTAG, uitgaand, metNoot } from './lib/partnerlinks.js';
import { GEMEENTEN } from './gemeenten-data.mjs';
import { gemeenteTegels } from './lib/gemeente-tegels.js';

export const GEMEENTEN_KORT = [...GEMEENTEN].sort((a, b) => a.naam.localeCompare(b.naam, 'nl')).map((g) => [g.slug, g.naam, g.kort]);
const beeld = (n, [klein, groot], extra = '') => `<img src="/img/home/${n}-${klein}.webp" srcset="/img/home/${n}-${klein}.webp ${klein}w, /img/home/${n}-${groot}.webp ${groot}w" sizes="(min-width:730px) 860px, 118vw" width="1500" height="1200" alt=""${extra || ' loading="lazy"'} decoding="async">`;
const lijst = (l) => `<ul class="gidslijst">${l.map(([h, t]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ul>`;
const partner = (id, maatregel, wat) => { const l = uitgaand(id, PARTNERLINKS, maatregel); return `<li><p><strong>${wat}</strong>${PTAG}</p><a class="btn ghost" href="${l.href}" rel="${l.rel}" data-vendor="${id}" data-pos="home_partner" data-cta="home_partner">Offerte bij ${esc(l.naam)}</a></li>`; };
// ISDE 2027 naast 2026: zelfde bedragen als /isde-2027/ (RVO, Staatscourant 27-11-2026).
export const ISDE_NIEUW = [['Spouwmuur', 'per m²', '€ 5,25', '€ 6'], ['Hr++-glas', 'per m²', '€ 25', '€ 30'], ['Lucht-water&shy;warmtepomp', 'per kW', '€ 225', '€ 120'], ['Triple glas, nieuwe kozijnen', 'per m²', '€ 111', '€ 55']];
const N = Object.keys(VRAGEN).length;

export const homeBody = (d) => opbouw(d).replace(/€ (?=\d)/g, '€\u00a0'); // bedrag en euroteken blijven op één regel
const opbouw = ({ faq, tagline, bijgewerkt, bronnen }) => `<section class="hs-top hs-mid"><div class="wrap">
<h1>${esc(tagline)}</h1>
<p class="intro">Vijf vragen over je huis. Je ziet wat het meeste oplevert, wat het kost en hoe snel je het terugverdient.</p>
<p class="actions"><a class="btn" href="#match" data-cta="home_hero">Start de match</a><a class="meer" href="/offerte/" data-lead="isolatie" data-pos="home_hero">Vraag direct offertes aan</a></p>
</div>
<div class="hs-huis">${beeld('huis', [900, 1800], ' fetchpriority="high"').replace('alt=""', 'alt="Hoekwoning van baksteen met een donker pannendak"')}</div>
</section>

<section class="hs hs-vlak hs-mid" id="match"><div class="wrap"><div class="hero-q" id="vraag">
<p class="hero-q-step">Vraag 1 van ${N}</p><div class="hq-balk"><i style="width:${100 / N}%"></i></div>
<div><h2 tabindex="-1">${esc(VRAGEN.woning.label)}</h2><div class="hero-q-opts">${Object.entries(VRAGEN.woning.opties).map(([v, l]) => `<a class="choice" data-v="${v}" href="/verduurzaam-match/?woning=${v}" rel="nofollow">${woningIcoon(v)}<span class="choice-lbl">${esc(l)}</span></a>`).join('')}</div></div>
</div></div></section>

<section class="hs hs-nacht hs-mid" id="warmte"><div class="wrap">
<h2>Zie waar je warmte weglekt.</h2>
<p class="intro">Tik op het dak, de muren, de vloer of het glas en isoleer het.</p>
</div>
<div class="hs-huis warmtebeeld" id="beeld">${beeld('koud', [750, 1500])}${['dak', 'muur', 'vloer', 'glas'].map((p) => beeld(`warm-${p}`, [750, 1500], ` class="laag" data-deel="${p}" loading="lazy"`)).join('')}</div>
<div class="wrap">
<div class="pillen" id="delen" role="group" aria-label="Kies wat je isoleert">${[['dak', 'Dak'], ['spouw', 'Muren'], ['vloer', 'Vloer'], ['glas', 'Glas']].map(([k, t]) => `<button type="button" aria-pressed="false" data-m="${k}">${t}</button>`).join('')}</div>
<div class="stand" id="stand" role="status"><p class="leeg">Dit huis is nog niet geïsoleerd. Hoe lichter de kleur, hoe meer warmte er weglekt.</p></div>
<p class="actions"><a class="btn licht" id="warmte-offerte" href="/offerte/?m=isolatie" data-lead="isolatie" data-pos="home_warmtebeeld">Vraag offertes aan</a><a class="meer" href="/besparing-berekenen/">Reken het na voor jouw huis</a></p>
<p class="hs-bron">Voorbeeld van een warmtebeeld. Bedragen: hoekwoning, Milieu Centraal, ISDE 2026.</p>
</div></section>

<section class="hs" id="terugverdienen"><div class="wrap">
<div class="hs-mid"><h2>Dit verdien je het snelst terug.</h2><p class="intro">Kies je huis en zie per maatregel hoeveel jaar het duurt.</p>
<div class="schakel" id="woningen" role="group" aria-label="Kies je woningtype">${[['tussen', 'Tussen'], ['hoek', 'Hoek'], ['twee', '2-onder-1'], ['vrij', 'Vrijstaand']].map(([k, t]) => `<button type="button" aria-pressed="${k === 'hoek'}" data-w="${k}">${t}</button>`).join('')}</div></div>
<ol class="jaren" id="jaren">${jarenHtml('hoek')}</ol>
<p class="hs-bron hs-mid">Gemiddelden van Milieu Centraal, met en zonder ISDE-subsidie 2026. Glas en warmtepompen: cijfers voor een hoekwoning. Bijgewerkt op <time datetime="${bijgewerkt}">${fmtDate(bijgewerkt)}</time>.</p>
<p class="hs-mid"><a class="meer" href="/vergelijken/">Vergelijk alle maatregelen</a></p>
${metNoot(`<ul class="partners offerteblok">${partner('essent_isolatie', 'spouw', 'Isolatie en glas')}${partner('huisassist', 'hybride', 'Warmtepomp')}${partner('energiedirect', 'zon', 'Zonnepanelen')}</ul>`)}
</div></section>

<section class="hs hs-vlak" id="subsidie"><div class="wrap">
<div class="hs-mid"><h2>De subsidie van 2027.</h2><p class="intro">Aanvragen kan weer vanaf dinsdag 5&nbsp;januari, 12.00&nbsp;uur. Spouwmuur en hr++-glas krijgen meer, warmtepompen en triple glas vaak minder.</p></div>
<div class="blokken">${ISDE_NIEUW.map(([n, per, oud, nieuw]) => `<a href="/isde-2027/"><h3>${n}</h3><p class="p">${nieuw}</p><span>${per}, was ${oud}</span></a>`).join('')}</div>
<p class="hs-mid"><a class="meer" href="/isde-subsidie-berekenen/">Bereken je subsidie</a></p>
</div></section>

<section class="hs hs-mid" id="gemeente"><div class="wrap">
<h2>Geeft jouw gemeente ook geld?</h2>
<p class="intro">We zochten het uit voor ${GEMEENTEN.length} gemeenten.</p>
<form class="gem-zoek" id="gem-form" role="search" hidden><label class="sr" for="gem-in">Je gemeente</label><input id="gem-in" type="search" autocomplete="off" placeholder="Typ je gemeente"></form>
<div class="wapens" id="wapens">${gemeenteTegels(GEMEENTEN_KORT, '')}</div>
<a class="meer" href="/subsidie-per-gemeente/">Alle gemeenten</a>
</div></section>

<section class="hs hs-vlak hs-lees"><div class="wrap">
<div class="leesrij"><h2>In vier stappen.</h2><div>
<p>Je huis verduurzamen hoeft niet in één keer. Milieu Centraal geeft aan dat de volgorde niet vaststaat. Je kunt instappen op een moment dat voor jou logisch is: als je keuken aan vervanging toe is, je cv-ketel oud wordt of je een aanbouw plaatst.</p>
<p>De basis is wel altijd hetzelfde: isoleren, ventileren en zon weren. Hoe minder warmte je verliest, hoe minder energie je nodig hebt om je huis warm te houden.</p>
<ol class="rustig"><li><strong>Inzicht.</strong> Kijk hoe je isolatie, ventilatie en zonwering ervoor staan. Is je huis in 2000 of later gebouwd? Milieu Centraal beschouwt het dan als al goed geïsoleerd.</li><li><strong>Isoleren en ventileren.</strong> Isoleer wat nog niet geïsoleerd is. Zorg tegelijk voor genoeg verse lucht: een goed geïsoleerd huis mag niet potdicht worden.</li><li><strong>Verwarming.</strong> Kijk hoe oud je cv-ketel is; gemiddeld gaat die twaalf tot vijftien jaar mee. Een hybride warmtepomp komt naast je ketel, en je huis hoeft daarvoor niet perfect geïsoleerd te zijn.</li><li><strong>Zelf opwekken.</strong> Is je dak geschikt, dan kun je aan de slag met zonnepanelen.</li></ol>
<p>Milieu Centraal werkt dit uit in 7 stappen. De hele volgorde, met uitleg per stap, lees je in onze blog <a href="/blog/huis-verduurzamen-waar-beginnen/">Huis verduurzamen: welke maatregel eerst?</a></p></div></div>
<div class="leesrij"><h2>Kosten en besparing.</h2><div>
<p>Wat verduurzamen kost, hangt af van de maatregel en van je huis. Spouwmuurisolatie in een tussenwoning is iets heel anders dan een warmtepomp in een vrijstaand huis. Daarom noemen we hier geen totaalbedrag.</p>
<p>In de gidsen staat per maatregel wat hij kost, hoeveel subsidie je krijgt, wat je per jaar bespaart en hoe snel je hem terugverdient. Steeds per woningtype, met de cijfers van Milieu Centraal. Wil je het voor je eigen huis uitrekenen? Gebruik dan <a href="/besparing-berekenen/">besparing berekenen</a> of <a href="/terugverdientijd-berekenen/">terugverdientijd berekenen</a>.</p></div></div>
<div class="leesrij"><h2>ISDE: 2026 en 2027.</h2><div>
<p>Met de ISDE van RVO krijg je geld terug voor een (hybride) warmtepomp, een zonneboiler, isolatie of een aansluiting op een warmtenet. Sinds 2026 kan dat ook voor ventilatie, als je die combineert met een of meer isolatiemaatregelen.</p>
<p>Als woningeigenaar vraag je de subsidie aan nadat het werk klaar is, binnen 24 maanden na afronding. Je hebt een factuur met meldcode nodig. Bij isolatie lever je per maatregel ook één foto van het werk aan. Doe je binnen 24 maanden meer dan één isolatiemaatregel, of combineer je isolatie met een warmtepomp, zonneboiler of warmtenet? Dan verdubbelt het subsidiebedrag voor isolatie. Alle bedragen staan op <a href="/isde-2027/">ISDE-subsidie 2027</a>. Is het werk in 2026 gedaan? Kijk dan bij <a href="/subsidie-isde/">ISDE-subsidie 2026</a>.</p>
<p>Sinds 1 januari 2027 gelden nieuwe bedragen. Voor lucht-waterwarmtepompen daalde het bedrag van € 225 naar € 120 per kW. Er kwam een bonus van € 200 voor slimme warmtepompen bij, en de bonus voor een A+++-label ging van € 200 naar € 250. Andere warmtepompen houden hetzelfde bedrag per kW. Kocht je je warmtepomp uiterlijk op 31 december 2026 en laat je hem in 2027 installeren? Dan geldt een overgangsregeling met het bedrag van 2026. Meer in <a href="/isde-2027/">ISDE 2027</a>.</p></div></div>
<div class="leesrij"><h2>Geen spaargeld?</h2><div>
<p>Bij het Nationaal Warmtefonds kun je als eigenaar-bewoner een Energiebespaarlening afsluiten. Is je gezamenlijke verzamelinkomen lager dan € 60.000, dan leen je tegen 0% rente. De andere voorwaarden staan op de site van het Warmtefonds.</p>
<p>Hoe de lening werkt en waar je op let, lees je in <a href="/blog/energiebespaarlening-warmtefonds/">Energiebespaarlening van het Warmtefonds</a>.</p></div></div>
<div class="leesrij"><h2>Zonnepanelen na het salderen.</h2><div>
<p>De salderingsregeling is op 1 januari 2027 gestopt. Je kunt stroom die je teruglevert niet meer wegstrepen tegen je verbruik. Je krijgt wel een vergoeding van je energieleverancier: tot 2030 minimaal 50% van het kale leveringstarief, dus het stroomtarief zonder belastingen.</p>
<p>Leveranciers mogen terugleverkosten rekenen, maar alleen voor de kosten die ze maken om die stroom te verwerken. De ACM houdt daar toezicht op. De Rijksoverheid gaat voor zonnepanelen uit van een levensduur van gemiddeld 25 jaar. Je verdient ze volgens haar ruim binnen die tijd terug, ook na het einde van de saldering. Lees meer in <a href="/zonnepanelen-na-2027/">zonnepanelen na 2027</a>.</p>${bronnen}</div></div>
</div></section>

<section class="hs"><div class="wrap">
<div class="leesrij"><h2>Gidsen.</h2>${lijst([['/spouwmuurisolatie-kosten/', 'Spouwmuurisolatie'], ['/dakisolatie-kosten/', 'Dakisolatie'], ['/vloerisolatie-kosten/', 'Vloerisolatie'], ['/glasisolatie-kosten/', 'Glasisolatie'], ['/zonnepanelen-na-2027/', 'Zonnepanelen na 2027'], ['https://thuisaccumatch.nl/thuisaccu-keuzehulp/', 'Thuisaccu kiezen op ThuisaccuMatch'], ['/gidsen/', 'Alle gidsen']])}</div>
<div class="leesrij"><h2>Zelf rekenen.</h2>${lijst([['/besparing-berekenen/', 'Besparing berekenen'], ['/terugverdientijd-berekenen/', 'Terugverdientijd berekenen'], ['/isde-subsidie-berekenen/', 'ISDE-subsidie berekenen'], ['/vergelijken/', 'Alle maatregelen vergelijken']])}</div>
<div class="leesrij faq"><h2>Veelgestelde vragen.</h2><div>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div>
</div></section>

<section class="hs hs-vlak hs-mid"><div class="wrap">
<h2>Klaar voor de volgende stap?</h2>
<p class="intro">Vraag gratis en vrijblijvend offertes aan bij maximaal vier vakbedrijven in de buurt.</p>
<p class="actions"><a class="btn" href="/offerte/" data-lead="isolatie" data-pos="home_slot">Ontvang offertes</a><a class="meer" href="/verduurzaam-match/" data-cta="home_slot">Doe eerst de match</a></p>
</div></section>`;
