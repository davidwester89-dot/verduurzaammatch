import { ESSENT_ISOLATIE_URL, PTAG, NOOT_HTML } from '../../src/lib/partnerlinks.js';

// Partnerblog Essent Isolatie (9-12-2026). Geen deeplink mogelijk: de Essent Isolatie-campagne landt op essent.nl/isolatie.
const knop = (tekst, pos) => `<p class="out"><a class="btn" href="${ESSENT_ISOLATIE_URL.replace(/&/g, '&amp;')}" rel="sponsored nofollow noopener" target="_blank" data-vendor="essent_isolatie" data-pos="${pos}" data-cta="outbound">${tekst} →</a></p>`;
const kaart = `<div class="ekaarten"><div class="ekaart"><p class="ekaart-naam"><strong>Essent Isolatie</strong>${PTAG}</p><p class="ekaart-usp">Spouwmuur, dak en vloer laten isoleren, met advies aan huis en een vaste offerte.</p><a class="btn" href="${ESSENT_ISOLATIE_URL.replace(/&/g, '&amp;')}" rel="sponsored nofollow noopener" target="_blank" data-vendor="essent_isolatie" data-pos="blog_essent_kaart" data-cta="outbound">Bekijk spouwmuurisolatie bij Essent</a></div></div>${NOOT_HTML}`;

