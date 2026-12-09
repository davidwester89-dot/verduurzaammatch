// Partnerblogs (inhaalslag 12-2026): pagina's die een inlink naar een nieuw partnerblog krijgen, tillen mee (L7).
// 9-12-2026: partnerblog Essent Isolatie (/blog/spouwmuurisolatie-essent/); inlinks op spouwmuurisolatie-kosten en isolatie-offertes-vergelijken.
export const PB_LIFT = {
  '/spouwmuurisolatie-kosten/': '2026-12-09',
  '/blog/isolatie-offertes-vergelijken/': '2026-12-09',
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
