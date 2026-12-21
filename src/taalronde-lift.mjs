// Taalronde 14-12-2026: kleine taal- en stijlfixes in de lopende tekst. Bodywijziging, dus de pagina tilt mee (L7).
export const TAAL_LIFT = {
  '/dakisolatie-kosten/': '2026-12-14', // "net zo veel" -> "net zoveel"
  '/blog/spouwmuurisolatie-essent/': '2026-12-21', // "Hoe dat werkt lees je" -> "Hoe dat werkt, lees je" (21-12)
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