export default {
  slug: 'spouwmuurisolatie-essent',
  title: 'Spouwmuurisolatie via Essent: zo werkt het en wat het kost',
  description: 'Spouwmuurisolatie laten doen via Essent? Hoe het adviesgesprek en de offerte werken, wat het kost per woningtype en welke subsidie je krijgt.',
  date: '2026-12-09',
  checked: '2026-12-09',
  updated: '2026-12-09',
  image: 'spouwmuurisolatie-kosten',
  alt: 'Doorsnede van een spouwmuur die wordt gevuld met isolatiemateriaal',
  faq: [
    ['Wat kost spouwmuurisolatie via Essent?', 'Essent noemt gemiddeld € 800 voor een tussenwoning en € 2.700 voor een vrijstaande woning. Je krijgt een vaste prijs in de offerte na het adviesgesprek.'],
    ['Hoe lang duurt spouwmuurisolatie?', 'Meestal is het werk in één dag klaar.'],
    ['Hoeveel bespaar ik met spouwmuurisolatie?', 'Gemiddeld € 240 per jaar bij een tussenwoning en € 800 bij een vrijstaande woning, gerekend met een gasprijs van € 1,37 per m³.'],
    ['Moet ik klant zijn bij Essent?', 'Nee. Isolatie via Essent kan ook als je geen energieklant bent; je hoeft niet over te stappen.'],
    ['Krijg ik subsidie op spouwmuurisolatie?', 'Ja, de ISDE: € 5,25 per m² bij één maatregel en het dubbele als je binnen 24 maanden een tweede maatregel laat doen. Je vraagt het aan nadat het werk klaar is.'],
  ],
  body: `<p>Wil je je spouwmuur laten isoleren, dan kun je dat ook via Essent regelen. Een adviseur komt langs, je krijgt een offerte en een servicepartner doet het werk, vaak in één dag. Hier lees je hoe dat gaat, wat het kost en waar je op let.</p>
<p><strong>Kort gezegd:</strong> spouwmuurisolatie kost gemiddeld € 800 (tussenwoning) tot € 2.700 (vrijstaand) en je bespaart € 240 tot € 800 per jaar. Met ISDE-subsidie heb je het vaak binnen drie tot vier jaar terugverdiend.</p>
${knop('Vraag een adviesgesprek aan bij Essent', 'blog_essent_top')}
<h2>Heeft jouw huis een spouwmuur?</h2>
<p>De meeste huizen die tussen 1925 en 1975 zijn gebouwd, hebben een spouwmuur: een binnen- en buitenmuur met een open ruimte ertussen. In huizen van voor 1970 is die ruimte vaak nog leeg. Daar valt veel te besparen. Je ziet het vaak aan de dikte van de muur bij een raam of deur: meer dan 25 cm wijst op een spouw. Heeft je huis geen spouw, lees dan <a href="/blog/gevelisolatie-kosten/">gevelisolatie kosten</a>.</p>
<h2>Hoe werkt het bij Essent?</h2>
<ol class="steps"><li><strong>Adviesgesprek:</strong> je vraagt online een gesprek aan. Een adviseur komt langs en kijkt of je muur geschikt is.</li>
<li><strong>Offerte:</strong> je krijgt een offerte met de prijs en het materiaal, zoals glaswolvlokken of EPS-parels.</li>
<li><strong>Uitvoering:</strong> een servicepartner boort kleine gaatjes in de voegen, blaast de spouw vol en werkt de gaatjes weg. Meestal is het in één dag klaar.</li></ol>
<p>Meld vochtplekken in huis al bij het adviesgesprek. En vraag of er vooraf een eDNA-test op vleermuizen nodig is; dat moet sinds 2025 vóór je de spouw laat vullen. Hoe dat werkt, staat in <a href="/spouwmuurisolatie-kosten/">spouwmuurisolatie kosten</a>.</p>
<h2>Wat kost spouwmuurisolatie?</h2>
<p>Essent noemt deze gemiddelde kosten en besparingen per jaar:</p>
<div class="tbl"><table><thead><tr><th scope="col">Woning</th><th scope="col">Gemiddelde kosten</th><th scope="col">Besparing per jaar</th></tr></thead><tbody>
<tr><th scope="row">Tussenwoning</th><td>€ 800</td><td>€ 240</td></tr>
<tr><th scope="row">Hoekwoning</th><td>€ 1.800</td><td>€ 575</td></tr>
<tr><th scope="row">2-onder-1-kap</th><td>€ 1.900</td><td>€ 575</td></tr>
<tr><th scope="row">Vrijstaand</th><td>€ 2.700</td><td>€ 800</td></tr>
</tbody></table></div>
<p>Je verdient spouwmuurisolatie dus vaak in drie tot vier jaar terug, met subsidie nog sneller. Wat je precies betaalt, hangt af van de grootte van je gevel en het materiaal. Meer over de prijs per m² en de terugverdientijd lees je in <a href="/spouwmuurisolatie-kosten/">spouwmuurisolatie kosten</a>.</p>
${kaart}
<h2>Subsidie</h2>
<p>Voor spouwmuurisolatie kun je ISDE-subsidie krijgen: € 5,25 per m². Doe je binnen 24 maanden een tweede isolatiemaatregel, of combineer je het met een warmtepomp of zonneboiler, dan verdubbelt het bedrag. Hoe dat werkt, lees je in <a href="/subsidie-isde/">ISDE-subsidie</a> en <a href="/blog/isde-isolatie-aanvragen/">ISDE aanvragen voor isolatie</a>. Laat de meldcode, het aantal m² en de isolatiewaarde op de factuur zetten.</p>
<h2>Essent of offertes vergelijken?</h2>
<p>Via Essent heb je één aanspreekpunt en een bekende naam. Wil je meer prijzen naast elkaar zien, vraag dan ook offertes van andere bedrijven aan. Hoe je dat slim doet, lees je in <a href="/blog/isolatie-offertes-vergelijken/">isolatie-offertes vergelijken</a>. Let bij elke offerte op het materiaal, de garantie en of vooraf een inspectie met camera wordt gedaan.</p>
<p>Wil je daarna een warmtepomp? Een geïsoleerde spouwmuur helpt daarbij. Op WarmtepompenMatch lees je <a href="https://warmtepompenmatch.nl/is-mijn-huis-geschikt-voor-een-warmtepomp/">of je huis geschikt is voor een warmtepomp</a>.</p>
${knop('Vraag een adviesgesprek aan bij Essent', 'blog_essent_eind')}`,
};
