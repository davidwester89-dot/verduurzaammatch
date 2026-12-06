import { energieKaarten } from '../../src/energiecontracten.mjs';
import { NOOT_HTML } from '../../src/lib/partnerlinks.js';

export default {
  slug: 'energiecontract-zonnepanelen-2027',
  title: 'Energiecontract zonnepanelen na 2027: vast of dynamisch?',
  h1: 'Energiecontract met zonnepanelen na 2027: welk contract past?',
  description: 'Salderen stopt op 1 januari 2027. Welk energiecontract past dan bij zonnepanelen: vast, variabel of dynamisch? Met terugleverkosten en rekenvoorbeeld.',
  date: '2026-12-05',
  checked: '2026-12-05',
  updated: '2026-12-06',
  author: 'Redactie VerduurzaamMatch',
  image: 'zonnepanelen-na-2027',
  alt: 'Zonnepanelen op een schuin dak met de zon erboven',
  faq: [
    ['Welk energiecontract is het beste met zonnepanelen na 2027?', 'Dat hangt af van hoeveel zonnestroom je zelf gebruikt. Gebruik je veel overdag, dan kan een dynamisch contract voordelig zijn. Wil je zekerheid, kies dan een vast contract zonder of met lage terugleverkosten.'],
    ['Wat zijn terugleverkosten?', 'Een bedrag per kWh dat je leverancier rekent voor stroom die je teruglevert aan het net. Leveranciers mogen dat alleen rekenen voor de kosten die ze echt maken. De ACM houdt daar toezicht op.'],
    ['Krijg ik na 2027 nog iets voor teruggeleverde stroom?', 'Ja, een terugleververgoeding. Milieu Centraal rekent bij een vast of variabel contract met zo\'n 1,25 cent per kWh. Bij een dynamisch contract krijg je de beursprijs van dat moment, die bij veel zon laag of zelfs negatief kan zijn.'],
    ['Kan ik overstappen zonder boete?', 'Bij een variabel of dynamisch contract betaal je geen opzegvergoeding. Bij een vast contract dat nog loopt, kan je leverancier wel een opzegvergoeding rekenen.'],
  ],
  body: `<p>Op 1 januari 2027 stopt de salderingsregeling. Je mag teruggeleverde zonnestroom dan niet meer wegstrepen tegen de stroom die je 's avonds van het net haalt. Daardoor maakt je energiecontract ineens veel meer uit: wat krijg je nog voor teruglevering, wat kost het, en past een dynamisch contract beter?</p>
<p><strong>Kort gezegd:</strong> na 2027 verdien je vooral aan zonnestroom die je zelf gebruikt. Let bij een nieuw contract op drie dingen: de terugleverkosten, de terugleververgoeding en de prijs per kWh die je van het net haalt. Gebruik je veel stroom overdag (wasmachine, boiler, auto, thuisbatterij), dan kan een dynamisch contract het voordeligst zijn.</p>
<h2>Leveranciers met een dynamisch contract</h2>
<p>Deze leveranciers bieden een dynamisch stroomcontract, alfabetisch op naam. Vergelijk de opslag per kWh, de vaste kosten per maand en de terugleverkosten op hun tarievenblad:</p>
${energieKaarten('blog_zon_contract')}${NOOT_HTML}
<p>Weet je nog niet of zonnepanelen, isolatie of een warmtepomp bij jouw huis de eerste stap is? Doe de <a href="/verduurzaam-match/">VerduurzaamMatch</a>.</p>
<h2>Wat verandert er op 1 januari 2027?</h2>
<p>Tot en met 2026 mag je alle stroom die je teruglevert aftrekken van de stroom die je afneemt. Daarna kan dat niet meer. Voor elke kWh die je teruglevert, krijg je alleen nog de terugleververgoeding van je leverancier. Voor elke kWh die je van het net haalt, betaal je de volle prijs met energiebelasting en btw.</p>
<p>Een voorbeeld met 10 panelen die volgens Milieu Centraal zo'n 3.800 kWh per jaar opwekken:</p>
<div class="tbl"><table><thead><tr><th>Situatie</th><th>Zelf gebruikt</th><th>Teruggeleverd</th></tr></thead><tbody>
<tr><td>Weinig thuis overdag</td><td>30% (1.140 kWh)</td><td>70% (2.660 kWh)</td></tr>
<tr><td>Veel verbruik overdag</td><td>50% (1.900 kWh)</td><td>50% (1.900 kWh)</td></tr>
</tbody></table></div>
<p>Elke kWh die je zelf gebruikt, scheelt je de volle stroomprijs. Milieu Centraal rekent vanaf 2027 met 21 cent per kWh. Gebruik je 760 kWh meer zelf (het verschil tussen de twee regels), dan bespaar je zo'n € 160 per jaar (onze eigen rekensom: 760 × € 0,21). Daar komt bij dat je over die 760 kWh ook geen terugleverkosten betaalt.</p>
<h2>Vast, variabel of dynamisch met zonnepanelen?</h2>
<ul><li><strong>Vast:</strong> je prijs per kWh staat vast voor 1 tot 3 jaar. Je weet wat je betaalt, maar de terugleververgoeding is laag. Let op de terugleverkosten in de voorwaarden.</li>
<li><strong>Variabel:</strong> de leverancier past de prijs een paar keer per jaar aan. Je zit niet vast en kunt zonder opzegvergoeding overstappen.</li>
<li><strong>Dynamisch:</strong> je betaalt per kwartier de beursprijs, plus energiebelasting, btw en een opslag. Voor teruggeleverde stroom krijg je ook de beursprijs. Op zonnige middagen is die laag of zelfs negatief, in de avond vaak hoog.</li></ul>
<p>Met een dynamisch contract loont het om je verbruik naar goedkope uren te verschuiven: de vaatwasser overdag, de boiler of de auto laden op het moment dat de prijs laag is. Doe je dat niet, dan kan een vast contract rustiger en soms goedkoper zijn.</p>
<h2>Terugleverkosten: waar let je op?</h2>
<p>Veel leveranciers rekenen terugleverkosten: een bedrag per teruggeleverde kWh of een vast bedrag per maand. Leveranciers mogen alleen de kosten doorrekenen die ze echt maken om die stroom te verwerken. De ACM houdt daar toezicht op. Hoe hoger je teruglevering, hoe meer die kosten tellen.</p>
<ol class="steps"><li><strong>Zoek het tarievenblad op</strong> van elke leverancier en kijk naar terugleverkosten, terugleververgoeding en vaste leveringskosten.</li>
<li><strong>Reken met je eigen cijfers.</strong> Je teruglevering per jaar staat op je jaarafrekening of in de app van je leverancier.</li>
<li><strong>Vergelijk het totaal</strong>, niet alleen de prijs per kWh. Een lage stroomprijs met hoge terugleverkosten kan duurder uitvallen.</li>
<li><strong>Check de looptijd.</strong> Een vast contract dat tot ver na 2027 loopt, heeft vaak voorwaarden voor teruglevering die nu al vastliggen.</li></ol>
<h2>Zo gebruik je meer zonnestroom zelf</h2>
<ul><li>Zet de wasmachine, droger en vaatwasser op een timer rond het middaguur.</li>
<li>Laat een elektrische boiler of warmtepompboiler overdag opwarmen. Lees wat een <a href="/blog/zonneboiler-kosten/">zonneboiler kost</a> als alternatief.</li>
<li>Laad je elektrische auto overdag als je thuis bent of thuiswerkt.</li>
<li>Denk je aan een thuisbatterij? Op ThuisaccuMatch lees je <a href="https://thuisaccumatch.nl/blog/thuisbatterij-dynamisch-contract/">welke thuisbatterij werkt met een dynamisch contract</a>.</li></ul>
<p>Meer over de opbrengst lees je in <a href="/zonnepanelen-na-2027/">zonnepanelen na 2027</a> en <a href="/blog/zonnepanelen-kosten-2026/">wat zonnepanelen kosten in 2026</a>. Reken je eigen situatie door met de <a href="/terugverdientijd-berekenen/">terugverdientijd-calculator</a>.</p>
<h2>Bronnen</h2>
<ul class="src"><li><a href="https://www.rijksoverheid.nl/themas/klimaat-milieu-en-natuur/energie-thuis/salderingsregeling" rel="noopener">Rijksoverheid – Salderingsregeling stopt in 2027</a></li>
<li><a href="https://www.milieucentraal.nl/energie-besparen/zonnepanelen/kosten-en-opbrengst-zonnepanelen/" rel="noopener">Milieu Centraal – Kosten en opbrengst zonnepanelen</a></li>
<li><a href="https://www.acm.nl/nl/publicaties/energiemonitor-acm-leveranciers-moeten-klanten-goed-informeren-over-belangrijke-veranderingen-2027" rel="noopener">ACM – Veranderingen in 2027</a></li></ul>`,
};
