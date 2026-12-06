// Auteursnamen (pennamen) bij artikelen. Elk pad krijgt vast één naam uit deze lijst,
// zodat een artikel altijd dezelfde auteur houdt. Alleen de naam: geen functie, bio of foto.
export const AUTEURS = ['Linda Smit', 'Ruud Mulder', 'Femke de Boer'];
export const AUTEUR = '{{AUTEUR}}';
export const auteurVoor = (pad) => {
  const sleutel = String(pad).replace(/^.*?dist(?=\/)/, '').replace(/index\.html$/, '');
  let h = 0;
  for (const c of sleutel) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return AUTEURS[h % AUTEURS.length];
};
export const vulAuteur = (pad, s) => (s.includes(AUTEUR) ? s.split(AUTEUR).join(auteurVoor(pad)) : s);
// Datum waarop de auteursnamen zijn ingevoerd (telt als bodywijziging, L7).
export const AUTEUR_UPD = '2026-12-06';
// Pagina's waarvan de body door de auteursnaam wijzigde en die nog geen datum van vandaag hadden.
export const AUTEUR_PADEN = new Set([
  '/blog/energiebelasting-2027-isoleren/',
  '/blog/energielabel-verbeteren-kosten/',
  '/blog/gevelisolatie-kosten/',
  '/blog/huis-isoleren-kosten/',
  '/blog/isde-isolatie-aanvragen/',
  '/blog/isolatie-offertes-vergelijken/',
  '/blog/warmtepomp-of-isolatie-eerst/',
  '/blog/zonnepanelen-kosten-2026/',
  '/isde-2027/',
  '/zonnepanelen-na-2027/',
]);
// Datumlift (L7) voor pagina's in AUTEUR_PADEN: lastmod, zichtbare bijgewerkt-datum en dateModified.
export const tilAuteur = (pg) => (!AUTEUR_PADEN.has(pg.path) ? pg : {
  ...pg, lastmod: AUTEUR_UPD,
  ...(pg.stamp ? { stamp: { ...pg.stamp, updated: AUTEUR_UPD } } : {}),
  ...(pg.article ? { article: { ...pg.article, updated: AUTEUR_UPD } } : {}),
  ...(pg.schema ? { schema: pg.schema.map((x) => (x && 'dateModified' in x ? { ...x, dateModified: AUTEUR_UPD } : x)) } : {}),
});
