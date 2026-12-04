// Offertemodule VM (3-12-2026): staat klaar voor Slimster, maar is uit zolang LEADPARTNERS leeg is.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LEADPARTNERS, KLAAR, metProducten, actievePartners, routing, embedOrigins, categorieVan } from '../src/lib/leads.js';

test('offertemodule: Slimster actief voor isolatie (Isolation) en glas (Glazier), niet voor zonnepanelen (4-12)', () => {
  assert.deepEqual(routing(LEADPARTNERS), { isolatie: 'slimster', glas: 'slimster' });
  assert.deepEqual(LEADPARTNERS.slimster.producten, { isolatie: 'Isolation', glas: 'Glazier', zonnepanelen: '' });
  assert.throws(() => actievePartners({ partners: { slimster: metProducten({ ...KLAAR.slimster, producten: { isolatie: '', glas: '', zonnepanelen: '' } }) } }), /productcode/);
  const p = actievePartners({ partners: { slimster: metProducten({ ...KLAAR.slimster, producten: { isolatie: 'Iso', glas: '', zonnepanelen: 'Zon' } }) } });
  assert.deepEqual(routing(p), { isolatie: 'slimster', zonnepanelen: 'slimster' });
  assert.deepEqual(embedOrigins(p), ['https://slimster.nl', 'https://*.slimster.nl']);
  assert.equal(categorieVan('dak'), 'isolatie');
  assert.equal(categorieVan('batterij'), null);
});

test('offertemodule: keuzehulp leest de offertemodule nooit', () => {
  for (const f of ['src/lib/match.js', 'src/assets/js/quiz.js']) assert.ok(!/leads|LEADPARTNERS|offerte\.mjs/.test(readFileSync(f, 'utf8')), f);
});
