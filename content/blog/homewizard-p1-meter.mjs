import { HOMEWIZARD_URL, PTAG, NOOT_HTML } from '../../src/lib/partnerlinks.js';

// Partnerblog HomeWizard P1 Meter (10-12-2026). Daisycon-deeplink (zelfde campagne/li als HOMEWIZARD_URL) naar homewizard.com/nl/p1-meter/, getest 10-12.
// Bewust hier en niet in src/lib/partnerlinks.js: dat bestand gaat client-side mee naar de match (L7).
const HOMEWIZARD_P1_URL = 'https://partner.homewizard.com/c/?si=18407&li=1795784&wi=438420&ws=&dl=nl%2Fp1-meter%2F';
const a = (u) => u.replace(/&/g, '&amp;');
const knop = (tekst, pos, url = HOMEWIZARD_P1_URL) => `<p class="out"><a class="btn" href="${a(url)}" rel="sponsored nofollow noopener" target="_blank" data-vendor="homewizard" data-pos="${pos}" data-cta="outbound">${tekst} →</a></p>`;
const kaart = `<div class="ekaarten"><div class="ekaart"><p class="ekaart-naam"><strong>HomeWizard P1 Meter</strong>${PTAG}</p><p class="ekaart-usp">Zie live je stroom, gas en teruglevering in de app. Eenmalig € 24,95, geen abonnement nodig.</p><a class="btn" href="${a(HOMEWIZARD_P1_URL)}" rel="sponsored nofollow noopener" target="_blank" data-vendor="homewizard" data-pos="blog_p1_kaart" data-cta="outbound">Bestel de HomeWizard P1 Meter</a></div></div>${NOOT_HTML}`;

export default {
  slug: 'homewizard-p1-meter',
  title: 'HomeWizard P1 Meter: wat levert inzicht in je verbruik op?',
  description: 'Wat doet de HomeWizard P1 Meter, wat kost hij en wat heb je eraan? Live verbruik en teruglevering zien, sluipverbruik vinden en slimmer verduurzamen.',
  date: '2026-12-10',
  checked: '2026-12-10',
  updated: '2026-12-10',
  image: 'zonnepanelen-na-2027',
  alt: 'Zonnepanelen op een schuin dak met de zon erboven',
  faq: [
    ['Wat kost de HomeWizard P1 Meter?', '€ 24,95, eenmalig. De app is gratis en je hebt geen abonnement nodig. Wie meer wil, zoals een langere meetgeschiedenis, kan Energy+ nemen voor € 0,99 per maand.'],
    ['Werkt de P1 Meter met mijn slimme meter?', 'Met vrijwel alle slimme meters in Nederland die een P1-poort hebben.'],
    ['Heb ik een installateur nodig?', 'Nee. Je steekt de meter in de P1-poort en koppelt hem via wifi aan de app.'],
    ['Bespaar ik geld met een P1 Meter?', 'Niet vanzelf. Je ziet wel waar je stroom en gas heen gaan, zodat je sluipverbruik vindt en je zonnestroom beter gebruikt.'],
  ],
  body: `<p>Wie wil verduurzamen, moet eerst weten waar de stroom en het gas heen gaan. De HomeWizard P1 Meter laat dat live zien in een app. Hier lees je wat hij doet, wat hij kost en wat je met dat inzicht kunt besparen.</p>
<p><strong>Kort gezegd:</strong> de P1 Meter kost € 24,95, eenmalig. Je steekt hem zelf in je slimme meter en ziet daarna per seconde je stroomverbruik, je teruglevering en je gasverbruik.</p>
${knop('Bekijk de HomeWizard P1 Meter', 'blog_p1_top')}
<h2>Wat is een P1 Meter?</h2>
<p>Je slimme meter heeft een poort met de naam P1. De HomeWizard P1 Meter is een klein blokje dat je in die poort steekt. Hij leest elke seconde je stroomverbruik en teruglevering uit, en ook je gasverbruik. Via wifi stuurt hij dat naar de app op je telefoon.</p>
<p>Aansluiten duurt een paar minuten en je hebt geen installateur nodig. De meter werkt met vrijwel alle slimme meters in Nederland. Bij nieuwere slimme meters krijgt hij zijn stroom uit de meter zelf; bij oudere meters gebruik je een USB-voeding.</p>
<h2>Wat kost hij?</h2>
<p>De P1 Meter kost € 24,95. De app is gratis en je ziet daarin twaalf maanden geschiedenis. Een abonnement is niet nodig. Wil je meer, zoals een langere geschiedenis en meldingen bij opvallend verbruik, dan kun je Energy+ nemen voor € 0,99 per maand.</p>
${kaart}
<h2>Wat heb je aan het inzicht?</h2>
<ul>
<li><strong>Sluipverbruik vinden.</strong> Kijk 's nachts wat je huis verbruikt. Alles boven een paar honderd watt is de moeite waard om uit te zoeken: een oude vriezer, een pomp of apparaten op stand-by.</li>
<li><strong>Zonnepanelen beter benutten.</strong> Je ziet wanneer je teruglevert. Zet de wasmachine of vaatwasser dan aan in plaats van 's avonds. Dat wordt belangrijker nu het salderen stopt. Lees meer in <a href="/zonnepanelen-na-2027/">zonnepanelen na 2027</a>.</li>
<li><strong>Effect van isolatie zien.</strong> Vergelijk je gasverbruik per dag voor en na het isoleren.</li>
<li><strong>De juiste maat kiezen.</strong> Overweeg je een thuisbatterij of warmtepomp, dan weet je je echte verbruik per uur in plaats van een schatting.</li>
</ul>
<h2>Eerst meten, dan verduurzamen</h2>
<p>Een P1 Meter bespaart zelf niets. Het inzicht helpt je wel om de juiste keuzes te maken, en in de goede volgorde. Waar je het beste begint, lees je in <a href="/blog/huis-verduurzamen-waar-beginnen/">huis verduurzamen: waar begin je?</a> Wat panelen kosten en opleveren, staat in <a href="/blog/zonnepanelen-kosten-2026/">zonnepanelen kosten 2027</a>.</p>
<h2>Samen met een thuisbatterij</h2>
<p>De P1 Meter is ook nodig voor de Plug-In Battery van HomeWizard. Die thuisbatterij met stekker slaat je zonnestroom op voor de avond. Welke maat bij je past, lees je op ThuisaccuMatch: <a href="https://thuisaccumatch.nl/blog/thuisbatterij-5-kwh/" rel="noopener">thuisbatterij 5 kWh</a>.</p>
${knop('Bekijk de HomeWizard Plug-In Battery', 'blog_p1_batterij', HOMEWIZARD_URL)}
${knop('Bekijk de HomeWizard P1 Meter', 'blog_p1_eind')}`,
};
