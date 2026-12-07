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

test('offerte korte route 6-12: alleen de keuze isolatie/glas (ander Slimster-product), daarna vinkje + knop; geen eigen vragenlijst meer', () => {
  const o = readFileSync('dist/offerte/index.html', 'utf8');
  assert.match(o, /data-q="maatregel"/);
  for (const c of ['isolatie', 'glas']) assert.match(o, new RegExp(`name="maatregel" value="${c}"`));
  for (const k of ['postcode', 'woning', 'bouwjaar', 'wanneer']) assert.doesNotMatch(o, new RegExp(`data-q="${k}"`));
  assert.ok(o.indexOf('id="l-door"') > 0 && o.indexOf('id="l-door"') < o.indexOf('<h2>Zo werkt het</h2>'));
  assert.ok(o.indexOf('id="l-label" hidden>Aanvraag via') > o.indexOf('id="l-partner"'), 'Slimster pas onder het formulier genoemd (Dave 7-12)');
  assert.doesNotMatch(o, /type="checkbox"/, "geen vinkje meer (7-12): aanvraag en privacy regelt Slimster in het eigen formulier");
  const js = readFileSync('src/assets/js/offerte.js', 'utf8');
  assert.match(js, /p\.producten && p\.producten\[a\.maatregel\]/);
  assert.match(js, /ktOfferte\('formulier'/);
});
