// Traffic 30-11: FAQ op zonneboiler, vloer- en glasisolatie uitgediept, inlink naar huis-isoleren-kosten.
import { JAAR27_TEST, JAAR27_DAG } from './nuchter-datums-helper.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dateFields, readSitemap } from '../scripts/l7check.mjs';
import { TAAL29_TEST, ZOEK26_TEST, OFFERTEKNOP_TEST, STIJL_PADEN, AEO6_PADEN, AEO6_DAG } from './nuchter-datums-helper.mjs';

execSync('node build.mjs', { stdio: 'ignore' });
const html = (pad) => readFileSync('dist' + pad + 'index.html', 'utf8');
const main = (pad) => { const h = html(pad); return h.slice(h.indexOf('<main'), h.indexOf('</main>')); };
const words = (pad) => main(pad).replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').length;
const ld = (pad) => [...html(pad).matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map((m) => JSON.parse(m[1]));
const DAG = '2026-11-30';

test('traffic 30-11: zonneboiler houdt title/meta en krijgt een zichtbare FAQPage', () => {
  const pad = '/blog/zonneboiler-kosten/';
  const h = html(pad);
  assert.equal(h.match(/<title>([^<]*)<\/title>/)[1], 'Wat kost een zonneboiler? Prijs 2027: € 4.100' /* zoekronde 21-12: GSC 'wat kost een zonneboiler' */);
  const meta = h.match(/<meta name="description" content="([^"]*)"/)[1];
  assert.equal(meta, 'Wat kost een zonneboiler in 2027? Voor 3 personen ongeveer € 4.100 inclusief installatie en ongeveer € 1.200 ISDE. Met subsidie terug in 13 tot 16 jaar.');
  assert.ok(meta.length >= 120 && meta.length <= 155);
  const faq = ld(pad).find((x) => x['@type'] === 'FAQPage');
  const post = ld(pad).find((x) => x['@type'] === 'BlogPosting');
  assert.ok(faq && faq.mainEntity.length >= 3);
  assert.equal(post.dateModified, JAAR27_DAG); // zoekronde 21-12 (was 6-12: direct antwoord eerst)
  assert.equal(post.datePublished, '2026-10-27');
  for (const q of faq.mainEntity) {
    assert.ok(main(pad).includes(`<h3>${q.name}</h3>`), q.name);
    assert.ok(main(pad).includes(q.acceptedAnswer.text), q.name);
  }
  assert.match(main(pad), /€ 4\.100 inclusief installatie, met ongeveer € 1\.200 subsidie/);
});

test('traffic 30-11: vloer en glas op het niveau van de andere kostengidsen, met bron en inlink', () => {
  const sm = readSitemap('dist');
  for (const pad of ['/vloerisolatie-kosten/', '/glasisolatie-kosten/', '/dakisolatie-kosten/']) {
    assert.equal(STIJL_PADEN.has(pad), false, pad);
    const f = dateFields(html(pad));
    // Wk49 (push 2-12): vloer kreeg het blok 'Terugverdientijd vloerisolatie' en staat op 2026-12-02.
    // Golf 1 (push 2-12): dak krijgt een eigen bodywijziging. Laagongevoelig: de datum is minstens de basis en overal gelijk.
    // Optimalisatieronde 3-12: offerteblok op vloer, vloer staat op 2026-12-03.
    // 4-12: offerteformulier (Slimster) actief op vloer en glas, datum naar 2026-12-04.
    // Prijzencheck (push 3-12): glas noemt ISDE 2027 nu definitief en staat op 2026-12-03.
    const basis = JAAR27_TEST.has(pad) ? JAAR27_DAG : TAAL29_TEST.has(pad) ? '2026-12-29' /* taalronde 29-12 */ : ZOEK26_TEST.has(pad) ? '2026-12-26' /* zoekronde 26-12 */ : OFFERTEKNOP_TEST.has(pad) ? '2026-12-08' /* offerteknop 8-12 */ : pad === '/vloerisolatie-kosten/' ? '2026-12-06' : pad === '/glasisolatie-kosten/' ? '2026-12-06' : DAG; // offerteblok korte route 6-12
    const dag = pad === '/dakisolatie-kosten/' ? f.visible : basis;
    assert.ok(dag >= basis, pad + ' ' + dag);
    assert.equal(f.visible, dag, pad);
    assert.equal(sm.get(pad), dag, pad);
    for (const d of [...f.ld, ...f.og]) assert.equal(d, dag, pad + ' ' + d);
    assert.match(main(pad), /<a href="\/blog\/huis-isoleren-kosten\/">huis isoleren kosten<\/a>/);
    assert.ok(words(pad) >= 1000, pad + ' ' + words(pad));
  }
  const vloer = main('/vloerisolatie-kosten/');
  assert.match(vloer, /€ 2\.150/);
  assert.match(vloer, /€ 4\.200/);
  assert.match(vloer, /40 × € 5,50 = € 220/);
  assert.match(vloer, /35 cm hoog onder de balken/);
  assert.match(vloer, /hybride of all-electric: wat past na het isoleren/);
  assert.equal(html('/vloerisolatie-kosten/').match(/<title>([^<]*)<\/title>/)[1].length < 60, true);
  const glas = main('/glasisolatie-kosten/');
  assert.match(glas, /€ 4\.400/);
  assert.match(glas, /€ 7\.000/);
  assert.match(glas, /€ 19\.000/);
  assert.match(glas, /€ 28\.000/);
  assert.match(glas, /22 × € 30 = € 660/);
  assert.match(glas, /de isolatie-eisen voor een warmtepomp per bouwjaar/);
  assert.equal(ld('/glasisolatie-kosten/').find((x) => x['@type'] === 'Article').datePublished, '2026-10-16');
  for (const pad of ['/vloerisolatie-kosten/', '/glasisolatie-kosten/']) {
    const faq = ld(pad).find((x) => x['@type'] === 'FAQPage');
    assert.ok(faq && faq.mainEntity.length >= 3, pad);
    for (const q of faq.mainEntity) assert.ok(main(pad).includes(`<h3>${q.name}</h3>`), q.name);
  }
  assert.equal(sm.get('/gidsen/'), JAAR27_DAG);
  assert.equal(dateFields(html('/gidsen/')).visible, '2026-11-05');
  assert.doesNotMatch(vloer + glas, /Hanneke|Albertine|slimste\b/i);
});

test('wk49: vloer heeft een H2 terugverdientijd met direct antwoord, rekenvoorbeeld en link naar de rekenhulp', () => {
  const vloer = main('/vloerisolatie-kosten/');
  const m = vloer.match(/<h2>Terugverdientijd vloerisolatie<\/h2>\n<p>([^<]+)<\/p>/);
  assert.ok(m, 'blok ontbreekt');
  const n = m[1].split(/\s+/).filter(Boolean).length;
  assert.ok(n >= 40 && n <= 60, 'direct antwoord ' + n + ' woorden');
  const blok = vloer.split('<h2>Terugverdientijd vloerisolatie</h2>')[1].split('<h2>')[0];
  assert.match(blok, /Hoekwoning: \(€ 2\.240 − € 280\) \/ € 180 = 10,9 jaar/);
  assert.match(blok, /<a href="\/terugverdientijd-berekenen\/\?m=vloer">/);
});
