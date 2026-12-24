import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// 2-12: home in dezelfde volgorde als BoekhoudMatch: hero, vraag 1, beste eerste stap, overzicht, werkwijze, rest, FAQ, CTA.
const h = readFileSync('dist/index.html', 'utf8');
const main = h.slice(h.indexOf('<main'), h.indexOf('</main>'));

test('home-volgorde 2-12: secties in vaste volgorde', () => {
  const pos = ['class="hero"', 'class="wrap qwrap"', 'id="h-picks"', 'Alle maatregelen op een rij', 'Zo werkt het', 'Waarom VerduurzaamMatch?', 'Veelgestelde vragen', 'class="cta-band"'].map((s) => main.indexOf(s));
  for (const p of pos) assert.ok(p > 0);
  for (let i = 1; i < pos.length; i++) assert.ok(pos[i] > pos[i - 1], 'volgorde ' + i);
});

test('home-volgorde 2-12: vraag 1 linkt naar de match met woningtype', () => {
  for (const w of ['tussen', 'hoek', 'twee', 'vrij', 'app']) assert.ok(main.includes(`href="/verduurzaam-match/?woning=${w}" rel="nofollow"`), w);
});

test('home-volgorde 2-12: partnerknoppen met tag, sponsored, en datums gelift', () => {
  const sp = [...main.matchAll(/<a [^>]*rel="sponsored nofollow noopener"[^>]*>/g)];
  assert.ok(sp.length >= 3);
  assert.ok(main.includes('<span class="ptag">Partner<svg'));
  assert.ok(h.includes('Laatst bijgewerkt <time datetime="2026-12-24">') || h.includes('2026-12-24')); // 14-12 taalronde (was 6-12, 3-12: ISDE 2027 definitief)
  const ld = [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  assert.equal(ld.find((x) => x['@type'] === 'FAQPage').dateModified, '2026-12-24');
  assert.match(readFileSync('dist/sitemap.xml', 'utf8'), /<loc>https:\/\/verduurzaammatch\.nl\/<\/loc>\s*<lastmod>2026-12-24<\/lastmod>/);
});
