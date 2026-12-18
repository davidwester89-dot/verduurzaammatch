import { ENERGIEDIRECT_URL, PTAG, NOOT_HTML } from '../../src/lib/partnerlinks.js';

// Partnerblog energiedirect zonnepanelen (18-12-2026). Daisycon-deeplink naar energiedirect.nl/zonnepanelen, getest 18-12.
const a = (u) => u.replace(/&/g, '&amp;');
const knop = (tekst, pos) => `<p class="out"><a class="btn" href="${a(ENERGIEDIRECT_URL)}" rel="sponsored nofollow noopener" target="_blank" data-vendor="energiedirect" data-pos="${pos}" data-cta="outbound">${tekst} →</a></p>`;
const kaart = `<div class="ekaarten"><div class="ekaart"><p class="ekaart-naam"><strong>energiedirect zonnepanelen</strong>${PTAG}</p><p class="ekaart-usp">Twee soorten panelen, installatie in één dag en 12 maanden gratis monitoring.</p><a class="btn" href="${a(ENERGIEDIRECT_URL)}" rel="sponsored nofollow noopener" target="_blank" data-vendor="energiedirect" data-pos="blog_energiedirect_kaart" data-cta="outbound">Bekijk de zonnepanelen van energiedirect</a></div></div>${NOOT_HTML}`;

export default {
  slug: 'zonnepanelen-energiedirect',
  title: 'Zonnepanelen via energiedirect: ZonGoed of ZonBeter?',
  description: 'Zonnepanelen kopen via energiedirect: het verschil tussen ZonGoed en ZonBeter, garantie, installatie in één dag en waar je op let na 2027.',
  date: '2026-12-18',
  checked: '2026-12-18',
  updated: '2026-12-18',
  image: 'zonnepanelen-na-2027',
  alt: 'Zonnepanelen op een schuin dak met de zon erboven',
  faq: [
    ['Hoe snel worden de panelen geplaatst?', 'Binnen 3 werkdagen krijg je een offerte. Ben je akkoord, dan belt EnergieWonen binnen 10 werkdagen voor een afspraak. De panelen worden in één dag geleverd en geïnstalleerd.'],
    ['Hoeveel garantie krijg ik?', '15 of 25 jaar op de panelen, afhankelijk van het paneel, plus garantie op het rendement.'],
    ['Wat is de Dakcheck?', 'Een korte check op de site van energiedirect. Je vult je adres en verbruik in en ziet binnen een minuut hoeveel je per jaar kunt besparen.'],
    ['Moet ik klant zijn bij energiedirect?', 'Nee. Ben je wel klant, dan krijg je € 250 korting op de panelen.'],
    ['Lonen zonnepanelen na het einde van salderen?', 'Ja, vooral als je een groot deel van de stroom zelf gebruikt.'],
  ],
  body: `<p>Je kunt zonnepanelen kopen bij een installateur, maar ook via je energieleverancier. Energiedirect verkoopt twee soorten panelen en laat ze in één dag plaatsen. Hier lees je hoe dat werkt, wat het verschil is tussen de twee panelen en waar je op let.</p>
<p><strong>Kort gezegd:</strong> energiedirect heeft twee panelen, ZonGoed en ZonBeter, met 15 of 25 jaar garantie. Zonspecialist EnergieWonen plaatst ze in één dag en de eerste 12 maanden is monitoring gratis. Ben je klant, dan krijg je € 250 korting. De prijs zie je pas in de offerte.</p>
${knop('Doe de Dakcheck van energiedirect', 'blog_energiedirect_top')}
<h2>Hoe werkt het?</h2>
<ol class="steps">
<li><strong>Dakcheck:</strong> je vult je adres en je stroomverbruik in. Binnen een minuut zie je hoeveel je per jaar kunt besparen.</li>
<li><strong>Offerte:</strong> je vraagt een gratis offerte aan. Die krijg je binnen 3 werkdagen van EnergieWonen, de zonspecialist waar energiedirect mee samenwerkt.</li>
<li><strong>Afspraak:</strong> ben je akkoord, dan belt EnergieWonen binnen 10 werkdagen om een datum te plannen.</li>
<li><strong>Installatie:</strong> de panelen worden in één dag geleverd en op je dak gezet.</li>
<li><strong>Monitoring:</strong> de eerste 12 maanden houdt het Serviceplan gratis in de gaten of je panelen goed werken. De opbrengst volg je in de app of op je computer.</li>
</ol>
<h2>ZonGoed of ZonBeter?</h2>
<p>Energiedirect heeft twee panelen. Het verschil zit vooral in de garantie: 15 of 25 jaar, afhankelijk van het paneel. Op beide krijg je ook garantie op het rendement. Wil je zo lang mogelijk zeker zijn, kies dan het paneel met de langste garantie. Wil je de laagste prijs, dan is het andere paneel genoeg. Na de Dakcheck zie je welk paneel het best bij je dak en verbruik past.</p>
${kaart}
<h2>Wat kosten zonnepanelen?</h2>
<p>Energiedirect geeft de prijs in de offerte. Sinds 2023 betaal je geen btw op zonnepanelen. Energiedirect rekent zelf met een gemiddelde terugverdientijd van 16 jaar, uitgaande van 30% eigen verbruik. Om de offerte te beoordelen, helpt het om de gemiddelde prijzen te kennen. Die lees je in <a href="/blog/zonnepanelen-kosten-2026/">zonnepanelen kosten 2026</a>. Vraag gerust ook een offerte bij een lokale installateur, zodat je kunt vergelijken.</p>
<h2>Lonen zonnepanelen nog na 2027?</h2>
<p>Vanaf 2027 stopt het salderen. Stroom die je teruglevert, levert dan minder op. Zonnepanelen lonen nog steeds, maar vooral als je de stroom zelf gebruikt. Hoe dat uitpakt, lees je in <a href="/zonnepanelen-na-2027/">zonnepanelen na 2027</a>. Wanneer je teruglevert, zie je live met een <a href="/blog/homewizard-p1-meter/">HomeWizard P1 Meter</a>. Met een thuisbatterij gebruik je meer van je eigen stroom. Of dat loont, lees je op ThuisaccuMatch: <a href="https://thuisaccumatch.nl/blog/thuisbatterij-rendabel-2027/" rel="noopener">is een thuisbatterij rendabel in 2027?</a></p>
<h2>Moet je klant zijn?</h2>
<p>Nee, panelen kopen staat los van je energiecontract. Ben je wel klant bij energiedirect, dan krijg je € 250 korting bovenop de prijs in de offerte. Vergelijk dan ook even het terugleveren in je contract, want daar zit na 2027 het verschil.</p>
${knop('Doe de Dakcheck van energiedirect', 'blog_energiedirect_eind')}`,
};
