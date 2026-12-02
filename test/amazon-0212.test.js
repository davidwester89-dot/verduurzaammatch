import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { amazonBlok, amazonUrl, AMAZON_NOOT } from '../src/amazon.mjs';

// Amazon.nl (2-12-2026): productlink met store-ID matchcheck-21, sponsored nofollow, verplichte Amazon-zin, geen prijzen/afbeeldingen.
test('amazon: blok op vloerisolatie met tag, rel en Amazon-zin', () => {
  assert.equal(amazonUrl('B0DND3T6KN'), 'https://www.amazon.nl/dp/B0DND3T6KN?tag=matchcheck-21');
  assert.match(AMAZON_NOOT, /Als Amazon-partner verdienen wij aan in aanmerking komende aankopen/);
  assert.throws(() => amazonBlok(['B000000000'], 'x'), /ASIN/);
  execSync('node build.mjs', { stdio: 'ignore' });
  const h = readFileSync('dist/vloerisolatie-kosten/index.html', 'utf8');
  const blok = h.match(/<div class="amz">[\s\S]*?<\/div>/)[0];
  assert.match(blok, /href="https:\/\/www\.amazon\.nl\/dp\/B0DND3T6KN\?tag=matchcheck-21" rel="sponsored nofollow noopener"/);
  assert.ok(blok.includes(AMAZON_NOOT));
  assert.doesNotMatch(blok, /€|<img|ster/);
});
