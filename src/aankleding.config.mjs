// Welk beeld hoort bij welke pagina (zie aankleding.mjs). De eerste regel die past, telt. Beelden: src/assets/img/kop/<naam>.webp en <naam>-k.webp.
// Nieuwe pagina's en blogs krijgen vanzelf een beeld via de woorden in het adres; wil je iets anders, zet dan een regel bovenaan.
export const REGELS = [
  [/^\/$/, null],
  [/^\/blog\/$/, 'blog'], [/^\/(gidsen|bronnen)\/$/, 'gidsen'], [/^\/contact\//, 'contact'], [/^\/(privacy|disclaimer)\//, 'privacy'], [/voorwaarden/, 'privacy'],
  [/^\/over\//, 'huis'], [/verduurzaam-match|waar-beginnen/, 'huis'], [/^\/vergelijken\//, 'vergelijken'], [/^\/(rekentools|besparing-berekenen)\//, 'rekenen'],
  [/subsidie-per-gemeente/, 'gemeente'], [/huisassist|offerte/, 'offerte'], [/warmtepomp/, 'warmtepomp'], [/energielabel/, 'label'],
  [/homewizard|p1-meter|energiecontract/, 'meter'], [/boiler/, 'boiler'], [/kozijn|glas/, 'glas'], [/isde-2027|energiebelasting/, 'jaar2027'],
  [/isde|subsidie|lening/, 'subsidie'], [/spouwmuur/, 'spouw'], [/gevel/, 'spouw'], [/vloer/, 'vloer'], [/dak/, 'dak'],
  [/batterij|terugverdien/, 'terugverdien'], [/zonnepan|zon/, 'zon'], [/kosten|prijs/, 'kosten'], [/isol/, 'spouw'], [/^\//, 'huis'],
];
// Groot beeld halverwege een lang artikel (vóór het derde kopje).
export const MIDDEN = [
  [/^\/(vergelijken|privacy|disclaimer|over|offerte|bronnen|subsidie-per-gemeente\/$)/, null],
  [/subsidie-per-gemeente/, 'subsidie'], [/spouwmuur|gevel|vloer|dak|glas|kozijn/, 'subsidie'], [/isde|subsidie|lening/, 'huis'],
  [/warmtepomp|boiler|energielabel/, 'huis'], [/zon/, 'dak'], [/batterij/, 'zon'], [/offerte/, 'kosten'], [/kosten/, 'subsidie'], [/^\//, 'kosten'],
];
export const SLOT = {
  klassen: 'cta|offerte',
  overslaan: /^\/(offerte|privacy|disclaimer|verduurzaam-match|bronnen)\//,
  beeld: (pad) => (/^\/(over|vergelijken)|waar-beginnen/.test(pad) ? 'offerte' : 'huis'),
  blok: (pad, base) => ({ kop: 'Welke stap past bij jouw huis?', zin: 'Vijf vragen, direct advies met kosten en terugverdientijd.', knop: `<a class="btn" href="${base}/verduurzaam-match/">Doe de VerduurzaamMatch</a>` }),
};
export const KAART_OVERSLAAN = /^\/subsidie-per-gemeente\//; // pagina's waar kaarten geen beeld krijgen
// De platte tekeningen van vóór 28-12 (img/<gids>-1200.webp en -600.webp) maken plaats voor de 3D-beelden, zodat alle pagina's er hetzelfde uitzien.
export const EIGEN = { voor: (html) => html.replace(/<div class="hero-img">[\s\S]*?<\/div>/g, '').replace(/<img src="\/img\/[a-z0-9-]+-600\.webp"[^>]*>/g, '') };
