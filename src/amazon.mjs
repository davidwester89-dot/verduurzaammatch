// Amazon.nl (Amazon Associates, store-ID matchcheck-21, 2-12-2026). Alleen producten die op amazon.nl te koop zijn (ASIN gecontroleerd),
// zonder Amazon-prijzen of -afbeeldingen (die mogen alleen via de API). Verplichte zin van het programma in elk blok.
// Amazon telt nooit mee in de match of de volgorde.
export const AMAZON_TAG = 'matchcheck-21';
export const AMAZON_NOOT = 'Partnerlink. Als Amazon-partner verdienen wij aan in aanmerking komende aankopen; dat verandert ons advies niet.';
export const AMAZON = {
  B0DND3T6KN: 'uficell PE-folie 0,2 mm, 50 m²', // PE-bouwfolie (dampscherm), verkoper uficell, gecontroleerd 2-12-2026
};
export const amazonUrl = (asin) => `https://www.amazon.nl/dp/${asin}?tag=${AMAZON_TAG}`;
/** Blok met Amazon.nl-productlinks (rel sponsored nofollow) en de verplichte Amazon-zin. */
export function amazonBlok(asins, pos, kop = 'Te koop bij Amazon.nl') {
  for (const a of asins) if (!AMAZON[a]) throw new Error('Onbekende ASIN ' + a);
  const links = asins.map((a) => `<a href="${amazonUrl(a)}" rel="sponsored nofollow noopener" target="_blank" data-vendor="amazon" data-pos="${pos}">${AMAZON[a]}</a>`).join(' · ');
  return `<div class="amz"><p><strong>${kop}:</strong> ${links}</p><p class="pnoot">${AMAZON_NOOT}</p></div>`;
}
