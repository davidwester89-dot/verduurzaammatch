import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { jaarRijen } from '../src/lib/jaren.js';
import { gemeenteTegels, gemeenteTreffers } from '../src/lib/gemeente-tegels.js';
import { GEMEENTEN } from '../dist/js/lib/gemeenten-kort.js';
import { ISDE_NIEUW } from '../src/home.mjs';

// 27-12: homepage in de rustige stijl (src/home.mjs): hero, match, warmtebeeld, terugverdientijd, subsidie, gemeente, uitleg, FAQ, offertes.
const h = readFileSync('dist/index.html', 'utf8');
const main = h.slice(h.indexOf('<main'), h.indexOf('</main>'));

test('home-volgorde 27-12: secties in vaste volgorde', () => {
  const pos = ['<h1>', 'id="match"', 'id="warmte"', 'id="terugverdienen"', 'id="subsidie"', 'id="gemeente"', 'In vier stappen.', 'Veelgestelde vragen.', 'data-pos="home_slot"'].map((s) => main.indexOf(s));
  for (const p of pos) assert.ok(p > 0);
  for (let i = 1; i < pos.length; i++) assert.ok(pos[i] > pos[i - 1], 'volgorde ' + i);
});

test('home-volgorde 2-12: vraag 1 linkt naar de match met woningtype (werkt ook zonder JavaScript)', () => {
  for (const w of ['tussen', 'hoek', 'twee', 'vrij', 'app']) assert.ok(main.includes(`href="/verduurzaam-match/?woning=${w}" rel="nofollow"`), w);
});

test('home 27-12: offertes in één tik vanuit de kop, de hero, het warmtebeeld en het slot, elk met een eigen meetpunt', () => {
  for (const pos of ['home_hero', 'home_warmtebeeld', 'home_slot']) assert.match(main, new RegExp(`<a class="[^"]*"[^>]*href="/offerte/[^"]*" data-lead="isolatie" data-pos="${pos}"`), pos);
  assert.match(h, /<a class="btn kop-offerte" href="\/offerte\/" data-lead="isolatie" data-pos="kop">Offertes<\/a>/);
  assert.doesNotMatch(readFileSync('dist/offerte/index.html', 'utf8'), /class="btn kop-offerte"/);
});

test('home 27-12: terugverdientijden staan in de HTML, snelst eerst', () => {
  const ids = [...main.matchAll(/<li data-id="(\w+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids, jaarRijen('hoek').map((r) => r.id));
  assert.equal(ids[0], 'spouw');
  for (const w of ['tussen', 'hoek', 'twee', 'vrij']) for (const r of jaarRijen(w)) assert.ok(r.lo > 0 && r.lo <= r.hi && r.hi <= 100, `${w} ${r.id}`);
});

test('home 27-12: ISDE-tegels gelijk aan /isde-2027/', () => {
  const isde = readFileSync('dist/isde-2027/index.html', 'utf8').replace(/\u00a0/g, ' ');
  for (const [naam, , oud, nieuw] of ISDE_NIEUW) assert.ok(isde.includes(`<td>${oud}</td><td>${nieuw}</td>`), naam);
});

test('home 27-12: gemeentezoeker vindt op naam, ook zonder leestekens, en linkt naar bestaande pagina\'s', () => {
  for (const [slug] of GEMEENTEN) assert.ok(readFileSync(`dist/subsidie-per-gemeente/${slug}/index.html`, 'utf8').length > 0, slug);
  assert.equal(gemeenteTreffers(GEMEENTEN, '').length, 8);
  assert.equal(gemeenteTreffers(GEMEENTEN, 'denhaag')[0][0], 'den-haag');
  assert.match(gemeenteTegels(GEMEENTEN, 'xyz'), /nog niet/);
});

test('home-volgorde 2-12: partnerknoppen met tag, sponsored, en datums gelift', () => {
  const sp = [...main.matchAll(/<a [^>]*rel="sponsored nofollow noopener"[^>]*>/g)];
  assert.ok(sp.length >= 3);
  assert.ok(main.includes('<span class="ptag">Partner<svg'));
  assert.ok(main.includes('Bijgewerkt op <time datetime="2026-12-27">')); // 27-12 nieuwe opbouw (was 24-12 taalronde)
  const ld = [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  assert.equal(ld.find((x) => x['@type'] === 'FAQPage').dateModified, '2026-12-27');
  assert.match(readFileSync('dist/sitemap.xml', 'utf8'), /<loc>https:\/\/verduurzaammatch\.nl\/<\/loc>\s*<lastmod>2026-12-27<\/lastmod>/);
});
