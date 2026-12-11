import { HUISASSIST_ISOLATIE, PTAG, NOOT_HTML } from '../../src/lib/partnerlinks.js';

// Partnerblog Huisassist isolatie (11-12-2026). Daisycon-deeplink naar huisassist.nl/isolatie/vergelijk/, getest 11-12.
const a = (u) => u.replace(/&/g, '&amp;');
const knop = (tekst, pos) => `<p class="out"><a class="btn" href="${a(HUISASSIST_ISOLATIE)}" rel="sponsored nofollow noopener" target="_blank" data-vendor="huisassist" data-pos="${pos}" data-cta="outbound">${tekst} →</a></p>`;
export const HUISASSIST_KAART = (pos) => `<div class="ekaarten"><div class="ekaart"><p class="ekaart-naam"><strong>Huisassist</strong>${PTAG}</p><p class="ekaart-usp">Gratis isolatie-offertes van bedrijven in jouw regio, in één overzicht.</p><a class="btn" href="${a(HUISASSIST_ISOLATIE)}" rel="sponsored nofollow noopener" target="_blank" data-vendor="huisassist" data-pos="${pos}" data-cta="outbound">Vergelijk isolatie-offertes via Huisassist</a></div></div>${NOOT_HTML}`;

export default {
  slug: 'huisassist-isolatie-offertes',
  title: 'Huisassist: isolatie-offertes aanvragen, zo werkt het',
  description: 'Isolatie-offertes aanvragen via Huisassist: hoe het werkt, wat het kost, welke bedrijven je krijgt en waar je op let bij het vergelijken.',
  date: '2026-12-11',
  checked: '2026-12-11',
  updated: '2026-12-11',
  image: 'spouwmuurisolatie-kosten',
  alt: 'Doorsnede van een spouwmuur die wordt gevuld met isolatiemateriaal',
  faq: [
    ['Is Huisassist gratis?', 'Ja. Offertes aanvragen is gratis en vrijblijvend.'],
    ['Ben ik ergens aan gebonden?', 'Nee. Pas als je zelf een offerte tekent, ga je een opdracht aan.'],
    ['Welke isolatie kan ik via Huisassist aanvragen?', 'Dak, muur, vloer en kruipruimte.'],
    ['Hoe snel krijg ik offertes?', 'Dat verschilt per regio. Het bedrijf dat je kiest, neemt contact met je op voor een bezoek.'],
  ],
  body: `<p>Huisassist is een gratis dienst waarmee je offertes voor isolatie aanvraagt bij meerdere bedrijven tegelijk. Je vult één keer je gegevens in en krijgt een overzicht om te vergelijken. Hier lees je hoe het werkt en waar je op let.</p>
<p><strong>Kort gezegd:</strong> je vult in twee minuten je adres, woningtype en wat je wilt isoleren in. Huisassist zoekt ISDE-erkende isolatiebedrijven bij je in de buurt en je vergelijkt hun offertes in één overzicht. Het aanvragen is gratis en vrijblijvend.</p>
${knop('Vraag gratis isolatie-offertes aan via Huisassist', 'blog_huisassist_top')}
<h2>Hoe werkt Huisassist?</h2>
<ol class="steps">
<li><strong>Gegevens invullen:</strong> je postcode, huisnummer, woningtype en wat je wilt isoleren: dak, muur, vloer of kruipruimte. Dat duurt een paar minuten.</li>
<li><strong>Opties zoeken:</strong> Huisassist zoekt isolatiebedrijven bij jou in de buurt die passen bij je woning.</li>
<li><strong>Offertes vergelijken:</strong> je ziet prijs, kwaliteit en beschikbaarheid in één overzicht.</li>
<li><strong>Kiezen:</strong> je kiest zelf een bedrijf. Dat neemt contact op en komt langs om je huis te bekijken.</li>
</ol>
<h2>Wat kost het?</h2>
<p>Het aanvragen is gratis en vrijblijvend. Je zit nergens aan vast tot je zelf een offerte tekent. Huisassist wordt betaald door de aangesloten bedrijven.</p>
${HUISASSIST_KAART('blog_huisassist_kaart')}
<h2>Wat kost isoleren zelf?</h2>
<p>Dat verschilt per maatregel en per huis. Om een offerte te kunnen beoordelen, helpt het om de gemiddelde prijzen te kennen:</p>
<ul>
<li><a href="/spouwmuurisolatie-kosten/">spouwmuurisolatie kosten</a></li>
<li><a href="/dakisolatie-kosten/">dakisolatie kosten</a></li>
<li><a href="/vloerisolatie-kosten/">vloerisolatie kosten</a></li>
</ul>
<h2>Waar let je op bij de offertes?</h2>
<ul>
<li><strong>Rd-waarde:</strong> hoe goed de isolatie isoleert. Voor ISDE-subsidie moet die hoog genoeg zijn.</li>
<li><strong>Aantal m²:</strong> klopt dat met je huis? Een te ruime schatting maakt de offerte duurder.</li>
<li><strong>Materiaal en garantie:</strong> welk materiaal en hoeveel jaar garantie.</li>
<li><strong>Inspectie vooraf:</strong> wordt de spouw of kruipruimte eerst bekeken?</li>
</ul>
<p>Uitgebreide tips staan in <a href="/blog/isolatie-offertes-vergelijken/">isolatie-offertes vergelijken</a>.</p>
<h2>Subsidie niet vergeten</h2>
<p>Met de ISDE krijg je subsidie op isolatie. Doe je binnen 24 maanden twee maatregelen, dan verdubbelt het bedrag. Let op: je vraagt het aan na het werk, maar sommige voorwaarden gelden al vooraf. Lees <a href="/blog/isde-isolatie-aanvragen/">ISDE aanvragen voor isolatie</a>.</p>
<h2>Ook een warmtepomp?</h2>
<p>Combineer je isolatie binnen 24 maanden met een warmtepomp, dan verdubbelt de ISDE voor de isolatie ook. Huisassist werkt ook voor warmtepompoffertes; hoe dat gaat, lees je op WarmtepompenMatch: <a href="https://warmtepompenmatch.nl/blog/huisassist-warmtepomp-offertes/" rel="noopener">warmtepompoffertes via Huisassist</a>.</p>
${knop('Vraag gratis isolatie-offertes aan', 'blog_huisassist_eind')}`,
};
