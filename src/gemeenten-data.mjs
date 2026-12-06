// Lokale regelingen voor isolatie en warmtepomp per gemeente. Alleen wat op de bron van de gemeente (of lokaleregelgeving.overheid.nl /
// Gemeenteblad) staat; peildatum = gecontroleerd. Geen eigen regeling gevonden: lening/warmtepomp = null, de pagina zegt dat eerlijk.
// Bedragen in tekst met "€ " (stijlregel). Onderzoeksnotities: project-files subsidie-gemeenten/onderzoek.md.
// aanvragen: 'vooraf' (vóór de werkzaamheden), 'achteraf' (na de werkzaamheden) of 'beide'.

const LR = (id) => `https://lokaleregelgeving.overheid.nl/${id}`;
const GMB = (id) => `https://zoek.officielebekendmakingen.nl/${id}.pdf`;

export const GEMEENTEN = [
  {
    slug: 'amsterdam', naam: 'Amsterdam', provincie: 'Noord-Holland', checked: '2026-12-06', batch: 1,
    kort: 'Tot € 2.500 voor isolatie en € 2.500 voor een hybride warmtepomp',
    isolatie: [{
      naam: 'Extra Isolatiesubsidie Amsterdam', max: 2500,
      bedrag: 'Maximaal € 2.500 per woning, plus maximaal € 250 als het isolatiemateriaal voor minstens 70% biobased is.',
      voor: ['Eigenaar-bewoners van een eengezinswoning in Amsterdam, en VvE’s met minstens één eigenaar-bewoner.', 'WOZ-waarde tot € 666.000 (peiljaar 2024).', 'Een energieadvies of energielabelrapport hoort bij de aanvraag.'],
      aanvragen: 'vooraf', tot: '30 juni 2028',
      url: LR('CVDR641449'), link: 'Subsidieregeling duurzame Amsterdamse gebouwen (hoofdstuk 7)',
    }],
    warmtepomp: [{
      naam: 'Subsidie hybride warmtepomp Amsterdam', max: 2500,
      bedrag: '€ 2.500 per eengezinswoning.',
      voor: ['Eigenaar-bewoners van een eengezinswoning met een WOZ-waarde tot € 666.000 (peiljaar 2024).', 'De hybride warmtepomp staat op de meldcodelijst van RVO.', 'De offerte is bij de aanvraag niet ouder dan twee maanden.'],
      aanvragen: 'vooraf', tot: '31 december 2027',
      url: LR('CVDR641449'), link: 'Subsidieregeling duurzame Amsterdamse gebouwen (hoofdstuk 4)',
    }],
    lening: null,
    voorbeeld: '<p>Je laat 40 m² dak isoleren in een eengezinswoning en plaatst daarna een hybride warmtepomp. Voor het dak krijg je tot € 2.500 van de gemeente en 40 × € 16,25 = € 650 ISDE. Doe je de warmtepomp binnen 24 maanden, dan verdubbelt de ISDE voor het dak naar € 1.300. Voor de hybride warmtepomp komt er € 2.500 van de gemeente bij, plus de ISDE voor de warmtepomp zelf.</p>',
    tip: 'Amsterdam is een van de weinige grote gemeenten met een eigen bedrag voor een hybride warmtepomp. Let op de volgorde: die subsidie vraag je aan vóór je de warmtepomp laat plaatsen, de ISDE pas erna.',
    faq: [
      ['Hoeveel isolatiesubsidie geeft Amsterdam?', 'Met de Extra Isolatiesubsidie maximaal € 2.500 per woning, plus maximaal € 250 bij biobased isolatiemateriaal. De WOZ-waarde mag maximaal € 666.000 zijn.'],
      ['Is er in Amsterdam subsidie voor een warmtepomp?', 'Ja, voor een hybride warmtepomp: € 2.500 per eengezinswoning, aan te vragen tot en met 31 december 2027 en vóór de installatie. Daarnaast krijg je de ISDE van het Rijk.'],
    ],
  },
  {
    slug: 'rotterdam', naam: 'Rotterdam', provincie: 'Zuid-Holland', checked: '2026-12-06', batch: 1,
    kort: 'Tot € 2.000 per woning voor isolatie',
    isolatie: [{
      naam: 'Isolatiesubsidie voor eigenaar-bewoners van grondgebonden woningen', max: 2000,
      bedrag: 'Een vast bedrag per m²: dak € 35, gevel € 50, vloer € 25, spouwmuur € 25, bodem € 10, zoldervloer € 15, hr++-glas € 100 en triple glas € 200. Maximaal € 2.000 per woning, met € 200 bonus als je in één aanvraag twee verschillende maatregelen aanvraagt.',
      voor: ['Eigenaar-bewoners van een woning in Rotterdam die niet in een VvE valt.', 'Woning gebouwd vóór 1993, met minstens twee slecht geïsoleerde bouwdelen.', 'De WOZ-waarde valt onder de grens uit de regeling.'],
      aanvragen: 'beide', tot: '30 september 2027',
      url: LR('CVDR716641'), link: 'Subsidieregeling isolatie voor eigenaar-bewoners',
    }, {
      naam: 'Rotterdamse isolatiesubsidie voor VvE’s', max: 2000,
      bedrag: 'Maximaal € 1.000 per maatregel en € 2.000 per woning; bij glas of kozijnpanelen maximaal € 3.000 per woning.',
      voor: ['De VvE vraagt aan, met minstens één eigenaar-bewoner.', 'Gebouw van vóór 1993.'],
      aanvragen: 'vooraf', tot: '31 maart 2028',
      url: LR('CVDR742138'), link: 'Subsidieregeling isolatie voor VvE’s',
    }],
    warmtepomp: [],
    lening: {
      naam: 'Energietransitielening Rotterdam',
      tekst: 'Consumptief € 2.500 tot € 25.000 in maximaal 15 jaar, of hypothecair tot € 65.000 in maximaal 30 jaar. Ook voor 57-plussers een verzilverlening. De rente wordt bij toewijzing bepaald. Je komt alleen in aanmerking als het Warmtefonds je geen Energiebespaarlening kan geven. Isolatie en een warmtepomp vallen er allebei onder. De lening loopt via SVn.',
      url: LR('CVDR656265'), link: 'Nadere regels energietransitieleningen Rotterdam',
    },
    voorbeeld: '<p>Je laat 40 m² dak isoleren. De gemeente geeft 40 × € 35 = € 1.400 en de ISDE 40 × € 16,25 = € 650. Samen € 2.050. Laat je in dezelfde aanvraag ook de vloer isoleren, dan telt de gemeente die mee tot het maximum van € 2.000, plus € 200 bonus voor twee maatregelen.</p>',
    tip: 'In Rotterdam mag je de isolatiesubsidie ook achteraf aanvragen, tot 24 maanden na de installatie, als het werk na 1 januari 2024 is gedaan. Woon je in een appartement met een VvE, dan loopt het via de aparte VvE-regeling.',
    faq: [
      ['Hoeveel isolatiesubsidie geeft Rotterdam per m²?', 'Dak € 35, gevel € 50, vloer € 25, spouwmuur € 25 en hr++-glas € 100 per m², met een maximum van € 2.000 per woning en € 200 bonus bij twee maatregelen in één aanvraag.'],
      ['Is er in Rotterdam subsidie voor een warmtepomp?', 'Geen eigen subsidie: de isolatieregeling sluit warmtepompen uit. Een warmtepomp kun je wel financieren met de energietransitielening van de gemeente, en je krijgt de ISDE van het Rijk.'],
    ],
  },
  {
    slug: 'den-haag', naam: 'Den Haag', provincie: 'Zuid-Holland', checked: '2026-12-06', batch: 1,
    kort: 'Tot € 1.000 voor isolatie (tot eind 2026), meer in aangewezen wijken',
    isolatie: [{
      naam: 'Subsidie voor woningisolatie (overige wijken)', max: 1000,
      bedrag: 'Maximaal € 1.000 per woning voor de eerste 1.000 aanvragers. Met een Ooievaarspas of als je eerder energietoeslag kreeg, kan er tot € 3.500 bij.',
      voor: ['Eigenaar-bewoners van een koopwoning, en VvE’s en wooncoöperaties.', 'Energielabel D tot en met G, of een woning van vóór 1992 zonder label met minstens twee slecht geïsoleerde bouwdelen.', 'WOZ-waarde onder € 491.000 (peildatum 1 januari 2024).'],
      aanvragen: 'vooraf', tot: '31 december 2026 (of eerder als het budget op is)',
      url: 'https://www.denhaag.nl/nl/subsidies/subsidie-voor-woningisolatie-aanvragen/', link: 'Subsidie voor woningisolatie aanvragen',
    }, {
      naam: 'Subsidie voor isoleren en verbeteren van je woning (aangewezen wijken)', max: 2300,
      bedrag: 'Maximaal € 2.300 per woning voor isolatie, plus € 3.500 met een Ooievaarspas of energietoeslag. In Noordpolderbuurt en Laakkwartier-Oost tot € 12.500, in Moerwijk-Noord tot € 14.000.',
      voor: ['Eigenaar-bewoners in een aangewezen wijk, woning van vóór 1992 met label D tot en met G.', 'WOZ-waarde onder € 491.000.'],
      aanvragen: 'vooraf', tot: '31 december 2027',
      url: 'https://www.denhaag.nl/nl/subsidies/subsidie-voor-isoleren-en-verbeteren-van-uw-woning/', link: 'Subsidie voor isoleren en verbeteren van uw woning',
    }],
    warmtepomp: [],
    lening: null,
    voorbeeld: '<p>Je laat 50 m² vloer isoleren. De ISDE is 50 × € 5,50 = € 275. Ben je een van de eerste 1.000 aanvragers in de overige wijken, dan komt daar tot € 1.000 van de gemeente bij. De gemeente betaalt 80% vooraf en de laatste 20% na de factuur.</p>',
    tip: 'De regeling voor de overige wijken stopt op 31 december 2026. Op 5 november 2026 was er nog € 664.380 budget. Wil je er gebruik van maken, vraag dan nog dit jaar aan, met een offerte van maximaal 3 maanden oud.',
    faq: [
      ['Hoeveel isolatiesubsidie geeft Den Haag?', 'In de meeste wijken maximaal € 1.000 per woning, aan te vragen tot en met 31 december 2026. In aangewezen wijken maximaal € 2.300, en met een Ooievaarspas tot € 3.500 extra.'],
      ['Is er in Den Haag subsidie voor een warmtepomp?', 'Op de subsidiepagina’s van de gemeente staat geen eigen warmtepompsubsidie. Je krijgt wel de ISDE van het Rijk.'],
    ],
  },
  {
    slug: 'utrecht', naam: 'Utrecht', provincie: 'Utrecht', checked: '2026-12-06', batch: 1,
    kort: '€ 750 per isolatiemaatregel, tot € 1.500 voor twee',
    isolatie: [{
      naam: 'Woning isoleren, subsidie', max: 1500,
      bedrag: 'Maximaal € 750 voor één maatregel en € 1.500 voor twee. In Overvecht-Noord € 1.500 en € 2.250. Met een U-pas in totaal tot € 8.000.',
      voor: ['Eigenaren van een eengezinswoning of een woning in een VvE, wooncoöperatie of woonvereniging.', 'WOZ-waarde onder € 563.000 (1 januari 2024).', 'Energielabel D tot en met G, of minstens twee slecht geïsoleerde onderdelen.'],
      aanvragen: 'achteraf', tot: '31 december 2027',
      url: 'https://loket.digitaal.utrecht.nl/nl/producten/woning-isoleren-subsidie-aanvragen', link: 'Woning isoleren, subsidie aanvragen',
    }],
    warmtepomp: [],
    lening: null,
    voorbeeld: '<p>De gemeente rekent het zelf voor: 80 m² vloerisolatie kost ongeveer € 2.150. Je krijgt € 750 van de gemeente en € 440 ISDE (80 × € 5,50). Je betaalt zelf zo’n € 960 en verdient dat in ongeveer vier jaar terug.</p>',
    tip: 'Utrecht geeft de subsidie ook als je zelf isoleert, terwijl je dan geen ISDE krijgt. Je vraagt aan na het werk, met een factuur van maximaal een jaar oud. Volgens de gemeente is het geld voor eengezinswoningen niet zeker tot eind 2027.',
    faq: [
      ['Hoeveel isolatiesubsidie geeft Utrecht?', '€ 750 voor één maatregel en € 1.500 voor twee. In Overvecht-Noord € 1.500 en € 2.250, met een U-pas tot € 8.000. Je vraagt aan na het werk, tot en met 31 december 2027.'],
      ['Is er in Utrecht subsidie voor een warmtepomp?', 'De isolatieregeling noemt geen warmtepomp. Voor een warmtepomp krijg je de ISDE van het Rijk.'],
    ],
  },
  {
    slug: 'eindhoven', naam: 'Eindhoven', provincie: 'Noord-Brabant', checked: '2026-12-06', batch: 1,
    kort: 'Tot € 1.250 voor isolatie, plus € 500 bij biobased materiaal',
    isolatie: [{
      naam: 'Subsidieregeling isolatie en ventilatie eigenaar-bewoners Eindhoven', max: 1250,
      bedrag: 'Maximaal € 1.250, plus € 500 als je biobased isolatiemateriaal gebruikt.',
      voor: ['Eigenaar-bewoners in heel Eindhoven.', 'Slecht geïsoleerde woning, gebouwd in 1991 of eerder.', 'WOZ-waarde tot € 477.000 (1 januari 2023).'],
      aanvragen: 'achteraf', tot: '1 oktober 2028',
      url: LR('CVDR745292'), link: 'Subsidieregeling isolatie en ventilatie eigenaar-bewoners Eindhoven',
    }, {
      naam: 'Verduurzaming grondgebonden woningen Woensel-Zuid', max: 11641,
      bedrag: 'Tot 75% van de kosten: maximaal € 11.641 bij een WOZ-waarde tot € 457.000, anders € 8.699.',
      voor: ['Woningen in Limbeek-Noord, Limbeek-Zuid, Woensel-West, Hemelrijken en de Gildebuurt, met label D tot en met G.', 'Na het werk minstens drie labelstappen beter of label B.', 'Een bouwbedrijf dat de gemeente aanwijst voert het uit.'],
      aanvragen: 'vooraf', tot: '1 oktober 2031',
      url: LR('CVDR755552'), link: 'Subsidieregeling Volkshuisvestingsfonds Woensel-Zuid',
    }],
    warmtepomp: [],
    lening: null,
    voorbeeld: '<p>Je laat 50 m² vloer isoleren met een biobased materiaal. De gemeente geeft tot € 1.250 + € 500 = € 1.750. De ISDE is 50 × € 5,50 = € 275, plus 50 × € 2 = € 100 biobased bonus. Zelf de vloer of bodem isoleren mag voor de gemeentelijke subsidie, maar dan krijg je geen ISDE.</p>',
    tip: 'In Eindhoven vraag je de subsidie aan na het werk. UF-schuim dat na 1 april 2026 is aangebracht telt niet mee. Woon je in Woensel-Zuid, kijk dan eerst naar de wijkregeling: die is veel hoger, maar je vraagt hem vóór het werk aan.',
    faq: [
      ['Hoeveel isolatiesubsidie geeft Eindhoven?', 'Maximaal € 1.250 per woning, plus € 500 bij biobased isolatiemateriaal. Voor eigenaar-bewoners in heel Eindhoven met een woning van 1991 of ouder en een WOZ-waarde tot € 477.000.'],
      ['Is er in Eindhoven subsidie voor een warmtepomp?', 'In de isolatieregeling van de gemeente staat geen warmtepomp. Voor een warmtepomp krijg je de ISDE van het Rijk.'],
    ],
  },
  {
    slug: 'groningen', naam: 'Groningen', provincie: 'Groningen', checked: '2026-12-06', batch: 1,
    kort: '50% tot € 20.000 of 100% tot € 40.000 voor isolatie via Nij Begun',
    isolatie: [{
      naam: 'Subsidie voor woningisolatie (maatregel 29 van Nij Begun)', max: 40000,
      bedrag: '100% van de kosten tot € 40.000 in het versterkingsgebied of bij een inkomen tot 140% van het sociaal minimum. Anders 50% tot € 20.000.',
      voor: ['Woningeigenaren in de provincie Groningen en Noord-Drenthe.', 'Het loket gaat per postcodegebied open; elke maand komen er postcodes bij.', 'In de meeste gevallen is een gratis isolatieplan verplicht.'],
      aanvragen: 'vooraf', tot: 'per postcodegebied, zie isolatie.nijbegun.nl',
      url: 'https://gemeente.groningen.nl/subsidie-voor-woningisolatie-maatregel-29-van-nij-begun', link: 'Subsidie voor woningisolatie (Nij Begun)',
    }],
    warmtepomp: [],
    lening: {
      naam: 'Verduurzamingslening gemeente Groningen',
      tekst: 'Stimuleringslening van € 2.500 tot € 50.000 tegen 1,7% rente, maximaal 15 jaar (30 jaar met notaris). Voor 57-plussers een verzilverlening van € 10.001 tot € 50.000 zonder maandlasten, en een maatwerklening tegen 0% als je nu niet kunt aflossen. Voor isolatie, (hybride) warmtepomp, zonnepanelen en een warmtenet. Bedoeld voor wat het Warmtefonds niet dekt; SVn verstrekt de lening.',
      url: 'https://gemeente.groningen.nl/verduurzamingslening', link: 'Verduurzamingslening',
    },
    voorbeeld: '<p>Je isolatieplan komt uit op € 16.000. Buiten het versterkingsgebied en met een inkomen boven 140% van het sociaal minimum krijg je 50%: € 8.000. In het versterkingsgebied krijg je het hele bedrag vergoed. Een warmtepomp betaal je daarna bijvoorbeeld met de verduurzamingslening tegen 1,7%.</p>',
    tip: 'Groningen heeft met Nij Begun de hoogste isolatiesubsidie van de grote steden, maar je moet wachten tot je postcode aan de beurt is. Begin dus niet met isoleren voordat je de subsidie hebt aangevraagd. De aanvraag met terugwerkende kracht kon tot 1 oktober 2026.',
    faq: [
      ['Hoeveel isolatiesubsidie krijg je in Groningen?', 'Via Nij Begun 50% van de kosten tot € 20.000, of 100% tot € 40.000 in het versterkingsgebied of bij een inkomen tot 140% van het sociaal minimum. Je vraagt aan vóór het werk, zodra je postcode aan de beurt is.'],
      ['Is er in Groningen een lening voor een warmtepomp?', 'Ja. De verduurzamingslening van de gemeente is er ook voor een (hybride) warmtepomp: € 2.500 tot € 50.000 tegen 1,7% rente. Daarnaast krijg je de ISDE van het Rijk.'],
    ],
  },
  {
    slug: 'tilburg', naam: 'Tilburg', provincie: 'Noord-Brabant', checked: '2026-12-06', batch: 1,
    kort: '70% van de isolatiekosten tot € 2.000, of 100% tot € 4.000 bij een laag inkomen',
    isolatie: [{
      naam: 'Subsidieregeling lokale aanpak isolatie Tilburg 2026-2028', max: 4000,
      bedrag: 'Inkomen boven 120% van het sociaal minimum: 70% van de kosten, maximaal € 2.000. Inkomen tot 120% en beperkt vermogen: 100%, maximaal € 4.000. Isoleer je zelf, dan krijg je 100% van de materiaalkosten tot € 2.250 of € 4.000.',
      voor: ['Eigenaar-bewoners in Tilburg, ook in een VvE.', 'Werk niet begonnen vóór 1 april 2026.'],
      aanvragen: 'vooraf', tot: '31 december 2028 (grondgebonden woningen)',
      url: GMB('gmb-2026-518788'), link: 'Subsidieregeling isolatie Tilburg 2026-2028 (Gemeenteblad)',
    }, {
      naam: 'Volkshuisvestingsfonds Wandelbos, fase 2', max: 20000,
      bedrag: 'Tot 100% van de kosten om label B te halen, met een eigen bijdrage van 30% tot maximaal € 776. Bij een VvE maximaal € 20.000 per woning.',
      voor: ['Woningen in postcode 5044, Wandelbos Noord en Zuid.', 'WOZ-waarde tot € 364.000 (1 januari 2024).'],
      aanvragen: 'vooraf', tot: '1 juni 2031',
      url: LR('CVDR766870'), link: 'Subsidieregeling Wandelbos fase 2',
    }],
    warmtepomp: [],
    lening: null,
    voorbeeld: '<p>Je laat de vloer isoleren voor € 2.000. Met een inkomen boven 120% van het sociaal minimum krijg je 70%: € 1.400 van de gemeente. Is de vloer 50 m², dan komt er 50 × € 5,50 = € 275 ISDE bij.</p>',
    tip: 'Tilburg verving in november 2026 de oude regeling 2025-2027 door een nieuwe tot eind 2028, met een groter budget voor de meeste huishoudens (€ 8,9 miljoen). Nieuw is dat ook doe-het-zelvers subsidie krijgen op hun materiaal.',
    faq: [
      ['Hoeveel isolatiesubsidie geeft Tilburg?', '70% van de kosten tot € 2.000, of 100% tot € 4.000 bij een inkomen tot 120% van het sociaal minimum. Je vraagt aan vóór het werk, voor grondgebonden woningen tot en met 31 december 2028.'],
      ['Is er in Tilburg subsidie voor een warmtepomp?', 'In de isolatieregelingen van de gemeente staat geen warmtepomp. Voor een warmtepomp krijg je de ISDE van het Rijk.'],
    ],
  },
  {
    slug: 'almere', naam: 'Almere', provincie: 'Flevoland', checked: '2026-12-06', batch: 1,
    kort: '€ 1.500 tot € 12.000 voor isolatie, afhankelijk van je inkomen',
    isolatie: [{
      naam: 'Subsidieregeling Almere Isoleren 2025-2027', max: 12000,
      bedrag: 'Afhankelijk van je verzamelinkomen: tot € 25.000 maximaal € 12.000, tot € 35.000 maximaal € 7.500, tot € 60.000 maximaal € 3.000 en daarboven maximaal € 1.500.',
      voor: ['Eigenaar-bewoners van een grondgebonden woning, niet in een VvE.', 'Energielabel D tot en met G, of minstens twee slecht geïsoleerde bouwdelen.', 'WOZ-waarde tot € 477.000 (1 januari 2024).'],
      aanvragen: 'vooraf', tot: '31 december 2027',
      url: LR('CVDR743771'), link: 'Subsidieregeling Almere Isoleren 2025-2027',
    }],
    warmtepomp: [],
    lening: {
      naam: 'Lenen Duurzaam Wonen Almere',
      tekst: 'Persoonlijke lening tot € 25.000 of hypothecaire lening tot € 50.000, tegen 1,7% rente. Ook een verzilverlening en een maatwerklening. Minstens 80% van het bedrag gaat naar isolatie of ventilatie. Je laat eerst zien dat het Warmtefonds geen of een duurdere lening biedt. SVn verstrekt de lening.',
      url: LR('CVDR756335'), link: 'Nadere regels Lenen Duurzaam Wonen Almere 2026',
    },
    voorbeeld: '<p>Je verzamelinkomen is € 45.000 en je laat 50 m² dak isoleren. De gemeente geeft maximaal € 3.000. De ISDE is 50 × € 16,25 = € 812,50. Het deel dat overblijft kun je lenen tegen 1,7%.</p>',
    tip: 'Almere koppelt de hoogte aan je inkomen: hoe lager, hoe meer. Vraag aan vóór je een offerte tekent; een aanvraag na het aangaan van verplichtingen wijst de gemeente af. Alleen advieskosten tot € 300 mogen al gemaakt zijn.',
    faq: [
      ['Hoeveel isolatiesubsidie geeft Almere?', 'Tussen € 1.500 en € 12.000, afhankelijk van je verzamelinkomen. Voor eigenaar-bewoners van een grondgebonden woning met een WOZ-waarde tot € 477.000, aan te vragen vóór het werk tot en met 31 december 2027.'],
      ['Heeft Almere een duurzaamheidslening?', 'Ja, Lenen Duurzaam Wonen: tot € 25.000 persoonlijk of € 50.000 hypothecair, tegen 1,7% rente. Minstens 80% gaat naar isolatie of ventilatie.'],
    ],
  },
  {
    slug: 'breda', naam: 'Breda', provincie: 'Noord-Brabant', checked: '2026-12-06', batch: 1,
    kort: 'Tot € 1.250 voor isolatie, € 4.000 bij een laag inkomen',
    isolatie: [{
      naam: 'Woningisolatie (Algemene subsidieregeling Breda 2026, hoofdstuk 28)', max: 4000,
      bedrag: 'Maximaal € 1.250 of € 1.000 per woning, afhankelijk van je doelgroep, en € 4.000 bij een inkomen onder 130% van het sociaal minimum. Biobased isolatie geeft € 500 extra.',
      voor: ['Eigenaar-bewoners van een grondgebonden woning of appartement in heel Breda.', 'Woning gebouwd vóór 1993, met een WOZ-waarde onder de grens uit de regeling.', 'Maatregel uitgevoerd op of na 1 januari 2024.'],
      aanvragen: 'achteraf', tot: '31 oktober 2028',
      url: GMB('gmb-2026-157575'), link: 'Algemene subsidieregeling Breda 2026 (Gemeenteblad)',
    }, {
      naam: 'Woningisolatie VvE’s (hoofdstuk 29)', max: 1000,
      bedrag: 'Maximaal € 1.000 per appartement, plus € 500 bij biobased isolatie.',
      voor: ['VvE’s van vóór 1993 met minstens één eigenaar-bewoner.'],
      aanvragen: 'achteraf', tot: '31 oktober 2028',
      url: GMB('gmb-2026-157575'), link: 'Algemene subsidieregeling Breda 2026 (Gemeenteblad)',
    }],
    warmtepomp: [],
    lening: null,
    voorbeeld: '<p>Je laat 50 m² vloer isoleren met biobased materiaal. De gemeente geeft tot € 1.250 + € 500 = € 1.750. De ISDE is 50 × € 5,50 = € 275, plus € 100 biobased bonus.</p>',
    tip: 'Breda sluit warmtepompen en andere duurzame verwarming uitdrukkelijk uit van deze subsidie. Je vraagt aan na het werk, met facturen, betaalbewijs en foto’s. Werk dat sinds 1 januari 2024 is gedaan telt mee.',
    faq: [
      ['Hoeveel isolatiesubsidie geeft Breda?', 'Maximaal € 1.250 per woning, € 4.000 bij een inkomen onder 130% van het sociaal minimum, en € 500 extra voor biobased isolatie. Aanvragen kan na het werk tot en met 31 oktober 2028.'],
      ['Is er in Breda subsidie voor een warmtepomp?', 'Nee, de gemeentelijke regeling sluit warmtepompen uit. Je krijgt wel de ISDE van het Rijk.'],
    ],
  },
  {
    slug: 'nijmegen', naam: 'Nijmegen', provincie: 'Gelderland', checked: '2026-12-06', batch: 1,
    kort: '€ 3.000 tot € 7.000 voor isolatie van je koopwoning',
    isolatie: [{
      naam: 'Subsidieregeling Isoleren Woningen, grondgebonden koopwoningen', max: 7000,
      bedrag: 'Maximaal € 3.000, of € 3.500 met biobased materiaal. Met een inkomen tot 130% van het sociaal minimum € 6.000 of € 7.000, tot 160% € 4.000 of € 4.750. Nooit meer dan 90% van de kosten.',
      voor: ['Eigenaar-bewoners van een grondgebonden woning van vóór 1993, niet in een VvE.', 'Minstens twee slecht geïsoleerde bouwdelen.', 'WOZ-waarde tot € 429.300 (tot € 600.000 bij een laag inkomen).'],
      aanvragen: 'achteraf', tot: '31 december 2029',
      url: LR('CVDR751120'), link: 'Subsidieregeling Isoleren Woningen – Grondgebonden Koopwoningen',
    }, {
      naam: 'Hr++-glas voor VvE-leden', max: 1000,
      bedrag: 'Maximaal € 1.000, nooit meer dan 90% van de kosten.',
      voor: ['Eigenaar-bewoners in een VvE, woning van vóór 1993, WOZ tot € 429.300.'],
      aanvragen: 'achteraf', tot: '31 december 2029',
      url: LR('CVDR766540'), link: 'Subsidieregeling hr++-glas voor VvE-leden',
    }],
    warmtepomp: [],
    lening: null,
    voorbeeld: '<p>Je laat 45 m² dak isoleren met biobased materiaal. De gemeente geeft tot € 3.500, maar nooit meer dan 90% van de kosten. De ISDE is 45 × € 16,25 = € 731,25, plus 45 × € 5 = € 225 biobased bonus.</p>',
    tip: 'Nijmegen heeft een van de hoogste vaste bedragen van de grote steden en loopt tot eind 2029, zolang de € 6 miljoen niet op is. Je vraagt aan na het werk. Bodemisolatie, PUR-spuitschuim en spouwmuurisolatie in sommige buurten tellen niet mee.',
    faq: [
      ['Hoeveel isolatiesubsidie geeft Nijmegen?', 'Maximaal € 3.000, of € 3.500 met biobased materiaal. Bij een laag inkomen tot € 7.000. Nooit meer dan 90% van de kosten, en je vraagt aan na het werk.'],
      ['Is er in Nijmegen subsidie voor een warmtepomp?', 'De isolatieregelingen van de gemeente noemen geen warmtepomp. Je krijgt wel de ISDE van het Rijk.'],
    ],
  },
];
