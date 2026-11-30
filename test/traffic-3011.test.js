// Traffic 30-11: FAQ op zonneboiler, vloer- en glasisolatie uitgediept, inlink naar huis-isoleren-kosten.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dateFields, readSitemap } from '../scripts/l7check.mjs';
import { STIJL_PADEN } from './nuchter-datums-helper.mjs';

execSync('node build.mjs', { stdio: 'ignore' });
const html = (pad) => readFileSync('dist' + pad + 'index.html', 'utf8');
const main = (pad) => { const h = html(pad); return h.slice(h.indexOf('<main'), h.indexOf('</main>')); };
const words = (pad) => main(pad).replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').length;
const ld = (pad) => [...html(pad).matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map((m) => JSON.parse(m[1]));
const DAG = '2026-11-30';

test('traffic 30-11: zonneboiler houdt title/meta en krijgt een zichtbare FAQPage', () => {
  const pad = '/blog/zonneboiler-kosten/';
  const h = html(pad);
  assert.equal(h.match(/<title>([^<]*)<\/title>/)[1], 'Kosten zonneboiler 2026: € 4.100, subsidie € 1.200');
  const meta = h.match(/<meta name="description" content="([^"]*)"/)[1];
  assert.equal(meta, 'Wat kost een zonneboiler in 2026? Voor 3 personen ongeveer € 4.100 inclusief installatie en ongeveer € 1.200 ISDE. Met subsidie terug in 13 tot 16 jaar.');
  assert.ok(meta.length >= 120 && meta.length <= 155);
  const faq = ld(pad).find((x) => x['@type'] === 'FAQPage');
  const post = ld(pad).find((x) => x['@type'] === 'BlogPosting');
  assert.ok(faq && faq.mainEntity.length >= 3);
  assert.equal(post.dateModified, DAG);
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
    assert.equal(f.visible, DAG, pad);
    assert.equal(sm.get(pad), DAG, pad);
    for (const d of [...f.ld, ...f.og]) assert.equal(d, DAG, pad + ' ' + d);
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
  assert.match(glas, /22 × € 25 = € 550/);
  assert.match(glas, /de isolatie-eisen voor een warmtepomp per bouwjaar/);
  assert.equal(ld('/glasisolatie-kosten/').find((x) => x['@type'] === 'Article').datePublished, '2026-10-16');
  for (const pad of ['/vloerisolatie-kosten/', '/glasisolatie-kosten/']) {
    const faq = ld(pad).find((x) => x['@type'] === 'FAQPage');
    assert.ok(faq && faq.mainEntity.length >= 3, pad);
    for (const q of faq.mainEntity) assert.ok(main(pad).includes(`<h3>${q.name}</h3>`), q.name);
  }
  assert.equal(sm.get('/gidsen/'), '2026-11-05');
  assert.equal(dateFields(html('/gidsen/')).visible, '2026-11-05');
  assert.doesNotMatch(vloer + glas, /Hanneke|Albertine|slimste/i);
});
