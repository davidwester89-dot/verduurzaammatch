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
  "/subsidie-isde/",
  "/vergelijken/"
]);
// 8-12 (AEO + CRO Golf 1): direct antwoord + directe VerduurzaamMatch/ISDE-CTA op spouw- en dakisolatie.
// Rebase op 9b5ffef: zonneboiler en vloerisolatie vallen af (traffic-PR #10 gaf die al een kort antwoord en FAQ).
export const AEO_GOLF1_PADEN = new Set(['/spouwmuurisolatie-kosten/', '/dakisolatie-kosten/']);
export const revisieDatum = (pad, vorige) => AEO_GOLF1_PADEN.has(pad) ? '2026-12-08' : STIJL_PADEN.has(pad) ? '2026-11-17' : vorige;
