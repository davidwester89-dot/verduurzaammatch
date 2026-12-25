// Offerteknop bovenaan op extra pagina's en de cookieloze bezoekteller (25-12).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { OFFERTETOP, plaatsKnop } from '../scripts/offertetop.mjs';
import { OFFERTEKNOP_TOP } from '../src/offerteknop-top.mjs';

test('offertetop: één knop onder de datumregel, juiste maatregel, idempotent, geen overlap met de eerste ronde', () => {
  for (const [pad, m] of Object.entries(OFFERTETOP)) {
    assert.ok(!OFFERTEKNOP_TOP[pad], pad);
    const uit = plaatsKnop('<h1>X</h1><p class="stamp">d</p><p>tekst</p>', pad);
    assert.match(uit, new RegExp(`</p><p class="topofferte"><a class="btn" href="/offerte/\\?m=${m}" data-lead="${m}" data-pos="top_`), pad);
    assert.equal(plaatsKnop(uit, pad), uit);
  }
  assert.ok(!OFFERTETOP['/blog/gevelisolatie-kosten/']);
});

test('bezoekteller: site vm, eigen bezoek telt niet mee', () => {
  const js = readFileSync('src/assets/js/consent.js', 'utf8');
  assert.match(js, /workers\.dev\/bezoek/);
  assert.match(js, /s: "vm", p: location\.pathname/);
  assert.match(js, /getItem\("bm_intern"\) === "1" \|\| navigator\.webdriver\) return/);
});
