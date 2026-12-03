// Optimalisatieronde 3-12-2026: offerteblok met partnerknoppen op de kostengidsen spouw, dak en vloer; niet op zonnepanelen-na-2027.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = (p) => readFileSync(`dist${p}index.html`, 'utf8');
test('offerteblok: spouw, dak en vloer hebben Essent Isolatie en Huisassist (sponsored, nieuw tabblad); zon niet', () => {
  for (const p of ['/spouwmuurisolatie-kosten/', '/dakisolatie-kosten/', '/vloerisolatie-kosten/']) {
    const blok = html(p).split('gids-offerte')[1].split('</div>')[0];
    assert.match(blok, /data-vendor="essent_isolatie"/, p);
    assert.match(blok, /dl=isolatie%2Fvergelijk%2F/, p);
    assert.equal((blok.match(/rel="sponsored nofollow noopener" target="_blank"/g) || []).length, 2, p);
  }
  assert.doesNotMatch(html('/zonnepanelen-na-2027/'), /gids-offerte/);
});
