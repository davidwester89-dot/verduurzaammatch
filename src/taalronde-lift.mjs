// Taalronde 14-12-2026: kleine taal- en stijlfixes in de lopende tekst. Bodywijziging, dus de pagina tilt mee (L7).
export const TAAL_LIFT = {
  // Jaarwissel 1-1-2027: ISDE-bedragen 2027, salderen gestopt, 2027 in titels en links.
  '/blog/energiebespaarlening-warmtefonds/': '2027-01-01',
  '/blog/energiecontract-zonnepanelen-2027/': '2027-01-01',
  '/blog/energielabel-verbeteren-kosten/': '2027-01-02',
  '/blog/gevelisolatie-kosten/': '2027-01-01',
  '/blog/homewizard-p1-meter/': '2027-01-01',
  '/blog/huis-isoleren-kosten/': '2027-01-02',
  '/blog/huis-verduurzamen-waar-beginnen/': '2027-01-02',
  '/blog/': '2027-01-01',
  '/blog/isde-isolatie-aanvragen/': '2027-01-01',
  '/blog/isolatie-offertes-vergelijken/': '2027-01-01',
  '/blog/spouwmuurisolatie-essent/': '2027-01-01',
  '/blog/subsidie-kozijnen/': '2027-01-01',
  '/blog/warmtepomp-of-isolatie-eerst/': '2027-01-02',
  '/blog/zonneboiler-kosten/': '2027-01-01',
  '/blog/zonnepanelen-energiedirect/': '2027-01-01',
  '/blog/zonnepanelen-kosten-2026/': '2027-01-01',
  '/blog/zonnestroomboiler/': '2027-01-01',
  '/dakisolatie-kosten/': '2027-01-01',
  '/gidsen/': '2027-01-01',
  '/glasisolatie-kosten/': '2027-01-01',
  '/': '2027-01-01',
  '/isde-subsidie-berekenen/': '2027-01-01',
  '/spouwmuurisolatie-kosten/': '2027-01-01',
  '/subsidie-isde/': '2027-01-01',
  '/terugverdientijd-berekenen/': '2027-01-01',
  '/vloerisolatie-kosten/': '2027-01-01',
  '/zonnepanelen-na-2027/': '2027-01-01',
  // 30-12: Belastingplan 2027 aangenomen, tarieven in de Staatscourant.
  '/blog/energiebelasting-2027-isoleren/': '2027-01-01',
  '/besparing-berekenen/': '2026-12-30',
  '/blog/subsidie-isolatie-provincie-utrecht/': '2026-12-30', // taalronde 30-12
  // ISDE-budget 2026 op (RVO, 21-12): melding met bron op de ISDE-pagina's.
  '/isde-2027/': '2026-12-31', // volledig overzicht van de bedragen 2027 (eerder 24-12)
  '/rekentools/': '2026-12-29', // kaart van de ISDE-rekentool
  // Nachtrun 29-12: nieuwe rente Warmtefonds, terugverdientijd zonnestroomboiler, prijzen Essent.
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
