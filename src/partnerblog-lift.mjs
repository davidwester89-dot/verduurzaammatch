// Partnerblogs (inhaalslag 12-2026): pagina's die een inlink naar een nieuw partnerblog krijgen, tillen mee (L7).
// 9-12-2026: partnerblog Essent Isolatie (/blog/spouwmuurisolatie-essent/); inlinks op spouwmuurisolatie-kosten en isolatie-offertes-vergelijken.
export const PB_LIFT = {
  '/spouwmuurisolatie-kosten/': '2026-12-09',
  // 10-12-2026: partnerblog HomeWizard P1 Meter; inlinks op huis-verduurzamen-waar-beginnen en zonnepanelen-na-2027.
  '/blog/huis-verduurzamen-waar-beginnen/': '2026-12-10',
  // 11-12-2026: partnerblog Huisassist isolatie; inlinks op isolatie-offertes-vergelijken (+ kaart), 22-12 bronlink Milieu Centraal vernieuwd en huis-isoleren-kosten.
  '/blog/isolatie-offertes-vergelijken/': '2026-12-22',
  '/blog/huis-isoleren-kosten/': '2026-12-11',
  // 18-12-2026: partnerblog energiedirect zonnepanelen; inlink op zonnepanelen-na-2027 (was 10-12) en zonnepanelen-kosten-2026.
  '/zonnepanelen-na-2027/': '2026-12-18',
  '/blog/zonnepanelen-kosten-2026/': '2026-12-18',
};
export const tilPartnerblog = (pg) => {
  const d = PB_LIFT[pg.path];
  if (!d) return pg;
  return {
    ...pg, lastmod: d,
    ...(pg.stamp ? { stamp: { ...pg.stamp, updated: d } } : {}),
    ...(pg.article ? { article: { ...pg.article, updated: d } } : {}),
    ...(pg.schema ? { schema: pg.schema.map((x) => (x && 'dateModified' in x ? { ...x, dateModified: d } : x)) } : {}),
  };
};
