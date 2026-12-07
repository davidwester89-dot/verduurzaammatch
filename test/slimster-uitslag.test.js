import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { offerteBlok, SLIMSTER_OFFERTE, NOOT_HTML } from '../src/lib/partnerlinks.js';
import { LEADPARTNERS, categorieVan } from '../src/lib/leads.js';

// Dave 6-12-2026: na de match staat Slimster als eerste offerteknop (Official Partner) bij spouw/dak/vloer (Isolation) en glas (Glazier).
test('offerteblok uitslag: Slimster eerst als knop Ontvang offerte (geen partnernaam, logo of tag; 7-12), daarna Essent/Huisassist, klikposities oplopend', () => {
  for (const [m, cat] of [['spouw', 'isolatie'], ['dak', 'isolatie'], ['vloer', 'isolatie'], ['glas', 'glas']]) {
    const b = offerteBlok(m);
    const s = b.indexOf('data-vendor="slimster"');
    assert.ok(s > 0, m);
    assert.ok(b.includes(`href="/offerte/?m=${cat}"`), m);
    assert.ok(s < b.indexOf('data-vendor="essent_isolatie"'), m);
    if (m !== 'glas') assert.ok(s < b.indexOf('data-vendor="huisassist"'), m);
    assert.ok(b.includes('>Ontvang offerte</a>') && !/Slimster|slimster\.png/.test(b.replace(/data-vendor="slimster"/g, '')), m);
    assert.ok(b.includes(`data-pos="uitslag_${m}_1"`) && b.includes(`data-pos="uitslag_${m}_2"`), m);
    assert.equal(b.split(NOOT_HTML).length - 1, 1);
  }
  for (const m of ['hybride', 'allelectric', 'zon', 'batterij']) assert.ok(!offerteBlok(m).includes('slimster'), m);
  assert.ok(offerteBlok('spouw', {}).includes('slimster'), 'zonder affiliatelinks blijft Slimster');
  assert.equal(offerteBlok('spouw', {}, {}), '');
});

test('Slimster-maatregelen lopen gelijk met de actieve Slimster-categorieën; logo transparant aanwezig', () => {
  const voor = LEADPARTNERS.slimster.voor;
  for (const [m, cat] of Object.entries(SLIMSTER_OFFERTE)) { assert.equal(categorieVan(m), cat); assert.ok(voor.includes(cat), cat); }
  for (const m of ['spouw', 'dak', 'vloer', 'glas', 'zon']) if (voor.includes(categorieVan(m))) assert.ok(SLIMSTER_OFFERTE[m], m);
  const png = readFileSync('src/assets/img/partners/slimster.png');
  assert.equal(png[25], 6, 'RGBA-PNG (transparant)');
  assert.ok(existsSync('src/assets/img/partners/slimster.png'));
});
