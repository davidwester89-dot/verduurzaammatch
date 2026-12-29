// Taalronde 14-12-2026: kleine taal- en stijlfixes in de lopende tekst. Bodywijziging, dus de pagina tilt mee (L7).
export const TAAL_LIFT = {
  '/subsidie-per-gemeente/': '2026-12-26', // hub van Emmen en Deventer (26-12)
  '/subsidie-per-gemeente/emmen/': '2026-12-26', // taalronde 26-12: 'openstaat', inkomensgrens
  '/subsidie-per-gemeente/deventer/': '2026-12-26', // taalronde 26-12: 'openstaat'
  '/blog/subsidie-kozijnen/': '2026-12-26', // taalronde 26-12: 'wat erin zit'
  '/vloerisolatie-kosten/': '2026-12-26', // zoekronde 26-12: kosten per m², terugverdientijd (eerder 23-12)
  '/dakisolatie-kosten/': '2026-12-25', // taalronde 25-12 (eerder 14-12): "net zo veel" -> "net zoveel"
  '/blog/spouwmuurisolatie-essent/': '2026-12-21', // "Hoe dat werkt lees je" -> "Hoe dat werkt, lees je" (21-12)
  // ISDE-budget 2026 op (RVO, 21-12): melding met bron op de ISDE-pagina's.
  '/subsidie-isde/': '2026-12-24', // taalronde 24-12 (eerder 21-12)
  '/isde-2027/': '2026-12-24', // taalronde 24-12 (eerder 21-12)
  '/rekentools/': '2026-12-29', // kaart van de ISDE-rekentool
  '/isde-subsidie-berekenen/': '2026-12-29', // rekent ook met de bedragen van 2027 (eerder 26-12)
  '/blog/huis-isoleren-kosten/': '2026-12-26', // zoekronde 26-12: totaal per woning, veelgestelde vragen
  '/blog/huis-verduurzamen-waar-beginnen/': '2026-12-26', // zoekronde 26-12: goedkoopste eerste stap
  '/blog/zonnestroomboiler/': '2026-12-25', // taalronde 25-12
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
