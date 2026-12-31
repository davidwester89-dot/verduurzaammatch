// Taalronde 14-12-2026: kleine taal- en stijlfixes in de lopende tekst. Bodywijziging, dus de pagina tilt mee (L7).
export const TAAL_LIFT = {
  // 30-12: Belastingplan 2027 aangenomen, tarieven in de Staatscourant.
  '/blog/warmtepomp-of-isolatie-eerst/': '2026-12-31', // taalronde 31-12
  '/blog/homewizard-p1-meter/': '2026-12-31', // taalronde 31-12
  '/blog/energiebelasting-2027-isoleren/': '2026-12-30',
  '/zonnepanelen-na-2027/': '2026-12-31', // taalronde 31-12
  '/besparing-berekenen/': '2026-12-30',
  '/terugverdientijd-berekenen/': '2026-12-30',
  '/blog/subsidie-isolatie-provincie-utrecht/': '2026-12-30', // taalronde 30-12
  '/blog/gevelisolatie-kosten/': '2026-12-29', // taalronde 29-12: 'nettoprijs'
  '/glasisolatie-kosten/': '2026-12-29', // taalronde 29-12: zin over het draaiende raam
  '/blog/subsidie-kozijnen/': '2026-12-26', // taalronde 26-12: 'wat erin zit'
  '/vloerisolatie-kosten/': '2026-12-26', // zoekronde 26-12: kosten per m², terugverdientijd (eerder 23-12)
  '/dakisolatie-kosten/': '2026-12-25', // taalronde 25-12 (eerder 14-12): "net zo veel" -> "net zoveel"
  '/blog/spouwmuurisolatie-essent/': '2026-12-29', // eerder 21-12
  // ISDE-budget 2026 op (RVO, 21-12): melding met bron op de ISDE-pagina's.
  '/subsidie-isde/': '2026-12-30', // link naar alle bedragen van 2027 (eerder 24-12)
  '/isde-2027/': '2026-12-31', // volledig overzicht van de bedragen 2027 (eerder 24-12)
  '/rekentools/': '2026-12-29', // kaart van de ISDE-rekentool
  '/isde-subsidie-berekenen/': '2026-12-29', // rekent ook met de bedragen van 2027 (eerder 26-12)
  '/blog/huis-isoleren-kosten/': '2026-12-31', // zoekronde 26-12: totaal per woning, veelgestelde vragen
  '/blog/huis-verduurzamen-waar-beginnen/': '2026-12-30', // taalronde 30-12; zoekronde 26-12: goedkoopste eerste stap
  // Nachtrun 29-12: nieuwe rente Warmtefonds, terugverdientijd zonnestroomboiler, prijzen Essent.
  '/blog/': '2026-12-30', // kaarttekst energiebelasting 2027 (eerder 29-12)
  '/blog/zonnestroomboiler/': '2026-12-29',
  '/blog/energiebespaarlening-warmtefonds/': '2026-12-29',
  '/blog/isde-isolatie-aanvragen/': '2026-12-24', // taalronde 24-12 (eerder 21-12)
};
export const tilTaal = (pg) => {
  const d = TAAL_LIFT[pg.path];
  if (!d) return pg;
  return {
    ...pg, lastmod: d,
    ...(pg.stamp ? { stamp: { ...pg.stamp, updated: d } } : {}),
    ...(pg.article ? { article: { ...pg.article, updated: d } } : {}),
    ...(pg.schema ? { schema: pg.schema.map((x) => (x && 'dateModified' in x ? { ...x, dateModified: d } : x)) } : {}),
  };
};
