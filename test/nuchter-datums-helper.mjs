// Onafhankelijke verwachting voor de stijlrelease van 13 november 2026.
// /blog/isolatie-offertes-vergelijken/ kreeg op 25-11 een eigen bodywijziging (techronde 19-11, inlink); zie test/tech-1911.test.js.
// /spouwmuurisolatie-kosten/ kreeg op 25-11 een eigen bodywijziging (techronde 19-11 SC-fix, inlink); zie test/tech-1911.test.js.
// /blog/huis-verduurzamen-waar-beginnen/ kreeg op 26-11 een eigen bodywijziging (wk48, inlink energielabel); zie test/wk48-energielabel.test.js.
// /verduurzaam-match/ kreeg Daisycon-partnerlinks in het offerteblok, en dezelfde dag woningpictogrammen met dateModified. Squash naar main op 30-11; zie test/nuchter-datums.test.js.
// / kreeg op 30-11 een eigen bodywijziging (ISDE-2027-bedragen in de alinea). /blog/zonneboiler-kosten/ kreeg die dag een title/meta. Zie test/stijl-3011.test.js.
// /dakisolatie-kosten/ en /glasisolatie-kosten/ kregen op 30-11 een eigen bodywijziging (inlink huis-isoleren, glas uitgediept). Zie test/traffic-3011.test.js.
export const STIJL_PADEN = new Set([
  "/blog/energiebelasting-2027-isoleren/",
  "/blog/gevelisolatie-kosten/",
  "/blog/isde-isolatie-aanvragen/",
  "/blog/warmtepomp-of-isolatie-eerst/",
  "/blog/zonnepanelen-kosten-2026/",
  "/vergelijken/"
]);
// /subsidie-isde/ kreeg op 2-12 een eigen bodywijziging (direct antwoord, plan verkeer); zie test/tech-2910.test.js.
// 6-12 SEO/AEO-ronde: direct antwoord/FAQ op deze posts (bodywijziging), /blog/ door nieuwe kaarttekst (meta energiebespaarlening).
export const AEO6_PADEN = new Set(['/blog/zonneboiler-kosten/', '/blog/huis-verduurzamen-waar-beginnen/', '/blog/energiebespaarlening-warmtefonds/']);
export const AEO6_DAG = '2026-12-06';
// Auteursnamen 6-12 (Dave): byline met Nederlandse naam, bodywijziging op deze pagina's.
export const AUTEUR_TEST = new Set(['/blog/energiebelasting-2027-isoleren/', '/blog/energielabel-verbeteren-kosten/', '/blog/gevelisolatie-kosten/', '/blog/huis-isoleren-kosten/', '/blog/isde-isolatie-aanvragen/', '/blog/isolatie-offertes-vergelijken/', '/blog/warmtepomp-of-isolatie-eerst/', '/blog/zonnepanelen-kosten-2026/', '/isde-2027/', '/zonnepanelen-na-2027/']);
export const OFFERTEKNOP_TEST = new Set(['/spouwmuurisolatie-kosten/', '/vloerisolatie-kosten/', '/subsidie-isde/', '/blog/huis-isoleren-kosten/', '/blog/huis-verduurzamen-waar-beginnen/', '/blog/energiebespaarlening-warmtefonds/', '/rekentools/', '/blog/energiebelasting-2027-isoleren/', '/isde-subsidie-berekenen/', '/dakisolatie-kosten/']); // offerteknop bovenaan 8-12
// Partnerblog Essent 9-12: inlinks op spouwmuurisolatie-kosten en isolatie-offertes-vergelijken; /blog/ volgt de nieuwste post.
export const PB9_TEST = new Set(['/spouwmuurisolatie-kosten/', '/blog/isolatie-offertes-vergelijken/']);
// Partnerblog HomeWizard P1 10-12: inlinks op huis-verduurzamen-waar-beginnen en zonnepanelen-na-2027.
export const PB10_TEST = new Set(['/blog/huis-verduurzamen-waar-beginnen/', '/zonnepanelen-na-2027/']);
// Partnerblog Huisassist isolatie 11-12: inlinks op isolatie-offertes-vergelijken en huis-isoleren-kosten.
export const PB11_TEST = new Set(['/blog/isolatie-offertes-vergelijken/', '/blog/huis-isoleren-kosten/']);
// Taalronde 14-12: kleine taalfix op dakisolatie-kosten (bodywijziging).
export const TAAL14_TEST = new Set(['/dakisolatie-kosten/']);
// Partnerblog energiedirect zonnepanelen 18-12: inlinks op zonnepanelen-na-2027 en zonnepanelen-kosten-2026.
export const PB18_TEST = new Set(['/zonnepanelen-na-2027/', '/blog/zonnepanelen-kosten-2026/']);
// Zoekronde 21-12 (GSC): zonneboiler-kosten aangescherpt (ISDE-budget 2026 op, zonnestroomboiler-FAQ) + nieuwe post zonnestroomboiler op /blog/.
export const ZOEK21_TEST = new Set(['/blog/zonneboiler-kosten/', '/blog/', '/subsidie-isde/', '/isde-2027/', '/isde-subsidie-berekenen/', '/blog/isde-isolatie-aanvragen/']);
export const TAAL24_TEST = new Set(['/', '/subsidie-isde/', '/isde-2027/', '/isde-subsidie-berekenen/', '/blog/isde-isolatie-aanvragen/']); // taalronde 24-12
export const TAAL25_TEST = new Set(['/dakisolatie-kosten/', '/isde-subsidie-berekenen/', '/blog/zonnestroomboiler/']); // taalronde 25-12
// Blogronde 25-12: nieuwe post subsidie-kozijnen bovenaan /blog/.
export const BLOG25_TEST = new Set(['/blog/']);
// Zoekronde 26-12: vragen en bedragen uit Search Console op vier pagina's.
export const ZOEK26_TEST = new Set(['/vloerisolatie-kosten/', '/isde-subsidie-berekenen/', '/blog/huis-isoleren-kosten/', '/blog/huis-verduurzamen-waar-beginnen/']);
// Verbetervraag 29-12: ISDE-rekentool met de bedragen van 2027, plus de kaart op /rekentools/.
export const ISDE2027_TEST = new Set(['/isde-subsidie-berekenen/', '/rekentools/']);
// Nachtrun 29-12: rente Warmtefonds (post + alinea op alle gemeentepagina's), zonnestroomboiler, Essent; /blog/ volgt de kaartteksten.
export const NACHT29_TEST = new Set(['/blog/zonnestroomboiler/', '/blog/energiebespaarlening-warmtefonds/', '/blog/spouwmuurisolatie-essent/', '/blog/']);
export const TAAL29_TEST = new Set(['/blog/gevelisolatie-kosten/', '/glasisolatie-kosten/']); // taalronde 29-12
export const TAAL30_TEST = new Set(['/blog/subsidie-isolatie-provincie-utrecht/', '/blog/huis-verduurzamen-waar-beginnen/', '/blog/', '/blog/energiebelasting-2027-isoleren/', '/zonnepanelen-na-2027/', '/besparing-berekenen/', '/terugverdientijd-berekenen/']); // taalronde 30-12
export const TAAL31_TEST = new Set(['/blog/warmtepomp-of-isolatie-eerst/', '/blog/huis-isoleren-kosten/', '/blog/homewizard-p1-meter/', '/isde-2027/', '/zonnepanelen-na-2027/']); // taalronde 31-12
export const ISDE30_TEST = new Set(['/isde-2027/', '/subsidie-isde/']); // 30-12: alle ISDE-bedragen 2027 op één pagina
export const TAAL0201_TEST = new Set(['/blog/huis-isoleren-kosten/', '/blog/warmtepomp-of-isolatie-eerst/', '/blog/energielabel-verbeteren-kosten/', '/blog/huis-verduurzamen-waar-beginnen/' /* ISDE 2027 */]); // taalronde 2-1
export const revisieDatum = (pad, vorige) => TAAL0201_TEST.has(pad) ? '2027-01-02' : JAAR27_TEST.has(pad) ? JAAR27_DAG : TAAL31_TEST.has(pad) ? '2026-12-31' : ISDE30_TEST.has(pad) ? '2026-12-30' : TAAL30_TEST.has(pad) ? '2026-12-30' : TAAL29_TEST.has(pad) ? '2026-12-29' : NACHT29_TEST.has(pad) || pad.startsWith('/subsidie-per-gemeente/') ? '2026-12-29' : ISDE2027_TEST.has(pad) ? '2026-12-29' : ZOEK26_TEST.has(pad) ? '2026-12-26' /* zoekronde 26-12 */ : BLOG25_TEST.has(pad) ? '2026-12-25' /* blogronde 25-12 */ : TAAL25_TEST.has(pad) ? '2026-12-25' : TAAL24_TEST.has(pad) ? '2026-12-24' : pad === '/vloerisolatie-kosten/' ? '2026-12-23' /* taalronde 23-12 */ : ZOEK21_TEST.has(pad) ? '2026-12-21' /* zoekronde 21-12 */ : PB18_TEST.has(pad) ? '2026-12-18' /* partnerblog energiedirect 18-12 */ : TAAL14_TEST.has(pad) ? '2026-12-14' /* taalronde 14-12 */ : PB11_TEST.has(pad) ? '2026-12-11' /* partnerblog Huisassist 11-12 */ : PB10_TEST.has(pad) ? '2026-12-10' /* partnerblog P1 10-12 */ : PB9_TEST.has(pad) ? '2026-12-09' /* partnerblog Essent 9-12 */ : OFFERTEKNOP_TEST.has(pad) ? '2026-12-08' /* offerteknop 8-12 */ : AUTEUR_TEST.has(pad) ? '2026-12-06' : pad === '/subsidie-isde/' ? '2026-12-02' : STIJL_PADEN.has(pad) ? '2026-11-17' : vorige;

// Jaarwissel 1-1-2027: ISDE-bedragen 2027, salderen gestopt, 2027 in titels en links.
export const JAAR27_DAG = '2027-01-01';
export const JAAR27_TEST = new Set(['/blog/energiebelasting-2027-isoleren/', '/blog/energiebespaarlening-warmtefonds/', '/blog/energiecontract-zonnepanelen-2027/', '/blog/energielabel-verbeteren-kosten/', '/blog/gevelisolatie-kosten/', '/blog/homewizard-p1-meter/', '/blog/huis-isoleren-kosten/', '/blog/huis-verduurzamen-waar-beginnen/', '/blog/', '/blog/isde-isolatie-aanvragen/', '/blog/isolatie-offertes-vergelijken/', '/blog/spouwmuurisolatie-essent/', '/blog/subsidie-kozijnen/', '/blog/warmtepomp-of-isolatie-eerst/', '/blog/zonneboiler-kosten/', '/blog/zonnepanelen-energiedirect/', '/blog/zonnepanelen-kosten-2026/', '/blog/zonnestroomboiler/', '/dakisolatie-kosten/', '/gidsen/', '/glasisolatie-kosten/', '/', '/isde-subsidie-berekenen/', '/spouwmuurisolatie-kosten/', '/subsidie-isde/', '/terugverdientijd-berekenen/', '/vloerisolatie-kosten/', '/zonnepanelen-na-2027/']);
